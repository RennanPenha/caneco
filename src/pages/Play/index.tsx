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
  const { config, setConfig, status, currentStep, totalSteps, resolveStep } = usePlayStore();
  
  // Local creator state as fallback for testing without Supabase
  const creatorConfig = useCreatorStore();

  useEffect(() => {
    // In a real scenario, we'd fetch from Supabase here using the token
    // For now, if no token or token is 'dev', we use the creator's current draft
    if (!config) {
      setConfig({
        question: creatorConfig.question,
        giphyId: creatorConfig.giphyId,
        themeId: creatorConfig.themeId,
        recipientName: creatorConfig.recipientName,
      });
    }
  }, [token, config, setConfig, creatorConfig]);

  if (status === 'loading') return <div>Carregando...</div>;

  if (status === 'decided_sim') return <SuccessView config={config!} />;
  if (status === 'decided_nao') return <LossView config={config!} />;

  return (
    <div className={styles.container}>
      <CardShell
        question={config?.question || ''}
        minigameName={getMinigameName(currentStep)}
        currentStep={currentStep + 1}
        totalSteps={totalSteps}
      >
        <RuntimeController 
          step={currentStep} 
          onResolve={resolveStep} 
        />
      </CardShell>
    </div>
  );
}

function getMinigameName(step: number) {
  const names = [
    '01. Slippery Button',
    '02. Find the NO',
    '03. Rain of YES/NO',
    '04. Slide Puzzle',
    '05. Narrow Path'
  ];
  return names[step] || 'Caneco Challenge';
}
