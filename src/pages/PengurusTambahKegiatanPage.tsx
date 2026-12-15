import { useNavigate, useOutletContext } from 'react-router';
import { KegiatanForm, type KegiatanFormValues } from '../components/kegiatan/KegiatanForm';
import type { DashboardOutletContext } from '../components/layout/DashboardLayout';
import { useToast } from '../components/ui';
import { useData } from '../contexts/DataContext';
import { fotoDefault } from '../data/mockData';

export function PengurusTambahKegiatanPage() {
  const navigate = useNavigate();
  const { addKegiatan } = useData();
  const { showToast } = useToast();
  const outletContext = useOutletContext<DashboardOutletContext | undefined>();
  const basePath = outletContext?.basePath ?? '/pengurus';

  const handleSubmit = (values: KegiatanFormValues) => {
    addKegiatan({
      judul: values.judul,
      deskripsi: values.deskripsi,
      jadwal: values.jadwal,
      lokasi: values.lokasi,
      foto: fotoDefault,
    });

    showToast({
      title: 'Kegiatan ditambahkan',
      description: 'Agenda kegiatan baru berhasil disimpan.',
      variant: 'success',
    });
    navigate(`${basePath}/kelola-kegiatan`);
  };

  return (
    <div>
      <header>
        <h1 className="text-[28px] sm:text-[32px] font-bold tracking-[-0.02em] text-[var(--am-text-title)]">
          Tambah Kegiatan
        </h1>
      </header>

      <KegiatanForm
        onCancel={() => navigate(`${basePath}/kelola-kegiatan`)}
        onSubmit={handleSubmit}
      />
    </div>
  );
}
