import React, { useState, useRef, useEffect, useCallback } from 'react';
import { MinigameProps } from '../../types';
import styles from './TargetShooting.module.css';

interface ArrowPos {
  x: number;
  y: number;
  rotation: number;
  visible: boolean;
  state: 'idle' | 'charging' | 'flying' | 'impacted';
}

export const TargetShooting: React.FC<MinigameProps> = ({ onSim, onNao }) => {
  const [round, setRound] = useState(0);
  const [isProcessing, setIsProcessing] = useState(false);
  const [charge, setCharge] = useState(0);
  const [isCharging, setIsCharging] = useState(false);
  const [arrow, setArrow] = useState<ArrowPos>({ x: 50, y: 85, rotation: 0, visible: true, state: 'idle' });
  const [impactPoint, setImpactPoint] = useState<Point | null>(null);
  
  const containerRef = useRef<HTMLDivElement>(null);
  const chargeInterval = useRef<number | null>(null);

  const ROUND_CONFIGS = [
    { noRadius: 0.70, label: 'Rodada 1' },
    { noRadius: 0.55, label: 'Rodada 2' },
    { noRadius: 0.40, label: 'Rodada 3' },
    { noRadius: 0.25, label: 'Rodada 4' },
    { noRadius: 0.12, label: 'Rodada 5' },
  ];

  const currentConfig = ROUND_CONFIGS[round];

  const startCharging = () => {
    if (isProcessing || arrow.state !== 'idle') return;
    setIsCharging(true);
    setArrow(prev => ({ ...prev, state: 'charging' }));
    
    chargeInterval.current = window.setInterval(() => {
      setCharge(prev => {
        if (prev >= 100) return 100;
        return prev + 2;
      });
    }, 20);
  };

  const releaseShot = useCallback(() => {
    if (!isCharging) return;
    if (chargeInterval.current) clearInterval(chargeInterval.current);
    setIsCharging(false);
    setIsProcessing(true);

    const finalCharge = charge;
    const finalRotation = arrow.rotation;

    // Trigger flight animation
    setArrow(prev => ({ ...prev, state: 'flying' }));

    // Calculate Impact after flight time
    setTimeout(() => {
      // Impact logic: 
      // Horizontal offset based on arrow rotation
      // Vertical accuracy based on charge (Sweet spot: 80-100)
      const horizontalOffset = Math.tan((finalRotation * Math.PI) / 180) * 45; 
      const precisionLoss = Math.abs(finalCharge - 90) / 10; // Ideally 90% charge
      
      const impactX = 50 + horizontalOffset;
      const impactY = 40 + precisionLoss; // 40 is target center Y

      resolveImpact(impactX, impactY);
    }, 600);
  }, [isCharging, charge, arrow.rotation]);

  const resolveImpact = (ix: number, iy: number) => {
    setImpactPoint({ x: ix, y: iy });
    setArrow(prev => ({ ...prev, x: ix, y: iy, state: 'impacted' }));

    // Distance to target center (50, 40)
    const dx = ix - 50;
    const dy = iy - 40;
    const distance = Math.sqrt(dx * dx + dy * dy);

    const totalRadius = 25; // Target size in %
    const noRadius = currentConfig.noRadius * totalRadius;

    let hit: 'SIM' | 'NÃO' | 'MISS' = 'MISS';
    if (distance <= noRadius) hit = 'NÃO';
    else if (distance <= totalRadius) hit = 'SIM';

    if (hit === 'SIM' || hit === 'MISS') {
      setTimeout(() => onSim(), 1000);
    } else {
      if (round < ROUND_CONFIGS.length - 1) {
        setTimeout(() => {
          setRound(prev => prev + 1);
          setArrow({ x: 50, y: 85, rotation: 0, visible: true, state: 'idle' });
          setCharge(0);
          setImpactPoint(null);
          setIsProcessing(false);
        }, 1200);
      } else {
        setTimeout(() => onNao(), 1000);
      }
    }
  };

  const handleMouseMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (isProcessing || arrow.state === 'flying') return;
    
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;

    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const x = ((clientX - rect.left) / rect.width) * 100;
    
    // Calculate angle from bow (50, 85) to cursor
    const dx = x - 50;
    const dy = -60; // Fixed vertical height for angle calculation
    const angle = (Math.atan2(dx, -dy) * 180) / Math.PI;

    setArrow(prev => ({ ...prev, rotation: Math.max(-30, Math.min(30, angle)) }));
  };

  return (
    <div 
      className={styles.container}
      onMouseMove={handleMouseMove}
      onTouchMove={handleMouseMove}
      onMouseDown={startCharging}
      onTouchStart={startCharging}
      onMouseUp={releaseShot}
      onTouchEnd={releaseShot}
      onMouseLeave={releaseShot}
    >
      <div className={styles.header}>
        <div className={styles.progress}>
          {ROUND_CONFIGS.map((_, i) => (
            <div key={i} className={`${styles.dot} ${i <= round ? styles.dotActive : ''}`} />
          ))}
          <span className={styles.roundLabel}>{currentConfig.label}</span>
        </div>
      </div>

      <div className={styles.stage} ref={containerRef}>
        {/* The Target */}
        <div className={styles.targetMain}>
          <div className={styles.targetSIM}>
            <div 
                className={styles.targetNAO} 
                style={{ transform: `scale(${currentConfig.noRadius})` }}
            >
                <span className={styles.labelInt}>NÃO</span>
            </div>
            {currentConfig.noRadius < 0.6 && <span className={styles.labelExt}>SIM</span>}
          </div>
        </div>

        {/* The Bow (Bottom) */}
        {!isProcessing && (
            <div className={styles.bowContainer} style={{ transform: `translateX(-50%) rotate(${arrow.rotation}deg)` }}>
                <div className={`${styles.bow} ${isCharging ? styles.bowDrawn : ''}`} />
            </div>
        )}

        {/* Charge Meter */}
        {isCharging && (
            <div className={styles.powerBarContainer}>
                <div className={styles.powerBarFill} style={{ height: `${charge}%` }} />
            </div>
        )}

        {/* The Arrow */}
        {arrow.visible && (
            <div 
                className={`${styles.arrow} ${styles[arrow.state]}`}
                style={{ 
                    left: `${arrow.x}%`, 
                    top: `${arrow.y}%`, 
                    transform: `translate(-50%, -50%) rotate(${arrow.rotation}deg) scale(${arrow.state === 'flying' ? 0.5 : 1})`
                }}
            />
        )}
      </div>

      <div className={styles.footer}>
        Segure para carregar e solte para <span className={styles.highlight}>atirar no centro</span>
      </div>
    </div>
  );
};

interface Point { x: number; y: number; }
