import React, { useState, useEffect, useRef, useCallback } from 'react';
import { MinigameProps } from '../../types';
import styles from './RainOfYesNo.module.css';

interface FallingItem {
  id: number;
  type: 'SIM' | 'NÃO';
  x: number;
  y: number;
  speed: number;
}

export const RainOfYesNo: React.FC<MinigameProps> = ({ onSim, onNao }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [items, setItems] = useState<FallingItem[]>([]);
  const [catcherPos, setCatcherPos] = useState(50); // percentage 0-100
  const [score, setScore] = useState(0); // number of NOs caught
  const [errors, setErrors] = useState(0); // number of SIMs caught
  const [difficulty, setDifficulty] = useState(1);
  const containerRef = useRef<HTMLDivElement>(null);
  const requestRef = useRef<number>();
  const lastSpawnTime = useRef<number>(0);
  
  const WIN_SCORE = 10;
  const MAX_ERRORS = 3;

  const spawnItem = useCallback((time: number) => {
    const spawnRate = Math.max(400, 1000 - (difficulty * 100)); // faster spawns over time
    
    if (time - lastSpawnTime.current > spawnRate) {
      // Logic: More SIMs over time
      // Level 1: 80% NO, 20% SIM
      // Level 5: 40% NO, 60% SIM
      const noProbability = Math.max(0.3, 0.8 - (difficulty * 0.1));
      const type = Math.random() < noProbability ? 'NÃO' : 'SIM';
      
      const newItem: FallingItem = {
        id: Date.now() + Math.random(),
        type,
        x: Math.random() * 90 + 5, // 5% to 95%
        y: -10,
        speed: 2 + (difficulty * 0.5) // faster items over time
      };
      
      setItems(prev => [...prev, newItem]);
      lastSpawnTime.current = time;
    }
  }, [difficulty]);

  const updateItems = useCallback(() => {
    setItems(prev => {
      const next: FallingItem[] = [];
      
      for (const item of prev) {
        const nextY = item.y + item.speed;
        
        // Check collision (Catcher is at y ~ 90%)
        if (nextY > 85 && nextY < 95) {
          const distance = Math.abs(item.x - catcherPos);
          if (distance < 12) { // Hitbox width
            if (item.type === 'NÃO') {
              setScore(s => s + 1);
            } else {
              setErrors(e => e + 1);
            }
            continue; // Item collected
          }
        }

        // Remove if off screen
        if (nextY < 110) {
          next.push({ ...item, y: nextY });
        }
      }
      
      return next;
    });
  }, [catcherPos]);

  const gameLoop = useCallback((time: number) => {
    if (!isPlaying) return;
    
    spawnItem(time);
    updateItems();
    
    // Increase difficulty every 5s
    if (Math.floor(time / 5000) > difficulty - 1) {
      setDifficulty(d => Math.min(d + 1, 10));
    }

    requestRef.current = requestAnimationFrame(gameLoop);
  }, [isPlaying, spawnItem, updateItems, difficulty]);

  useEffect(() => {
    if (isPlaying) {
      requestRef.current = requestAnimationFrame(gameLoop);
    }
    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [isPlaying, gameLoop]);

  // Handle Input
  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * 100;
    setCatcherPos(Math.max(0, Math.min(100, x)));
  };

  // Check Game Over
  useEffect(() => {
    if (score >= WIN_SCORE) {
      setIsPlaying(false);
      onNao(); // Logic: You persisted in the challenge
    } else if (errors >= MAX_ERRORS) {
      setIsPlaying(false);
      onSim(); // Logic: You failed to avoid YES objects
    }
  }, [score, errors, onSim, onNao]);

  const start = () => {
    setScore(0);
    setErrors(0);
    setDifficulty(1);
    setItems([]);
    setIsPlaying(true);
  };

  return (
    <div 
      className={styles.container} 
      ref={containerRef}
      onMouseMove={(e) => handleMove(e.clientX)}
      onTouchMove={(e) => handleMove(e.touches[0].clientX)}
    >
      {!isPlaying && score === 0 && errors === 0 && (
        <div className={styles.overlay}>
          <h3>Chuva de Respostas</h3>
          <p>Pegue os <strong>NÃOS</strong><br/>Evite os <strong>SIMS</strong></p>
          <button onClick={start} className={styles.startBtn}>INICIAR</button>
        </div>
      )}

      <div className={styles.hud}>
        <div className={styles.stats}>
          <span>Coletados: {score}/{WIN_SCORE}</span>
          <div className={styles.lives}>
            {Array.from({ length: MAX_ERRORS }).map((_, i) => (
              <div key={i} className={`${styles.heart} ${i < (MAX_ERRORS - errors) ? styles.heartFull : styles.heartEmpty}`} />
            ))}
          </div>
        </div>
        <div className={styles.level}>Nível {difficulty}</div>
      </div>

      <div className={styles.playArea}>
        {items.map(item => (
          <div 
            key={item.id} 
            className={`${styles.item} ${item.type === 'SIM' ? styles.itemSim : styles.itemNao}`}
            style={{ left: `${item.x}%`, top: `${item.y}%` }}
          >
            {item.type}
          </div>
        ))}
        
        <div 
          className={styles.catcher} 
          style={{ left: `${catcherPos}%` }}
        >
          <div className={styles.bucket} />
        </div>
      </div>
    </div>
  );
};
