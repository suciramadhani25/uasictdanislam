import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router';
import {
  PenggunaForm,
  type PenggunaFormValues,
} from '../components/pengguna/PenggunaForm';
import { Button, Card, useToast } from '../components/ui';
import { useAuth } from '../contexts/AuthContext';
import { useUsers } from '../contexts/UserContext';

export function AdminUbahPeranPenggunaPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { users, updateUserRoleOrStatus } = useUsers();
  const { showToast } = useToast();
  const [externalError, setExternalError] = useState<string | null>(null);

  const targetUser = users.find((item) => item.id === id);

  const handleSubmit = (values: PenggunaFormValues) => {
    if (!targetUser) {
      return;
    }

    const result = updateUserRoleOrStatus(
      targetUser.id,
      {
        peran: values.peran,
        status: values.status,
      },
      {
        actorId: user?.id,
        actorRole: user?.role ?? 'Admin',
        forceLog: true,
      }
    );

    if (!result.success) {
      setExternalError(result.message);
      showToast({
        title: 'Perubahan tidak diizinkan',
        description: result.message,
        variant: 'error',
      });
      return;
    }

    setExternalError(null);
    showToast({
      title: 'Peran pengguna diperbarui',
      description: 'Perubahan peran dan status berhasil disimpan.',
      variant: 'success',
    });
    navigate('/admin/kelola-pengguna');
  };

  return (
    <div>
      <header>
        <h1 className="text-[28px] sm:text-[32px] font-bold tracking-[-0.02em] text-[var(--am-text-title)]">
          Ubah Peran Pengguna
        </h1>
      </header>

      {!targetUser ? (
        <div className="mt-5 space-y-6">
          <Card padding="none" className="px-6 py-6 sm:px-7 sm:py-6">
            <h2 className="text-[17px] font-bold text-[var(--am-text-title)]">
              Pengguna tidak ditemukan
            </h2>
            <p className="mt-1.5 text-[14px] text-[var(--am-text-secondary)]">
              Data pengguna yang ingin Anda ubah tidak tersedia atau sudah dihapus.
            </p>
          </Card>

          <div>
            <Link to="/admin/kelola-pengguna" className="inline-block">
              <Button
                variant="primary"
                size="md"
                className="min-w-[216px] h-[44px] font-semibold"
              >
                Kembali ke Kelola Pengguna
              </Button>
            </Link>
          </div>
        </div>
      ) : (
        <PenggunaForm
          mode="edit"
          initialValues={{
            nama: targetUser.nama,
            email: targetUser.email,
            peran: targetUser.peran,
            status: targetUser.status,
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
