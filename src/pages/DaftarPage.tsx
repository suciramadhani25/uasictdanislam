import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router';
import { AlertCircle, ArrowLeft } from 'lucide-react';
import { Button, Card, FormField, useToast } from '../components/ui';
import { useAuth } from '../contexts/AuthContext';

interface DaftarFormErrors {
  name?: string;
  email?: string;
  password?: string;
  agreed?: string;
  general?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function DaftarPage() {
  const navigate = useNavigate();
  const { register } = useAuth();
  const { showToast } = useToast();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [agreed, setAgreed] = useState(false);
  const [errors, setErrors] = useState<DaftarFormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = (): DaftarFormErrors => {
    const nextErrors: DaftarFormErrors = {};

    if (!name.trim()) {
      nextErrors.name = 'Nama lengkap wajib diisi.';
    }

    const emailTrimmed = email.trim();
    if (!emailTrimmed) {
      nextErrors.email = 'Email wajib diisi.';
    } else if (!EMAIL_REGEX.test(emailTrimmed)) {
      nextErrors.email = 'Masukkan alamat email yang valid.';
    }

    if (!password) {
      nextErrors.password = 'Password wajib diisi.';
    } else if (password.length < 8) {
      nextErrors.password = 'Password minimal 8 karakter.';
    }

    if (!agreed) {
      nextErrors.agreed = 'Anda wajib menyetujui penggunaan data untuk membuat akun.';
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
    const result = await register({
      name: name.trim(),
      email: email.trim(),
      password,
      consent: agreed,
      role: 'Jamaah',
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
      title: 'Akun berhasil dibuat',
      description: 'Selamat datang di AmanahMasjid.',
      variant: 'success',
    });
    navigate('/jamaah/dashboard', { replace: true });
  };

  return (
    <main className="min-h-screen bg-[var(--am-bg-page)] px-6 py-12 sm:px-10 sm:py-16">
      <div className="mx-auto max-w-[920px] lg:pl-16">
        <header>
          <h1 className="text-[28px] sm:text-[32px] font-bold tracking-[-0.02em] text-[var(--am-text-title)]">
            Daftar sebagai Jamaah
          </h1>
          <p className="mt-1.5 text-[14px] text-[var(--am-text-secondary)]">
            Hanya data yang diperlukan untuk layanan masjid.
          </p>
        </header>

        <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-4">
          {errors.general && (
            <div
              role="alert"
              className="flex items-start gap-2 rounded-[10px] bg-[var(--am-warning-bg)] px-3.5 py-2.5 text-xs font-medium text-[var(--am-warning-text)]"
            >
              <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{errors.general}</span>
            </div>
          )}

          <FormField
            label="Nama lengkap"
            type="text"
            placeholder="Nama Anda"
            autoComplete="name"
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
            autoComplete="email"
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
            label="Password"
            type="password"
            placeholder="Minimal 8 karakter"
            autoComplete="new-password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              if (errors.password) {
                setErrors((prev) => ({ ...prev, password: undefined }));
              }
            }}
            error={errors.password}
          />

          <div className="pt-2">
            <Card
              padding="none"
              className={[
                'px-5 py-4 transition-colors duration-150',
                errors.agreed
                  ? 'border-[var(--am-warning-text)] bg-[var(--am-warning-bg)]/35'
                  : '',
              ]
                .filter(Boolean)
                .join(' ')}
            >
              <label className="flex items-start gap-2.5 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={agreed}
                  onChange={(e) => {
                    setAgreed(e.target.checked);
                    if (errors.agreed) {
                      setErrors((prev) => ({ ...prev, agreed: undefined }));
                    }
                  }}
                  aria-invalid={Boolean(errors.agreed)}
                  aria-describedby="consent-helper consent-error"
                  className="mt-0.5 h-4 w-4 shrink-0 rounded border-[var(--am-border)] text-[var(--am-primary)] accent-[var(--am-primary)] focus:ring-2 focus:ring-[var(--am-primary)]/20 cursor-pointer"
                />
                <span className="text-[13.5px] font-bold text-[var(--am-text-title)] leading-snug">
                  Saya menyetujui penggunaan data
                </span>
              </label>
              <p
                id="consent-helper"
                className="mt-1.5 text-[12.5px] leading-relaxed text-[var(--am-text-secondary)]"
              >
                Persetujuan diberikan untuk pengelolaan akun; no. telepon dan alamat tetap opsional.
              </p>
            </Card>

            {errors.agreed && (
              <p
                id="consent-error"
                role="alert"
                className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-medium text-[var(--am-warning-text)]"
              >
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{errors.agreed}</span>
              </p>
            )}
          </div>

          <div className="pt-2 space-y-3">
            <Button
              type="submit"
              variant="primary"
              size="md"
              fullWidth
              disabled={isSubmitting}
              className="h-[46px] text-[14px] font-semibold"
            >
              {isSubmitting ? 'Memproses...' : 'Buat Akun'}
            </Button>

            <Link to="/" className="block">
              <Button
                type="button"
                variant="secondary"
                size="md"
                fullWidth
                leftIcon={<ArrowLeft className="h-4 w-4" />}
                className="h-[44px] text-[14px] font-semibold"
              >
                Kembali ke Beranda
              </Button>
            </Link>
          </div>
        </form>
      </div>
    </main>
  );
}