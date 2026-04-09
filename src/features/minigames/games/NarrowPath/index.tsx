import React, { useState, useRef, useEffect, useCallback } from 'react';
import { MinigameProps } from '../../types';
import styles from './NarrowPath.module.css';

interface Point {
  x: number;
  y: number;
}

const distToSegment = (p: Point, v: Point, w: Point) => {
  const l2 = Math.pow(v.x - w.x, 2) + Math.pow(v.y - w.y, 2);
  if (l2 === 0) return Math.sqrt(Math.pow(p.x - v.x, 2) + Math.pow(p.y - v.y, 2));
  let t = ((p.x - v.x) * (w.x - v.x) + (p.y - v.y) * (w.y - v.y)) / l2;
  t = Math.max(0, Math.min(1, t));
  return Math.sqrt(
    Math.pow(p.x - (v.x + t * (w.x - v.x)), 2) + Math.pow(p.y - (v.y + t * (w.y - v.y)), 2)
  );
};

export const NarrowPath: React.FC<MinigameProps> = ({ onSim, onNao }) => {
  const [lives, setLives] = useState(3);
  const [gameState, setGameState] = useState<'playing' | 'failed' | 'success'>('playing');
  const [indicatorPos, setIndicatorPos] = useState<Point>({ x: 50, y: 88 });
  const [isDragging, setIsDragging] = useState(false);
  
  const containerRef = useRef<HTMLDivElement>(null);
  const isTransitioningRef = useRef(false);

  // Constants (Percentage 0-100)
  const START_HUB: Point = { x: 50, y: 88 };
  
  // 1A. YES PATH: Refined elegance, reduced width
  const SIM_PATH: Point[] = [
    { x: 50, y: 88 },
    { x: 50, y: 82 },
    { x: 12, y: 82 },
    { x: 12, y: 22 }
  ];

  // 1B. NO PATH: Sophisticated technical labyrinth
  const NAO_PATH: Point[] = [
    { x: 50, y: 88 },
    { x: 54, y: 88 },
    { x: 54, y: 94 },
    { x: 92, y: 94 },
    { x: 92, y: 78 },
    { x: 74, y: 78 },
    { x: 74, y: 70 },
    { x: 88, y: 70 },
    { x: 88, y: 55 },
    { x: 94, y: 55 },
    { x: 94, y: 44 },
    { x: 82, y: 44 },
    { x: 82, y: 34 },
    { x: 92, y: 34 },
    { x: 92, y: 15 },
    { x: 78, y: 15 },
    { x: 78, y: 24 },
    { x: 84, y: 24 },
    { x: 84, y: 32 },
    { x: 72, y: 32 },
    { x: 72, y: 20 },
    { x: 60, y: 20 },
    { x: 60, y: 28 },
    { x: 68, y: 28 },
    { x: 68, y: 42 },
    { x: 55, y: 42 },
    { x: 55, y: 34 },
    { x: 45, y: 34 },
    { x: 45, y: 48 },
    { x: 38, y: 48 },
    { x: 38, y: 62 },
    { x: 52, y: 62 },
    { x: 52, y: 56 },
    { x: 44, y: 56 },
    { x: 44, y: 20 },
    { x: 55, y: 20 } // Target NO
  ];

  // 1C. Refined Widths (Reduced for elegance)
  const SIM_WIDTH = 6.8; 
  const NAO_WIDTH = 2.8;

  const pointsToPath = (points: Point[]) => {
    return points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
  };

  const checkOnPath = (p: Point) => {
    // Check SIM
    for (let i = 0; i < SIM_PATH.length - 1; i++) {
        if (distToSegment(p, SIM_PATH[i], SIM_PATH[i+1]) < (SIM_WIDTH / 2) + 0.1) return true;
    }
    // Check NO
    for (let i = 0; i < NAO_PATH.length - 1; i++) {
        if (distToSegment(p, NAO_PATH[i], NAO_PATH[i+1]) < (NAO_WIDTH / 2) + 0.1) return true;
    }
    // Start T-Junction Area (Centralized and clean)
    const distFromStart = Math.sqrt(Math.pow(p.x - START_HUB.x, 2) + Math.pow(p.y - START_HUB.y, 2));
    if (distFromStart < 5) return true;

    return false;
  };

  const handleMove = useCallback((clientX: number, clientY: number) => {
    if (gameState !== 'playing' || !isDragging || isTransitioningRef.current) return;
    if (!containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * 100;
    const y = ((clientY - rect.top) / rect.height) * 100;
    const p = { x, y };

    if (!checkOnPath(p)) {
      handleHit();
      return;
    }

    setIndicatorPos(p);

    // Win Check (Integrated zones)
    if (y < 28 && y > 15) {
      if (x < 18) {
        setGameState('success');
        setTimeout(() => onSim(), 800);
      } else if (x > 50 && x < 60) {
        setGameState('success');
        setTimeout(() => onNao(), 800);
      }
    }
  }, [gameState, isDragging, onSim, onNao]);

  const handleHit = () => {
    setIsDragging(false);
    isTransitioningRef.current = true;
    const newLives = lives - 1;
    setLives(newLives);

    if (newLives <= 0) {
      setGameState('failed');
    } else {
      setTimeout(() => {
        setIndicatorPos(START_HUB);
        isTransitioningRef.current = false;
      }, 400);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div className={styles.lives}>
          {[1, 2, 3].map(i => (
            <div key={i} className={`${styles.heart} ${i > lives ? styles.heartEmpty : ''}`}>❤️</div>
          ))}
        </div>
      </div>

      <div 
        className={styles.stage} 
        ref={containerRef}
        onMouseMove={(e) => handleMove(e.clientX, e.clientY)}
        onMouseDown={() => gameState === 'playing' && setIsDragging(true)}
        onMouseUp={() => setIsDragging(false)}
        onTouchMove={(e) => handleMove(e.touches[0].clientX, e.touches[0].clientY)}
        onTouchStart={() => gameState === 'playing' && setIsDragging(true)}
        onTouchEnd={() => setIsDragging(false)}
      >
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className={styles.svg}>
          {/* Paths with Premium Finish (Simulated via SVG filters/opacity) */}
          <path d={pointsToPath(SIM_PATH)} className={styles.trackSim} style={{ strokeWidth: SIM_WIDTH }} />
          <path d={pointsToPath(NAO_PATH)} className={styles.trackNao} style={{ strokeWidth: NAO_WIDTH }} />

          {/* Markers (Reduced and integrated) */}
          <g className={styles.destContainer}>
            <circle cx="12" cy="22" r="6" className={styles.markerSim} />
            <text x="12" y="23.5" className={styles.markerText}>YES</text>
            
            <circle cx="55" cy="20" r="6" className={styles.markerNao} />
            <text x="55" y="21.5" className={styles.markerText}>NO</text>
          </g>

          {/* Start Hub Detail */}
          <rect x="47" y="86" width="6" height="6" rx="2" className={styles.hubRect} />
          <circle cx="50" cy="88" r="1.5" className={styles.startDot} />
        </svg>

        <div 
          className={`${styles.cursor} ${isDragging ? styles.cursorDragging : ''}`}
          style={{ left: `${indicatorPos.x}%`, top: `${indicatorPos.y}%` }}
        />
      </div>

      <div className={styles.footer}>
        Dica: Arraste a <span className={styles.highlight}>bolinha azul</span> até a resposta desejada
      </div>

      {gameState === 'failed' && (
        <div className={styles.overlay}>
          <h3>Desafiador demais?</h3>
          <p>Você perdeu as vidas no labirinto.</p>
          <div className={styles.overlayButtons}>
            <button onClick={onSim} className={styles.btnSim}>Ir para SIM</button>
            <button onClick={onNao} className={styles.btnNao}>Tentar de novo</button>
          </div>
        </div>
      )}
    </div>
  );
};
