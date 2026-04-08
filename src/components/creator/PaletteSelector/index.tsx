import React from 'react';
import styles from './PaletteSelector.module.css';

const PALETTES = [
  { id: 'romance', name: 'Romântico', bg: 'linear-gradient(135deg, #FF758C 0%, #FF7EB3 100%)' },
  { id: 'dark', name: 'Noite', bg: 'linear-gradient(135deg, #232526 0%, #414345 100%)' },
  { id: 'neon', name: 'Neon', bg: 'linear-gradient(135deg, #614385 0%, #516395 100%)' },
  { id: 'luxury', name: 'Ouro', bg: 'linear-gradient(135deg, #1f1c2c 0%, #928dab 100%)' },
];

interface PaletteSelectorProps {
  selectedId: string;
  onSelect: (id: string) => void;
}

export const PaletteSelector: React.FC<PaletteSelectorProps> = ({ selectedId, onSelect }) => {
  return (
    <div className={styles.container}>
      {PALETTES.map((p) => (
        <button
          key={p.id}
          className={`${styles.paletteBtn} ${selectedId === p.id ? styles.selected : ''}`}
          onClick={() => onSelect(p.id)}
          title={p.name}
        >
          <div className={styles.preview} style={{ background: p.bg }} />
          <span className={styles.name}>{p.name}</span>
        </button>
      ))}
    </div>
  );
};
