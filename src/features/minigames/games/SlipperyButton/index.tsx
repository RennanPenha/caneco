import React, { useState, useRef, useCallback } from 'react';
import { MinigameProps } from '../../types';
import styles from './SlipperyButton.module.css';

export const SlipperyButton: React.FC<MinigameProps> = ({ onSim, onNao }) => {
  const [escapes, setEscapes] = useState(0);
  const [noPosition, setNoPosition] = useState({ x: 105, y: 0 });
  const gameAreaRef = useRef<HTMLDivElement>(null);
  
  // Ref-based locks for logic that shouldn't wait for re-renders
  const lastEscapeAt = useRef<number>(0);
  const isEscaping = useRef<boolean>(false);
  const hasEnteredRange = useRef<boolean>(false);

  const MAX_ESCAPES = 4;
  const DETECTION_RADIUS = 90; // Proximity trigger range
  const ESCAPE_COOLDOWN = 400; // ms between escapes

  const getScale = useCallback((count: number) => {
    // Reduces by 30% of current size after each escape (exponentially harder)
    // 1.0 -> 0.7 -> 0.49 -> 0.343 -> 0.24...
    const scale = Math.pow(0.7, count);
    return Math.max(0.2, scale); // Minimum scale floor to keep it clickable
  }, []);

  const triggerEscape = useCallback(() => {
    const now = Date.now();
    if (now - lastEscapeAt.current < ESCAPE_COOLDOWN) return;
    if (isEscaping.current) return;

    isEscaping.current = true;
    lastEscapeAt.current = now;

    setEscapes(prev => {
      const nextCount = prev + 1;
      
      if (gameAreaRef.current) {
        const rect = gameAreaRef.current.getBoundingClientRect();
        const safeMarginX = 40;
        const safeMarginY = 28;
        const buttonW = 170 * getScale(nextCount);
        const buttonH = 70 * getScale(nextCount);
        
        const maxX = (rect.width / 2) - safeMarginX - (buttonW / 2);
        const maxY = (rect.height / 2) - safeMarginY - (buttonH / 2);

        const simX = -115;
        const simY = 0;
        const protectW = (190 + 64) / 2;
        const protectH = (78 + 64) / 2;

        let nextX = 0;
        let nextY = 0;
        let attempts = 0;
        let valid = false;

        while (!valid && attempts < 30) {
          const potentialX = (Math.random() - 0.5) * 2 * maxX;
          const potentialY = (Math.random() - 0.5) * 2 * maxY;

          const inProtectedZone = 
            Math.abs(potentialX - simX) < (protectW + buttonW/2) && 
            Math.abs(potentialY - simY) < (protectH + buttonH/2);

          const displacement = Math.sqrt(
            Math.pow(potentialX - noPosition.x, 2) + 
            Math.pow(potentialY - noPosition.y, 2)
          );

          if (!inProtectedZone && displacement > 120) {
            valid = true;
            nextX = potentialX;
            nextY = potentialY;
          }
          attempts++;
        }
        
        setNoPosition({ x: nextX, y: nextY });
      }

      // Unlock after animation duration roughly
      setTimeout(() => {
        isEscaping.current = false;
      }, 300);

      return nextCount;
    });
  }, [getScale, noPosition]);

  const handleMouseMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (escapes >= MAX_ESCAPES) return;
    if (!gameAreaRef.current) return;

    const rect = gameAreaRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    // Cursor position relative to center
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;
    
    const cursorX = clientX - centerX;
    const cursorY = clientY - centerY;

    // Distance to NAO button center
    const dist = Math.sqrt(
      Math.pow(cursorX - noPosition.x, 2) + 
      Math.pow(cursorY - noPosition.y, 2)
    );

    if (dist < DETECTION_RADIUS) {
      if (!hasEnteredRange.current) {
        triggerEscape();
        hasEnteredRange.current = true;
      }
    } else {
      // User left the range, can trigger again later
      hasEnteredRange.current = false;
    }
  };

  return (
    <div 
      className={styles.gameArea} 
      ref={gameAreaRef}
      onMouseMove={handleMouseMove}
      onTouchMove={handleMouseMove}
    >
      <div className={styles.instructionText}>
        {escapes < MAX_ESCAPES 
          ? 'Tente pegar o NÃO...' 
          : 'Pegou! Agora você pode clicar.'
        }
      </div>

      <div className={styles.buttonWrapper}>
        <button 
          className={styles.btnSim}
          onClick={onSim}
          style={{ transform: 'translateX(-115px)' }}
          type="button"
        >
          Sim
        </button>

        <button 
          className={`${styles.btnNao} ${escapes >= MAX_ESCAPES ? styles.btnNaoCaught : ''}`}
          style={{ 
            transform: `translate(${noPosition.x}px, ${noPosition.y}px) rotate(5deg) scale(${getScale(escapes)})`,
            pointerEvents: escapes >= MAX_ESCAPES ? 'auto' : 'none' // Interaction only when caught
          }}
          onClick={escapes >= MAX_ESCAPES ? onNao : undefined}
          type="button"
        >
          Não
        </button>
      </div>
    </div>
  );
};
