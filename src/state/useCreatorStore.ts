import { create } from 'zustand';

interface CreatorState {
  question: string;
  giphyId: string;
  themeId: string;
  recipientName: string;
  email: string;
  
  // Actions
  setQuestion: (val: string) => void;
  setGiphy: (id: string) => void;
  setTheme: (id: string) => void;
  setRecipient: (name: string) => void;
  setEmail: (email: string) => void;
  reset: () => void;
}

export const useCreatorStore = create<CreatorState>((set) => ({
  question: 'Bora liberar esse caneco?',
  giphyId: '',
  themeId: 'default',
  recipientName: '',
  email: '',

  setQuestion: (question) => set({ question }),
  setGiphy: (giphyId) => set({ giphyId }),
  setTheme: (themeId) => set({ themeId }),
  setRecipient: (recipientName) => set({ recipientName }),
  setEmail: (email) => set({ email }),
  reset: () => set({ 
    question: 'Bora liberar esse caneco?', 
    giphyId: '', 
    themeId: 'default', 
    recipientName: '', 
    email: '' 
  }),
}));
