import { useEffect, useState } from 'react';
import { Link, useNavigate, useOutletContext, useParams } from 'react-router';
import { KegiatanForm, type KegiatanFormValues } from '../components/kegiatan/KegiatanForm';
import type { DashboardOutletContext } from '../components/layout/DashboardLayout';
import { Button, Card, useToast } from '../components/ui';
import { useData } from '../contexts/DataContext';

export function PengurusEditKegiatanPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { kegiatan: kegiatanList, updateKegiatan, deleteKegiatan } = useData();
  const { showToast } = useToast();
  const [confirmOpen, setConfirmOpen] = useState(false);
  const outletContext = useOutletContext<DashboardOutletContext | undefined>();
  const basePath = outletContext?.basePath ?? '/pengurus';

  const kegiatan = kegiatanList.find((item) => item.id === id);

  useEffect(() => {
    if (!confirmOpen) {
      return;
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setConfirmOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [confirmOpen]);

  const handleSubmit = (values: KegiatanFormValues) => {
    if (!kegiatan) {
      return;
    }

    updateKegiatan(kegiatan.id, {
      judul: values.judul,
      deskripsi: values.deskripsi,
      jadwal: values.jadwal,
      lokasi: values.lokasi,
    });

    showToast({
      title: 'Kegiatan diperbarui',
      description: 'Perubahan agenda kegiatan berhasil disimpan.',
      variant: 'success',
    });
    navigate(`${basePath}/kelola-kegiatan`);
  };

  const handleDeleteConfirm = () => {
    if (!kegiatan) {
      return;
    }
    deleteKegiatan(kegiatan.id);
    setConfirmOpen(false);
    showToast({
      title: 'Kegiatan dihapus',
      description: 'Agenda kegiatan berhasil dihapus.',
      variant: 'success',
    });
    navigate(`${basePath}/kelola-kegiatan`, { replace: true });
  };

  return (
    <div>
      <header>
        <h1 className="text-[28px] sm:text-[32px] font-bold tracking-[-0.02em] text-[var(--am-text-title)]">
          Edit Kegiatan
        </h1>
      </header>

      {!kegiatan ? (
        <div className="mt-5 space-y-6">
          <Card padding="none" className="px-6 py-6 sm:px-7 sm:py-6">
            <h2 className="text-[17px] font-bold text-[var(--am-text-title)]">
              Kegiatan tidak ditemukan
            </h2>
            <p className="mt-1.5 text-[14px] text-[var(--am-text-secondary)]">
              Data kegiatan yang ingin Anda ubah tidak tersedia atau sudah dihapus.
            </p>
          </Card>

          <div>
            <Link to={`${basePath}/kelola-kegiatan`} className="inline-block">
              <Button
                variant="primary"
                size="md"
                className="min-w-[216px] h-[44px] font-semibold"
              >
                Kembali ke Kelola Kegiatan
              </Button>
            </Link>
          </div>
        </div>
      ) : (
        <>
          <KegiatanForm
            initialValues={{
              judul: kegiatan.judul,
              deskripsi: kegiatan.deskripsi,
              jadwal: kegiatan.jadwal,
              lokasi: kegiatan.lokasi,
            }}
            onCancel={() => navigate(`${basePath}/kelola-kegiatan`)}
            onSubmit={handleSubmit}
            extraActions={
              <Button
                type="button"
                variant="danger"
                size="md"
                onClick={() => setConfirmOpen(true)}
                className="w-full sm:w-auto sm:min-w-[180px] h-[44px] font-semibold"
              >
                Hapus Kegiatan
              </Button>
            }
          />

          {confirmOpen && (
            <div
              className="fixed inset-0 z-50 flex items-center justify-center px-4"
              role="dialog"
              aria-modal="true"
              aria-labelledby="hapus-kegiatan-title"
            >
              <div
                className="fixed inset-0 bg-black/45"
                aria-hidden="true"
                onClick={() => setConfirmOpen(false)}
              />

              <Card
                padding="none"
                className="relative z-10 w-full max-w-[400px] px-6 py-6 shadow-lg"
              >
                <h2
                  id="hapus-kegiatan-title"
                  className="text-[18px] font-bold text-[var(--am-text-title)]"
                >
                  Hapus kegiatan ini?
                </h2>
                <p className="mt-2 text-[13.5px] leading-relaxed text-[var(--am-text-secondary)]">
                  Kegiatan <span className="font-semibold text-[var(--am-text-title)]">{kegiatan.judul}</span> akan dihapus dari daftar agenda masjid.
                </p>

                <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
                  <Button
                    type="button"
                    variant="secondary"
                    size="md"
                    onClick={() => setConfirmOpen(false)}
                    className="h-[42px] font-semibold"
                  >
                    Batal
                  </Button>
                  <Button
                    type="button"
                    variant="danger"
                    size="md"
                    onClick={handleDeleteConfirm}
                    className="h-[42px] font-semibold"
                  >
                    Hapus Kegiatan
                  </Button>
                </div>
              </Card>
            </div>
          )}
        </>
      )}
    </div>
  );
}
