import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { Badge, Button, Card } from '../components/ui';
import { useAuth } from '../contexts/AuthContext';
import { getErrorMessage } from '../lib/api';
import { getPengguna, type Pengguna } from '../lib/users';

export function AdminKelolaPenggunaPage() {
  const { user } = useAuth();
  const [users, setUsers] = useState<Pengguna[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    getPengguna()
      .then(setUsers)
      .catch((e) => setError(getErrorMessage(e)));
  }, []);

  return (
    <div>
      <h1 className="text-[28px] sm:text-[32px] font-bold text-[var(--am-text-title)]">
        Kelola Pengguna
      </h1>

      <div className="mt-5">
        <Link to="/admin/kelola-pengguna/tambah" className="block sm:inline-block">
          <Button variant="secondary" size="md" className="w-full sm:w-auto sm:min-w-[208px] h-[44px] font-semibold">
            + Tambah Pengguna
          </Button>
        </Link>
      </div>

      <Card padding="none" className="mt-5 px-6 py-5 sm:px-7 sm:py-6">
        <h2 className="text-[18px] font-bold text-[var(--am-text-title)]">Daftar Pengguna</h2>

        {error ? (
          <p role="alert" className="mt-4 text-[14px] text-[var(--am-warning-text)]">{error}</p>
        ) : !users ? (
          <p className="mt-4 text-[14px] text-[var(--am-text-secondary)]">Memuat...</p>
        ) : (
          <div className="mt-3 divide-y divide-[var(--am-border)]">
            {users.map((item) => (
              <div key={item.id} className="flex items-center justify-between gap-4 py-4">
                <div className="min-w-0">
                  <p className="text-[15.5px] font-bold text-[var(--am-text-title)] break-words">
                    {item.nama}
                  </p>
                  <div className="mt-1 flex flex-wrap items-center gap-2">
                    <span className="text-[13px] text-[var(--am-text-secondary)]">
                      {item.peran} · {item.email}
                    </span>
                    {item.status === 'Nonaktif' && <Badge variant="warning">Nonaktif</Badge>}
                  </div>
                </div>

                {item.id === user?.id ? (
                  <span className="shrink-0 text-[13px] text-[var(--am-text-secondary)]">Akun Anda</span>
                ) : (
                  <Link
                    to={`/admin/kelola-pengguna/${item.id}/ubah-peran`}
                    className="shrink-0 text-[13px] font-bold text-[var(--am-primary)] hover:underline"
                  >
                    Ubah peran
                  </Link>
                )}
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}