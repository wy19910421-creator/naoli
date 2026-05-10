import { create } from 'zustand';

interface UIStore {
  isPromptModalOpen: boolean;
  isSolutionModalOpen: boolean;
  isHistoryModalOpen: boolean;
  isAuthModalOpen: boolean;
  isNoteModalOpen: boolean;
  selectedNodeId: string | null;
  authModalTab: 'login' | 'register';
  
  openPromptModal: (nodeId: string) => void;
  closePromptModal: () => void;
  openSolutionModal: (nodeIds: string[]) => void;
  closeSolutionModal: () => void;
  openHistoryModal: () => void;
  closeHistoryModal: () => void;
  openAuthModal: (tab?: 'login' | 'register') => void;
  closeAuthModal: () => void;
  openNoteModal: (nodeId: string) => void;
  closeNoteModal: () => void;
  setAuthModalTab: (tab: 'login' | 'register') => void;
}

export const useUIStore = create<UIStore>((set) => ({
  isPromptModalOpen: false,
  isSolutionModalOpen: false,
  isHistoryModalOpen: false,
  isAuthModalOpen: false,
  isNoteModalOpen: false,
  selectedNodeId: null,
  authModalTab: 'login',

  openPromptModal: (nodeId: string) => set({ isPromptModalOpen: true, selectedNodeId: nodeId }),
  closePromptModal: () => set({ isPromptModalOpen: false, selectedNodeId: null }),
  
  openSolutionModal: (nodeIds: string[]) => set({ isSolutionModalOpen: true }),
  closeSolutionModal: () => set({ isSolutionModalOpen: false }),
  
  openHistoryModal: () => set({ isHistoryModalOpen: true }),
  closeHistoryModal: () => set({ isHistoryModalOpen: false }),
  
  openAuthModal: (tab = 'login') => set({ isAuthModalOpen: true, authModalTab: tab }),
  closeAuthModal: () => set({ isAuthModalOpen: false }),
  
  openNoteModal: (nodeId: string) => set({ isNoteModalOpen: true, selectedNodeId: nodeId }),
  closeNoteModal: () => set({ isNoteModalOpen: false, selectedNodeId: null }),
  
  setAuthModalTab: (tab: 'login' | 'register') => set({ authModalTab: tab }),
}));
