import { useRef } from 'react';
import { Button, Card } from '../components/ui';
import { useAccessLog } from '../contexts/AccessLogContext';
import { useAuth } from '../contexts/AuthContext';

export function AdminLogAksesPage() {
  const { user } = useAuth();
  const { logs, addLog, reloadLogs } = useAccessLog();
  const listCardRef = useRef<HTMLDivElement>(null);

  const handleRefreshAndLog = () => {
    reloadLogs();
    addLog(user?.role ?? 'Admin', 'Lihat log akses');
    listCardRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div>
      <header>
        <h1 className="text-[28px] sm:text-[32px] font-bold tracking-[-0.02em] text-[var(--am-text-title)]">
          Log Akses
        </h1>
      </header>

      {/* Light green accountability box */}
      <div className="mt-5 rounded-[14px] bg-[var(--am-pastel)] border border-[#DCECE3] px-6 py-5 sm:px-7 sm:py-6">
        <p className="text-[14px] text-[var(--am-text-title)]">
          Riwayat akses data dicatat sebagai bentuk akuntabilitas.
        </p>
      </div>

      {/* Action button */}
      <div className="mt-5">
        <Button
          type="button"
          variant="secondary"
          size="md"
          onClick={handleRefreshAndLog}
          className="w-full sm:w-auto sm:min-w-[208px] h-[44px] font-semibold"
        >
          Lihat Catatan Akses
        </Button>
      </div>

      {/* Read-only access logs card */}
      <div ref={listCardRef} className="mt-5">
        <Card padding="none" className="px-6 py-5 sm:px-7 sm:py-6">
          <h2 className="text-[18px] font-bold text-[var(--am-text-title)]">
            Daftar Akses
          </h2>

          {logs.length === 0 ? (
            <p className="mt-4 text-[14px] text-[var(--am-text-secondary)]">
              Belum ada catatan akses
            </p>
          ) : (
            <div className="mt-3 divide-y divide-[var(--am-border)]">
              {logs.map((entry) => (
                <div
                  key={entry.id}
                  className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5 sm:gap-4 py-4 first:pt-2 last:pb-1"
                >
                  <div className="min-w-0">
                    <p className="text-[15.5px] font-bold text-[var(--am-text-title)] tabular-nums">
                      {entry.waktu}
                    </p>
                    <p className="mt-1 text-[13px] text-[var(--am-text-secondary)]">
                      {entry.peran}
                    </p>
                  </div>

                  <span className="text-[13px] font-bold text-[var(--am-primary)] sm:shrink-0 sm:text-right">
                    {entry.aksi}
                  </span>
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
