import React, { useState, useEffect, useCallback } from 'react';
import { MinigameProps } from '../../types';
import styles from './FindTheNo.module.css';

type ContentType = 'SIM' | 'NÃO';
type GameState = 'PREVIEW' | 'SHUFFLING' | 'WAITING' | 'REVEAL' | 'FINISHED';

const ROUNDS_CONFIG = [
  { label: 'Muito Baixa', swaps: 3, speed: 600 },
  { label: 'Baixa', swaps: 5, speed: 500 },
  { label: 'Média', swaps: 7, speed: 400 },
  { label: 'Rápida', swaps: 9, speed: 300 },
  { label: 'Super Rápida', swaps: 12, speed: 200 },
];

export const FindTheNo: React.FC<MinigameProps> = ({ onSim, onNao }) => {
  const [round, setRound] = useState(0);
  const [score, setScore] = useState(0); // Number of times NO was found
  const [gameState, setGameState] = useState<GameState>('PREVIEW');
  const [positions, setPositions] = useState([0, 1, 2]); // Cup indices 0,1,2 at slot 0,1,2
  const [contents, setContents] = useState<ContentType[]>(['NÃO', 'SIM', 'NÃO']);
  const [selection, setSelection] = useState<number | null>(null);

  // Initialize round: Randomize contents (2 NO, 1 YES)
  const initRound = useCallback(() => {
    const newContents: ContentType[] = ['NÃO', 'NÃO', 'SIM'];
    newContents.sort(() => Math.random() - 0.5);
    setContents(newContents);
    setPositions([0, 1, 2]);
    setSelection(null);
    setGameState('PREVIEW');

    // After 2.5s of preview, close and shuffle
    setTimeout(() => {
      setGameState('SHUFFLING');
    }, 2500);
  }, []);

  useEffect(() => {
    if (round === 0 && gameState === 'PREVIEW') {
      initRound();
    }
  }, [round, gameState, initRound]);

  // Handle Shuffling
  useEffect(() => {
    if (gameState !== 'SHUFFLING') return;

    let currentSwaps = 0;
    const config = ROUNDS_CONFIG[round];
    
    const interval = setInterval(() => {
      setPositions(prev => {
        const next = [...prev];
        // Pick two random distinct indices to swap
        let i = Math.floor(Math.random() * 3);
        let j = Math.floor(Math.random() * 3);
        while (i === j) j = Math.floor(Math.random() * 3);
        
        [next[i], next[j]] = [next[j], next[i]];
        return next;
      });

      currentSwaps++;
      if (currentSwaps >= config.swaps) {
        clearInterval(interval);
        setTimeout(() => setGameState('WAITING'), config.speed);
      }
    }, config.speed);

    return () => clearInterval(interval);
  }, [gameState, round]);

  const handlePick = (slotIndex: number) => {
    if (gameState !== 'WAITING') return;

    const cupIndex = positions[slotIndex];
    const result = contents[cupIndex];
    
    setSelection(slotIndex);
    setGameState('REVEAL');

    if (result === 'NÃO') {
      setScore(s => s + 1);
    }

    // Move to next round or finish
    setTimeout(() => {
      if (round < 4) {
        setRound(r => r + 1);
        setGameState('PREVIEW'); // This triggers initRound via useEffect if modified or just call it
        initRound();
      } else {
        setGameState('FINISHED');
      }
    }, 2000);
  };

  useEffect(() => {
    if (gameState === 'FINISHED') {
      // Majority of 5 rounds means 3 or more successes (NÃO found)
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
              className={`${styles.scoreDot} ${i < round ? (contents[positions[i]] === 'NÃO' ? styles.dotWin : styles.dotFail) : ''}`} 
              /* Note: Simplified score dots logic for placeholder */
            />
          ))}
          <span>Acertos: {score}</span>
        </div>
      </div>

      <div className={styles.table}>
        {[0, 1, 2].map((slotIndex) => {
          const cupIndex = positions[slotIndex];
          const isSelected = selection === slotIndex;
          
          return (
            <div 
              key={cupIndex}
              className={styles.slot}
              style={{ left: `${slotIndex * 33.3}%` }}
              onClick={() => handlePick(slotIndex)}
            >
              <div className={`${styles.cup} ${gameState === 'REVEAL' || gameState === 'PREVIEW' ? styles.lifted : ''}`}>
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
        {gameState === 'PREVIEW' && "Memorize onde estão os NÃOS!"}
        {gameState === 'SHUFFLING' && "De olho nos copos..."}
        {gameState === 'WAITING' && "Onde está o NÃO?"}
        {gameState === 'REVEAL' && (contents[positions[selection!]] === 'NÃO' ? "Boa! +1 NÃO" : "Ops! Achou um SIM")}
      </div>
    </div>
  );
};
