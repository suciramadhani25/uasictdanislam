import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {
  INITIAL_USER_RECORDS_MOCK,
  type UserRecord,
  type UserRole,
  type UserStatus,
} from '../data/mockData';
import { useAccessLog } from './AccessLogContext';

const STORAGE_USERS_KEY = 'amanahmasjid_users';
const STORAGE_USERS_V3_SEEDED_KEY = 'amanahmasjid_users_v3_seeded';

export interface AddUserInput {
  nama: string;
  email: string;
  password: string;
  peran: UserRole;
  status?: UserStatus;
  telepon?: string;
  alamat?: string;
}

export interface UpdateUserInput {
  nama?: string;
  email?: string;
  peran?: UserRole;
  status?: UserStatus;
  telepon?: string;
  alamat?: string;
}

export interface UserMutationOptions {
  actorId?: string;
  actorRole?: UserRole;
  skipLog?: boolean;
  forceLog?: boolean;
}

export interface UserMutationResult {
  success: boolean;
  message: string;
  user?: UserRecord;
}

export interface UserContextValue {
  users: UserRecord[];
  addUser: (input: AddUserInput, options?: UserMutationOptions) => UserMutationResult;
  updateUser: (
    id: string,
    input: UpdateUserInput,
    options?: UserMutationOptions
  ) => UserMutationResult;
  updateUserRoleOrStatus: (
    id: string,
    updates: { peran?: UserRole; status?: UserStatus },
    options?: UserMutationOptions
  ) => UserMutationResult;
  deleteUser: (id: string, options?: UserMutationOptions) => UserMutationResult;
}

const UserContext = createContext<UserContextValue | undefined>(undefined);

function isValidRole(role: unknown): role is UserRole {
  return role === 'Jamaah' || role === 'Pengurus' || role === 'Admin';
}

function isValidStatus(status: unknown): status is UserStatus {
  return status === 'Aktif' || status === 'Nonaktif';
}

function normalizeUserRecord(raw: unknown): UserRecord | null {
  if (!raw || typeof raw !== 'object') {
    return null;
  }
  const candidate = raw as Record<string, unknown>;

  const id = typeof candidate.id === 'string' ? candidate.id : null;
  const email = typeof candidate.email === 'string' ? candidate.email : null;
  const password = typeof candidate.password === 'string' ? candidate.password : null;

  const nama =
    typeof candidate.nama === 'string'
      ? candidate.nama
      : typeof candidate.name === 'string'
        ? candidate.name
        : null;

  const rawRole = candidate.peran ?? candidate.role;
  const peran: UserRole = isValidRole(rawRole) ? rawRole : 'Jamaah';
  const status: UserStatus = isValidStatus(candidate.status)
    ? candidate.status
    : 'Aktif';

  const telepon =
    typeof candidate.telepon === 'string'
      ? candidate.telepon
      : typeof candidate.phone === 'string'
        ? candidate.phone
        : undefined;

  const alamat =
    typeof candidate.alamat === 'string'
      ? candidate.alamat
      : typeof candidate.address === 'string'
        ? candidate.address
        : undefined;

  const tanggalDaftar =
    typeof candidate.tanggalDaftar === 'string'
      ? candidate.tanggalDaftar
      : typeof candidate.createdAt === 'string'
        ? candidate.createdAt
        : new Date().toISOString();

  if (!id || !nama || !email || !password) {
    return null;
  }

  return {
    id,
    nama,
    email,
    password,
    peran,
    status,
    telepon,
    alamat,
    tanggalDaftar,
  };
}

function readStoredUsers(): UserRecord[] {
  try {
    const raw = localStorage.getItem(STORAGE_USERS_KEY);
    if (!raw) {
      localStorage.setItem(
        STORAGE_USERS_KEY,
        JSON.stringify(INITIAL_USER_RECORDS_MOCK)
      );
      localStorage.setItem(STORAGE_USERS_V3_SEEDED_KEY, 'true');
      return INITIAL_USER_RECORDS_MOCK;
    }

    const parsed = JSON.parse(raw) as unknown;
    if (Array.isArray(parsed)) {
      const normalized = parsed
        .map(normalizeUserRecord)
        .filter((item): item is UserRecord => item !== null);

      if (!localStorage.getItem(STORAGE_USERS_V3_SEEDED_KEY)) {
        const nextUsers = [...normalized];
        for (const seed of INITIAL_USER_RECORDS_MOCK) {
          const exists = nextUsers.some(
            (item) => item.email.toLowerCase() === seed.email.toLowerCase()
          );
          if (!exists) {
            nextUsers.push(seed);
          }
        }
        localStorage.setItem(STORAGE_USERS_KEY, JSON.stringify(nextUsers));
        localStorage.setItem(STORAGE_USERS_V3_SEEDED_KEY, 'true');
        return nextUsers;
      }

      return normalized;
    }
  } catch {
    // Fallback to initial users if localStorage is corrupted
  }

  localStorage.setItem(STORAGE_USERS_KEY, JSON.stringify(INITIAL_USER_RECORDS_MOCK));
  localStorage.setItem(STORAGE_USERS_V3_SEEDED_KEY, 'true');
  return INITIAL_USER_RECORDS_MOCK;
}

export function UserProvider({ children }: { children: ReactNode }) {
  const [users, setUsers] = useState<UserRecord[]>(() => readStoredUsers());
  const { addLog } = useAccessLog();

  useEffect(() => {
    localStorage.setItem(STORAGE_USERS_KEY, JSON.stringify(users));
  }, [users]);

  const addUser = useCallback(
    (input: AddUserInput, options?: UserMutationOptions): UserMutationResult => {
      const nama = input.nama.trim();
      const emailNormalized = input.email.trim().toLowerCase();
      const password = input.password;

      if (!nama || !emailNormalized || !password) {
        return {
          success: false,
          message: 'Nama, email, dan kata sandi wajib diisi.',
        };
      }

      if (password.length < 8) {
        return {
          success: false,
          message: 'Password minimal terdiri dari 8 karakter.',
        };
      }

      const exists = users.some(
        (item) => item.email.toLowerCase() === emailNormalized
      );
      if (exists) {
        return {
          success: false,
          message: 'Email sudah terdaftar. Silakan gunakan email lain.',
        };
      }

      const created: UserRecord = {
        id: `usr-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        nama,
        email: emailNormalized,
        password,
        peran: input.peran,
        status: input.status ?? 'Aktif',
        telepon: input.telepon?.trim() || undefined,
        alamat: input.alamat?.trim() || undefined,
        tanggalDaftar: new Date().toISOString(),
      };

      const nextUsers = [...users, created];
      localStorage.setItem(STORAGE_USERS_KEY, JSON.stringify(nextUsers));
      setUsers(nextUsers);

      if (!options?.skipLog) {
        addLog(options?.actorRole ?? 'Admin', 'Tambah pengguna');
      }

      return {
        success: true,
        message: 'Pengguna berhasil ditambahkan.',
        user: created,
      };
    },
    [users, addLog]
  );

  const updateUser = useCallback(
    (
      id: string,
      input: UpdateUserInput,
      options?: UserMutationOptions
    ): UserMutationResult => {
      const existing = users.find((item) => item.id === id);
      if (!existing) {
        return {
          success: false,
          message: 'Data pengguna tidak ditemukan.',
        };
      }

      const nextNama = input.nama !== undefined ? input.nama.trim() : existing.nama;
      const nextEmail =
        input.email !== undefined
          ? input.email.trim().toLowerCase()
          : existing.email;

      if (!nextNama || !nextEmail) {
        return {
          success: false,
          message: 'Nama dan email wajib diisi.',
        };
      }

      const emailTaken = users.some(
        (item) => item.id !== id && item.email.toLowerCase() === nextEmail
      );
      if (emailTaken) {
        return {
          success: false,
          message: 'Email sudah digunakan oleh akun lain.',
        };
      }

      const nextPeran = input.peran ?? existing.peran;
      const nextStatus = input.status ?? existing.status;
      const roleOrStatusChanged =
        nextPeran !== existing.peran || nextStatus !== existing.status;

      const isReducingAdminPrivilege =
        existing.peran === 'Admin' &&
        (nextPeran !== 'Admin' || nextStatus === 'Nonaktif');

      if (isReducingAdminPrivilege) {
        const adminCount = users.filter((item) => item.peran === 'Admin').length;
        const isSelf = Boolean(options?.actorId && options.actorId === id);
        if (isSelf || adminCount <= 1) {
          return {
            success: false,
            message: 'Tidak bisa mengubah akun Admin terakhir / akun sendiri.',
          };
        }
      }

      const updated: UserRecord = {
        ...existing,
        nama: nextNama,
        email: nextEmail,
        peran: nextPeran,
        status: nextStatus,
        telepon:
          input.telepon !== undefined
            ? input.telepon.trim() || undefined
            : existing.telepon,
        alamat:
          input.alamat !== undefined
            ? input.alamat.trim() || undefined
            : existing.alamat,
      };

      const nextUsers = users.map((item) => (item.id === id ? updated : item));
      localStorage.setItem(STORAGE_USERS_KEY, JSON.stringify(nextUsers));
      setUsers(nextUsers);

      if (!options?.skipLog && (roleOrStatusChanged || options?.forceLog)) {
        addLog(options?.actorRole ?? 'Admin', 'Ubah peran/status pengguna');
      }

      return {
        success: true,
        message: 'Data pengguna berhasil diperbarui.',
        user: updated,
      };
    },
    [users, addLog]
  );

  const updateUserRoleOrStatus = useCallback(
    (
      id: string,
      updates: { peran?: UserRole; status?: UserStatus },
      options?: UserMutationOptions
    ): UserMutationResult => {
      return updateUser(id, updates, options);
    },
    [updateUser]
  );

  const deleteUser = useCallback(
    (id: string, options?: UserMutationOptions): UserMutationResult => {
      const existing = users.find((item) => item.id === id);
      if (!existing) {
        return {
          success: false,
          message: 'Data pengguna tidak ditemukan.',
        };
      }

      if (existing.peran === 'Admin') {
        const adminCount = users.filter((item) => item.peran === 'Admin').length;
        const otherActiveAdmins = users.filter(
          (item) =>
            item.id !== id && item.peran === 'Admin' && item.status === 'Aktif'
        ).length;
        if (
          adminCount <= 1 ||
          (existing.status === 'Aktif' && otherActiveAdmins === 0)
        ) {
          return {
            success: false,
            message: 'Tidak bisa menghapus akun Admin terakhir.',
          };
        }
      }

      const nextUsers = users.filter((item) => item.id !== id);
      localStorage.setItem(STORAGE_USERS_KEY, JSON.stringify(nextUsers));
      setUsers(nextUsers);

      if (!options?.skipLog) {
        addLog(options?.actorRole ?? 'Admin', 'Hapus pengguna');
      }

      return {
        success: true,
        message: 'Pengguna berhasil dihapus.',
      };
    },
    [users, addLog]
  );

  const value = useMemo<UserContextValue>(
    () => ({
      users,
      addUser,
      updateUser,
      updateUserRoleOrStatus,
      deleteUser,
    }),
    [users, addUser, updateUser, updateUserRoleOrStatus, deleteUser]
  );

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
}

export function useUsers(): UserContextValue {
  const ctx = useContext(UserContext);
  if (!ctx) {
    throw new Error('useUsers harus digunakan di dalam UserProvider.');
  }
  return ctx;
}
