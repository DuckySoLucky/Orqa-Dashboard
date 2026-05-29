import { User, UserRole, UserStatus } from '../types/user.types';

let usersDb: User[] = [
  {
    id: 'usr_01j7x2b9',
    name: 'Alex Rivera',
    email: 'alex.rivera@example.com',
    role: 'admin',
    status: 'active',
    joinedAt: '2024-03-15T08:30:00Z',
    avatarColor: '#4F46E5',
  },
  {
    id: 'usr_02k8y3ca',
    name: 'Sarah Chen',
    email: 'sarah.chen@example.com',
    role: 'admin',
    status: 'active',
    joinedAt: '2024-06-22T14:15:00Z',
    avatarColor: '#10B981',
  },
  {
    id: 'usr_03m9z4db',
    name: 'Marcus Johnson',
    email: 'marcus.j@example.com',
    role: 'editor',
    status: 'inactive',
    joinedAt: '2025-01-10T11:45:00Z',
    avatarColor: '#F59E0B',
  },
  {
    id: 'usr_04n0a5ec',
    name: 'Elena Rostova',
    email: 'elena.r@example.com',
    role: 'viewer',
    status: 'active',
    joinedAt: '2025-02-18T09:12:00Z',
    avatarColor: '#EC4899',
  },
  {
    id: 'usr_05p1b6fd',
    name: 'David Kim',
    email: 'd.kim@example.com',
    role: 'editor',
    status: 'inactive',
    joinedAt: '2023-11-05T16:20:00Z',
    avatarColor: '#6B7280',
  },
  {
    id: 'usr_06q2c7ge',
    name: 'Amara Okafor',
    email: 'amara.okafor@example.com',
    role: 'editor',
    status: 'inactive',
    joinedAt: '2024-08-30T10:05:00Z',
    avatarColor: '#EF4444',
  },
  {
    id: 'usr_07r3d8hf',
    name: 'Lucas Vance',
    email: 'lucas.v@example.com',
    role: 'viewer',
    status: 'active',
    joinedAt: '2025-05-01T13:54:00Z',
    avatarColor: '#06B6D4',
  },
  {
    id: 'usr_08s4e9ig',
    name: 'Chloe Dupont',
    email: 'chloe.d@example.com',
    role: 'editor',
    status: 'active',
    joinedAt: '2024-01-14T17:40:00Z',
    avatarColor: '#8B5CF6',
  },
  {
    id: 'usr_09t5f0jh',
    name: 'Tariq Mansoor',
    email: 'tariq.m@example.com',
    role: 'viewer',
    status: 'inactive',
    joinedAt: '2026-03-02T07:22:00Z',
    avatarColor: '#3B82F6',
  },
  {
    id: 'usr_10u6g1ki',
    name: 'Yuki Tanaka',
    email: 'yuki.t@example.com',
    role: 'editor',
    status: 'active',
    joinedAt: '2023-09-19T11:05:00Z',
    avatarColor: '#14B8A6',
  },
  {
    id: 'usr_11v7h2lj',
    name: 'Oliver Hansen',
    email: 'oliver.h@example.com',
    role: 'viewer',
    status: 'active',
    joinedAt: '2025-07-12T15:33:00Z',
    avatarColor: '#6366F1',
  },
  {
    id: 'usr_12w8i3mk',
    name: 'Sofia Rodriguez',
    email: 'sofia.r@example.com',
    role: 'admin',
    status: 'active',
    joinedAt: '2023-04-25T09:45:00Z',
    avatarColor: '#D946EF',
  },
  {
    id: 'usr_13x9j4nl',
    name: 'Liam Gallagher',
    email: 'liam.g@example.com',
    role: 'editor',
    status: 'inactive',
    joinedAt: '2024-11-12T22:18:00Z',
    avatarColor: '#F43F5E',
  },
  {
    id: 'usr_14y0k5om',
    name: 'Zahra Bihi',
    email: 'zahra.b@example.com',
    role: 'viewer',
    status: 'inactive',
    joinedAt: '2025-10-04T14:50:00Z',
    avatarColor: '#94A3B8',
  },
  {
    id: 'usr_15z1l6pn',
    name: 'Ethan Wright',
    email: 'ethan.w@example.com',
    role: 'editor',
    status: 'active',
    joinedAt: '2025-01-30T10:12:00Z',
    avatarColor: '#059669',
  },
  {
    id: 'usr_16a2m7qo',
    name: 'Nina Petrova',
    email: 'nina.p@example.com',
    role: 'viewer',
    status: 'active',
    joinedAt: '2026-04-15T08:00:00Z',
    avatarColor: '#A855F7',
  },
  {
    id: 'usr_17b3n8rp',
    name: 'Carlos Mendez',
    email: 'carlos.m@example.com',
    role: 'editor',
    status: 'inactive',
    joinedAt: '2026-05-20T16:24:00Z',
    avatarColor: '#EAB308',
  },
  {
    id: 'usr_18c4o9sq',
    name: 'Emma Watson',
    email: 'emma.w@example.com',
    role: 'viewer',
    status: 'active',
    joinedAt: '2024-12-05T12:15:00Z',
    avatarColor: '#FF7849',
  },
  {
    id: 'usr_19d5p0tr',
    name: 'Arjun Nair',
    email: 'arjun.n@example.com',
    role: 'editor',
    status: 'active',
    joinedAt: '2025-08-18T14:40:00Z',
    avatarColor: '#2563EB',
  },
  {
    id: 'usr_20e6q1us',
    name: 'Freja Lind',
    email: 'freja.l@example.com',
    role: 'viewer',
    status: 'inactive',
    joinedAt: '2024-05-29T11:55:00Z',
    avatarColor: '#4B5563',
  },
];

const delay = (ms: number): Promise<void> => new Promise((resolve) => setTimeout(resolve, ms));

export const getUsers = (): Promise<User[]> => delay(600).then(() => [...usersDb]);

export const createUser = (data: Omit<User, 'id' | 'joinedAt' | 'avatarColor'>): Promise<User> =>
  delay(800).then(() => {
    const newUser: User = {
      ...data,
      id: 'usr_' + crypto.randomUUID().slice(0, 8),
      joinedAt: new Date().toISOString(),
      avatarColor:
        '#' +
        Math.floor(Math.random() * 16777215)
          .toString(16)
          .padStart(6, '0'),
    };

    usersDb = [...usersDb, newUser];

    return newUser;
  });

export const updateUser = (id: string, data: Partial<Omit<User, 'id'>>): Promise<User> =>
  delay(800).then(() => {
    const idx = usersDb.findIndex((u) => u.id === id);
    if (idx === -1) {
      throw new Error('User not found');
    }

    const updated = { ...usersDb[idx], ...data };

    usersDb = usersDb.map((u) => (u.id === id ? updated : u));

    return updated;
  });

export const deleteUser = (id: string): Promise<void> =>
  delay(600).then(() => {
    usersDb = usersDb.filter((u) => u.id !== id);
  });

export const simulateFailedFetch = (): Promise<never> =>
  delay(1000).then(() => {
    throw new Error('Failed to load analytics data: connection timeout');
  });

export type { UserRole, UserStatus };
