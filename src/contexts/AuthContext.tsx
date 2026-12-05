import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { AuthUser, UserRecord, UserRole } from '../data/mockData';
import { useAccessLog } from './AccessLogContext';
import { useUsers } from './UserContext';

const STORAGE_CURRENT_USER_KEY = 'amanahmasjid_current_user';

export interface LoginPayload {
  email: string;
  password: string;
  role?: UserRole;
}

export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
  role?: UserRole;
  phone?: string;
  address?: string;
}

export interface UpdateProfilePayload {
  name: string;
  email: string;
  phone?: string;
  address?: string;
}

export interface AuthActionResult {
  success: boolean;
  message: string;
  user?: AuthUser;
}

export interface AuthContextValue {
  user: AuthUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (payload: LoginPayload) => AuthActionResult;
  logout: () => void;
  register: (payload: RegisterPayload) => AuthActionResult;
  updateProfile: (payload: UpdateProfilePayload) => AuthActionResult;
  deleteAccount: () => AuthActionResult;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

function mapRecordToAuthUser(record: UserRecord): AuthUser {
  return {
    id: record.id,
    name: record.nama,
    email: record.email,
    role: record.peran,
    status: record.status,
    phone: record.telepon,
    address: record.alamat,
    createdAt: record.tanggalDaftar,
  };
}

function readCurrentUserId(): string | null {
  try {
    const raw = localStorage.getItem(STORAGE_CURRENT_USER_KEY);
    if (!raw) {
      return null;
    }
    const parsed = JSON.parse(raw) as { id?: unknown } | null;
    if (parsed && typeof parsed.id === 'string') {
      return parsed.id;
    }
  } catch {
    // Ignore malformed session data
  }
  return null;
}

function writeCurrentUser(user: AuthUser | null): void {
  if (user) {
    localStorage.setItem(STORAGE_CURRENT_USER_KEY, JSON.stringify(user));
  } else {
    localStorage.removeItem(STORAGE_CURRENT_USER_KEY);
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const { users, addUser, updateUser, deleteUser } = useUsers();
  const { addLog } = useAccessLog();
  const [currentUserId, setCurrentUserId] = useState<string | null>(() =>
    readCurrentUserId()
  );
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const user = useMemo<AuthUser | null>(() => {
    if (!currentUserId) {
      return null;
    }
    const found = users.find((item) => item.id === currentUserId);
    if (!found || found.status === 'Nonaktif') {
      return null;
    }
    return mapRecordToAuthUser(found);
  }, [currentUserId, users]);

  useEffect(() => {
    if (currentUserId && !user) {
      setCurrentUserId(null);
      writeCurrentUser(null);
    } else {
      writeCurrentUser(user);
    }
    setIsLoading(false);
  }, [currentUserId, user]);

  const login = useCallback(
    (payload: LoginPayload): AuthActionResult => {
      const emailNormalized = payload.email.trim().toLowerCase();
      const password = payload.password;

      if (!emailNormalized || !password) {
        return {
          success: false,
          message: 'Email dan kata sandi wajib diisi.',
        };
      }

      const matched = users.find(
        (item) =>
          item.email.toLowerCase() === emailNormalized && item.password === password
      );

      if (!matched) {
        return {
          success: false,
          message: 'Email atau kata sandi tidak sesuai.',
        };
      }

      if (payload.role && matched.peran !== payload.role) {
        return {
          success: false,
          message: `Akun ini tidak terdaftar sebagai ${payload.role}`,
        };
      }

      if (matched.status === 'Nonaktif') {
        return {
          success: false,
          message: 'Akun dinonaktifkan. Hubungi admin.',
        };
      }

      const safeUser = mapRecordToAuthUser(matched);
      writeCurrentUser(safeUser);
      setCurrentUserId(safeUser.id);
      addLog(matched.peran, 'Login');

      return {
        success: true,
        message: `Selamat datang kembali, ${safeUser.name}.`,
        user: safeUser,
      };
    },
    [users, addLog]
  );

  const logout = useCallback(() => {
    if (user) {
      addLog(user.role, 'Logout');
    }
    writeCurrentUser(null);
    setCurrentUserId(null);
  }, [user, addLog]);

  const register = useCallback(
    (payload: RegisterPayload): AuthActionResult => {
      const result = addUser(
        {
          nama: payload.name,
          email: payload.email,
          password: payload.password,
          peran: 'Jamaah',
          status: 'Aktif',
          telepon: payload.phone,
          alamat: payload.address,
        },
        { skipLog: true }
      );

      if (!result.success || !result.user) {
        return {
          success: false,
          message: result.message,
        };
      }

      const safeUser = mapRecordToAuthUser(result.user);
      writeCurrentUser(safeUser);
      setCurrentUserId(safeUser.id);

      return {
        success: true,
        message: 'Pendaftaran akun berhasil.',
        user: safeUser,
      };
    },
    [addUser]
  );

  const updateProfile = useCallback(
    (payload: UpdateProfilePayload): AuthActionResult => {
      if (!user) {
        return {
          success: false,
          message: 'Sesi pengguna tidak ditemukan. Silakan masuk kembali.',
        };
      }

      const result = updateUser(
        user.id,
        {
          nama: payload.name,
          email: payload.email,
          telepon: payload.phone,
          alamat: payload.address,
        },
        { actorRole: user.role, skipLog: true }
      );

      if (!result.success || !result.user) {
        return {
          success: false,
          message: result.message,
        };
      }

      const safeUser = mapRecordToAuthUser(result.user);
      writeCurrentUser(safeUser);
      addLog(user.role, 'Ubah profil');

      return {
        success: true,
        message: 'Profil akun berhasil diperbarui.',
        user: safeUser,
      };
    },
    [user, updateUser, addLog]
  );

  const deleteAccount = useCallback((): AuthActionResult => {
    if (!user) {
      return {
        success: false,
        message: 'Tidak ada akun yang sedang masuk.',
      };
    }

    const actorRole = user.role;
    const result = deleteUser(user.id, { skipLog: true });
    if (!result.success) {
      return {
        success: false,
        message: result.message,
      };
    }

    addLog(actorRole, 'Hapus akun sendiri');
    writeCurrentUser(null);
    setCurrentUserId(null);

    return {
      success: true,
      message: 'Akun berhasil dihapus dari perangkat ini.',
    };
  }, [user, deleteUser, addLog]);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      isLoading,
      login,
      logout,
      register,
      updateProfile,
      deleteAccount,
    }),
    [user, isLoading, login, logout, register, updateProfile, deleteAccount]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth harus digunakan di dalam AuthProvider.');
  }
  return ctx;
}
