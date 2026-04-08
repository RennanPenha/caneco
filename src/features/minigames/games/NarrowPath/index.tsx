import React, { useState, useRef, useEffect } from 'react';
import { MinigameProps } from '../../types';
import styles from './NarrowPath.module.css';

interface Point {
  x: number;
  y: number;
}

export const NarrowPath: React.FC<MinigameProps & { onLifeChange?: (lives: number) => void }> = ({ 
  onSim, 
  onNao,
  onLifeChange 
}) => {
  const [lives, setLives] = useState(3);
  const [isGameOver, setIsGameOver] = useState(false);
  const [activeTrack, setActiveTrack] = useState<'SIM' | 'NÃO' | null>(null);
  const [indicatorPos, setIndicatorPos] = useState<Point>({ x: 50, y: 90 });
  const containerRef = useRef<HTMLDivElement>(null);

  // SVG Path Data
  const simPath = "M 30 90 L 30 10"; // Simple straight line
  const naoPath = "M 70 90 Q 90 75 70 60 T 70 30 L 70 10"; // Sinuous curve
  
  // Track Widths
  const SIM_WIDTH = 40;
  const NAO_WIDTH = 12;

  useEffect(() => {
    if (onLifeChange) onLifeChange(lives);
  }, [lives, onLifeChange]);

  const checkCollision = (point: Point, track: 'SIM' | 'NÃO') => {
    // Simplified collision: Check x distance from the vertical spine
    // In a real version, we'd check against the actual SVG path geometry
    // For MVP, we use the logic: SIM is wide (30 +/- 20), NO is narrow (70 +/- 6)
    if (track === 'SIM') {
      const dist = Math.abs(point.x - 30);
      return dist > (SIM_WIDTH / 2);
    } else {
      // Simple sinuous approximation for NO track collision
      // 70 + 10*sin(y*...)
      const curveX = 70 + (Math.sin(point.y / 15) * 10);
      const dist = Math.abs(point.x - curveX);
      return dist > (NAO_WIDTH / 2);
    }
  };

  const handleMove = (clientX: number, clientY: number) => {
    if (isGameOver || !containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * 100;
    const y = ((clientY - rect.top) / rect.height) * 100;
    const newPos = { x, y };

    // Determine target track if not already
    if (!activeTrack && y < 85) {
      if (x < 50) setActiveTrack('SIM');
      else setActiveTrack('NÃO');
    }

    if (activeTrack) {
      if (checkCollision(newPos, activeTrack)) {
        handleHit();
      } else {
        setIndicatorPos(newPos);
        // Check Completion
        if (newPos.y < 15) {
          if (activeTrack === 'SIM') onSim();
          else onNao();
        }
      }
    }
  };

  const handleHit = () => {
    if (lives > 1) {
      setLives(prev => prev - 1);
      // Reset position to bottom of current track
      setIndicatorPos({ x: activeTrack === 'SIM' ? 30 : 70, y: 90 });
    } else {
      setLives(0);
      setIsGameOver(true);
    }
  };

  return (
    <div 
      className={styles.container} 
      ref={containerRef}
      onMouseMove={(e) => handleMove(e.clientX, e.clientY)}
      onTouchMove={(e) => handleMove(e.touches[0].clientX, e.touches[0].clientY)}
    >
      <svg className={styles.svg} viewBox="0 0 100 100">
        {/* Track SIM */}
        <path 
          d={simPath} 
          className={`${styles.trackBase} ${styles.trackSim}`} 
          strokeWidth={SIM_WIDTH} 
        />
        <text x="30" y="95" className={styles.label}>SIM</text>
        
        {/* Track NÃO */}
        <path 
          d={naoPath} 
          className={`${styles.trackBase} ${styles.trackNao}`} 
          strokeWidth={NAO_WIDTH} 
        />
        <text x="70" y="95" className={styles.label}>NÃO</text>

        {/* Start/Finish lines */}
        <line x1="10" y1="10" x2="90" y2="10" stroke="rgba(0,0,0,0.1)" strokeDasharray="2" />
      </svg>

      <div 
        className={styles.indicator} 
        style={{ left: `${indicatorPos.x}%`, top: `${indicatorPos.y}%` }}
      />

      {isGameOver && (
        <div className={styles.popupOverlay}>
          <div className={styles.popup}>
            <h3>Você saiu do caminho!</h3>
            <p>Deseja continuar no caminho difícil?</p>
            <div className={styles.popupButtons}>
              <button 
                className={styles.btnSim} 
                onClick={onSim}
              >
                Desistir (SIM)
              </button>
              <button 
                className={styles.btnNao} 
                onClick={() => {
                  setLives(3);
                  setIsGameOver(false);
                  setIndicatorPos({ x: 70, y: 90 });
                }}
              >
                Tentar de novo (NÃO)
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
