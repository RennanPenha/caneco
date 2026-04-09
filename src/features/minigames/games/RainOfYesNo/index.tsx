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
  const [, setRenderTrigger] = useState(0); 
  
  const catcherPosRef = useRef(50);
  const targetCatcherPosRef = useRef(50);
  const scoreRef = useRef(0);
  const errorsRef = useRef(0);
  const difficultyRef = useRef(1);
  const gameStartTimeRef = useRef<number | null>(null);
  const lastSpawnTimeRef = useRef<number>(0);
  const requestRef = useRef<number>();
  const containerRef = useRef<HTMLDivElement>(null);
  const isResolvedRef = useRef(false);
  
  const WIN_SCORE = 10;
  const MAX_ERRORS = 3;

  const spawnItem = useCallback((currentTime: number) => {
    if (gameStartTimeRef.current === null) return;
    const gameTime = currentTime - gameStartTimeRef.current;
    const difficultyLevel = Math.floor(gameTime / 15000);
    
    // Frequency
    const spawnRate = Math.max(300, 750 - (difficultyLevel * 80));
    
    if (currentTime - lastSpawnTimeRef.current > spawnRate) {
      const type = Math.random() < 0.6 ? 'NÃO' : 'SIM';
      
      // Speed parameters:
      // 1. baseSpeed (0.7): Very slow start for easy learning.
      // 2. interval (15000ms): Time block for each level up.
      // 3. multiplier (1.25): Steep 25% increase per level.
      const difficultyLevel = Math.floor(gameTime / 15000);
      const speedMultiplier = Math.pow(1.25, difficultyLevel);
      const baseSpeed = 0.7; 

      const newItem: FallingItem = {
        id: Math.random(),
        type,
        x: Math.random() * 90 + 5,
        y: -10,
        speed: (baseSpeed * speedMultiplier) + (Math.random() * 0.3)
      };
      
      setItems(prev => [...prev.slice(-25), newItem]);
      lastSpawnTimeRef.current = currentTime;
    }
  }, []);

  const updateItems = useCallback(() => {
    // 1. Smoothly update catcher position (Lerp for fluidity)
    const lerpFactor = 0.22;
    catcherPosRef.current += (targetCatcherPosRef.current - catcherPosRef.current) * lerpFactor;

    // 2. Update falling items
    setItems(prev => {
      const next: FallingItem[] = [];
      const currentCatcherPos = catcherPosRef.current;
      
      for (const item of prev) {
        const nextY = item.y + item.speed;
        
        // Precise Collision Logic
        // In the enlarged layout, 100 units represents 100% width.
        // A 90px bucket on a ~1400px card is ~6.4 units wide.
        // Radius is ~3.2 units.
        if (nextY > 86 && nextY < 94) {
          const distance = Math.abs(item.x - currentCatcherPos);
          if (distance < 6.5) { // Tighter collision for precision
            if (item.type === 'NÃO') scoreRef.current += 1;
            else errorsRef.current += 1;
            continue;
          }
        }
        if (nextY < 110) next.push({ ...item, y: nextY });
      }
      return next;
    });
    setRenderTrigger(prev => prev + 1);
  }, []);

  const checkEndOfGame = useCallback(() => {
    if (isResolvedRef.current) return true;

    if (scoreRef.current >= WIN_SCORE) {
      isResolvedRef.current = true;
      setIsPlaying(false);
      onNao();
      return true;
    } 
    if (errorsRef.current >= MAX_ERRORS) {
      isResolvedRef.current = true;
      setIsPlaying(false);
      onSim();
      return true;
    }
    return false;
  }, [onSim, onNao]);

  const gameLoop = useCallback((currentTime: number) => {
    if (gameStartTimeRef.current === null) {
      gameStartTimeRef.current = currentTime;
    }
    const gameTime = currentTime - gameStartTimeRef.current;
    difficultyRef.current = Math.floor(gameTime / 15000) + 1;

    spawnItem(currentTime);
    updateItems();
    
    if (!checkEndOfGame()) {
      requestRef.current = requestAnimationFrame(gameLoop);
    }
  }, [spawnItem, updateItems, checkEndOfGame]);

  useEffect(() => {
    if (isPlaying) {
      isResolvedRef.current = false;
      requestRef.current = requestAnimationFrame(gameLoop);
    }
    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [isPlaying, gameLoop]);

  const handleMove = (clientX: number) => {
    if (!containerRef.current || !isPlaying) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * 100;
    targetCatcherPosRef.current = Math.max(0, Math.min(100, x));
  };

  const start = () => {
    scoreRef.current = 0;
    errorsRef.current = 0;
    difficultyRef.current = 1;
    gameStartTimeRef.current = null;
    lastSpawnTimeRef.current = 0;
    isResolvedRef.current = false;
    catcherPosRef.current = 50;
    targetCatcherPosRef.current = 50;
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
      {!isPlaying && scoreRef.current === 0 && errorsRef.current === 0 && (
        <div className={styles.overlay}>
          <h3>Chuva de Respostas</h3>
          <p>Pegue os <strong>NÃOS</strong><br/>Evite os <strong>SIMS</strong></p>
          <button onClick={start} className={styles.startBtn}>INICIAR</button>
        </div>
      )}

      <div className={styles.hud}>
        <div className={styles.stats}>
          <span>Coletados: {scoreRef.current}/{WIN_SCORE}</span>
          <div className={styles.lives}>
            {Array.from({ length: MAX_ERRORS }).map((_, i) => (
              <div key={i} className={`${styles.heart} ${i < (MAX_ERRORS - errorsRef.current) ? styles.heartFull : styles.heartEmpty}`} />
            ))}
          </div>
        </div>
        <div className={styles.level}>Nível {difficultyRef.current}</div>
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
          style={{ left: `${catcherPosRef.current}%` }}
        >
          <div className={styles.bucket} />
        </div>
      </div>
    </div>
  );
};
