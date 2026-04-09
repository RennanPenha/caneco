import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { usePlayStore } from '@/state/usePlayStore';
import { useCreatorStore } from '@/state/useCreatorStore'; // For fallback/dev
import { CardShell } from '@/components/recipient/CardShell';
import { RuntimeController } from '@/features/minigames/runtime/RuntimeController';
import { SuccessView } from '@/features/minigames/runtime/SuccessView';
import { LossView } from '@/features/minigames/runtime/LossView';
import styles from './Play.module.css';

export default function Play() {
  const { token } = useParams();
  const { 
    config, setConfig, status, currentStep, totalSteps, resolveStep, 
    nextStep, prevStep, setStep, reset 
  } = usePlayStore();
  const [lives, setLives] = React.useState<number | undefined>(undefined);
  
  // Local creator state as fallback for testing without Supabase
  const creatorConfig = useCreatorStore();

  useEffect(() => {
    // Reset lives when step changes
    setLives(undefined);
  }, [currentStep]);

  useEffect(() => {
    // Always configure on mount — for dev/QA this uses creator defaults
    setConfig({
      question: creatorConfig.question || 'Bora liberar esse caneco?',
      giphyId: creatorConfig.giphyId,
      themeId: creatorConfig.themeId,
      recipientName: creatorConfig.recipientName,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  if (status === 'loading' || !config) return <div>Carregando...</div>;

  if (status === 'decided_sim') return <SuccessView config={config!} />;
  if (status === 'decided_nao') return <LossView config={config!} />;

  return (
    <div className={styles.container}>
      <CardShell
        question={config?.question || ''}
        minigameName={getMinigameName(currentStep)}
        currentStep={currentStep + 1}
        totalSteps={totalSteps}
        lives={lives}
      >
        <RuntimeController 
          step={currentStep} 
          onResolve={resolveStep} 
          onLifeChange={setLives}
        />
      </CardShell>

      {/* QA Toolbar */}
      <div className={styles.qaToolbar}>
        <button onClick={prevStep}>Anterior</button>
        <button onClick={() => setStep(currentStep)}>Reset Atual</button>
        <button onClick={nextStep}>Próximo</button>
        <div className={styles.qaLabel}>MODO QA: Step {currentStep}</div>
      </div>
    </div>
  );
}

function getMinigameName(step: number) {
  const names = [
    '01. Botão escorregadio',
    '02. Chuva de respostas',
    '03. Jogo dos copos',
    '04. Quebra-cabeça',
    '05. Defesa do centro'
  ];
  return names[step] || 'Desafio Caneco';
}
