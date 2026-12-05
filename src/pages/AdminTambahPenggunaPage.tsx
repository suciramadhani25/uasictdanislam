import { useNavigate } from 'react-router';
import {
  PenggunaForm,
  type PenggunaFormValues,
} from '../components/pengguna/PenggunaForm';
import { useToast } from '../components/ui';
import { useAuth } from '../contexts/AuthContext';
import { useUsers } from '../contexts/UserContext';

const DEMO_TEMP_PASSWORD = 'demo12345';

export function AdminTambahPenggunaPage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { addUser } = useUsers();
  const { showToast } = useToast();

  const handleSubmit = (values: PenggunaFormValues) => {
    const result = addUser(
      {
        nama: values.nama,
        email: values.email,
        password: DEMO_TEMP_PASSWORD,
        peran: values.peran,
        status: values.status,
      },
      {
        actorId: user?.id,
        actorRole: user?.role ?? 'Admin',
      }
    );

    if (!result.success) {
      return { email: result.message };
    }

    showToast({
      title: `Pengguna ditambahkan. Password sementara: ${DEMO_TEMP_PASSWORD}`,
      variant: 'success',
    });
    navigate('/admin/kelola-pengguna');
  };

  return (
    <div>
      <header>
        <h1 className="text-[28px] sm:text-[32px] font-bold tracking-[-0.02em] text-[var(--am-text-title)]">
          Tambah Pengguna
        </h1>
      </header>

      <PenggunaForm
        mode="create"
        onCancel={() => navigate('/admin/kelola-pengguna')}
        onSubmit={handleSubmit}
      />
    </div>
  );
}
