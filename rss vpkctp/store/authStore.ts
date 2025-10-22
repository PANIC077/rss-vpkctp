import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface AdminUser {
  username: string;
  name: string;
  role: 'admin' | 'editor';
}

interface AuthState {
  user: AdminUser | null;
  isAuthenticated: boolean;
  login: (username: string, password: string) => Promise<boolean>;
  logout: () => void;
}

// В реальному додатку це було б оброблено безпечно на бекенді
const ADMIN_CREDENTIALS = {
  "adm.vpkctp": {
    password: "rada-adm.vpkctp2025",
    name: "Володя Соловйов",
    role: 'admin' as const,
  },
  editor: {
    password: "editor.vpkctp",
    name: "Редактор",
    role: 'editor' as const,
  },
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      login: async (username, password) => {
        // Імітуємо затримку API-запиту
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        const userCredentials = ADMIN_CREDENTIALS[username as keyof typeof ADMIN_CREDENTIALS];
        
        if (userCredentials && userCredentials.password === password) {
          set({
            user: {
              username,
              name: userCredentials.name,
              role: userCredentials.role,
            },
            isAuthenticated: true,
          });
          return true;
        }
        
        return false;
      },
      logout: () => {
        set({
          user: null,
          isAuthenticated: false,
        });
      },
    }),
    {
      name: 'auth-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);