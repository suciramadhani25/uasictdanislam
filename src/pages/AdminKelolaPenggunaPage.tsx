import { Link } from 'react-router';
import { Badge, Button, Card } from '../components/ui';
import { useUsers } from '../contexts/UserContext';

export function AdminKelolaPenggunaPage() {
  const { users } = useUsers();

  return (
    <div>
      <header>
        <h1 className="text-[28px] sm:text-[32px] font-bold tracking-[-0.02em] text-[var(--am-text-title)]">
          Kelola Pengguna
        </h1>
      </header>

      {/* Light green info box */}
      <div className="mt-5 rounded-[14px] bg-[var(--am-pastel)] border border-[#DCECE3] px-6 py-5 sm:px-7 sm:py-6">
        <p className="text-[14px] text-[var(--am-text-title)]">
          Admin mengatur akun dan peran secara terbatas.
        </p>
      </div>

      {/* Add button */}
      <div className="mt-5">
        <Link to="/admin/kelola-pengguna/tambah" className="block sm:inline-block">
          <Button
            variant="secondary"
            size="md"
            className="w-full sm:w-auto sm:min-w-[208px] h-[44px] font-semibold"
          >
            + Tambah Pengguna
          </Button>
        </Link>
      </div>

      {/* Users list card */}
      <Card padding="none" className="mt-5 px-6 py-5 sm:px-7 sm:py-6">
        <h2 className="text-[18px] font-bold text-[var(--am-text-title)]">
          Daftar Pengguna
        </h2>

        {users.length === 0 ? (
          <p className="mt-4 text-[14px] text-[var(--am-text-secondary)]">
            Belum ada pengguna terdaftar
          </p>
        ) : (
          <div className="mt-3 divide-y divide-[var(--am-border)]">
            {users.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between gap-4 py-4 first:pt-2 last:pb-1"
              >
                <div className="min-w-0">
                  <p className="text-[15.5px] font-bold text-[var(--am-text-title)] break-words">
                    {item.nama}
                  </p>
                  <div className="mt-1 flex flex-wrap items-center gap-2">
                    <span className="text-[13px] text-[var(--am-text-secondary)]">
                      {item.peran}
                    </span>
                    {item.status === 'Nonaktif' && (
                      <Badge
                        variant="warning"
                        className="rounded-[6px] px-2 py-0.5 text-[11px] font-semibold"
                      >
                        Nonaktif
                      </Badge>
                    )}
                  </div>
                </div>

                <Link
                  to={`/admin/kelola-pengguna/${item.id}/ubah-peran`}
                  className="shrink-0 text-[13px] font-bold text-[var(--am-primary)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--am-primary)] rounded"
                >
                  Ubah peran
                </Link>
              </div>
            ))}
          </div>
        )}
      </Card>

      <p className="mt-4 text-[12.5px] text-[var(--am-text-secondary)]">
        Peran pengguna tidak boleh berubah tanpa otorisasi Admin di backend.
      </p>
    </div>
  );
}
