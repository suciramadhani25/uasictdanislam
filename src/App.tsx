import { BrowserRouter, Navigate, Route, Routes } from 'react-router';
import { AdminLayout } from './components/layout/AdminLayout';
import { JamaahLayout } from './components/layout/JamaahLayout';
import { PengurusLayout } from './components/layout/PengurusLayout';
import { PublicLayout } from './components/layout/PublicLayout';
import { ToastProvider } from './components/ui';
import { AccessLogProvider } from './contexts/AccessLogContext';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { DataProvider } from './contexts/DataContext';
import { UserProvider } from './contexts/UserContext';
import { AdminDashboardPage } from './pages/AdminDashboardPage';
import { AdminKelolaPenggunaPage } from './pages/AdminKelolaPenggunaPage';
import { AdminLogAksesPage } from './pages/AdminLogAksesPage';
import { AdminTambahPenggunaPage } from './pages/AdminTambahPenggunaPage';
import { AdminUbahPeranPenggunaPage } from './pages/AdminUbahPeranPenggunaPage';
import { DaftarPage } from './pages/DaftarPage';
import { DetailKegiatanPage } from './pages/DetailKegiatanPage';
import { JamaahDashboardPage } from './pages/JamaahDashboardPage';
import { JamaahDetailKegiatanPage } from './pages/JamaahDetailKegiatanPage';
import { JamaahEditProfilPage } from './pages/JamaahEditProfilPage';
import { JamaahEksporDataPage } from './pages/JamaahEksporDataPage';
import { JamaahHapusAkunPage } from './pages/JamaahHapusAkunPage';
import { JamaahKegiatanPage } from './pages/JamaahKegiatanPage';
import { JamaahLihatDataPage } from './pages/JamaahLihatDataPage';
import { JamaahPengaturanAkunPage } from './pages/JamaahPengaturanAkunPage';
import { JamaahPengumumanPage } from './pages/JamaahPengumumanPage';
import { JamaahPersetujuanPage } from './pages/JamaahPersetujuanPage';
import { JamaahPrivasiPage } from './pages/JamaahPrivasiPage';
import { JamaahProfilPage } from './pages/JamaahProfilPage';
import { KegiatanPage } from './pages/KegiatanPage';
import { LandingPage } from './pages/LandingPage';
import { MasukPage } from './pages/MasukPage';
import { PengumumanPage } from './pages/PengumumanPage';
import { PengurusDashboardPage } from './pages/PengurusDashboardPage';
import { PengurusEditKegiatanPage } from './pages/PengurusEditKegiatanPage';
import { PengurusEditPengumumanPage } from './pages/PengurusEditPengumumanPage';
import { PengurusKelolaKegiatanPage } from './pages/PengurusKelolaKegiatanPage';
import { PengurusKelolaPengumumanPage } from './pages/PengurusKelolaPengumumanPage';
import { PengurusTambahKegiatanPage } from './pages/PengurusTambahKegiatanPage';
import { PengurusTambahPengumumanPage } from './pages/PengurusTambahPengumumanPage';

function RoleDashboardRedirect() {
  const { user, isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return <div className="min-h-screen bg-[var(--am-bg-page)]" aria-busy="true" />;
  }

  if (!isAuthenticated || !user) {
    return <Navigate to="/masuk" replace />;
  }

  const target =
    user.role === 'Admin'
      ? '/admin/dashboard'
      : user.role === 'Pengurus'
        ? '/pengurus/dashboard'
        : '/jamaah/dashboard';

  return <Navigate to={target} replace />;
}

export default function App() {
  return (
    <ToastProvider>
      <AccessLogProvider>
        <UserProvider>
          <AuthProvider>
            <DataProvider>
              <BrowserRouter>
                <Routes>
                  {/* Public routes with PublicNavbar */}
                  <Route element={<PublicLayout />}>
                    <Route index element={<LandingPage />} />
                    <Route path="kegiatan" element={<KegiatanPage />} />
                    <Route path="kegiatan/:id" element={<DetailKegiatanPage />} />
                    <Route path="pengumuman" element={<PengumumanPage />} />
                  </Route>

                  {/* Auth pages without navbar */}
                  <Route path="masuk" element={<MasukPage />} />
                  <Route path="daftar" element={<DaftarPage />} />

                  {/* Protected /jamaah/* routes (Jamaah role only) */}
                  <Route path="jamaah" element={<JamaahLayout />}>
                    <Route index element={<Navigate to="/jamaah/dashboard" replace />} />
                    <Route path="dashboard" element={<JamaahDashboardPage />} />
                    <Route path="kegiatan" element={<JamaahKegiatanPage />} />
                    <Route path="kegiatan/:id" element={<JamaahDetailKegiatanPage />} />
                    <Route path="pengumuman" element={<JamaahPengumumanPage />} />
                    <Route path="profil" element={<JamaahProfilPage />} />
                    <Route path="profil/edit" element={<JamaahEditProfilPage />} />
                    <Route path="profil/pengaturan" element={<JamaahPengaturanAkunPage />} />
                    <Route path="privasi" element={<JamaahPrivasiPage />} />
                    <Route path="privasi/data" element={<JamaahLihatDataPage />} />
                    <Route path="privasi/ekspor" element={<JamaahEksporDataPage />} />
                    <Route path="privasi/hapus" element={<JamaahHapusAkunPage />} />
                    <Route path="privasi/persetujuan" element={<JamaahPersetujuanPage />} />
                    <Route path="*" element={<Navigate to="/jamaah/dashboard" replace />} />
                  </Route>

                  {/* Protected /pengurus/* routes (Pengurus role only) */}
                  <Route path="pengurus" element={<PengurusLayout />}>
                    <Route index element={<Navigate to="/pengurus/dashboard" replace />} />
                    <Route path="dashboard" element={<PengurusDashboardPage />} />
                    <Route path="kelola-kegiatan" element={<PengurusKelolaKegiatanPage />} />
                    <Route path="kelola-kegiatan/tambah" element={<PengurusTambahKegiatanPage />} />
                    <Route path="kelola-kegiatan/:id/edit" element={<PengurusEditKegiatanPage />} />
                    <Route path="kelola-pengumuman" element={<PengurusKelolaPengumumanPage />} />
                    <Route path="kelola-pengumuman/tambah" element={<PengurusTambahPengumumanPage />} />
                    <Route path="kelola-pengumuman/:id/edit" element={<PengurusEditPengumumanPage />} />
                    <Route path="kegiatan" element={<JamaahKegiatanPage />} />
                    <Route path="kegiatan/:id" element={<JamaahDetailKegiatanPage />} />
                    <Route path="pengumuman" element={<JamaahPengumumanPage />} />
                    <Route path="profil" element={<JamaahProfilPage />} />
                    <Route path="profil/edit" element={<JamaahEditProfilPage />} />
                    <Route path="profil/pengaturan" element={<JamaahPengaturanAkunPage />} />
                    <Route path="privasi" element={<JamaahPrivasiPage />} />
                    <Route path="privasi/data" element={<JamaahLihatDataPage />} />
                    <Route path="privasi/ekspor" element={<JamaahEksporDataPage />} />
                    <Route path="privasi/hapus" element={<JamaahHapusAkunPage />} />
                    <Route path="privasi/persetujuan" element={<JamaahPersetujuanPage />} />
                    <Route path="*" element={<Navigate to="/pengurus/dashboard" replace />} />
                  </Route>

                  {/* Protected /admin/* routes (Admin role only) */}
                  <Route path="admin" element={<AdminLayout />}>
                    <Route index element={<Navigate to="/admin/dashboard" replace />} />
                    <Route path="dashboard" element={<AdminDashboardPage />} />
                    <Route path="kelola-pengguna" element={<AdminKelolaPenggunaPage />} />
                    <Route
                      path="kelola-pengguna/tambah"
                      element={<AdminTambahPenggunaPage />}
                    />
                    <Route
                      path="kelola-pengguna/:id/ubah-peran"
                      element={<AdminUbahPeranPenggunaPage />}
                    />
                    <Route path="kelola-kegiatan" element={<PengurusKelolaKegiatanPage />} />
                    <Route
                      path="kelola-kegiatan/tambah"
                      element={<PengurusTambahKegiatanPage />}
                    />
                    <Route
                      path="kelola-kegiatan/:id/edit"
                      element={<PengurusEditKegiatanPage />}
                    />
                    <Route path="kelola-pengumuman" element={<PengurusKelolaPengumumanPage />} />
                    <Route
                      path="kelola-pengumuman/tambah"
                      element={<PengurusTambahPengumumanPage />}
                    />
                    <Route
                      path="kelola-pengumuman/:id/edit"
                      element={<PengurusEditPengumumanPage />}
                    />
                    <Route path="log-akses" element={<AdminLogAksesPage />} />
                    <Route path="kegiatan" element={<JamaahKegiatanPage />} />
                    <Route path="kegiatan/:id" element={<JamaahDetailKegiatanPage />} />
                    <Route path="pengumuman" element={<JamaahPengumumanPage />} />
                    <Route path="profil" element={<JamaahProfilPage />} />
                    <Route path="profil/edit" element={<JamaahEditProfilPage />} />
                    <Route path="profil/pengaturan" element={<JamaahPengaturanAkunPage />} />
                    <Route path="privasi" element={<JamaahPrivasiPage />} />
                    <Route path="privasi/data" element={<JamaahLihatDataPage />} />
                    <Route path="privasi/ekspor" element={<JamaahEksporDataPage />} />
                    <Route path="privasi/hapus" element={<JamaahHapusAkunPage />} />
                    <Route path="privasi/persetujuan" element={<JamaahPersetujuanPage />} />
                    <Route path="*" element={<Navigate to="/admin/dashboard" replace />} />
                  </Route>

                  <Route path="dashboard" element={<RoleDashboardRedirect />} />
                  <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
              </BrowserRouter>
            </DataProvider>
          </AuthProvider>
        </UserProvider>
      </AccessLogProvider>
    </ToastProvider>
  );
}
