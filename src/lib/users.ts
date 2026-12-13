import type { UserRole, UserStatus } from '../data/mockData';
import { apiFetch } from './api';

export interface Pengguna {
  id: string;
  nama: string;
  email: string;
  peran: UserRole;
  status: UserStatus;
}

interface ApiUser {
  id: number;
  name: string;
  email: string;
  role: string;
  is_active: boolean;
}

const ROLE_FROM_API: Record<string, UserRole> = {
  admin: 'Admin',
  pengurus: 'Pengurus',
  jamaah: 'Jamaah',
};

export async function getPengguna(): Promise<Pengguna[]> {
  const { data } = await apiFetch<{ data: ApiUser[] }>('/users');
  return data.map((u) => ({
    id: String(u.id),
    nama: u.name,
    email: u.email,
    peran: ROLE_FROM_API[u.role] ?? 'Jamaah',
    status: u.is_active ? 'Aktif' : 'Nonaktif',
  }));
}

export async function tambahPengguna(
  input: Omit<Pengguna, 'id'> & { password: string }
): Promise<void> {
  await apiFetch('/users', {
    method: 'POST',
    body: {
      name: input.nama,
      email: input.email,
      password: input.password,
      role: input.peran.toLowerCase(),
      is_active: input.status === 'Aktif',
    },
  });
}

export async function ubahPengguna(
  id: string,
  input: { peran: UserRole; status: UserStatus }
): Promise<void> {
  await apiFetch(`/users/${id}`, {
    method: 'PUT',
    body: { role: input.peran.toLowerCase(), is_active: input.status === 'Aktif' },
  });
}