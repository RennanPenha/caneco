import React from 'react';
import styles from './Outcome.module.css';

interface OutcomeProps {
  config: {
    question: string;
    giphyId: string;
    recipientName: string;
  };
}

export const LossView: React.FC<OutcomeProps> = ({ config }) => {
  return (
    <div className={styles.container}>
      <div className={styles.cardHeader}>
        <span className={styles.badgeNeg}>OPS...</span>
      </div>
      
      <div className={styles.messageGroup}>
        <h1 className={styles.titleNeg}>ELA É DIFÍCIL! 😅</h1>
        <p className={styles.subtitle}>
          {config.recipientName || 'Essa pessoa'} insistiu no NÃO até o fim.
        </p>
        <div className={styles.quote}>"{config.question}"</div>
      </div>

      <div className={styles.gifContainer}>
        {/* Fallback for loss gif or just use the same with a different mood if we had specific data */}
        {config.giphyId && <img src={config.giphyId} alt="Sadness" className={styles.gif} style={{ filter: 'grayscale(1)' }} />}
      </div>

      <p className={styles.footer}>Caneco — Tentamos de tudo, mas não deu.</p>
    </div>
  );
};
