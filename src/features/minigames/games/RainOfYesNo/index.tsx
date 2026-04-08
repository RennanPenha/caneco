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
  const [renderTrigger, setRenderTrigger] = useState(0); // For forcing UI updates
  
  // Refs for stable access in requestAnimationFrame loop
  const catcherPosRef = useRef(50);
  const scoreRef = useRef(0);
  const errorsRef = useRef(0);
  const difficultyRef = useRef(1);
  const gameStartTimeRef = useRef<number | null>(null);
  const lastSpawnTimeRef = useRef<number>(0);
  const requestRef = useRef<number>();
  const containerRef = useRef<HTMLDivElement>(null);
  
  const WIN_SCORE = 10;
  const MAX_ERRORS = 3;

  const spawnItem = useCallback((currentTime: number) => {
    if (gameStartTimeRef.current === null) return;
    const gameTime = currentTime - gameStartTimeRef.current;
    const difficulty = difficultyRef.current;

    const spawnRate = Math.max(400, 1000 - (difficulty * 100));
    
    if (currentTime - lastSpawnTimeRef.current > spawnRate) {
      const noProbability = Math.max(0.3, 0.8 - (difficulty * 0.1));
      const type = Math.random() < noProbability ? 'NÃO' : 'SIM';
      
      const newItem: FallingItem = {
        id: Math.random(),
        type,
        x: Math.random() * 90 + 5,
        y: -10,
        speed: 2 + (difficulty * 0.5)
      };
      
      setItems(prev => [...prev, newItem]);
      lastSpawnTimeRef.current = currentTime;
    }
  }, []);

  const updateItems = useCallback(() => {
    setItems(prev => {
      const next: FallingItem[] = [];
      const currentCatcherPos = catcherPosRef.current;
      
      for (const item of prev) {
        const nextY = item.y + item.speed;
        
        if (nextY > 85 && nextY < 95) {
          const distance = Math.abs(item.x - currentCatcherPos);
          if (distance < 12) {
            if (item.type === 'NÃO') {
              scoreRef.current += 1;
            } else {
              errorsRef.current += 1;
            }
            // Trigger check for game end in a safe place
            continue;
          }
        }

        if (nextY < 110) {
          next.push({ ...item, y: nextY });
        }
      }
      
      return next;
    });
    // Force a re-render to update HUD and catcher
    setRenderTrigger(prev => prev + 1);
  }, []);

  const checkEndOfGame = useCallback(() => {
    if (scoreRef.current >= WIN_SCORE) {
      setIsPlaying(false);
      onNao();
      return true;
    } 
    if (errorsRef.current >= MAX_ERRORS) {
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
    
    // Update difficulty based on gameTime (every 5 seconds)
    difficultyRef.current = Math.min(Math.floor(gameTime / 5000) + 1, 10);

    spawnItem(currentTime);
    updateItems();
    
    if (!checkEndOfGame()) {
      requestRef.current = requestAnimationFrame(gameLoop);
    }
  }, [spawnItem, updateItems, checkEndOfGame]);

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
    catcherPosRef.current = Math.max(0, Math.min(100, x));
    setRenderTrigger(prev => prev + 1); // Update UI
  };

  const start = () => {
    scoreRef.current = 0;
    errorsRef.current = 0;
    difficultyRef.current = 1;
    gameStartTimeRef.current = null;
    lastSpawnTimeRef.current = 0;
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
