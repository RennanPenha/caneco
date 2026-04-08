import { create } from 'zustand';

interface PlayState {
  currentStep: number;
  totalSteps: number;
  results: Record<number, 'SIM' | 'NÃO'>;
  isFinished: boolean;

  // Actions
  nextStep: (result: 'SIM' | 'NÃO') => void;
  reset: () => void;
}

export const usePlayStore = create<PlayState>((set) => ({
  currentStep: 0,
  totalSteps: 5,
  results: {},
  isFinished: false,

  nextStep: (result) => set((state) => {
    const next = state.currentStep + 1;
    const isFinished = next >= state.totalSteps;
    
    return {
      currentStep: next,
      results: { ...state.results, [state.currentStep]: result },
      isFinished
    };
  }),

  reset: () => set({ currentStep: 0, results: {}, isFinished: false }),
}));
