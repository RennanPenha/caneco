import React, { useState, useEffect, useCallback } from 'react';
import { MinigameProps } from '../../types';
import styles from './SlidePuzzle.module.css';

interface SubPuzzleProps {
  rows: number;
  cols: number;
  image: string;
  label: string;
  onComplete: () => void;
  difficulty: number;
}

const SubPuzzle: React.FC<SubPuzzleProps> = ({ rows, cols, image, label, onComplete, difficulty }) => {
  const [tiles, setTiles] = useState<number[]>([]);
  const [isResolved, setIsResolved] = useState(false);
  const totalTiles = rows * cols;

  const initGame = useCallback(() => {
    const target = Array.from({ length: totalTiles }, (_, i) => (i + 1) % totalTiles);
    let shuffled = [...target];
    let emptyIdx = shuffled.indexOf(0);

    // Shuffle by picking random adjacent moves
    for (let i = 0; i < difficulty; i++) {
      const neighbors = [];
      const r = Math.floor(emptyIdx / cols);
      const c = emptyIdx % cols;

      if (r > 0) neighbors.push(emptyIdx - cols);
      if (r < rows - 1) neighbors.push(emptyIdx + cols);
      if (c > 0) neighbors.push(emptyIdx - 1);
      if (c < cols - 1) neighbors.push(emptyIdx + 1);

      const move = neighbors[Math.floor(Math.random() * neighbors.length)];
      [shuffled[emptyIdx], shuffled[move]] = [shuffled[move], shuffled[emptyIdx]];
      emptyIdx = move;
    }
    setTiles(shuffled);
  }, [rows, cols, totalTiles, difficulty]);

  useEffect(() => {
    initGame();
  }, [initGame]);

  const moveTile = (index: number) => {
    if (isResolved) return;

    const emptyIndex = tiles.indexOf(0);
    const r = Math.floor(index / cols);
    const c = index % cols;
    const emptyR = Math.floor(emptyIndex / cols);
    const emptyC = emptyIndex % cols;

    if (Math.abs(r - emptyR) + Math.abs(c - emptyC) === 1) {
      const newTiles = [...tiles];
      [newTiles[index], newTiles[emptyIndex]] = [newTiles[emptyIndex], newTiles[index]];
      setTiles(newTiles);

      const targetStr = Array.from({ length: totalTiles }, (_, i) => (i + 1) % totalTiles).join(',');
      if (newTiles.join(',') === targetStr) {
        setIsResolved(true);
        setTimeout(onComplete, 1000);
      }
    }
  };

  return (
    <div className={`${styles.puzzleBox} ${isResolved ? styles.resolved : ''}`}>
      <div className={styles.puzzleLabel}>{label}</div>
      <div 
        className={styles.grid}
        style={{ 
          gridTemplateColumns: `repeat(${cols}, 1fr)`,
          width: cols * 100 + (cols - 1) * 8 + 16,
          height: rows * 100 + (rows - 1) * 8 + 16
        }}
      >
        {tiles.map((tile, index) => {
          if (tile === 0) return <div key={index} className={styles.empty} />;
          
          const originalIdx = tile - 1;
          const originalR = Math.floor(originalIdx / cols);
          const originalC = originalIdx % cols;
          
          const bgPosX = cols > 1 ? (originalC / (cols - 1)) * 100 : 0;
          const bgPosY = rows > 1 ? (originalR / (rows - 1)) * 100 : 0;

          // Multi-layer background to combine the word art with the premium CSS gradient
          const bgImage = `url("${image}")`;

          return (
            <div 
              key={index} 
              className={`
                ${styles.tile} 
                ${label === 'SIM' ? styles.tileSim : styles.tileNao}
              `}
              style={{
                width: 100,
                height: 100,
                backgroundImage: bgImage, // The gradient is handled by CSS background-image but this might overwrite it.
                // To be safe, we can manually combine if needed, 
                // but let's see if the CSS before/after covers it.
                backgroundPosition: `${bgPosX}% ${bgPosY}%`,
                ['--bg-size' as any]: `${cols * 100}% ${rows * 100}%`
              }}
              onClick={() => moveTile(index)}
            >
              <div className={styles.tileNumber}>{tile}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export const SlidePuzzle: React.FC<MinigameProps> = ({ onSim, onNao }) => {
  const [isPlaying, setIsPlaying] = useState(false);

  const SIM_IMAGE = 'file:///C:/Users/Renan/.gemini/antigravity/brain/6ea21651-93d3-4b84-9893-e9fd21c22b36/puzzle_sim_bg_1775694939534.png';
  const NAO_IMAGE = 'file:///C:/Users/Renan/.gemini/antigravity/brain/6ea21651-93d3-4b84-9893-e9fd21c22b36/puzzle_nao_bg_1775694958420.png';

  return (
    <div className={styles.container}>
      {!isPlaying && (
        <div className={styles.overlay}>
          <h3>Escolha sua Rota</h3>
          <p>Você pode resolver o quebra-cabeça <strong>SIM</strong> (fácil)<br/>ou o <strong>NÃO</strong> (difícil).</p>
          <button onClick={() => setIsPlaying(true)} className={styles.startBtn}>JOGAR</button>
        </div>
      )}

      <div className={styles.dualStage}>
        <SubPuzzle 
          label="SIM"
          rows={2} cols={3}
          image={SIM_IMAGE}
          difficulty={12}
          onComplete={onSim}
        />
        
        <div className={styles.divider} />

        <SubPuzzle 
          label="NÃO"
          rows={3} cols={3}
          image={NAO_IMAGE}
          difficulty={45}
          onComplete={onNao}
        />
      </div>

      <div className={styles.footer}>
        <p>Complete qualquer puzzle para avançar</p>
      </div>
    </div>
  );
};
