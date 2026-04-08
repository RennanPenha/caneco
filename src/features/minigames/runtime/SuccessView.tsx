import React from 'react';
import styles from './Outcome.module.css';

interface OutcomeProps {
  config: {
    question: string;
    giphyId: string;
    recipientName: string;
  };
}

export const SuccessView: React.FC<OutcomeProps> = ({ config }) => {
  return (
    <div className={styles.container}>
      <div className={styles.cardHeader}>
        <span className={styles.badge}>REVELAÇÃO!</span>
      </div>
      
      <div className={styles.messageGroup}>
        <h1 className={styles.title}>ELA DISSE SIM! 🎉</h1>
        <p className={styles.subtitle}>
          {config.recipientName || 'Alguém'} aceitou o seu desafio:
        </p>
        <div className={styles.quote}>"{config.question}"</div>
      </div>

      <div className={styles.gifContainer}>
        {config.giphyId && <img src={config.giphyId} alt="Celebration" className={styles.gif} />}
      </div>

      <p className={styles.footer}>Caneco — Onde o SIM é a nossa alegria.</p>
    </div>
  );
};
