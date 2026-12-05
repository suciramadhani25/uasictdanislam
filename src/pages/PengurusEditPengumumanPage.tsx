import { useEffect, useState } from 'react';
import { Link, useNavigate, useOutletContext, useParams } from 'react-router';
import type { DashboardOutletContext } from '../components/layout/DashboardLayout';
import {
  PengumumanForm,
  type PengumumanFormValues,
} from '../components/pengumuman/PengumumanForm';
import { Button, Card, useToast } from '../components/ui';
import { useData } from '../contexts/DataContext';

export function PengurusEditPengumumanPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { pengumuman: pengumumanList, updatePengumuman, deletePengumuman } = useData();
  const { showToast } = useToast();
  const [confirmOpen, setConfirmOpen] = useState(false);
  const outletContext = useOutletContext<DashboardOutletContext | undefined>();
  const basePath = outletContext?.basePath ?? '/pengurus';

  const pengumuman = pengumumanList.find((item) => item.id === id);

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

  const handleSubmit = (values: PengumumanFormValues) => {
    if (!pengumuman) {
      return;
    }

    updatePengumuman(pengumuman.id, {
      judul: values.judul,
      isi: values.isi,
      status: values.status,
      tampilkanUntuk: values.tampilkanUntuk,
    });

    showToast({
      title: 'Pengumuman diperbarui',
      description: 'Perubahan pengumuman berhasil disimpan.',
      variant: 'success',
    });
    navigate(`${basePath}/kelola-pengumuman`);
  };

  const handleDeleteConfirm = () => {
    if (!pengumuman) {
      return;
    }
    deletePengumuman(pengumuman.id);
    setConfirmOpen(false);
    showToast({
      title: 'Pengumuman dihapus',
      description: 'Pengumuman berhasil dihapus dari daftar.',
      variant: 'success',
    });
    navigate(`${basePath}/kelola-pengumuman`, { replace: true });
  };

  return (
    <div>
      <header>
        <h1 className="text-[28px] sm:text-[32px] font-bold tracking-[-0.02em] text-[var(--am-text-title)]">
          Edit Pengumuman
        </h1>
      </header>

      {!pengumuman ? (
        <div className="mt-5 space-y-6">
          <Card padding="none" className="px-6 py-6 sm:px-7 sm:py-6">
            <h2 className="text-[17px] font-bold text-[var(--am-text-title)]">
              Pengumuman tidak ditemukan
            </h2>
            <p className="mt-1.5 text-[14px] text-[var(--am-text-secondary)]">
              Data pengumuman yang ingin Anda ubah tidak tersedia atau sudah dihapus.
            </p>
          </Card>

          <div>
            <Link to={`${basePath}/kelola-pengumuman`} className="inline-block">
              <Button
                variant="primary"
                size="md"
                className="min-w-[232px] h-[44px] font-semibold"
              >
                Kembali ke Kelola Pengumuman
              </Button>
            </Link>
          </div>
        </div>
      ) : (
        <>
          <PengumumanForm
            initialValues={{
              judul: pengumuman.judul,
              isi: pengumuman.isi,
              status: pengumuman.status,
              tampilkanUntuk: pengumuman.tampilkanUntuk,
            }}
            onCancel={() => navigate(`${basePath}/kelola-pengumuman`)}
            onSubmit={handleSubmit}
            extraActions={
              <Button
                type="button"
                variant="danger"
                size="md"
                onClick={() => setConfirmOpen(true)}
                className="w-full sm:w-auto sm:min-w-[180px] h-[44px] font-semibold"
              >
                Hapus Pengumuman
              </Button>
            }
          />

          {confirmOpen && (
            <div
              className="fixed inset-0 z-50 flex items-center justify-center px-4"
              role="dialog"
              aria-modal="true"
              aria-labelledby="hapus-pengumuman-title"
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
                  id="hapus-pengumuman-title"
                  className="text-[18px] font-bold text-[var(--am-text-title)]"
                >
                  Hapus pengumuman ini?
                </h2>
                <p className="mt-2 text-[13.5px] leading-relaxed text-[var(--am-text-secondary)]">
                  Pengumuman <span className="font-semibold text-[var(--am-text-title)]">{pengumuman.judul}</span> akan dihapus dari daftar informasi masjid.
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
                    Hapus Pengumuman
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
