import { create } from 'zustand';

export type BackgroundType = 'solid' | 'gradient' | 'image' | 'particle' | 'wave' | 'starry';

export interface BackgroundConfig {
  type: BackgroundType;
  solidColor: string;
  gradientColors: string[];
  gradientDirection: 'to-r' | 'to-l' | 'to-t' | 'to-b' | 'to-tr' | 'to-br' | 'to-bl' | 'to-tl';
  imageUrl: string;
  imagePosition: 'center' | 'top' | 'bottom' | 'left' | 'right';
  imageSize: 'cover' | 'contain' | 'auto';
  imageRepeat: 'no-repeat' | 'repeat' | 'repeat-x' | 'repeat-y';
  particleCount: number;
  particleSpeed: number;
  waveAmplitude: number;
  waveFrequency: number;
  opacity: number;
  blur: number;
}

const defaultConfig: BackgroundConfig = {
  type: 'starry',
  solidColor: '#2D1B4E',
  gradientColors: ['#2D1B4E', '#1A4D3E', '#4A1A6B'],
  gradientDirection: 'to-br',
  imageUrl: '',
  imagePosition: 'center',
  imageSize: 'cover',
  imageRepeat: 'no-repeat',
  particleCount: 100,
  particleSpeed: 2,
  waveAmplitude: 50,
  waveFrequency: 3,
  opacity: 0.9,
  blur: 0,
};

interface BackgroundStore {
  config: BackgroundConfig;
  setConfig: (config: Partial<BackgroundConfig>) => void;
  setType: (type: BackgroundType) => void;
  reset: () => void;
}

export const useBackgroundStore = create<BackgroundStore>((set) => ({
  config: defaultConfig,
  
  setConfig: (newConfig) => {
    set((state) => ({
      config: { ...state.config, ...newConfig },
    }));
  },
  
  setType: (type) => {
    set((state) => ({
      config: { ...state.config, type },
    }));
  },
  
  reset: () => {
    set({ config: defaultConfig });
  },
}));
