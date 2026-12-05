import { useEffect, useState, type FormEvent, type ReactNode } from 'react';
import { Button, Card, FormField } from '../ui';

export interface KegiatanFormValues {
  judul: string;
  deskripsi: string;
  jadwal: string;
  lokasi: string;
}

interface KegiatanFormErrors {
  judul?: string;
  jadwal?: string;
  lokasi?: string;
}

export interface KegiatanFormProps {
  initialValues?: KegiatanFormValues;
  onCancel: () => void;
  onSubmit: (values: KegiatanFormValues) => void;
  extraActions?: ReactNode;
}

const EMPTY_VALUES: KegiatanFormValues = {
  judul: '',
  deskripsi: '',
  jadwal: '',
  lokasi: '',
};

export function toDateTimeLocalValue(jadwal?: string): string {
  if (!jadwal) {
    return '';
  }
  const trimmed = jadwal.trim();
  const match = /^(\d{4}-\d{2}-\d{2})[T\s](\d{2}:\d{2})/.exec(trimmed);
  if (match) {
    return `${match[1]}T${match[2]}`;
  }
  return trimmed;
}

export function KegiatanForm({
  initialValues = EMPTY_VALUES,
  onCancel,
  onSubmit,
  extraActions,
}: KegiatanFormProps) {
  const [judul, setJudul] = useState(initialValues.judul);
  const [deskripsi, setDeskripsi] = useState(initialValues.deskripsi);
  const [jadwal, setJadwal] = useState(toDateTimeLocalValue(initialValues.jadwal));
  const [lokasi, setLokasi] = useState(initialValues.lokasi);
  const [errors, setErrors] = useState<KegiatanFormErrors>({});

  useEffect(() => {
    setJudul(initialValues.judul);
    setDeskripsi(initialValues.deskripsi);
    setJadwal(toDateTimeLocalValue(initialValues.jadwal));
    setLokasi(initialValues.lokasi);
    setErrors({});
  }, [
    initialValues.judul,
    initialValues.deskripsi,
    initialValues.jadwal,
    initialValues.lokasi,
  ]);

  const validate = (): KegiatanFormErrors => {
    const nextErrors: KegiatanFormErrors = {};

    if (!judul.trim()) {
      nextErrors.judul = 'Judul kegiatan wajib diisi.';
    }
    if (!jadwal.trim()) {
      nextErrors.jadwal = 'Jadwal tanggal dan waktu wajib diisi.';
    }
    if (!lokasi.trim()) {
      nextErrors.lokasi = 'Lokasi kegiatan wajib diisi.';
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
      deskripsi: deskripsi.trim(),
      jadwal: jadwal.trim(),
      lokasi: lokasi.trim(),
    });
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="mt-5">
      <Card padding="none" className="px-6 py-6 sm:px-7 sm:py-6">
        <div className="space-y-4">
          <FormField
            label="Judul Kegiatan"
            type="text"
            placeholder="Isi judul kegiatan"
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
            label="Deskripsi"
            type="text"
            placeholder="Isi deskripsi kegiatan"
            value={deskripsi}
            onChange={(e) => setDeskripsi(e.target.value)}
          />

          <FormField
            label="Jadwal"
            type="datetime-local"
            placeholder="Pilih tanggal dan waktu"
            value={jadwal}
            onChange={(e) => {
              setJadwal(e.target.value);
              if (errors.jadwal) {
                setErrors((prev) => ({ ...prev, jadwal: undefined }));
              }
            }}
            error={errors.jadwal}
          />

          <FormField
            label="Lokasi"
            type="text"
            placeholder="Aula Masjid"
            value={lokasi}
            onChange={(e) => {
              setLokasi(e.target.value);
              if (errors.lokasi) {
                setErrors((prev) => ({ ...prev, lokasi: undefined }));
              }
            }}
            error={errors.lokasi}
          />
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
