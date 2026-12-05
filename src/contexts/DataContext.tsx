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
  type PengumumanAudience,
  type PengumumanItem,
  type PengumumanStatus,
} from '../data/mockData';
import { useAccessLog } from './AccessLogContext';
import { useAuth } from './AuthContext';

const STORAGE_KEGIATAN_KEY = 'amanahmasjid_kegiatan';
const STORAGE_PENGUMUMAN_KEY = 'amanahmasjid_pengumuman';

export type KegiatanInput = Omit<KegiatanItem, 'id'>;
export type PengumumanInput = Omit<PengumumanItem, 'id'>;

export interface DataContextValue {
  kegiatan: KegiatanItem[];
  pengumuman: PengumumanItem[];
  publikPengumuman: PengumumanItem[];
  jamaahPengumuman: PengumumanItem[];
  addKegiatan: (input: KegiatanInput) => KegiatanItem;
  updateKegiatan: (id: string, input: Partial<KegiatanInput>) => KegiatanItem | null;
  deleteKegiatan: (id: string) => void;
  addPengumuman: (input: PengumumanInput) => PengumumanItem;
  updatePengumuman: (id: string, input: Partial<PengumumanInput>) => PengumumanItem | null;
  deletePengumuman: (id: string) => void;
}

const DataContext = createContext<DataContextValue | undefined>(undefined);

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
    // Fallback to default photo if URL is invalid
  }
  return fotoDefault;
}

function isValidKegiatanItem(item: unknown): item is KegiatanItem {
  if (!item || typeof item !== 'object') {
    return false;
  }
  const candidate = item as Record<string, unknown>;
  return (
    typeof candidate.id === 'string' &&
    typeof candidate.judul === 'string' &&
    typeof candidate.deskripsi === 'string' &&
    typeof candidate.jadwal === 'string' &&
    typeof candidate.lokasi === 'string' &&
    typeof candidate.foto === 'string'
  );
}

function isValidStatus(status: unknown): status is PengumumanStatus {
  return status === 'Draft' || status === 'Tayang';
}

function isValidAudience(audience: unknown): audience is PengumumanAudience {
  return audience === 'Publik dan Jamaah' || audience === 'Jamaah saja';
}

function isValidPengumumanItem(item: unknown): item is PengumumanItem {
  if (!item || typeof item !== 'object') {
    return false;
  }
  const candidate = item as Record<string, unknown>;
  return (
    typeof candidate.id === 'string' &&
    typeof candidate.judul === 'string' &&
    typeof candidate.isi === 'string' &&
    isValidStatus(candidate.status) &&
    isValidAudience(candidate.tampilkanUntuk)
  );
}

function readStoredKegiatan(): KegiatanItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEGIATAN_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEGIATAN_KEY, JSON.stringify(KEGIATAN_MOCK));
      return KEGIATAN_MOCK;
    }
    const parsed = JSON.parse(raw) as unknown;
    if (Array.isArray(parsed) && parsed.every(isValidKegiatanItem)) {
      return parsed.map((item) => ({
        ...item,
        foto: sanitizeFotoUrl(item.foto),
      }));
    }
  } catch {
    // Fallback to initial mock data if localStorage is corrupted
  }
  localStorage.setItem(STORAGE_KEGIATAN_KEY, JSON.stringify(KEGIATAN_MOCK));
  return KEGIATAN_MOCK;
}

function readStoredPengumuman(): PengumumanItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_PENGUMUMAN_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_PENGUMUMAN_KEY, JSON.stringify(PENGUMUMAN_MOCK));
      return PENGUMUMAN_MOCK;
    }
    const parsed = JSON.parse(raw) as unknown;
    if (Array.isArray(parsed) && parsed.every(isValidPengumumanItem)) {
      return parsed;
    }
  } catch {
    // Fallback to initial mock data if localStorage is corrupted
  }
  localStorage.setItem(STORAGE_PENGUMUMAN_KEY, JSON.stringify(PENGUMUMAN_MOCK));
  return PENGUMUMAN_MOCK;
}

export function DataProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const { addLog } = useAccessLog();
  const [kegiatan, setKegiatan] = useState<KegiatanItem[]>(() => readStoredKegiatan());
  const [pengumuman, setPengumuman] = useState<PengumumanItem[]>(() =>
    readStoredPengumuman()
  );

  useEffect(() => {
    localStorage.setItem(STORAGE_KEGIATAN_KEY, JSON.stringify(kegiatan));
  }, [kegiatan]);

  useEffect(() => {
    localStorage.setItem(STORAGE_PENGUMUMAN_KEY, JSON.stringify(pengumuman));
  }, [pengumuman]);

  const addKegiatan = useCallback(
    (input: KegiatanInput): KegiatanItem => {
      const created: KegiatanItem = {
        id: `keg-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        judul: input.judul.trim(),
        deskripsi: input.deskripsi.trim(),
        jadwal: input.jadwal.trim(),
        jamSelesai: input.jamSelesai?.trim() || undefined,
        lokasi: input.lokasi.trim(),
        foto: sanitizeFotoUrl(input.foto),
      };
      const next = [...kegiatan, created];
      localStorage.setItem(STORAGE_KEGIATAN_KEY, JSON.stringify(next));
      setKegiatan(next);
      addLog(user?.role ?? 'Pengurus', 'Tambah kegiatan');
      return created;
    },
    [kegiatan, user?.role, addLog]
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

      const next = kegiatan.map((item) => (item.id === id ? updated : item));
      localStorage.setItem(STORAGE_KEGIATAN_KEY, JSON.stringify(next));
      setKegiatan(next);
      addLog(user?.role ?? 'Pengurus', 'Ubah kegiatan');
      return updated;
    },
    [kegiatan, user?.role, addLog]
  );

  const deleteKegiatan = useCallback(
    (id: string): void => {
      if (!kegiatan.some((item) => item.id === id)) {
        return;
      }
      const next = kegiatan.filter((item) => item.id !== id);
      localStorage.setItem(STORAGE_KEGIATAN_KEY, JSON.stringify(next));
      setKegiatan(next);
      addLog(user?.role ?? 'Pengurus', 'Hapus kegiatan');
    },
    [kegiatan, user?.role, addLog]
  );

  const addPengumuman = useCallback(
    (input: PengumumanInput): PengumumanItem => {
      const created: PengumumanItem = {
        id: `png-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        judul: input.judul.trim(),
        isi: input.isi.trim(),
        status: input.status,
        tampilkanUntuk: input.tampilkanUntuk,
      };
      const next = [...pengumuman, created];
      localStorage.setItem(STORAGE_PENGUMUMAN_KEY, JSON.stringify(next));
      setPengumuman(next);
      addLog(user?.role ?? 'Pengurus', 'Tambah pengumuman');
      return created;
    },
    [pengumuman, user?.role, addLog]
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

      const next = pengumuman.map((item) => (item.id === id ? updated : item));
      localStorage.setItem(STORAGE_PENGUMUMAN_KEY, JSON.stringify(next));
      setPengumuman(next);
      addLog(user?.role ?? 'Pengurus', 'Ubah pengumuman');
      return updated;
    },
    [pengumuman, user?.role, addLog]
  );

  const deletePengumuman = useCallback(
    (id: string): void => {
      if (!pengumuman.some((item) => item.id === id)) {
        return;
      }
      const next = pengumuman.filter((item) => item.id !== id);
      localStorage.setItem(STORAGE_PENGUMUMAN_KEY, JSON.stringify(next));
      setPengumuman(next);
      addLog(user?.role ?? 'Pengurus', 'Hapus pengumuman');
    },
    [pengumuman, user?.role, addLog]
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
