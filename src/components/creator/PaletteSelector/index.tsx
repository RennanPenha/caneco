import React from 'react';
import { ATOMO_THEMES } from '../../../styles/themes';
import styles from './PaletteSelector.module.css';

interface PaletteSelectorProps {
  selectedId: string;
  onSelect: (id: string) => void;
}

export const PaletteSelector: React.FC<PaletteSelectorProps> = ({ selectedId, onSelect }) => {
  return (
    <div className={styles.container}>
      {ATOMO_THEMES.map((p) => (
        <button
          key={p.id}
          className={`${styles.paletteBtn} ${selectedId === p.id ? styles.selected : ''}`}
          onClick={() => onSelect(p.id)}
          type="button"
        >
          <div className={styles.preview} style={{ background: p.background }} />
          <span className={styles.name}>{p.name}</span>
        </button>
      ))}
    </div>
  );
};
