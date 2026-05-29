import { LoginCredentials, LoginResponse } from '../types/auth.types';
import { User } from '../types/user.types';

const ADMIN_USER: User = {
  id: 'usr_admin_001',
  name: 'Admin User',
  email: 'admin@orqa.com',
  role: 'admin',
  status: 'active',
  joinedAt: '2023-01-15T08:00:00.000Z',
  avatarColor: '#e63946',
};

export const loginUser = (credentials: LoginCredentials): Promise<LoginResponse> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (credentials.email === 'admin@orqa.com' && credentials.password === 'Password123!') {
        resolve({
          token: 'mock_jwt_token_orqa_' + Date.now(),
          user: ADMIN_USER,
        });
      } else {
        reject(new Error('Invalid email or password. Please try again.'));
      }
    }, 1000);
  });
};

export const updateProfile = (data: Partial<User>): Promise<User> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ ...ADMIN_USER, ...data });
    }, 1000);
  });
};

export const updatePassword = (): Promise<void> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve();
    }, 1500);
  });
};

export const logoutUser = (): Promise<void> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve();
    }, 600);
  });
};

export const revokeOtherSessions = (): Promise<void> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve();
    }, 800);
  });
};
