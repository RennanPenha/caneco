import React, { useState, useRef, useEffect } from 'react';
import { MinigameProps } from '../../types';
import styles from './SlipperyButton.module.css';

export const SlipperyButton: React.FC<MinigameProps> = ({ onSim, onNao }) => {
  const [escapes, setEscapes] = useState(0);
  const [noPosition, setNoPosition] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);
  
  const MAX_ESCAPES = 3;

  const handleEscape = () => {
    if (escapes >= MAX_ESCAPES) return;

    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      const padding = 80; // Larger padding to ensure button fully fits
      
      // Calculate max allowed distances from center (0,0)
      const maxX = (rect.width / 2) - padding;
      const maxY = (rect.height / 2) - padding;

      const newX = (Math.random() - 0.5) * 2 * maxX;
      const newY = (Math.random() - 0.5) * 2 * maxY;
      
      setNoPosition({ x: newX, y: newY });
      setEscapes(prev => prev + 1);
    }
  };

  return (
    <div className={styles.gameArea} ref={containerRef}>
      <div className={styles.hintContainer}>
        {escapes < MAX_ESCAPES && (
          <div className={styles.hint}>Tente pegar o NÃO...</div>
        )}
        {escapes >= MAX_ESCAPES && (
          <div className={styles.hintSuccess}>Pegou! Agora você pode clicar.</div>
        )}
      </div>

      <div className={styles.buttonWrapper}>
        {/* SIM Button - Static */}
        <button 
          className={styles.btnSim}
          onClick={onSim}
          type="button"
        >
          SIM
        </button>

        {/* NÃO Button - Slippery */}
        <button 
          className={styles.btnNao}
          style={{ transform: `translate(${noPosition.x}px, ${noPosition.y}px) rotate(5deg)` }}
          onMouseEnter={handleEscape}
          onTouchStart={handleEscape}
          onClick={escapes >= MAX_ESCAPES ? onNao : undefined}
          type="button"
        >
          NÃO
        </button>
      </div>
    </div>
  );
};
