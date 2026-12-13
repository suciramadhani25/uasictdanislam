import { useState } from 'react';
import { Link, useNavigate, useOutletContext } from 'react-router';
import { AlertCircle } from 'lucide-react';
import type { DashboardOutletContext } from '../components/layout/DashboardLayout';
import { Button, FormField, useToast } from '../components/ui';
import { useAuth } from '../contexts/AuthContext';

export function JamaahHapusAkunPage() {
  const [confirmationText, setConfirmationText] = useState('');
  const [password, setPassword] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const { deleteAccount } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const outletContext = useOutletContext<DashboardOutletContext | undefined>();
  const basePath = outletContext?.basePath ?? '/jamaah';

  const isConfirmed = confirmationText === 'HAPUS' && password !== '';

  const handleDeleteAccount = async () => {
    if (!isConfirmed) {
      return;
    }

    setIsDeleting(true);
    const result = await deleteAccount(password);
    setIsDeleting(false);

    if (!result.success) {
      setErrorMessage(result.message);
      showToast({
        title: 'Gagal menghapus akun',
        description: result.message,
        variant: 'error',
      });
      return;
    }

    outletContext?.skipAuthRedirect();
    showToast({ title: 'Akun berhasil dihapus', variant: 'success' });
    navigate('/', { replace: true });
  };

  return (
    <div>
      <header>
        <h1 className="text-[28px] sm:text-[32px] font-bold tracking-[-0.02em] text-[var(--am-text-title)]">
          Hapus Akun
        </h1>
      </header>

      <div className="mt-5 rounded-[14px] bg-[var(--am-warning-bg)] border border-[#F5D6C5] px-6 py-5 sm:px-7 sm:py-6">
        <h2 className="text-[16px] font-bold text-[var(--am-warning-text)]">
          Konfirmasi penghapusan akun
        </h2>
        <p className="mt-2 text-[13px] text-[var(--am-text-secondary)]">
          Akun akan dihapus permanen. Pastikan data yang diperlukan sudah diekspor.
        </p>
      </div>

      {errorMessage && (
        <div
          role="alert"
          className="mt-4 flex items-start gap-2 rounded-[10px] bg-[var(--am-warning-bg)] border border-[#F5D6C5] px-4 py-3 text-[13.5px] font-medium text-[var(--am-warning-text)]"
        >
          <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{errorMessage}</span>
        </div>
      )}

      <div className="mt-5 max-w-[380px] space-y-4">
        <FormField
          label="Ketik HAPUS untuk konfirmasi"
          type="text"
          placeholder="HAPUS"
          autoComplete="off"
          value={confirmationText}
          onChange={(e) => {
            setConfirmationText(e.target.value);
            setErrorMessage(null);
          }}
        />
        <FormField
          label="Password akun"
          type="password"
          autoComplete="current-password"
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
            setErrorMessage(null);
          }}
        />
      </div>

      <div className="mt-6 flex flex-col gap-3 max-w-[196px]">
        <Link to={`${basePath}/privasi`} className="block">
          <Button type="button" variant="secondary" size="md" fullWidth className="h-[44px] font-semibold">
            Batal
          </Button>
        </Link>

        <Button
          type="button"
          variant="danger"
          size="md"
          fullWidth
          disabled={!isConfirmed || isDeleting}
          onClick={handleDeleteAccount}
          className="h-[44px] font-semibold"
        >
          {isDeleting ? 'Menghapus...' : 'Hapus Akun'}
        </Button>
      </div>
    </div>
  );
}