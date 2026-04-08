import React from 'react';
import { Link } from 'react-router-dom';
import styles from './Home.module.css';

export default function Home() {
  return (
    <div className={styles.container}>
      <div className={styles.hero}>
        <h1 className={styles.title}>Caneco.</h1>
        <p className={styles.subtitle}>
          Crie convites e cartões digitais impossíveis de serem ignorados.
        </p>
        
        <div className={styles.cardPreviewPlaceholder}>
          <div className={styles.miniCard}>
            <div className={styles.miniGif} />
            <div className={styles.miniButton} />
          </div>
        </div>

        <Link to="/create" className={styles.mainButton}>
          Criar meu cartão — R$ 9,90
        </Link>
        
        <p className={styles.footerText}>
          Sem login. Sem enrolação. Diversão pura.
        </p>
      </div>
    </div>
  );
}
