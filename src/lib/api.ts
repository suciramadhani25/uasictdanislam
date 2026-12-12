// Penghubung frontend ke backend Laravel.
// Alamat backend dibaca dari VITE_API_URL (file .env.local). Kalau tidak diisi,
// dipakai alamat lokal: http://127.0.0.1:8000/api

const env = (import.meta as unknown as { env?: Record<string, string | undefined> }).env;

export const API_URL: string = (env?.VITE_API_URL ?? 'http://127.0.0.1:8000/api').replace(
  /\/+$/,
  ''
);

const TOKEN_KEY = 'amanahmasjid_token';

// Dikirim ke window saat server menjawab 401 (token tidak valid / kedaluwarsa).
export const UNAUTHORIZED_EVENT = 'amanahmasjid:unauthorized';

export function getToken(): string | null {
  try {
    return localStorage.getItem(TOKEN_KEY);
  } catch {
    return null;
  }
}

export function setToken(token: string): void {
  localStorage.setItem(TOKEN_KEY, token);
}

export function clearToken(): void {
  localStorage.removeItem(TOKEN_KEY);
}

export class ApiError extends Error {
  status: number;
  errors?: Record<string, string[]>;

  constructor(status: number, message: string, errors?: Record<string, string[]>) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.errors = errors;
  }
}

interface RequestOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
  body?: unknown;
  // false = jangan kirim token (dipakai untuk login dan register)
  auth?: boolean;
  // token khusus, menggantikan token yang tersimpan
  token?: string;
}

interface ErrorBody {
  message?: string;
  errors?: Record<string, string[]>;
}

export async function apiFetch<T = unknown>(
  path: string,
  options: RequestOptions = {}
): Promise<T> {
  const { method = 'GET', body, auth = true, token } = options;

  // Token dibaca sebelum await pertama, jadi aman walau sesi dihapus tepat setelah memanggil fungsi ini.
  const bearer = auth ? (token ?? getToken()) : null;

  const headers: Record<string, string> = { Accept: 'application/json' };
  if (body !== undefined) {
    headers['Content-Type'] = 'application/json';
  }
  if (bearer) {
    headers.Authorization = `Bearer ${bearer}`;
  }

  let response: Response;
  try {
    response = await fetch(`${API_URL}${path}`, {
      method,
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new ApiError(
      0,
      'Tidak dapat terhubung ke server. Pastikan backend sudah berjalan.'
    );
  }

  const data: (ErrorBody & Record<string, unknown>) | null = await response
    .json()
    .catch(() => null);

  if (!response.ok) {
    if (response.status === 401 && bearer && !token) {
      clearToken();
      window.dispatchEvent(new Event(UNAUTHORIZED_EVENT));
    }
    throw new ApiError(
      response.status,
      data?.message ?? `Permintaan gagal (${response.status}).`,
      data?.errors
    );
  }

  return data as T;
}

// Pesan validasi bawaan Laravel berbahasa Inggris, diterjemahkan agar sesuai tampilan.
const TRANSLATIONS: Array<[RegExp, string]> = [
  [/email.*already been taken/i, 'Email sudah terdaftar.'],
  [/email.*valid email/i, 'Masukkan alamat email yang valid.'],
  [/password.*at least 8/i, 'Password minimal 8 karakter.'],
  [/password.*confirmation does not match/i, 'Konfirmasi password tidak cocok.'],
  [/consent.*accepted/i, 'Anda wajib menyetujui penggunaan data untuk membuat akun.'],
  [/name.*required/i, 'Nama lengkap wajib diisi.'],
];

function translate(message: string): string {
  for (const [pattern, replacement] of TRANSLATIONS) {
    if (pattern.test(message)) {
      return replacement;
    }
  }
  return message;
}

export function getErrorMessage(error: unknown): string {
  if (error instanceof ApiError) {
    if (error.status >= 500) {
      return 'Server sedang bermasalah. Coba lagi nanti.';
    }
    const firstFieldError = error.errors ? Object.values(error.errors).flat()[0] : undefined;
    return translate(firstFieldError ?? error.message);
  }
  return 'Terjadi kesalahan. Coba lagi.';
}