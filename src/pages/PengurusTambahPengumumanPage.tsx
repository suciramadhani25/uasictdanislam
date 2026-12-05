import { useNavigate, useOutletContext } from 'react-router';
import type { DashboardOutletContext } from '../components/layout/DashboardLayout';
import {
  PengumumanForm,
  type PengumumanFormValues,
} from '../components/pengumuman/PengumumanForm';
import { useToast } from '../components/ui';
import { useData } from '../contexts/DataContext';

export function PengurusTambahPengumumanPage() {
  const navigate = useNavigate();
  const { addPengumuman } = useData();
  const { showToast } = useToast();
  const outletContext = useOutletContext<DashboardOutletContext | undefined>();
  const basePath = outletContext?.basePath ?? '/pengurus';

  const handleSubmit = (values: PengumumanFormValues) => {
    addPengumuman({
      judul: values.judul,
      isi: values.isi,
      status: values.status,
      tampilkanUntuk: values.tampilkanUntuk,
    });

    showToast({
      title: 'Pengumuman ditambahkan',
      description: 'Informasi pengumuman baru berhasil disimpan.',
      variant: 'success',
    });
    navigate(`${basePath}/kelola-pengumuman`);
  };

  return (
    <div>
      <header>
        <h1 className="text-[28px] sm:text-[32px] font-bold tracking-[-0.02em] text-[var(--am-text-title)]">
          Tambah Pengumuman
        </h1>
      </header>

      <PengumumanForm
        onCancel={() => navigate(`${basePath}/kelola-pengumuman`)}
        onSubmit={handleSubmit}
      />
    </div>
  );
}
