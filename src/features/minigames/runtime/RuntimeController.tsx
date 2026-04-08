import React from 'react';
import { GameOutcome } from '@/state/usePlayStore';
import { SlipperyButton } from '../games/SlipperyButton';
import { FindTheNo } from '../games/FindTheNo';
import { RainOfYesNo } from '../games/RainOfYesNo';
import { SlidePuzzle } from '../games/SlidePuzzle';
import { NarrowPath } from '../games/NarrowPath';

interface RuntimeControllerProps {
  step: number;
  onResolve: (outcome: GameOutcome) => void;
  onLifeChange?: (lives: number) => void;
}

export const RuntimeController: React.FC<RuntimeControllerProps> = ({ step, onResolve, onLifeChange }) => {
  const handleSim = () => onResolve('SIM');
  const handleNao = () => onResolve('NÃO');

  switch (step) {
    case 0:
      return <SlipperyButton onSim={handleSim} onNao={handleNao} />;
    case 1:
      return <RainOfYesNo onSim={handleSim} onNao={handleNao} />;
    case 2:
      return <FindTheNo onSim={handleSim} onNao={handleNao} />;
    case 3:
      return <SlidePuzzle onSim={handleSim} onNao={handleNao} />;
    case 4:
      return <NarrowPath onSim={handleSim} onNao={handleNao} onLifeChange={onLifeChange} />;
    default:
      return <div>Fim do desafio.</div>;
  }
};
