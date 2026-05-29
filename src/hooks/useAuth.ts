import { useAuthStore } from '../store/auth.store';

export const useAuth = (): ReturnType<typeof useAuthStore> => useAuthStore();
