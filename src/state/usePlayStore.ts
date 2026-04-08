import { create } from 'zustand';

export type GameOutcome = 'SIM' | 'NÃO' | null;

interface CardConfig {
  question: string;
  giphyId: string;
  themeId: string;
  recipientName: string;
}

interface PlayState {
  // Current Card Data
  config: CardConfig | null;
  
  // Progress
  currentStep: number;
  totalSteps: number;
  results: Record<number, GameOutcome>;
  status: 'loading' | 'playing' | 'decided_sim' | 'decided_nao';

  // Actions
  setConfig: (config: CardConfig) => void;
  resolveStep: (outcome: GameOutcome) => void;
  reset: () => void;
}

export const usePlayStore = create<PlayState>((set) => ({
  config: null,
  currentStep: 0,
  totalSteps: 5,
  results: {},
  status: 'loading',

  setConfig: (config) => set({ config, status: 'playing' }),

  resolveStep: (outcome) => set((state) => {
    // If SIM, we end immediately
    if (outcome === 'SIM') {
      return { 
        status: 'decided_sim',
        results: { ...state.results, [state.currentStep]: outcome }
      };
    }

    // If NO, we continue
    const nextStep = state.currentStep + 1;
    const isLastStep = nextStep >= state.totalSteps;

    if (isLastStep) {
      return { 
        status: 'decided_nao',
        results: { ...state.results, [state.currentStep]: outcome }
      };
    }

    return {
      currentStep: nextStep,
      results: { ...state.results, [state.currentStep]: outcome }
    };
  }),

  reset: () => set({ 
    currentStep: 0, 
    results: {}, 
    status: 'loading',
    config: null 
  }),
}));
