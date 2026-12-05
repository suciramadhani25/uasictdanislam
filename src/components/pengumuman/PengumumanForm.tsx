import { useEffect, useId, useState, type FormEvent, type ReactNode } from 'react';
import { ChevronDown } from 'lucide-react';
import { Button, Card, FormField } from '../ui';
import type { PengumumanAudience, PengumumanStatus } from '../../data/mockData';

export interface PengumumanFormValues {
  judul: string;
  isi: string;
  status: PengumumanStatus;
  tampilkanUntuk: PengumumanAudience;
}

interface PengumumanFormErrors {
  judul?: string;
  isi?: string;
}

export interface PengumumanFormProps {
  initialValues?: PengumumanFormValues;
  onCancel: () => void;
  onSubmit: (values: PengumumanFormValues) => void;
  extraActions?: ReactNode;
}

const DEFAULT_VALUES: PengumumanFormValues = {
  judul: '',
  isi: '',
  status: 'Tayang',
  tampilkanUntuk: 'Publik dan Jamaah',
};

export function PengumumanForm({
  initialValues = DEFAULT_VALUES,
  onCancel,
  onSubmit,
  extraActions,
}: PengumumanFormProps) {
  const statusId = useId();
  const audienceId = useId();

  const [judul, setJudul] = useState(initialValues.judul);
  const [isi, setIsi] = useState(initialValues.isi);
  const [status, setStatus] = useState<PengumumanStatus>(initialValues.status);
  const [tampilkanUntuk, setTampilkanUntuk] = useState<PengumumanAudience>(
    initialValues.tampilkanUntuk
  );
  const [errors, setErrors] = useState<PengumumanFormErrors>({});

  useEffect(() => {
    setJudul(initialValues.judul);
    setIsi(initialValues.isi);
    setStatus(initialValues.status);
    setTampilkanUntuk(initialValues.tampilkanUntuk);
    setErrors({});
  }, [
    initialValues.judul,
    initialValues.isi,
    initialValues.status,
    initialValues.tampilkanUntuk,
  ]);

  const validate = (): PengumumanFormErrors => {
    const nextErrors: PengumumanFormErrors = {};

    if (!judul.trim()) {
      nextErrors.judul = 'Judul pengumuman wajib diisi.';
    }
    if (!isi.trim()) {
      nextErrors.isi = 'Isi pengumuman wajib diisi.';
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

    setErrors({});
    onSubmit({
      judul: judul.trim(),
      isi: isi.trim(),
      status,
      tampilkanUntuk,
    });
  };

  const selectControlClasses =
    'min-h-[42px] w-full appearance-none rounded-[10px] border border-[var(--am-border)] bg-white px-3.5 py-2.5 pr-10 text-sm text-[var(--am-text-title)] transition-colors duration-150 focus:border-[var(--am-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--am-primary)]/15 cursor-pointer';

  return (
    <form onSubmit={handleSubmit} noValidate className="mt-5">
      <Card padding="none" className="px-6 py-6 sm:px-7 sm:py-6">
        <div className="space-y-4">
          <FormField
            label="Judul"
            type="text"
            placeholder="Judul pengumuman"
            value={judul}
            onChange={(e) => {
              setJudul(e.target.value);
              if (errors.judul) {
                setErrors((prev) => ({ ...prev, judul: undefined }));
              }
            }}
            error={errors.judul}
          />

          <FormField
            label="Isi"
            type="text"
            placeholder="Tulis informasi yang akan dipublikasikan"
            value={isi}
            onChange={(e) => {
              setIsi(e.target.value);
              if (errors.isi) {
                setErrors((prev) => ({ ...prev, isi: undefined }));
              }
            }}
            error={errors.isi}
          />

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
                onChange={(e) => setStatus(e.target.value as PengumumanStatus)}
                className={selectControlClasses}
              >
                <option value="Draft">Draft</option>
                <option value="Tayang">Tayang</option>
              </select>
              <ChevronDown
                className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--am-text-secondary)]"
                aria-hidden="true"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor={audienceId}
              className="text-sm font-medium text-[var(--am-text-title)]"
            >
              Ditampilkan untuk
            </label>
            <div className="relative">
              <select
                id={audienceId}
                value={tampilkanUntuk}
                onChange={(e) =>
                  setTampilkanUntuk(e.target.value as PengumumanAudience)
                }
                className={selectControlClasses}
              >
                <option value="Publik dan Jamaah">Publik dan Jamaah</option>
                <option value="Jamaah saja">Jamaah saja</option>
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

      {extraActions && <div className="mt-4">{extraActions}</div>}
    </form>
  );
}
