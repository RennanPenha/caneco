import React, { useState, useEffect, useCallback, useRef } from 'react';
import { MinigameProps } from '../../types';
import styles from './FindTheNo.module.css';

type ContentType = 'SIM' | 'NÃO';
type GameState = 'preview' | 'covering' | 'shuffling' | 'awaitingSelection' | 'revealingChoice' | 'roundResult' | 'matchResult';

const ROUNDS_CONFIG = [
  { label: 'Muito Baixa', swaps: 3, speed: 600 },
  { label: 'Baixa', swaps: 5, speed: 500 },
  { label: 'Média', swaps: 7, speed: 400 },
  { label: 'Rápida', swaps: 9, speed: 300 },
  { label: 'Super Rápida', swaps: 12, speed: 200 },
];

export const FindTheNo: React.FC<MinigameProps> = ({ onSim, onNao }) => {
  const [round, setRound] = useState(0);
  const [score, setScore] = useState(0); // Times NO found
  const [gameState, setGameState] = useState<GameState>('preview');
  const [positions, setPositions] = useState([0, 1, 2]); // Mapping of slots [0,1,2] to cup indices
  const [contents, setContents] = useState<ContentType[]>(['NÃO', 'NÃO', 'SIM']);
  const [selection, setSelection] = useState<number | null>(null);
  
  const initializedRef = useRef(false);

  // Initialize round
  const initRound = useCallback((currentRound: number) => {
    const newContents: ContentType[] = ['NÃO', 'NÃO', 'SIM'];
    newContents.sort(() => Math.random() - 0.5);
    setContents(newContents);
    setPositions([0, 1, 2]);
    setSelection(null);
    setGameState('preview');

    setTimeout(() => {
      setGameState('covering');
      setTimeout(() => setGameState('shuffling'), 1000);
    }, 2000);
  }, []);

  useEffect(() => {
    if (!initializedRef.current) {
      initializedRef.current = true;
      initRound(0);
    }
  }, [initRound]);

  // Shuffling logic
  useEffect(() => {
    if (gameState !== 'shuffling') return;

    let currentSwaps = 0;
    const config = ROUNDS_CONFIG[round];
    
    const interval = setInterval(() => {
      setPositions(prev => {
        const next = [...prev];
        let i = Math.floor(Math.random() * 3);
        let j = Math.floor(Math.random() * 3);
        while (i === j) j = Math.floor(Math.random() * 3);
        [next[i], next[j]] = [next[j], next[i]];
        return next;
      });

      currentSwaps++;
      if (currentSwaps >= config.swaps) {
        clearInterval(interval);
        setTimeout(() => setGameState('awaitingSelection'), config.speed);
      }
    }, config.speed);

    return () => clearInterval(interval);
  }, [gameState, round]);
  
  const handlePick = (slotIndex: number) => {
    if (gameState !== 'awaitingSelection') return;

    const cupIndex = positions[slotIndex];
    setSelection(slotIndex);
    setGameState('revealingChoice');

    const isMatchWinner = contents[cupIndex] === 'NÃO';
    const newScore = isMatchWinner ? score + 1 : score;

    setTimeout(() => {
      setGameState('roundResult');
      if (isMatchWinner) {
        setScore(newScore);
      }
      
      setTimeout(() => {
        if (round < 4) {
          setRound(r => r + 1);
          initRound(round + 1);
        } else {
          // Explicitly decide based on the accumulated score including this round
          if (newScore >= 3) {
            onNao();
          } else {
            onSim();
          }
          setGameState('matchResult');
        }
      }, 1500);
    }, 1000);
  };

  return (
    <div className={styles.container}>
      <div className={styles.stats}>
        <span>Rodada {round + 1}/5</span>
        <div className={styles.scoreTally}>
          {Array.from({ length: 5 }).map((_, i) => (
            <div 
              key={i} 
              className={`${styles.scoreDot} ${i < round ? styles.dotFilled : ''}`} 
            />
          ))}
          <span>Acertos: {score}</span>
        </div>
      </div>

      <div className={styles.table}>
        {[0, 1, 2].map((slotIndex) => {
          const cupIndex = positions[slotIndex];
          const isLifted = gameState === 'preview' || gameState === 'revealingChoice' || gameState === 'roundResult' || gameState === 'matchResult';
          
          return (
            <div 
              key={cupIndex}
              className={styles.slot}
              style={{ left: `${slotIndex * 33.3}%` }}
              onClick={() => handlePick(slotIndex)}
            >
              <div className={`${styles.cup} ${isLifted ? styles.lifted : ''}`}>
                <div className={styles.cupBody} />
              </div>
              
              <div className={styles.content}>
                <span className={contents[cupIndex] === 'SIM' ? styles.textSim : styles.textNao}>
                  {contents[cupIndex]}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      <div className={styles.statusMessage}>
        {gameState === 'preview' && "Lembre-se das posições!"}
        {gameState === 'covering' && "Acompanhe os copos..."}
        {gameState === 'shuffling' && "Embaralhando..."}
        {gameState === 'awaitingSelection' && "Onde está o NÃO?"}
        {gameState === 'roundResult' && (contents[positions[selection!]] === 'NÃO' ? "Acertou! +1 NÃO" : "Errou! Achou um SIM")}
      </div>
    </div>
  );
};
