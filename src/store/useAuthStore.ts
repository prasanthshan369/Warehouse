import { create } from 'zustand';
import { authService } from '../api/authServices';

interface AuthState {
    user:string | null,
    login: (email: string, password: string) => Promise<void>;
    logout: () => void;
    setUser: (user: any) => void;
}

export const useAuthStore = create<AuthState>((set) => ({
    user: null,
    login: async (email, password) => {
        try {
            const userData = await authService.login({ email, password });
            set({ user: userData });
        } catch (error) {
            console.error('Login failed:', error);
        }
    },
    logout: () => {
        set({ user: null });
    },
    setUser: (user) => {
        set({ user });
    }

}));