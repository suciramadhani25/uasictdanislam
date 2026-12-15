import { useEffect, useState, type FormEvent } from 'react';
import { useNavigate, useOutletContext } from 'react-router';
import { AlertCircle } from 'lucide-react';
import type { DashboardOutletContext } from '../components/layout/DashboardLayout';
import { Button, Card, FormField, useToast } from '../components/ui';
import { useAuth } from '../contexts/AuthContext';

interface EditProfilErrors {
  name?: string;
  email?: string;
  general?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function JamaahEditProfilPage() {
  const { user, updateProfile } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const outletContext = useOutletContext<DashboardOutletContext | undefined>();
  const basePath = outletContext?.basePath ?? '/jamaah';

  const [name, setName] = useState(user?.name ?? '');
  const [email, setEmail] = useState(user?.email ?? '');
  const [phone, setPhone] = useState(user?.phone ?? '');
  const [address, setAddress] = useState(user?.address ?? '');
  const [errors, setErrors] = useState<EditProfilErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (user) {
      setName(user.name);
      setEmail(user.email);
      setPhone(user.phone ?? '');
      setAddress(user.address ?? '');
    }
  }, [user]);

  const validate = (): EditProfilErrors => {
    const nextErrors: EditProfilErrors = {};

    if (!name.trim()) {
      nextErrors.name = 'Nama wajib diisi.';
    }

    const emailTrimmed = email.trim();
    if (!emailTrimmed) {
      nextErrors.email = 'Email wajib diisi.';
    } else if (!EMAIL_REGEX.test(emailTrimmed)) {
      nextErrors.email = 'Masukkan alamat email yang valid.';
    }

    return nextErrors;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (isSubmitting) {
      return;
    }

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    const result = await updateProfile({
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      address: address.trim(),
    });
    setIsSubmitting(false);

    if (!result.success) {
      // Pesan yang menyebut email ditampilkan di bawah kolom email, sisanya di atas form.
      if (/email/i.test(result.message)) {
        setErrors({ email: result.message });
      } else {
        setErrors({ general: result.message });
      }
      return;
    }

    setErrors({});
    showToast({
      title: 'Profil diperbarui',
      description: 'Perubahan data akun berhasil disimpan.',
      variant: 'success',
    });
    navigate(`${basePath}/profil`);
  };

  return (
    <div>
      <header>
        <h1 className="text-[28px] sm:text-[32px] font-bold tracking-[-0.02em] text-[var(--am-text-title)]">
          Edit Profil
        </h1>
      </header>

      <form onSubmit={handleSubmit} noValidate className="mt-5">
        {errors.general && (
          <div
            role="alert"
            className="mb-4 flex items-start gap-2 rounded-[10px] bg-[var(--am-warning-bg)] px-3.5 py-2.5 text-xs font-medium text-[var(--am-warning-text)]"
          >
            <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
            <span>{errors.general}</span>
          </div>
        )}

        <Card padding="none" className="px-6 py-6 sm:px-7 sm:py-6">
          <h2 className="text-[18px] font-bold text-[var(--am-text-title)]">
            Identitas Akun
          </h2>

          <div className="mt-5 space-y-4">
            <FormField
              label="Nama"
              type="text"
              placeholder="Masukkan nama lengkap"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (errors.name) {
                  setErrors((prev) => ({ ...prev, name: undefined }));
                }
              }}
              error={errors.name}
            />

            <FormField
              label="Email"
              type="email"
              placeholder="nama@email.com"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (errors.email) {
                  setErrors((prev) => ({ ...prev, email: undefined }));
                }
              }}
              error={errors.email}
            />

            <FormField
              label="Nomor Telepon (opsional)"
              type="tel"
              placeholder="Tidak wajib diisi"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />

            <FormField
              label="Alamat (opsional)"
              type="text"
              placeholder="Tidak wajib diisi"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
            />
          </div>
        </Card>

        <div className="mt-5 flex flex-wrap items-center gap-3.5">
          <Button
            type="button"
            variant="secondary"
            size="md"
            onClick={() => navigate(`${basePath}/profil`)}
            className="min-w-[180px] h-[44px] font-semibold"
          >
            Batal
          </Button>
          <Button
            type="submit"
            variant="primary"
            size="md"
            disabled={isSubmitting}
            className="min-w-[200px] h-[44px] font-semibold"
          >
            {isSubmitting ? 'Memproses...' : 'Simpan'}
          </Button>
        </div>
      </form>
    </div>
  );
}