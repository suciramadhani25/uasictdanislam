import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { AlertTriangle, CheckCircle2, Info, X, XCircle } from 'lucide-react';

export type ToastVariant = 'success' | 'warning' | 'error' | 'info';

export interface ToastOptions {
  title: string;
  description?: string;
  variant?: ToastVariant;
  duration?: number;
}

export interface ToastItem extends ToastOptions {
  id: string;
  variant: ToastVariant;
}

interface ToastContextValue {
  toasts: ToastItem[];
  showToast: (options: ToastOptions) => string;
  dismissToast: (id: string) => void;
}

const ToastContext = createContext<ToastContextValue | undefined>(undefined);

const toastVariantConfig: Record<
  ToastVariant,
  {
    container: string;
    title: string;
    description: string;
    iconColor: string;
    Icon: typeof CheckCircle2;
  }
> = {
  success: {
    container: 'bg-white border-[var(--am-border)]',
    title: 'text-[var(--am-text-title)]',
    description: 'text-[var(--am-text-secondary)]',
    iconColor: 'text-[var(--am-primary)]',
    Icon: CheckCircle2,
  },
  info: {
    container: 'bg-[var(--am-pastel)] border-[var(--am-border)]',
    title: 'text-[var(--am-text-title)]',
    description: 'text-[var(--am-text-secondary)]',
    iconColor: 'text-[var(--am-primary)]',
    Icon: Info,
  },
  warning: {
    container: 'bg-[var(--am-warning-bg)] border-[#F2CEBC]',
    title: 'text-[var(--am-warning-text)]',
    description: 'text-[var(--am-text-title)]',
    iconColor: 'text-[var(--am-warning-text)]',
    Icon: AlertTriangle,
  },
  error: {
    container: 'bg-[var(--am-warning-bg)] border-[#E9B5A8]',
    title: 'text-[var(--am-warning-text)]',
    description: 'text-[var(--am-text-title)]',
    iconColor: 'text-[var(--am-warning-text)]',
    Icon: XCircle,
  },
};

export function ToastCard({
  toast,
  onDismiss,
}: {
  toast: ToastItem;
  onDismiss: (id: string) => void;
}) {
  const config = toastVariantConfig[toast.variant];
  const { Icon } = config;

  return (
    <div
      role="status"
      className={[
        'pointer-events-auto flex w-full max-w-sm items-start gap-3 rounded-[14px] border p-4 shadow-sm',
        'transition-all duration-150',
        config.container,
      ].join(' ')}
    >
      <Icon className={['h-5 w-5 shrink-0 mt-0.5', config.iconColor].join(' ')} aria-hidden="true" />
      <div className="min-w-0 flex-1 space-y-0.5">
        <p className={['text-sm font-semibold leading-snug', config.title].join(' ')}>
          {toast.title}
        </p>
        {toast.description && (
          <p className={['text-xs leading-relaxed', config.description].join(' ')}>
            {toast.description}
          </p>
        )}
      </div>
      <button
        type="button"
        onClick={() => onDismiss(toast.id)}
        aria-label="Tutup notifikasi"
        className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[8px] text-[var(--am-text-secondary)] hover:bg-black/5 hover:text-[var(--am-text-title)] transition-colors cursor-pointer"
      >
        <X className="h-4 w-4" aria-hidden="true" />
      </button>
    </div>
  );
}

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const timersRef = useRef<Map<string, number>>(new Map());

  const dismissToast = useCallback((id: string) => {
    const existingTimer = timersRef.current.get(id);
    if (existingTimer) {
      window.clearTimeout(existingTimer);
      timersRef.current.delete(id);
    }
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const showToast = useCallback(
    ({ title, description, variant = 'info', duration = 4000 }: ToastOptions): string => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      const newToast: ToastItem = { id, title, description, variant, duration };

      setToasts((prev) => [...prev, newToast]);

      if (duration > 0) {
        const timerId = window.setTimeout(() => {
          dismissToast(id);
        }, duration);
        timersRef.current.set(id, timerId);
      }

      return id;
    },
    [dismissToast]
  );

  const value = useMemo(
    () => ({ toasts, showToast, dismissToast }),
    [toasts, showToast, dismissToast]
  );

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div
        aria-live="polite"
        aria-label="Notifikasi"
        className="pointer-events-none fixed bottom-4 right-4 z-50 flex w-full max-w-sm flex-col gap-2.5 px-4 sm:px-0"
      >
        {toasts.map((toast) => (
          <ToastCard key={toast.id} toast={toast} onDismiss={dismissToast} />
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast(): ToastContextValue {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    throw new Error('useToast harus digunakan di dalam ToastProvider.');
  }
  return ctx;
}
