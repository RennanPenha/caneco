import React, { useState, useRef, useCallback } from 'react';
import { MinigameProps } from '../../types';
import styles from './SlipperyButton.module.css';

export const SlipperyButton: React.FC<MinigameProps> = ({ onSim, onNao }) => {
  const [escapes, setEscapes] = useState(0);
  const [noPosition, setNoPosition] = useState({ x: 0, y: 0 });
  const gameAreaRef = useRef<HTMLDivElement>(null);
  
  const MAX_ESCAPES = 4;
  const DETECTION_RADIUS = 110; // px proximity trigger

  // Progressive scale: button shrinks as it escapes
  const getScale = () => {
    const scales = [1, 0.90, 0.85, 0.80, 0.70];
    return scales[Math.min(escapes, scales.length - 1)];
  };

  const handleEscape = useCallback(() => {
    if (escapes >= MAX_ESCAPES) return;

    if (gameAreaRef.current) {
      const rect = gameAreaRef.current.getBoundingClientRect();
      // Safe area margins: 32px lateral, 20px top/bottom
      const safeMarginX = 32;
      const safeMarginY = 20;
      const buttonW = 180;
      const buttonH = 76;
      
      const maxX = (rect.width / 2) - safeMarginX - (buttonW / 2);
      const maxY = (rect.height / 2) - safeMarginY - (buttonH / 2);
      
      // Ensure minimum displacement of 70px
      let newX, newY;
      do {
        newX = (Math.random() - 0.5) * 2 * maxX;
        newY = (Math.random() - 0.5) * 2 * maxY;
      } while (
        Math.abs(newX - noPosition.x) < 70 && 
        Math.abs(newY - noPosition.y) < 70
      );
      
      setNoPosition({ x: newX, y: newY });
      setEscapes(prev => prev + 1);
    }
  }, [escapes, noPosition]);

  const rotation = 4 + Math.random() * 3; // 4deg to 7deg

  return (
    <div className={styles.gameArea} ref={gameAreaRef}>
      {/* Instruction text */}
      <div className={styles.instructionText}>
        {escapes < MAX_ESCAPES 
          ? 'Tente pegar o NÃO...' 
          : 'Pegou! Agora você pode clicar.'
        }
      </div>

      {/* Buttons container */}
      <div className={styles.buttonWrapper}>
        {/* SIM Button - Static */}
        <button 
          className={styles.btnSim}
          onClick={onSim}
          type="button"
        >
          Sim
        </button>

        {/* NÃO Button - Slippery */}
        <button 
          className={`${styles.btnNao} ${escapes >= MAX_ESCAPES ? styles.btnNaoCaught : ''}`}
          style={{ 
            transform: `translate(${noPosition.x}px, ${noPosition.y}px) rotate(${rotation}deg) scale(${getScale()})`,
          }}
          onMouseEnter={handleEscape}
          onTouchStart={handleEscape}
          onClick={escapes >= MAX_ESCAPES ? onNao : undefined}
          type="button"
        >
          Não
        </button>
      </div>
    </div>
  );
};
