import { create } from 'zustand';
import { User } from '@/types';

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  setAuth: (user: User, token: string) => void;
  logout: () => void;
  updateUser: (user: Partial<User>) => void;
}

export const useAuthStore = create<AuthState>((set) => {
  // Load from localStorage on init
  const storedToken = localStorage.getItem('token');
  const storedUser = localStorage.getItem('user');
  
  const initialUser = storedUser ? JSON.parse(storedUser) : null;
  
  return {
    user: initialUser,
    token: storedToken,
    isAuthenticated: !!storedToken,
    
    setAuth: (user, token) => {
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));
      set({ user, token, isAuthenticated: true });
    },
    
    logout: () => {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      set({ user: null, token: null, isAuthenticated: false });
    },
    
    updateUser: (updates) => {
      set((state) => {
        if (!state.user) return state;
        
        const updatedUser = { ...state.user, ...updates };
        localStorage.setItem('user', JSON.stringify(updatedUser));
        
        return { user: updatedUser };
      });
    },
  };
});
