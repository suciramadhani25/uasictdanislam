import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { AuthUser, UserRole } from '../data/mockData';
import {
  apiFetch,
  clearToken,
  getErrorMessage,
  getToken,
  setToken,
  UNAUTHORIZED_EVENT,
} from '../lib/api';
import { useAccessLog } from './AccessLogContext';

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
  consent?: boolean;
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
  login: (payload: LoginPayload) => Promise<AuthActionResult>;
  logout: () => void;
  register: (payload: RegisterPayload) => Promise<AuthActionResult>;
  updateProfile: (payload: UpdateProfilePayload) => Promise<AuthActionResult>;
  deleteAccount: (password: string) => Promise<AuthActionResult>;
}

// Bentuk data pengguna dari backend Laravel
interface ApiUser {
  id: number | string;
  name: string;
  email: string;
  role: string;
  created_at?: string;
  phone?: string | null;
  address?: string | null;
}

interface AuthResponse {
  message: string;
  user: ApiUser;
  token: string;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

// Backend memakai huruf kecil, tampilan memakai huruf kapital di awal.
const ROLE_FROM_API: Record<string, UserRole> = {
  admin: 'Admin',
  pengurus: 'Pengurus',
  jamaah: 'Jamaah',
};

const VALID_ROLES: UserRole[] = ['Admin', 'Pengurus', 'Jamaah'];

function formatDate(value?: string): string {
  if (!value) {
    return '';
  }
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return value;
  }
  return date.toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

function mapApiUserToAuthUser(apiUser: ApiUser): AuthUser {
  return {
    id: String(apiUser.id),
    name: apiUser.name,
    email: apiUser.email,
    role: ROLE_FROM_API[apiUser.role] ?? 'Jamaah',
    status: 'Aktif',
    phone: apiUser.phone ?? undefined,
    address: apiUser.address ?? undefined,
    createdAt: formatDate(apiUser.created_at),
  };
}

function writeStoredUser(user: AuthUser | null): void {
  try {
    if (user) {
      localStorage.setItem(STORAGE_CURRENT_USER_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(STORAGE_CURRENT_USER_KEY);
    }
  } catch {
    // Abaikan jika penyimpanan browser tidak tersedia
  }
}

// Sesi hanya dianggap valid kalau ada token DAN data pengguna yang bentuknya benar.
function readStoredUser(): AuthUser | null {
  try {
    if (!getToken()) {
      localStorage.removeItem(STORAGE_CURRENT_USER_KEY);
      return null;
    }
    const raw = localStorage.getItem(STORAGE_CURRENT_USER_KEY);
    if (!raw) {
      return null;
    }
    const parsed = JSON.parse(raw) as Partial<AuthUser> | null;
    if (
      parsed &&
      typeof parsed.id === 'string' &&
      typeof parsed.email === 'string' &&
      parsed.role &&
      VALID_ROLES.includes(parsed.role)
    ) {
      return parsed as AuthUser;
    }
  } catch {
    // Abaikan data sesi yang rusak
  }
  return null;
}

function clearSession(): void {
  clearToken();
  writeStoredUser(null);
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const { addLog } = useAccessLog();
  const [user, setUser] = useState<AuthUser | null>(() => readStoredUser());
  const isLoading = false;

  // Token ditolak server (401): keluarkan pengguna dari sesi.
  useEffect(() => {
    const handleUnauthorized = () => {
      clearSession();
      setUser(null);
    };
    window.addEventListener(UNAUTHORIZED_EVENT, handleUnauthorized);
    return () => window.removeEventListener(UNAUTHORIZED_EVENT, handleUnauthorized);
  }, []);

  const login = useCallback(
    async (payload: LoginPayload): Promise<AuthActionResult> => {
      const email = payload.email.trim();

      if (!email || !payload.password) {
        return {
          success: false,
          message: 'Email dan kata sandi wajib diisi.',
        };
      }

      try {
        const data = await apiFetch<AuthResponse>('/login', {
          method: 'POST',
          auth: false,
          body: { email, password: payload.password },
        });

        const safeUser = mapApiUserToAuthUser(data.user);

        // Pilihan "Masuk sebagai" harus sama dengan peran akun di backend.
        if (payload.role && safeUser.role !== payload.role) {
          await apiFetch('/logout', { method: 'POST', token: data.token }).catch(
            () => undefined
          );
          return {
            success: false,
            message: `Akun ini tidak terdaftar sebagai ${payload.role}`,
          };
        }

        setToken(data.token);
        writeStoredUser(safeUser);
        setUser(safeUser);
        addLog(safeUser.role, 'Login');

        return {
          success: true,
          message: `Selamat datang kembali, ${safeUser.name}.`,
          user: safeUser,
        };
      } catch (error) {
        return {
          success: false,
          message: getErrorMessage(error),
        };
      }
    },
    [addLog]
  );

  const logout = useCallback(() => {
    if (user) {
      addLog(user.role, 'Logout');
    }
    if (getToken()) {
      // Cabut token di server, tanpa menunggu hasilnya.
      void apiFetch('/logout', { method: 'POST' }).catch(() => undefined);
    }
    clearSession();
    setUser(null);
  }, [user, addLog]);

  const register = useCallback(
    async (payload: RegisterPayload): Promise<AuthActionResult> => {
      try {
        const data = await apiFetch<AuthResponse>('/register', {
          method: 'POST',
          auth: false,
          body: {
            name: payload.name,
            email: payload.email,
            password: payload.password,
            // Form belum punya kolom konfirmasi password, jadi dikirim sama dengan password.
            password_confirmation: payload.password,
            consent: payload.consent ?? false,
          },
        });

        const safeUser = mapApiUserToAuthUser(data.user);
        setToken(data.token);
        writeStoredUser(safeUser);
        setUser(safeUser);

        return {
          success: true,
          message: 'Pendaftaran akun berhasil.',
          user: safeUser,
        };
      } catch (error) {
        return {
          success: false,
          message: getErrorMessage(error),
        };
      }
    },
    []
  );

  const updateProfile = useCallback(
    async (payload: UpdateProfilePayload): Promise<AuthActionResult> => {
      if (!user) {
        return {
          success: false,
          message: 'Sesi pengguna tidak ditemukan. Silakan masuk kembali.',
        };
      }

      try {
        const data = await apiFetch<{ message: string; user: ApiUser }>('/profile', {
          method: 'PUT',
          body: {
            name: payload.name,
            email: payload.email,
            phone: payload.phone ?? null,
            address: payload.address ?? null,
          },
        });

        const safeUser = mapApiUserToAuthUser(data.user);
        writeStoredUser(safeUser);
        setUser(safeUser);
        addLog(safeUser.role, 'Ubah profil');

        return {
          success: true,
          message: 'Profil akun berhasil diperbarui.',
          user: safeUser,
        };
      } catch (error) {
        return {
          success: false,
          message: getErrorMessage(error),
        };
      }
    },
    [user, addLog]
  );

  const deleteAccount = useCallback(
    async (password: string): Promise<AuthActionResult> => {
      try {
        await apiFetch('/account', { method: 'DELETE', body: { password } });
      } catch (error) {
        return { success: false, message: getErrorMessage(error) };
      }
      clearSession();
      setUser(null);
      return { success: true, message: 'Akun berhasil dihapus.' };
    },
    []
  );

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