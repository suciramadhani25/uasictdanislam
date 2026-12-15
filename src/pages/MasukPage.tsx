import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router';
import { AlertCircle, ArrowLeft } from 'lucide-react';
import { AmanahMasjidLogo } from '../components/brand/AmanahMasjidLogo';
import { Badge, Button, Card, FormField, useToast } from '../components/ui';
import { useAuth } from '../contexts/AuthContext';
import type { UserRole } from '../data/mockData';

interface MasukFormErrors {
  email?: string;
  password?: string;
  general?: string;
}

const ROLE_OPTIONS: UserRole[] = ['Jamaah', 'Pengurus', 'Admin'];

export function MasukPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const { showToast } = useToast();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [selectedRole, setSelectedRole] = useState<UserRole>('Jamaah');
  const [errors, setErrors] = useState<MasukFormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (isSubmitting) {
      return;
    }

    const nextErrors: MasukFormErrors = {};
    if (!email.trim()) {
      nextErrors.email = 'Email wajib diisi.';
    }
    if (!password) {
      nextErrors.password = 'Password wajib diisi.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setIsSubmitting(true);
    const result = await login({
      email: email.trim(),
      password,
      role: selectedRole,
    });
    setIsSubmitting(false);

    if (!result.success) {
      setErrors({ general: result.message });
      return;
    }

    setErrors({});
    showToast({
      title: 'Berhasil masuk',
      description: result.message,
      variant: 'success',
    });
    const targetDashboard =
      result.user?.role === 'Admin'
        ? '/admin/dashboard'
        : result.user?.role === 'Pengurus'
          ? '/pengurus/dashboard'
          : '/jamaah/dashboard';
    navigate(targetDashboard, { replace: true });
  };

  return (
    <main className="min-h-screen grid grid-cols-1 lg:grid-cols-12">
      {/* Left dark green branding panel */}
      <section className="lg:col-span-5 bg-[var(--am-sidebar)] text-white px-8 py-8 sm:px-12 sm:py-10 flex flex-col justify-between">
        <div>
          <Link to="/" className="inline-block whitespace-nowrap">
            <AmanahMasjidLogo size="md" variant="dark" />
          </Link>
        </div>

        <div className="my-12 lg:my-auto max-w-[380px]">
          <Badge
            variant="default"
            className="rounded-full px-3.5 py-1 text-[11px] font-semibold tracking-[0.06em] uppercase text-[var(--am-text-title)]"
          >
            PRIVACY BY DESIGN
          </Badge>

          <h1 className="mt-5 text-[30px] sm:text-[34px] font-bold tracking-[-0.02em] leading-[1.2] text-white">
            Masjid lebih terhubung, data tetap amanah.
          </h1>

          <p className="mt-4 text-[14.5px] leading-[1.6] text-white/80">
            Informasi dan kegiatan Masjid Al-Amanah dengan kontrol akses dan transparansi data.
          </p>
        </div>

        <div className="hidden lg:block" aria-hidden="true" />
      </section>

      {/* Right login card */}
      <section className="lg:col-span-7 bg-[var(--am-bg-page)] flex items-center justify-center px-6 py-10 sm:px-10">
        <Card padding="none" className="w-full max-w-[460px] px-7 py-8 sm:px-9 sm:py-9">
          <header>
            <h2 className="text-[24px] sm:text-[26px] font-bold tracking-[-0.02em] text-[var(--am-text-title)]">
              Selamat datang kembali
            </h2>
            <p className="mt-1 text-[13.5px] text-[var(--am-text-secondary)]">
              Masuk untuk mengelola akun AmanahMasjid.
            </p>
          </header>

          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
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
              label="Email"
              type="email"
              placeholder="nama@email.com"
              autoComplete="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (errors.email || errors.general) {
                  setErrors((prev) => ({ ...prev, email: undefined, general: undefined }));
                }
              }}
              error={errors.email}
            />

            <FormField
              label="Password"
              type="password"
              placeholder="Masukkan password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (errors.password || errors.general) {
                  setErrors((prev) => ({
                    ...prev,
                    password: undefined,
                    general: undefined,
                  }));
                }
              }}
              error={errors.password}
            />

            <div>
              <p className="text-sm font-medium text-[var(--am-text-title)]">
                Masuk sebagai
              </p>
              <div className="mt-2 grid grid-cols-3 gap-3">
                {ROLE_OPTIONS.map((role) => {
                  const isActive = selectedRole === role;

                  return (
                    <button
                      key={role}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => {
                        setSelectedRole(role);
                        if (errors.general) {
                          setErrors((prev) => ({ ...prev, general: undefined }));
                        }
                      }}
                      className={[
                        'h-[44px] rounded-[10px] px-2 text-[12.5px] sm:text-[13.5px] font-semibold transition-colors cursor-pointer whitespace-nowrap',
                        isActive
                          ? 'bg-[var(--am-pastel)] border border-[#D4E8DC] text-[var(--am-text-title)]'
                          : 'bg-white border border-[var(--am-border)] text-[var(--am-text-title)] hover:bg-[var(--am-bg-page)]',
                      ].join(' ')}
                    >
                      {role}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pt-2 space-y-3">
              <Button
                type="submit"
                variant="primary"
                size="md"
                fullWidth
                disabled={isSubmitting}
                className="h-[44px] text-[14px] font-semibold"
              >
                {isSubmitting ? 'Memproses...' : 'Masuk ke Akun'}
              </Button>

              <Link to="/daftar" className="block">
                <Button
                  type="button"
                  variant="secondary"
                  size="md"
                  fullWidth
                  className="h-[44px] text-[14px] font-semibold"
                >
                  Daftar sebagai Jamaah
                </Button>
              </Link>
            </div>
          </form>

          <div className="mt-5 pt-4 border-t border-[var(--am-border)]">
            <Link
              to="/"
              className="inline-flex w-full min-h-[40px] items-center justify-center gap-2 rounded-[10px] px-4 py-2 text-sm font-medium text-[var(--am-text-secondary)] hover:bg-[var(--am-pastel)] hover:text-[var(--am-text-title)] transition-colors"
            >
              <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Kembali ke Beranda</span>
            </Link>
          </div>
        </Card>
      </section>
    </main>
  );
}