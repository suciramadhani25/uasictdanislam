import {
  DashboardLayout,
  type DashboardNavItem,
  type DashboardOutletContext,
} from './DashboardLayout';

export type JamaahOutletContext = DashboardOutletContext;

const JAMAAH_NAV_ITEMS: DashboardNavItem[] = [
  { to: '/jamaah/dashboard', label: 'Dashboard' },
  { to: '/jamaah/kegiatan', label: 'Kegiatan Masjid' },
  { to: '/jamaah/pengumuman', label: 'Pengumuman' },
  { to: '/jamaah/profil', label: 'Profil Saya' },
  { to: '/jamaah/privasi', label: 'Privasi & Data' },
];

export function JamaahLayout() {
  return (
    <DashboardLayout
      allowedRole="Jamaah"
      basePath="/jamaah"
      navItems={JAMAAH_NAV_ITEMS}
      homePath="/jamaah/dashboard"
      roleLabel="Jamaah"
    />
  );
}
