import {
  DashboardLayout,
  type DashboardNavItem,
  type DashboardOutletContext,
} from './DashboardLayout';

export type PengurusOutletContext = DashboardOutletContext;

const PENGURUS_NAV_ITEMS: DashboardNavItem[] = [
  { to: '/pengurus/dashboard', label: 'Dashboard' },
  { to: '/pengurus/kelola-kegiatan', label: 'Kelola Kegiatan' },
  { to: '/pengurus/kelola-pengumuman', label: 'Kelola Pengumuman' },
  { to: '/pengurus/kegiatan', label: 'Kegiatan Masjid' },
  { to: '/pengurus/pengumuman', label: 'Pengumuman' },
  { to: '/pengurus/profil', label: 'Profil Saya' },
  { to: '/pengurus/privasi', label: 'Privasi & Data' },
];

export function PengurusLayout() {
  return (
    <DashboardLayout
      allowedRole="Pengurus"
      basePath="/pengurus"
      navItems={PENGURUS_NAV_ITEMS}
      homePath="/pengurus/dashboard"
      roleLabel="Pengurus"
    />
  );
}
