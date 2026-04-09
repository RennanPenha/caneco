import React, { useState, useEffect, useCallback, useRef } from 'react';
import { MinigameProps } from '../../types';
import styles from './FindTheNo.module.css';

type ContentType = 'SIM' | 'NÃO';
type GameState = 'waiting' | 'preview' | 'covering' | 'pre-shuffle' | 'shuffling' | 'awaitingSelection' | 'revealingChoice' | 'roundResult' | 'matchResult';

const ROUNDS_CONFIG = [
  { swaps: 8, speed: 450, pause: 50 },  // R1: Double baseline
  { swaps: 16, speed: 320, pause: 30 }, // R2: High speed
  { swaps: 28, speed: 220, pause: 15 }, // R3: Turbo
  { swaps: 44, speed: 150, pause: 5 },  // R4: Hyper
  { swaps: 64, speed: 110, pause: 2 },  // R5: God Mode
];

const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const FindTheNo: React.FC<MinigameProps> = ({ onSim, onNao }) => {
  const [round, setRound] = useState(0);
  const [score, setScore] = useState(0); 
  const [gameState, setGameState] = useState<GameState>('waiting');
  
  const [positions, setPositions] = useState([0, 1, 2]); 
  const [contents, setContents] = useState<ContentType[]>(['NÃO', 'NÃO', 'SIM']);
  const [selection, setSelection] = useState<number | null>(null);
  
  const [activeSwap, setActiveSwap] = useState<{ a: number, b: number } | null>(null);

  const isMountedRef = useRef(true);
  const isTransitioningRef = useRef(false);

  useEffect(() => {
    isMountedRef.current = true;
    return () => { isMountedRef.current = false; };
  }, []);

  const initRound = useCallback(async () => {
    if (!isMountedRef.current || isTransitioningRef.current) return;
    isTransitioningRef.current = true;

    const newContents: ContentType[] = ['NÃO', 'NÃO', 'SIM'];
    newContents.sort(() => Math.random() - 0.5);
    setContents(newContents);
    setPositions([0, 1, 2]);
    setSelection(null);
    setActiveSwap(null);

    setGameState('preview');
    await sleep(1500);

    if (!isMountedRef.current) return;
    setGameState('covering');
    await sleep(400); 

    if (!isMountedRef.current) return;
    setGameState('pre-shuffle');
    await sleep(250);

    setGameState('shuffling');
    await executeShuffle();

    if (!isMountedRef.current) return;
    await sleep(200);
    setGameState('awaitingSelection');
    isTransitioningRef.current = false;
  }, [round]);

  const executeShuffle = async () => {
    const config = ROUNDS_CONFIG[round];
    let cupsOrder = [0, 1, 2]; 

    for (let s = 0; s < config.swaps; s++) {
      if (!isMountedRef.current) return;

      let slotA = Math.floor(Math.random() * 3);
      let slotB = Math.floor(Math.random() * 3);
      while (slotA === slotB) slotB = Math.floor(Math.random() * 3);

      const cupA = cupsOrder[slotA];
      const cupB = cupsOrder[slotB];

      setActiveSwap({ a: cupA, b: cupB });

      setPositions(prev => {
        const next = [...prev];
        next[cupA] = slotB;
        next[cupB] = slotA;
        return next;
      });

      const temp = cupsOrder[slotA];
      cupsOrder[slotA] = cupsOrder[slotB];
      cupsOrder[slotB] = temp;

      await sleep(config.speed);
      
      setActiveSwap(null);
      await sleep(config.pause);
    }
  };

  const handleStart = () => {
    setRound(0);
    setScore(0);
    initRound();
  };

  const handlePick = async (slotIndex: number) => {
    if (gameState !== 'awaitingSelection' || isTransitioningRef.current) return;
    isTransitioningRef.current = true;

    const cupIndex = positions.indexOf(slotIndex);
    setSelection(cupIndex);
    setGameState('revealingChoice');

    const isMatchWinner = contents[cupIndex] === 'NÃO';
    const newScore = isMatchWinner ? score + 1 : score;

    await sleep(1000);
    if (!isMountedRef.current) return;
    setGameState('roundResult');
    if (isMatchWinner) setScore(newScore);

    const hits = newScore;
    const misses = (round + 1) - newScore;

    await sleep(1800);
    if (!isMountedRef.current) return;

    if (hits >= 3) {
      onNao();
      setGameState('matchResult');
      isTransitioningRef.current = false;
    } else if (misses >= 3) {
      onSim();
      setGameState('matchResult');
      isTransitioningRef.current = false;
    } else if (round < 4) {
      setRound(r => r + 1);
      isTransitioningRef.current = false;
      initRound(); 
    } else {
      if (hits >= 3) onNao(); else onSim();
      setGameState('matchResult');
      isTransitioningRef.current = false;
    }
  };

  return (
    <div className={`${styles.container} ${gameState === 'shuffling' ? styles.noPointer : ''}`}>
      {gameState === 'waiting' && (
        <div className={styles.overlay}>
          <h3>Encontre o NÃO</h3>
          <p>Acompanhe o copo com o <strong>NÃO</strong>.<br/>Acerte pelo menos 3 vezes!</p>
          <button onClick={handleStart} className={styles.startBtn}>INICIAR</button>
        </div>
      )}

      <div className={styles.stats}>
        <div className={styles.roundInfo}>REGRA: ACERTE 3 DE 5</div>
        <div className={styles.scoreTally}>
          {Array.from({ length: 5 }).map((_, i) => (
            <div 
              key={i} 
              className={`${styles.scoreDot} ${i < (round + (gameState === 'roundResult' || gameState === 'revealingChoice' ? 0 : 0)) ? (score > i ? styles.dotFilled : styles.dotEmpty) : styles.dotInactive}`} 
            />
          ))}
          <span className={styles.scoreText}>{score}/3</span>
        </div>
      </div>

      <div className={styles.table}>
        {[0, 1, 2].map((cupIndex) => {
          const currentSlot = positions[cupIndex];
          const isLifted = gameState === 'preview' || (gameState === 'revealingChoice' && selection === cupIndex) || gameState === 'roundResult' || gameState === 'matchResult';
          const isUnder = gameState === 'covering' || gameState === 'pre-shuffle' || gameState === 'shuffling' || gameState === 'awaitingSelection';
          
          const isSwapping = activeSwap?.a === cupIndex || activeSwap?.b === cupIndex;
          const isOver = activeSwap?.a === cupIndex; 

          return (
            <div 
              key={cupIndex}
              className={`${styles.cupWrapper} ${isSwapping ? (isOver ? styles.swapOver : styles.swapUnder) : ''}`}
              style={{ 
                left: `${currentSlot * 33.3}%`,
                zIndex: isSwapping ? (isOver ? 50 : 40) : 30,
                ['--shuffle-speed' as any]: `${ROUNDS_CONFIG[round].speed}ms`
              }}
            >
              <div 
                className={`${styles.cup} ${isLifted ? styles.cupLifted : ''} ${isUnder ? styles.cupClosed : ''} ${gameState === 'pre-shuffle' ? styles.cupAnticipate : ''}`}
                onClick={() => handlePick(currentSlot)}
              >
                <div className={styles.cupBody} />
                <div className={styles.cupShadow} />
              </div>
              
              <div className={styles.itemContainer}>
                <div className={`${styles.itemBadge} ${contents[cupIndex] === 'SIM' ? styles.badgeSim : styles.badgeNao}`}>
                  {contents[cupIndex]}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className={styles.statusFooter}>
        <div className={styles.currentRound}>RODADA {round + 1}</div>
        <div className={styles.message}>
          {gameState === 'preview' && "MEMORIZE O NÃO"}
          {gameState === 'shuffling' && "PRESTE ATENÇÃO..."}
          {gameState === 'awaitingSelection' && "QUAL É O COPO?"}
          {gameState === 'roundResult' && (contents[selection!] === 'NÃO' ? "ACERTOU!" : "ERROU!")}
        </div>
      </div>
    </div>
  );
};
