import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router';
import { PenggunaForm, type PenggunaFormValues } from '../components/pengguna/PenggunaForm';
import { useToast } from '../components/ui';
import { getErrorMessage } from '../lib/api';
import { getPengguna, ubahPengguna, type Pengguna } from '../lib/users';

export function AdminUbahPeranPenggunaPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [externalError, setExternalError] = useState<string | null>(null);
  const [targetUser, setTargetUser] = useState<Pengguna | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    getPengguna()
      .then((list) => setTargetUser(list.find((item) => item.id === id) ?? null))
      .catch((e) => setExternalError(getErrorMessage(e)))
      .finally(() => setIsLoading(false));
  }, [id]);

  const handleSubmit = async (values: PenggunaFormValues) => {
    if (!targetUser) {
      return;
    }

    try {
      await ubahPengguna(targetUser.id, { peran: values.peran, status: values.status });
    } catch (error) {
      setExternalError(getErrorMessage(error));
      return;
    }

    showToast({ title: 'Peran dan status disimpan', variant: 'success' });
    navigate('/admin/kelola-pengguna');
  };

  if (isLoading) {
    return <p>Memuat...</p>;
  }

  return (
    <div>
      <h1 className="text-[28px] sm:text-[32px] font-bold text-[var(--am-text-title)]">
        Ubah Peran Pengguna
      </h1>

      {!targetUser ? (
        <p className="mt-5">
          {externalError ?? 'Pengguna tidak ditemukan.'}{' '}
          <Link to="/admin/kelola-pengguna" className="underline">
            Kembali
          </Link>
        </p>
      ) : (
        <PenggunaForm
          mode="edit"
          initialValues={{
            nama: targetUser.nama,
            email: targetUser.email,
            peran: targetUser.peran,
            status: targetUser.status,
            password: '',
          }}
          externalError={externalError}
          onClearExternalError={() => setExternalError(null)}
          onCancel={() => navigate('/admin/kelola-pengguna')}
          onSubmit={handleSubmit}
        />
      )}
    </div>
  );
}