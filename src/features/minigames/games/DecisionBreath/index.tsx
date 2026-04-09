import React, { useState, useRef, useEffect, useCallback } from 'react';
import { MinigameProps } from '../../types';
import styles from './DecisionBreath.module.css';

interface Ball {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  type: 'SIM' | 'NÃO';
  weight: number;
  speed: number;
  hp: number;
  lastHit: number;
}

interface Projectile {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
}

interface Particle {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number; // 1 to 0
  color: string;
}

export const DecisionBreath: React.FC<MinigameProps> = ({ onSim, onNao }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [timeLeft, setTimeLeft] = useState(30);
  const [simScore, setSimScore] = useState(0);
  const [naoScore, setNaoScore] = useState(0);
  const [isGameOver, setIsGameOver] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const ballsRef = useRef<Ball[]>([]);
  const projectilesRef = useRef<Projectile[]>([]);
  const particlesRef = useRef<Particle[]>([]);
  const targetAngleRef = useRef<number>(0);
  const currentAngleRef = useRef<number>(0);
  const lastSpawnRef = useRef<number>(0);
  const lastFireRef = useRef<number>(0);
  const requestRef = useRef<number>();

  const ARENA_WIDTH = 780;
  const ARENA_HEIGHT = 420;
  const CENTER_RADIUS = 56;
  const ABSORB_RADIUS = 60;
  const SHIELD_LENGTH = 72;

  // 1. Angular Lerp for Smoothness
  const lerpAngle = (current: number, target: number, factor: number) => {
    let diff = target - current;
    while (diff < -Math.PI) diff += Math.PI * 2;
    while (diff > Math.PI) diff -= Math.PI * 2;
    return current + diff * factor;
  };

  const spawnBall = useCallback(() => {
    // Increased Green (SIM) volume by 30% (from 0.40/0.45 to 0.52/0.58)
    const isSim = Math.random() < (timeLeft < 10 ? 0.58 : 0.52);
    const angle = Math.random() * Math.PI * 2;
    const spawnDist = 320 + Math.random() * 40;
    
    let radius = 16, weight = 2, hp = 2;
    const randSize = Math.random();
    
    if (isSim) {
        // NO SMALL GREEN BALLS - Only Medium and Large
        if (randSize < 0.60) { radius = 16; weight = 2; hp = 2; }
        else { radius = 24; weight = 3; hp = 3; }
    } else {
        // Red balls can be any size, bias toward small
        if (randSize < 0.60) { radius = 10; weight = 1; hp = 1; }
        else if (randSize < 0.85) { radius = 16; weight = 2; hp = 2; }
        else { radius = 24; weight = 3; hp = 3; }
    }

    // Baseline: (8, 14, 20)
    let baseSpeed = 14;
    const randSpeed = Math.random();
    if (randSpeed < 0.30) baseSpeed = 8;
    else if (randSpeed < 0.75) baseSpeed = 14;
    else baseSpeed = 20;

    // Movement Logic
    let finalSpeed = baseSpeed;
    if (isSim) {
        // 1. Initial 20% buff for SIM
        finalSpeed *= 1.2;
        
        // 2. Stepped Progression (per briefing)
        let timeMultiplier = 1.0;
        if (timeLeft <= 30 && timeLeft > 25) timeMultiplier = 1.05;
        else if (timeLeft <= 25 && timeLeft > 20) timeMultiplier = 1.10;
        else if (timeLeft <= 20 && timeLeft > 15) timeMultiplier = 1.20;
        else if (timeLeft <= 15 && timeLeft > 10) timeMultiplier = 1.30;
        else if (timeLeft <= 10) timeMultiplier = 1.40;
        
        finalSpeed *= timeMultiplier;
    }
    
    // Add noise
    finalSpeed *= (0.88 + Math.random() * 0.24);

    const x = ARENA_WIDTH / 2 + Math.cos(angle) * spawnDist;
    const y = ARENA_HEIGHT / 2 + Math.sin(angle) * spawnDist;

    ballsRef.current.push({
      id: Math.random(),
      x, y, vx: 0, vy: 0, radius, type: isSim ? 'SIM' : 'NÃO', weight,
      speed: finalSpeed / 60,
      hp,
      lastHit: 0
    });
  }, [timeLeft]);

  const fireProjectile = () => {
    const angle = currentAngleRef.current;
    const CX = ARENA_WIDTH / 2;
    const CY = ARENA_HEIGHT / 2;
    const tipX = CX + Math.cos(angle) * (SHIELD_LENGTH + 5);
    const tipY = CY + Math.sin(angle) * (SHIELD_LENGTH + 5);
    const speed = 7.5; // ~450px/s

    projectilesRef.current.push({
        id: Math.random(),
        x: tipX,
        y: tipY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed
    });
  };

  const createExplosion = (x: number, y: number, color: string) => {
    const fragmentCount = 6 + Math.floor(Math.random() * 3);
    for (let i = 0; i < fragmentCount; i++) {
        const angle = Math.random() * Math.PI * 2;
        const force = 1 + Math.random() * 2;
        particlesRef.current.push({
            id: Math.random(),
            x, y,
            vx: Math.cos(angle) * force,
            vy: Math.sin(angle) * force,
            life: 1.0,
            color
        });
    }
  };

  const update = useCallback((time: number) => {
    if (isGameOver || !isPlaying) return;
    if (timeLeft <= 0) { handleEndGame(); return; }

    // 1. Spawning with Progression: 5% more volume every 3s
    const elapsed = 30 - timeLeft;
    const volStages = Math.floor(elapsed / 3);
    const baseInterval = 800; // Starting pace
    const spawnInterval = baseInterval * Math.pow(0.95, volStages);
    
    if (time - lastSpawnRef.current > spawnInterval && ballsRef.current.length < 15) {
      spawnBall();
      lastSpawnRef.current = time;
    }

    // 2. Automated Shooting (Buffed to 250ms as requested)
    if (time - lastFireRef.current > 250) {
        fireProjectile();
        lastFireRef.current = time;
    }

    // Shield Smoothing
    currentAngleRef.current = lerpAngle(currentAngleRef.current, targetAngleRef.current, 0.25);

    // 3. Projectiles Physics
    projectilesRef.current = projectilesRef.current.filter(p => {
        p.x += p.vx;
        p.y += p.vy;
        return p.x >= 0 && p.x <= ARENA_WIDTH && p.y >= 0 && p.y <= ARENA_HEIGHT;
    });

    // 4. Balls Physics
    const newBalls: Ball[] = [];
    const CX = ARENA_WIDTH / 2;
    const CY = ARENA_HEIGHT / 2;

    ballsRef.current.forEach(ball => {
      const dx = CX - ball.x;
      const dy = CY - ball.y;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist < ABSORB_RADIUS) {
        if (ball.type === 'SIM') setSimScore(s => s + ball.weight);
        else setNaoScore(n => n + ball.weight);
        return;
      }

      // Physics (Movement towards center)
      const angleToCenter = Math.atan2(dy, dx);
      ball.x += Math.cos(angleToCenter) * ball.speed;
      ball.y += Math.sin(angleToCenter) * ball.speed;

      // Projectile Collision
      projectilesRef.current = projectilesRef.current.filter(p => {
          const pdx = p.x - ball.x;
          const pdy = p.y - ball.y;
          const pdist = Math.sqrt(pdx * pdx + pdy * pdy);
          if (pdist < ball.radius + 4) {
              ball.hp -= 1;
              ball.lastHit = Date.now();
              return false; // Destroy projectile
          }
          return true;
      });

      if (ball.hp <= 0) {
          createExplosion(ball.x, ball.y, ball.type === 'SIM' ? '#78E45D' : '#FF6B6B');
          return; // Dead
      }

      newBalls.push(ball);
    });
    ballsRef.current = newBalls;

    // 5. Particles Update
    particlesRef.current = particlesRef.current.filter(p => {
        p.x += p.vx;
        p.y += p.vy;
        p.life -= 0.04;
        return p.life > 0;
    });

    draw();
    requestRef.current = requestAnimationFrame(update);
  }, [isGameOver, timeLeft, spawnBall]);

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    if (canvas.width !== rect.width * dpr || canvas.height !== rect.height * dpr) {
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
    }

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, rect.width, rect.height);
    const CX = rect.width / 2;
    const CY = rect.height / 2;

    // Draw Projectiles
    ctx.fillStyle = '#4B63C8';
    projectilesRef.current.forEach(p => {
        ctx.beginPath();
        ctx.arc((p.x / ARENA_WIDTH) * rect.width, (p.y / ARENA_HEIGHT) * rect.height, 8, 0, Math.PI * 2);
        ctx.fill();
    });

    // Draw Particles
    particlesRef.current.forEach(p => {
        ctx.globalAlpha = p.life;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc((p.x / ARENA_WIDTH) * rect.width, (p.y / ARENA_HEIGHT) * rect.height, 4 * p.life, 0, Math.PI * 2);
        ctx.fill();
    });
    ctx.globalAlpha = 1.0;

    // Draw Balls
    ballsRef.current.forEach(ball => {
      const isHilited = Date.now() - ball.lastHit < 60;
      ctx.beginPath();
      const bx = (ball.x / ARENA_WIDTH) * rect.width;
      const by = (ball.y / ARENA_HEIGHT) * rect.height;
      ctx.arc(bx, by, ball.radius * (isHilited ? 1.15 : 1), 0, Math.PI * 2);
      ctx.fillStyle = isHilited ? '#FFF' : (ball.type === 'SIM' ? '#78E45D' : '#FF6B6B');
      ctx.fill();
      if (!isHilited) {
          ctx.strokeStyle = 'rgba(255,255,255,0.3)';
          ctx.lineWidth = 2;
          ctx.stroke();
      }
    });

    // Center Composition
    ctx.beginPath();
    ctx.arc(CX, CY, CENTER_RADIUS, 0, Math.PI * 2);
    ctx.fillStyle = '#f0f2f9';
    ctx.fill();

    if (simScore + naoScore > 0) {
      const totalW = simScore + naoScore;
      const simA = (simScore / totalW) * Math.PI * 2;
      ctx.beginPath(); ctx.moveTo(CX, CY); ctx.arc(CX, CY, CENTER_RADIUS, -Math.PI/2, -Math.PI/2 + simA); ctx.fillStyle = '#78E45D'; ctx.fill();
      ctx.beginPath(); ctx.moveTo(CX, CY); ctx.arc(CX, CY, CENTER_RADIUS, -Math.PI/2 + simA, -Math.PI/2 + Math.PI * 2); ctx.fillStyle = '#FF6B6B'; ctx.fill();
    }

    // Shield (Turret)
    ctx.save();
    ctx.translate(CX, CY);
    ctx.rotate(currentAngleRef.current);
    ctx.beginPath();
    ctx.moveTo(0, 0); ctx.lineTo(SHIELD_LENGTH, -25); ctx.lineTo(SHIELD_LENGTH, 25); ctx.closePath();
    ctx.fillStyle = '#4B63C8'; ctx.fill();
    
    // Muzzle Flash effect on fire
    const isFiring = Date.now() - lastFireRef.current < 80;
    if (isFiring) {
        ctx.beginPath();
        ctx.arc(SHIELD_LENGTH + 10, 0, 15, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255,255,255,0.6)';
        ctx.fill();
    }
    ctx.restore();
  }, [simScore, naoScore]);

  useEffect(() => {
    const handleGlobalMove = (e: MouseEvent | TouchEvent) => {
        if (!containerRef.current || !isPlaying || isGameOver) return;
        const rect = containerRef.current.getBoundingClientRect();
        const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
        const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;
        const x = clientX - (rect.left + rect.width / 2);
        const y = clientY - (rect.top + rect.height / 2);
        targetAngleRef.current = Math.atan2(y, x);
    };

    if (isPlaying && !isGameOver) {
      window.addEventListener('mousemove', handleGlobalMove);
      window.addEventListener('touchmove', handleGlobalMove, { passive: false });
      
      requestRef.current = requestAnimationFrame(update);
      const timer = setInterval(() => setTimeLeft(t => Math.max(0, t - 1)), 1000);
      
      return () => { 
        window.removeEventListener('mousemove', handleGlobalMove);
        window.removeEventListener('touchmove', handleGlobalMove);
        if (requestRef.current) cancelAnimationFrame(requestRef.current); 
        clearInterval(timer); 
      };
    } else {
        draw();
    }
  }, [update, isPlaying, isGameOver]);

  const handleEndGame = () => {
    setIsGameOver(true);
    const totalW = simScore + naoScore || 1;
    if ((naoScore / totalW) >= 0.6) onNao();
    else onSim();
  };

  return (
    <div className={styles.container}>
      <div className={styles.hud}>
        <div className={styles.timer}>Tempo: {timeLeft}s</div>
        <div className={styles.scores}>
          <div className={styles.scoreItem} style={{ color: '#78E45D' }}>SIM: {Math.round((simScore/(simScore+naoScore||1))*100)}%</div>
          <div className={styles.scoreItem} style={{ color: '#FF6B6B' }}>NÃO: {Math.round((naoScore/(simScore+naoScore||1))*100)}%</div>
        </div>
      </div>
      <div className={styles.arena} ref={containerRef}>
        <canvas ref={canvasRef} className={styles.canvas} />
        <div className={styles.centerHole} />

        {!isPlaying && !isGameOver && (
          <div className={styles.overlay}>
            <button className={styles.startBtn} onClick={() => setIsPlaying(true)}>
              Começar Desafio
            </button>
          </div>
        )}
      </div>
      <div className={styles.footer}>Dica: <span className={styles.highlight}>Destrua as verdes</span> apontando o triângulo para elas</div>
    </div>
  );
};
