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
  
  // Track Widths
  const SIM_WIDTH = 40;
  const NAO_WIDTH = 12;

  // Unified Geometry for NO track
  const getNoTrackX = (y: number) => {
    // 70 is base X, + sin wave
    // We want it to be sinuous
    return 70 + (Math.sin(y / 10) * 8);
  };

  const generateNaoPath = () => {
    let d = "M 70 90";
    for (let y = 89; y >= 10; y -= 2) {
      d += ` L ${getNoTrackX(y)} ${y}`;
    }
    return d;
  };

  const naoPath = generateNaoPath();

  useEffect(() => {
    if (onLifeChange) onLifeChange(lives);
  }, [lives, onLifeChange]);

  const isHittingRef = useRef(false);

  const checkCollision = (point: Point, track: 'SIM' | 'NÃO') => {
    if (track === 'SIM') {
      const dist = Math.abs(point.x - 30);
      return dist > (SIM_WIDTH / 2);
    } else {
      const curveX = getNoTrackX(point.y);
      const dist = Math.abs(point.x - curveX);
      return dist > (NAO_WIDTH / 2);
    }
  };

  const handleMove = (clientX: number, clientY: number) => {
    if (isGameOver || !containerRef.current || isHittingRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * 100;
    const y = ((clientY - rect.top) / rect.height) * 100;
    const newPos = { x, y };

    if (!activeTrack && y < 85) {
      if (x < 50) setActiveTrack('SIM');
      else setActiveTrack('NÃO');
    }

    if (activeTrack) {
      if (checkCollision(newPos, activeTrack)) {
        handleHit();
      } else {
        setIndicatorPos(newPos);
        if (newPos.y < 12) {
          if (activeTrack === 'SIM') onSim();
          else onNao();
        }
      }
    }
  };

  const handleHit = () => {
    if (isHittingRef.current) return;
    isHittingRef.current = true;

    if (lives > 1) {
      setLives(prev => prev - 1);
      setIndicatorPos({ x: activeTrack === 'SIM' ? 30 : getNoTrackX(90), y: 90 });
      
      // Invulnerability / Cooldown
      setTimeout(() => {
        isHittingRef.current = false;
      }, 500);
    } else {
      setLives(0);
      setIsGameOver(true);
      isHittingRef.current = false;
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
            <h3>Desafio Final!</h3>
            <p>Você perdeu as 3 vidas. Deseja aceitar o SIM ou insistir no desafio?</p>
            <div className={styles.popupButtons}>
              <button 
                className={styles.btnSim} 
                onClick={onSim}
              >
                Aceitar SIM
              </button>
              <button 
                className={styles.btnNao} 
                onClick={onNao}
              >
                Insistir no NÃO
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
