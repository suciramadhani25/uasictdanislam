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
  INITIAL_ACCESS_LOGS_MOCK,
  formatLogWaktu,
  type AccessLogEntry,
  type UserRole,
} from '../data/mockData';

const STORAGE_ACCESS_LOGS_KEY = 'amanahmasjid_access_logs';

export interface AccessLogContextValue {
  logs: AccessLogEntry[];
  addLog: (peran: UserRole, aksi: string) => AccessLogEntry;
  reloadLogs: () => void;
}

const AccessLogContext = createContext<AccessLogContextValue | undefined>(undefined);

function isValidRole(role: unknown): role is UserRole {
  return role === 'Jamaah' || role === 'Pengurus' || role === 'Admin';
}

function isValidLogEntry(item: unknown): item is AccessLogEntry {
  if (!item || typeof item !== 'object') {
    return false;
  }
  const candidate = item as Record<string, unknown>;
  return (
    typeof candidate.id === 'string' &&
    typeof candidate.waktu === 'string' &&
    isValidRole(candidate.peran) &&
    typeof candidate.aksi === 'string'
  );
}

function readStoredLogs(): AccessLogEntry[] {
  try {
    const raw = localStorage.getItem(STORAGE_ACCESS_LOGS_KEY);
    if (!raw) {
      localStorage.setItem(
        STORAGE_ACCESS_LOGS_KEY,
        JSON.stringify(INITIAL_ACCESS_LOGS_MOCK)
      );
      return INITIAL_ACCESS_LOGS_MOCK;
    }
    const parsed = JSON.parse(raw) as unknown;
    if (Array.isArray(parsed) && parsed.every(isValidLogEntry)) {
      return parsed;
    }
  } catch {
    // Fallback to initial seed logs if localStorage is corrupted
  }
  localStorage.setItem(
    STORAGE_ACCESS_LOGS_KEY,
    JSON.stringify(INITIAL_ACCESS_LOGS_MOCK)
  );
  return INITIAL_ACCESS_LOGS_MOCK;
}

export function AccessLogProvider({ children }: { children: ReactNode }) {
  const [logs, setLogs] = useState<AccessLogEntry[]>(() => readStoredLogs());

  useEffect(() => {
    localStorage.setItem(STORAGE_ACCESS_LOGS_KEY, JSON.stringify(logs));
  }, [logs]);

  const addLog = useCallback((peran: UserRole, aksi: string): AccessLogEntry => {
    const entry: AccessLogEntry = {
      id: `log-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      waktu: formatLogWaktu(new Date()),
      peran,
      aksi: aksi.trim(),
    };

    setLogs((prev) => {
      const next = [entry, ...prev];
      localStorage.setItem(STORAGE_ACCESS_LOGS_KEY, JSON.stringify(next));
      return next;
    });

    return entry;
  }, []);

  const reloadLogs = useCallback(() => {
    setLogs(readStoredLogs());
  }, []);

  const value = useMemo<AccessLogContextValue>(
    () => ({
      logs,
      addLog,
      reloadLogs,
    }),
    [logs, addLog, reloadLogs]
  );

  return (
    <AccessLogContext.Provider value={value}>{children}</AccessLogContext.Provider>
  );
}

export function useAccessLog(): AccessLogContextValue {
  const ctx = useContext(AccessLogContext);
  if (!ctx) {
    throw new Error('useAccessLog harus digunakan di dalam AccessLogProvider.');
  }
  return ctx;
}
