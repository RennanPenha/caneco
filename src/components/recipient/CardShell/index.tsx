import React from 'react';
import { Volume2, HelpCircle } from 'lucide-react';
import styles from './CardShell.module.css';

interface CardShellProps {
  question: string;
  minigameName: string;
  currentStep: number;
  totalSteps: number;
  lives?: number;
  children: React.ReactNode;
}

export const CardShell: React.FC<CardShellProps> = ({
  question,
  minigameName,
  currentStep,
  totalSteps,
  lives,
  children,
}) => {
  return (
    <div className={styles.cardShell}>
      <header className={styles.header}>
        <div className={styles.livesContainer}>
          {lives !== undefined && Array.from({ length: 3 }).map((_, i) => (
            <div 
              key={i} 
              className={`${styles.heart} ${i < lives ? styles.heartFull : styles.heartEmpty}`} 
            />
          ))}
        </div>
        <h1 className={styles.questionText}>{question}</h1>
        <button className={styles.iconButton} type="button">
          <Volume2 size={32} />
        </button>
      </header>

      {/* Divider Line */}
      <div className={styles.divider} />

      <main className={styles.contentArea}>
        {children}
      </main>

      <footer className={styles.footer}>
        <span className={styles.minigameLabel}>{minigameName}</span>
        
        <div className={styles.progressDots}>
          {Array.from({ length: totalSteps }).map((_, i) => (
            <div 
              key={i} 
              className={`${styles.dot} ${i < currentStep ? styles.dotActive : ''}`} 
            />
          ))}
        </div>

        <button className={styles.helpButton} type="button">
          <HelpCircle size={24} />
        </button>
      </footer>
    </div>
  );
};
