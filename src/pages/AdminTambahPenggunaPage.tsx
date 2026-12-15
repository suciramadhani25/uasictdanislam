import { useNavigate } from 'react-router';
import { PenggunaForm, type PenggunaFormValues } from '../components/pengguna/PenggunaForm';
import { useToast } from '../components/ui';
import { ApiError, getErrorMessage } from '../lib/api';
import { tambahPengguna } from '../lib/users';

export function AdminTambahPenggunaPage() {
  const navigate = useNavigate();
  const { showToast } = useToast();

  const handleSubmit = async (values: PenggunaFormValues) => {
    try {
      await tambahPengguna(values);
    } catch (error) {
      if (error instanceof ApiError && error.errors?.email) {
        return { email: getErrorMessage(error) };
      }
      showToast({ title: 'Gagal menambah pengguna', description: getErrorMessage(error), variant: 'error' });
      return;
    }

    showToast({ title: 'Pengguna ditambahkan', variant: 'success' });
    navigate('/admin/kelola-pengguna');
  };

  return (
    <div>
      <h1 className="text-[28px] sm:text-[32px] font-bold text-[var(--am-text-title)]">
        Tambah Pengguna
      </h1>
      <PenggunaForm
        mode="create"
        onCancel={() => navigate('/admin/kelola-pengguna')}
        onSubmit={handleSubmit}
      />
    </div>
  );
}