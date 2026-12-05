import {
  DashboardLayout,
  type DashboardNavItem,
  type DashboardOutletContext,
} from './DashboardLayout';

export type AdminOutletContext = DashboardOutletContext;

const ADMIN_NAV_ITEMS: DashboardNavItem[] = [
  { to: '/admin/dashboard', label: 'Dashboard' },
  { to: '/admin/kelola-pengguna', label: 'Kelola Pengguna' },
  { to: '/admin/kelola-kegiatan', label: 'Kelola Kegiatan' },
  { to: '/admin/kelola-pengumuman', label: 'Kelola Pengumuman' },
  { to: '/admin/log-akses', label: 'Log Akses' },
  { to: '/admin/kegiatan', label: 'Kegiatan Masjid' },
  { to: '/admin/pengumuman', label: 'Pengumuman' },
  { to: '/admin/profil', label: 'Profil Saya' },
  { to: '/admin/privasi', label: 'Privasi & Data' },
];

export function AdminLayout() {
  return (
    <DashboardLayout
      allowedRole="Admin"
      basePath="/admin"
      navItems={ADMIN_NAV_ITEMS}
      homePath="/admin/dashboard"
      roleLabel="Admin / Ketua DKM"
    />
  );
}
