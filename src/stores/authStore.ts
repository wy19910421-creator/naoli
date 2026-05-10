import { create } from 'zustand';
import { User } from '../types';

interface AuthStore {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  
  login: (type: 'phone' | 'email', identifier: string, code: string) => Promise<void>;
  register: (type: 'phone' | 'email', identifier: string, code: string) => Promise<void>;
  logout: () => void;
  checkAuth: () => void;
  sendCode: (type: 'phone' | 'email', identifier: string) => Promise<void>;
}

export const useAuthStore = create<AuthStore>((set) => ({
  user: null,
  isAuthenticated: false,
  isLoading: false,

  login: async (type: 'phone' | 'email', identifier: string, code: string) => {
    set({ isLoading: true });
    
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const user: User = {
      id: Math.random().toString(36).substr(2, 9),
      [type]: identifier,
      createdAt: Date.now(),
    };
    
    localStorage.setItem('brainTreeUser', JSON.stringify(user));
    
    set({ user, isAuthenticated: true, isLoading: false });
  },

  register: async (type: 'phone' | 'email', identifier: string, code: string) => {
    set({ isLoading: true });
    
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const user: User = {
      id: Math.random().toString(36).substr(2, 9),
      [type]: identifier,
      createdAt: Date.now(),
    };
    
    localStorage.setItem('brainTreeUser', JSON.stringify(user));
    
    set({ user, isAuthenticated: true, isLoading: false });
  },

  logout: () => {
    localStorage.removeItem('brainTreeUser');
    set({ user: null, isAuthenticated: false });
  },

  checkAuth: () => {
    const userData = localStorage.getItem('brainTreeUser');
    if (userData) {
      const user = JSON.parse(userData);
      set({ user, isAuthenticated: true });
    }
  },

  sendCode: async (type: 'phone' | 'email', identifier: string) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    console.log(`Verification code sent to ${type}: ${identifier}`);
  },
}));
