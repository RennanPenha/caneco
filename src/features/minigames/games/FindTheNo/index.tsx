import React, { useState, useEffect, useCallback } from 'react';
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

  // Initialize round
  const initRound = useCallback(() => {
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
    if (round === 0 && gameState === 'preview') {
      initRound();
    }
  }, [round, gameState, initRound]);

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

    setTimeout(() => {
      setGameState('roundResult');
      if (contents[cupIndex] === 'NÃO') {
        setScore(s => s + 1);
      }
      
      setTimeout(() => {
        if (round < 4) {
          setRound(r => r + 1);
          initRound();
        } else {
          setGameState('matchResult');
        }
      }, 1500);
    }, 1000);
  };

  useEffect(() => {
    if (gameState === 'matchResult') {
      if (score >= 3) {
        onNao();
      } else {
        onSim();
      }
    }
  }, [gameState, score, onSim, onNao]);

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
