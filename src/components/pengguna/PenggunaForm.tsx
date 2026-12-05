import { useEffect, useId, useState, type FormEvent } from 'react';
import { AlertCircle, ChevronDown } from 'lucide-react';
import { Button, Card, FormField } from '../ui';
import type { UserRole, UserStatus } from '../../data/mockData';

export interface PenggunaFormValues {
  nama: string;
  email: string;
  peran: UserRole;
  status: UserStatus;
}

interface PenggunaFormErrors {
  nama?: string;
  email?: string;
}

export interface PenggunaFormProps {
  mode: 'create' | 'edit';
  initialValues?: PenggunaFormValues;
  externalError?: string | null;
  onClearExternalError?: () => void;
  onCancel: () => void;
  onSubmit: (values: PenggunaFormValues) => PenggunaFormErrors | void;
}

const DEFAULT_VALUES: PenggunaFormValues = {
  nama: '',
  email: '',
  peran: 'Jamaah',
  status: 'Aktif',
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function PenggunaForm({
  mode,
  initialValues = DEFAULT_VALUES,
  externalError,
  onClearExternalError,
  onCancel,
  onSubmit,
}: PenggunaFormProps) {
  const peranId = useId();
  const statusId = useId();

  const [nama, setNama] = useState(initialValues.nama);
  const [email, setEmail] = useState(initialValues.email);
  const [peran, setPeran] = useState<UserRole>(initialValues.peran);
  const [status, setStatus] = useState<UserStatus>(initialValues.status);
  const [errors, setErrors] = useState<PenggunaFormErrors>({});

  useEffect(() => {
    setNama(initialValues.nama);
    setEmail(initialValues.email);
    setPeran(initialValues.peran);
    setStatus(initialValues.status);
    setErrors({});
  }, [
    initialValues.nama,
    initialValues.email,
    initialValues.peran,
    initialValues.status,
  ]);

  const isEditMode = mode === 'edit';

  const validate = (): PenggunaFormErrors => {
    if (isEditMode) {
      return {};
    }

    const nextErrors: PenggunaFormErrors = {};
    if (!nama.trim()) {
      nextErrors.nama = 'Nama pengguna wajib diisi.';
    }

    const emailTrimmed = email.trim();
    if (!emailTrimmed) {
      nextErrors.email = 'Email wajib diisi.';
    } else if (!EMAIL_REGEX.test(emailTrimmed)) {
      nextErrors.email = 'Masukkan alamat email yang valid.';
    }

    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const serverErrors = onSubmit({
      nama: nama.trim(),
      email: email.trim().toLowerCase(),
      peran,
      status,
    });

    if (serverErrors && Object.keys(serverErrors).length > 0) {
      setErrors(serverErrors);
      return;
    }

    setErrors({});
  };

  const selectControlClasses =
    'min-h-[42px] w-full appearance-none rounded-[10px] border border-[var(--am-border)] bg-white px-3.5 py-2.5 pr-10 text-sm text-[var(--am-text-title)] transition-colors duration-150 focus:border-[var(--am-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--am-primary)]/15 cursor-pointer';

  return (
    <form onSubmit={handleSubmit} noValidate className="mt-5">
      <Card padding="none" className="px-6 py-6 sm:px-7 sm:py-6">
        {externalError && (
          <div
            role="alert"
            className="mb-4 flex items-start gap-2 rounded-[10px] bg-[var(--am-warning-bg)] border border-[#F5D6C5] px-4 py-3 text-[13.5px] font-medium text-[var(--am-warning-text)]"
          >
            <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
            <span>{externalError}</span>
          </div>
        )}

        <div className="space-y-4">
          <FormField
            label="Nama"
            type="text"
            placeholder="Nama pengguna"
            value={nama}
            readOnly={isEditMode}
            aria-readonly={isEditMode ? 'true' : undefined}
            className={
              isEditMode
                ? 'bg-[#F4F8F6] text-[var(--am-text-secondary)] cursor-not-allowed'
                : undefined
            }
            onChange={(e) => {
              if (isEditMode) {
                return;
              }
              setNama(e.target.value);
              if (errors.nama) {
                setErrors((prev) => ({ ...prev, nama: undefined }));
              }
            }}
            error={errors.nama}
          />

          <FormField
            label="Email"
            type="email"
            placeholder="nama@email.com"
            value={email}
            readOnly={isEditMode}
            aria-readonly={isEditMode ? 'true' : undefined}
            className={
              isEditMode
                ? 'bg-[#F4F8F6] text-[var(--am-text-secondary)] cursor-not-allowed'
                : undefined
            }
            onChange={(e) => {
              if (isEditMode) {
                return;
              }
              setEmail(e.target.value);
              if (errors.email) {
                setErrors((prev) => ({ ...prev, email: undefined }));
              }
            }}
            error={errors.email}
          />

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor={peranId}
              className="text-sm font-medium text-[var(--am-text-title)]"
            >
              Peran
            </label>
            <div className="relative">
              <select
                id={peranId}
                value={peran}
                onChange={(e) => {
                  setPeran(e.target.value as UserRole);
                  if (externalError && onClearExternalError) {
                    onClearExternalError();
                  }
                }}
                className={selectControlClasses}
              >
                <option value="Jamaah">Jamaah</option>
                <option value="Pengurus">Pengurus</option>
                <option value="Admin">Admin</option>
              </select>
              <ChevronDown
                className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--am-text-secondary)]"
                aria-hidden="true"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor={statusId}
              className="text-sm font-medium text-[var(--am-text-title)]"
            >
              Status
            </label>
            <div className="relative">
              <select
                id={statusId}
                value={status}
                onChange={(e) => {
                  setStatus(e.target.value as UserStatus);
                  if (externalError && onClearExternalError) {
                    onClearExternalError();
                  }
                }}
                className={selectControlClasses}
              >
                <option value="Aktif">Aktif</option>
                <option value="Nonaktif">Nonaktif</option>
              </select>
              <ChevronDown
                className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--am-text-secondary)]"
                aria-hidden="true"
              />
            </div>
          </div>
        </div>
      </Card>

      <div className="mt-5 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3.5">
        <Button
          type="button"
          variant="secondary"
          size="md"
          onClick={onCancel}
          className="w-full sm:w-auto sm:min-w-[180px] h-[44px] font-semibold"
        >
          Batal
        </Button>

        <Button
          type="submit"
          variant="primary"
          size="md"
          className="w-full sm:w-auto sm:min-w-[190px] h-[44px] font-semibold"
        >
          Simpan (Demo)
        </Button>
      </div>
    </form>
  );
}
