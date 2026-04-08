import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { CheckCircle2, Clock } from 'lucide-react';
import styles from './Checkout.module.css';

export default function Checkout() {
  const { id } = useParams();

  return (
    <div className={styles.container}>
      <div className={styles.modal}>
        <div className={styles.iconContainer}>
          <CheckCircle2 size={64} className={styles.successIcon} />
        </div>
        
        <h1 className={styles.title}>Quase lá!</h1>
        <p className={styles.subtitle}>
          Seu pedido <strong>#{id || 'ABC-123'}</strong> foi recebido. 
          Estamos aguardando a confirmação do pagamento pelo Shopify.
        </p>

        <div className={styles.statusBox}>
          <Clock size={20} className={styles.spin} />
          <span>Status: Aguardando ativação</span>
        </div>

        <div className={styles.infoBox}>
          <p>Assim que o pagamento for confirmado, enviaremos o link do seu Caneco para o seu e-mail.</p>
        </div>

        <Link to="/" className={styles.backBtn}>Voltar ao Início</Link>
      </div>
    </div>
  );
}
