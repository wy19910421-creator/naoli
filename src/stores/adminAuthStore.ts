import { create } from 'zustand';

export interface AdminConfig {
  username: string;
  isAuthenticated: boolean;
  lastLogin: number | null;
}

interface AdminAuthStore {
  admin: AdminConfig | null;
  isLoading: boolean;
  
  login: (username: string, password: string) => Promise<boolean>;
  logout: () => void;
  checkAuth: () => void;
}

export const useAdminAuthStore = create<AdminAuthStore>((set, get) => ({
  admin: null,
  isLoading: false,

  login: async (username: string, password: string) => {
    set({ isLoading: true });
    
    await new Promise(resolve => setTimeout(resolve, 800));
    
    if (username === 'admin' && password === 'brain123') {
      const adminConfig: AdminConfig = {
        username,
        isAuthenticated: true,
        lastLogin: Date.now(),
      };
      
      localStorage.setItem('brainTreeAdmin', JSON.stringify(adminConfig));
      set({ admin: adminConfig, isLoading: false });
      return true;
    }
    
    set({ isLoading: false });
    return false;
  },

  logout: () => {
    localStorage.removeItem('brainTreeAdmin');
    set({ admin: null });
  },

  checkAuth: () => {
    const savedAdmin = localStorage.getItem('brainTreeAdmin');
    if (savedAdmin) {
      const admin = JSON.parse(savedAdmin);
      if (admin.isAuthenticated) {
        set({ admin });
      }
    }
  },
}));
