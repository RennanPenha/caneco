import React from 'react';
import { MinigameProps } from '../../types';

export const RainOfYesNo: React.FC<MinigameProps> = ({ onSim, onNao }) => {
  return (
    <div style={{ textAlign: 'center' }}>
      <h2>Rain of YES/NO</h2>
      <div style={{ display: 'flex', gap: '20px', marginTop: '20px' }}>
        <button onClick={onSim} style={{ padding: '10px 20px', background: 'var(--color-yes-green)', color: 'white', borderRadius: '8px' }}>SIM</button>
        <button onClick={onNao} style={{ padding: '10px 20px', background: 'var(--color-no-red)', color: 'white', borderRadius: '8px' }}>NÃO</button>
      </div>
    </div>
  );
};
