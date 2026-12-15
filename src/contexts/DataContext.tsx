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
  KEGIATAN_MOCK,
  PENGUMUMAN_MOCK,
  fotoDefault,
  type KegiatanItem,
  type PengumumanItem,
} from '../data/mockData';
import { apiFetch, getErrorMessage } from '../lib/api';
import { useAccessLog } from './AccessLogContext';
import { useAuth } from './AuthContext';

// Data kegiatan dan pengumuman diambil dari backend Laravel.
// Kalau backend menolak (misalnya jamaah atau pengunjung belum punya izin baca)
// atau tidak bisa dihubungi, tampilan memakai data contoh dan usingMockData bernilai true.
//
// Catatan: field berikut belum ada di backend, jadi hanya tersimpan di tampilan
// dan hilang saat halaman dimuat ulang:
//   Kegiatan   : jamSelesai, foto
//   Pengumuman : tampilkanUntuk (selalu dianggap "Publik dan Jamaah")

export type KegiatanInput = Omit<KegiatanItem, 'id'>;
export type PengumumanInput = Omit<PengumumanItem, 'id'>;

export interface DataContextValue {
  kegiatan: KegiatanItem[];
  pengumuman: PengumumanItem[];
  publikPengumuman: PengumumanItem[];
  jamaahPengumuman: PengumumanItem[];
  isLoading: boolean;
  usingMockData: boolean;
  syncError: string | null;
  reload: () => Promise<void>;
  addKegiatan: (input: KegiatanInput) => KegiatanItem;
  updateKegiatan: (id: string, input: Partial<KegiatanInput>) => KegiatanItem | null;
  deleteKegiatan: (id: string) => void;
  addPengumuman: (input: PengumumanInput) => PengumumanItem;
  updatePengumuman: (id: string, input: Partial<PengumumanInput>) => PengumumanItem | null;
  deletePengumuman: (id: string) => void;
}

const DataContext = createContext<DataContextValue | undefined>(undefined);

// Bentuk data dari backend
interface ApiActivity {
  id: number | string;
  title: string;
  description?: string | null;
  activity_date?: string | null;
  location?: string | null;
}

interface ApiAnnouncement {
  id: number | string;
  title: string;
  content?: string | null;
  is_published?: boolean | number | string | null;
  audience?: string | null;
}

interface ApiList<T> {
  data: T[];
}

function sanitizeFotoUrl(url?: string): string {
  const trimmed = url?.trim();
  if (!trimmed) {
    return fotoDefault;
  }
  if (trimmed.startsWith('/') && !trimmed.startsWith('//')) {
    return trimmed;
  }
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return parsed.toString();
    }
  } catch {
    // Pakai foto bawaan jika URL tidak valid
  }
  return fotoDefault;
}

// Backend -> tampilan: "2026-11-27T09:00:00.000000Z" atau "2026-11-27 09:00:00" -> "2026-11-27T09:00"
function toJadwal(value?: string | null): string {
  if (!value) {
    return '';
  }
  const trimmed = value.trim().replace(' ', 'T');
  if (/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) {
    return `${trimmed}T00:00`;
  }
  return trimmed.slice(0, 16);
}

// Tampilan -> backend: "2026-11-27T09:00" -> "2026-11-27 09:00:00"
function toApiDateTime(jadwal: string): string {
  const value = jadwal.trim().replace('T', ' ');
  return /^\d{4}-\d{2}-\d{2} \d{2}:\d{2}$/.test(value) ? `${value}:00` : value;
}

function nowForApi(): string {
  return new Date().toISOString().slice(0, 19).replace('T', ' ');
}

function toKegiatan(item: ApiActivity): KegiatanItem {
  return {
    id: String(item.id),
    judul: item.title,
    deskripsi: item.description ?? '',
    jadwal: toJadwal(item.activity_date),
    lokasi: item.location ?? '',
    foto: fotoDefault,
  };
}

function toPengumuman(item: ApiAnnouncement): PengumumanItem {
  return {
    id: String(item.id),
    judul: item.title,
    isi: item.content ?? '',
    status: Boolean(Number(item.is_published)) ? 'Tayang' : 'Draft',
    tampilkanUntuk: item.audience === 'jamaah' ? 'Jamaah saja' : 'Publik dan Jamaah',
  };
}

function createTempId(): string {
  return `tmp-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
}

function isTempId(id: string): boolean {
  return id.startsWith('tmp-');
}

export function DataProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const { addLog } = useAccessLog();
  const [kegiatan, setKegiatan] = useState<KegiatanItem[]>(KEGIATAN_MOCK);
  const [pengumuman, setPengumuman] = useState<PengumumanItem[]>(PENGUMUMAN_MOCK);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [usingMockData, setUsingMockData] = useState<boolean>(true);
  const [syncError, setSyncError] = useState<string | null>(null);

  const load = useCallback(async (): Promise<void> => {
    setIsLoading(true);
    try {
      const [activities, announcements] = await Promise.all([
        apiFetch<ApiList<ApiActivity>>('/activities'),
        apiFetch<ApiList<ApiAnnouncement>>('/announcements'),
      ]);
      setKegiatan(
        (Array.isArray(activities.data) ? activities.data : []).map(toKegiatan)
      );
      setPengumuman(
        (Array.isArray(announcements.data) ? announcements.data : []).map(toPengumuman)
      );
      setUsingMockData(false);
      setSyncError(null);
    } catch (error) {
      setKegiatan(KEGIATAN_MOCK);
      setPengumuman(PENGUMUMAN_MOCK);
      setUsingMockData(true);
      setSyncError(getErrorMessage(error));
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Muat ulang setiap kali pengguna berganti (login atau logout).
  useEffect(() => {
    void load();
  }, [load, user?.id]);

  // Jalankan permintaan ke backend, lalu samakan tampilan dengan isi database.
  // Kalau gagal, tampilan dikembalikan ke isi database dan pesan error disimpan di syncError.
  const runApi = useCallback(
    (request: Promise<unknown>) => {
      request
        .then(() => load())
        .catch((error: unknown) => {
          const message = getErrorMessage(error);
          void load().then(() => setSyncError(message));
        });
    },
    [load]
  );

  const addKegiatan = useCallback(
    (input: KegiatanInput): KegiatanItem => {
      const created: KegiatanItem = {
        id: createTempId(),
        judul: input.judul.trim(),
        deskripsi: input.deskripsi.trim(),
        jadwal: input.jadwal.trim(),
        jamSelesai: input.jamSelesai?.trim() || undefined,
        lokasi: input.lokasi.trim(),
        foto: sanitizeFotoUrl(input.foto),
      };
      setKegiatan((prev) => [...prev, created]);
      if (!usingMockData) {
        runApi(
          apiFetch('/activities', {
            method: 'POST',
            body: {
              title: created.judul,
              description: created.deskripsi,
              activity_date: toApiDateTime(created.jadwal),
              location: created.lokasi,
            },
          })
        );
      }
      addLog(user?.role ?? 'Pengurus', 'Tambah kegiatan');
      return created;
    },
    [usingMockData, runApi, user?.role, addLog]
  );

  const updateKegiatan = useCallback(
    (id: string, input: Partial<KegiatanInput>): KegiatanItem | null => {
      const existing = kegiatan.find((item) => item.id === id);
      if (!existing) {
        return null;
      }

      const nextJadwal =
        input.jadwal !== undefined ? input.jadwal.trim() : existing.jadwal;
      const jadwalChanged = nextJadwal !== existing.jadwal;

      const updated: KegiatanItem = {
        ...existing,
        judul: input.judul !== undefined ? input.judul.trim() : existing.judul,
        deskripsi:
          input.deskripsi !== undefined
            ? input.deskripsi.trim()
            : existing.deskripsi,
        jadwal: nextJadwal,
        jamSelesai:
          input.jamSelesai !== undefined
            ? input.jamSelesai.trim() || undefined
            : jadwalChanged
              ? undefined
              : existing.jamSelesai,
        lokasi: input.lokasi !== undefined ? input.lokasi.trim() : existing.lokasi,
        foto: input.foto !== undefined ? sanitizeFotoUrl(input.foto) : existing.foto,
      };

      setKegiatan((prev) => prev.map((item) => (item.id === id ? updated : item)));

      const payload: Record<string, unknown> = {};
      if (input.judul !== undefined) payload.title = updated.judul;
      if (input.deskripsi !== undefined) payload.description = updated.deskripsi;
      if (input.jadwal !== undefined) payload.activity_date = toApiDateTime(updated.jadwal);
      if (input.lokasi !== undefined) payload.location = updated.lokasi;

      if (!usingMockData && !isTempId(id) && Object.keys(payload).length > 0) {
        runApi(apiFetch(`/activities/${id}`, { method: 'PUT', body: payload }));
      }
      addLog(user?.role ?? 'Pengurus', 'Ubah kegiatan');
      return updated;
    },
    [kegiatan, usingMockData, runApi, user?.role, addLog]
  );

  const deleteKegiatan = useCallback(
    (id: string): void => {
      if (!kegiatan.some((item) => item.id === id)) {
        return;
      }
      setKegiatan((prev) => prev.filter((item) => item.id !== id));
      if (!usingMockData && !isTempId(id)) {
        runApi(apiFetch(`/activities/${id}`, { method: 'DELETE' }));
      }
      addLog(user?.role ?? 'Pengurus', 'Hapus kegiatan');
    },
    [kegiatan, usingMockData, runApi, user?.role, addLog]
  );

  const addPengumuman = useCallback(
    (input: PengumumanInput): PengumumanItem => {
      const created: PengumumanItem = {
        id: createTempId(),
        judul: input.judul.trim(),
        isi: input.isi.trim(),
        status: input.status,
        tampilkanUntuk: input.tampilkanUntuk,
      };
      setPengumuman((prev) => [...prev, created]);
      if (!usingMockData) {
        const tayang = created.status === 'Tayang';
        runApi(
          apiFetch('/announcements', {
            method: 'POST',
            body: {
              title: created.judul,
              content: created.isi,
              is_published: tayang,
              published_at: tayang ? nowForApi() : null,
              audience: created.tampilkanUntuk === 'Jamaah saja' ? 'jamaah' : 'publik',
            },
          })
        );
      }
      addLog(user?.role ?? 'Pengurus', 'Tambah pengumuman');
      return created;
    },
    [usingMockData, runApi, user?.role, addLog]
  );

  const updatePengumuman = useCallback(
    (id: string, input: Partial<PengumumanInput>): PengumumanItem | null => {
      const existing = pengumuman.find((item) => item.id === id);
      if (!existing) {
        return null;
      }

      const updated: PengumumanItem = {
        ...existing,
        judul: input.judul !== undefined ? input.judul.trim() : existing.judul,
        isi: input.isi !== undefined ? input.isi.trim() : existing.isi,
        status: input.status ?? existing.status,
        tampilkanUntuk: input.tampilkanUntuk ?? existing.tampilkanUntuk,
      };

      setPengumuman((prev) => prev.map((item) => (item.id === id ? updated : item)));

      const payload: Record<string, unknown> = {};
      if (input.judul !== undefined) payload.title = updated.judul;
      if (input.isi !== undefined) payload.content = updated.isi;
      if (input.status !== undefined) {
        payload.is_published = updated.status === 'Tayang';
        if (updated.status === 'Tayang') payload.published_at = nowForApi();
      }
      if (input.tampilkanUntuk !== undefined) {
        payload.audience = updated.tampilkanUntuk === 'Jamaah saja' ? 'jamaah' : 'publik';
      }

      if (!usingMockData && !isTempId(id) && Object.keys(payload).length > 0) {
        runApi(apiFetch(`/announcements/${id}`, { method: 'PUT', body: payload }));
      }
      addLog(user?.role ?? 'Pengurus', 'Ubah pengumuman');
      return updated;
    },
    [pengumuman, usingMockData, runApi, user?.role, addLog]
  );

  const deletePengumuman = useCallback(
    (id: string): void => {
      if (!pengumuman.some((item) => item.id === id)) {
        return;
      }
      setPengumuman((prev) => prev.filter((item) => item.id !== id));
      if (!usingMockData && !isTempId(id)) {
        runApi(apiFetch(`/announcements/${id}`, { method: 'DELETE' }));
      }
      addLog(user?.role ?? 'Pengurus', 'Hapus pengumuman');
    },
    [pengumuman, usingMockData, runApi, user?.role, addLog]
  );

  const publikPengumuman = useMemo(
    () =>
      pengumuman.filter(
        (item) =>
          item.status === 'Tayang' && item.tampilkanUntuk === 'Publik dan Jamaah'
      ),
    [pengumuman]
  );

  const jamaahPengumuman = useMemo(
    () => pengumuman.filter((item) => item.status === 'Tayang'),
    [pengumuman]
  );

  const value = useMemo<DataContextValue>(
    () => ({
      kegiatan,
      pengumuman,
      publikPengumuman,
      jamaahPengumuman,
      isLoading,
      usingMockData,
      syncError,
      reload: load,
      addKegiatan,
      updateKegiatan,
      deleteKegiatan,
      addPengumuman,
      updatePengumuman,
      deletePengumuman,
    }),
    [
      kegiatan,
      pengumuman,
      publikPengumuman,
      jamaahPengumuman,
      isLoading,
      usingMockData,
      syncError,
      load,
      addKegiatan,
      updateKegiatan,
      deleteKegiatan,
      addPengumuman,
      updatePengumuman,
      deletePengumuman,
    ]
  );

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
}

export function useData(): DataContextValue {
  const ctx = useContext(DataContext);
  if (!ctx) {
    throw new Error('useData harus digunakan di dalam DataProvider.');
  }
  return ctx;
}
