export type UserRole = 'Jamaah' | 'Pengurus' | 'Admin';
export type UserStatus = 'Aktif' | 'Nonaktif';

export interface UserRecord {
  id: string;
  nama: string;
  email: string;
  password: string;
  peran: UserRole;
  status: UserStatus;
  telepon?: string;
  alamat?: string;
  tanggalDaftar: string;
}

export interface UserAccount {
  id: string;
  name: string;
  email: string;
  password: string;
  role: UserRole;
  status: UserStatus;
  phone?: string;
  address?: string;
  createdAt: string;
}

export type AuthUser = Omit<UserAccount, 'password'>;

export interface AccessLogEntry {
  id: string;
  waktu: string;
  peran: UserRole;
  aksi: string;
}

export const fotoDefault = '/images/masjid-illustration.svg';

export interface KegiatanItem {
  id: string;
  judul: string;
  deskripsi: string;
  jadwal: string;
  jamSelesai?: string;
  lokasi: string;
  foto: string;
}

export type PengumumanStatus = 'Draft' | 'Tayang';
export type PengumumanAudience = 'Publik dan Jamaah' | 'Jamaah saja';

export interface PengumumanItem {
  id: string;
  judul: string;
  isi: string;
  status: PengumumanStatus;
  tampilkanUntuk: PengumumanAudience;
}

const HARI_ID = ['Ahad', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
const BULAN_ID = [
  'Januari',
  'Februari',
  'Maret',
  'April',
  'Mei',
  'Juni',
  'Juli',
  'Agustus',
  'September',
  'Oktober',
  'November',
  'Desember',
];
const BULAN_SINGKAT_ID = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'Mei',
  'Jun',
  'Jul',
  'Agu',
  'Sep',
  'Okt',
  'Nov',
  'Des',
];

interface ParsedJadwal {
  year: number;
  month: number;
  day: number;
  hour: number;
  minute: number;
  weekday: number;
}

function parseJadwal(jadwal: string): ParsedJadwal | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})[T\s](\d{2}):(\d{2})/.exec(jadwal.trim());
  if (!match) {
    const parsed = new Date(jadwal);
    if (Number.isNaN(parsed.getTime())) {
      return null;
    }
    return {
      year: parsed.getFullYear(),
      month: parsed.getMonth() + 1,
      day: parsed.getDate(),
      hour: parsed.getHours(),
      minute: parsed.getMinutes(),
      weekday: parsed.getDay(),
    };
  }

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const hour = Number(match[4]);
  const minute = Number(match[5]);
  const dateObj = new Date(Date.UTC(year, month - 1, day));

  if (
    month < 1 ||
    month > 12 ||
    day < 1 ||
    day > 31 ||
    hour < 0 ||
    hour > 23 ||
    minute < 0 ||
    minute > 59
  ) {
    return null;
  }

  return {
    year,
    month,
    day,
    hour,
    minute,
    weekday: dateObj.getUTCDay(),
  };
}

function formatJamTitik(time: string): string | null {
  const match = /^(\d{1,2})[:.](\d{2})/.exec(time.trim());
  if (!match) {
    return null;
  }
  const hh = match[1].padStart(2, '0');
  const mm = match[2];
  return `${hh}.${mm}`;
}

export function formatKegiatanTanggal(jadwal: string): string {
  const p = parseJadwal(jadwal);
  if (!p) {
    return jadwal;
  }
  return `${HARI_ID[p.weekday]}, ${p.day} ${BULAN_ID[p.month - 1]} ${p.year}`;
}

export function formatKegiatanTanggalSingkat(jadwal: string): string {
  const p = parseJadwal(jadwal);
  if (!p) {
    return jadwal;
  }
  return `${HARI_ID[p.weekday]}, ${p.day} ${BULAN_SINGKAT_ID[p.month - 1]} ${p.year}`;
}

export function formatKegiatanTanggalTanpaHari(jadwal: string): string {
  const p = parseJadwal(jadwal);
  if (!p) {
    return jadwal;
  }
  return `${String(p.day).padStart(2, '0')} ${BULAN_SINGKAT_ID[p.month - 1]} ${p.year}`;
}

export function formatKegiatanWaktu(jadwal: string, jamSelesai?: string): string {
  const p = parseJadwal(jadwal);
  if (!p) {
    return jamSelesai ? jamSelesai : '';
  }
  const mulai = `${String(p.hour).padStart(2, '0')}.${String(p.minute).padStart(2, '0')}`;
  const selesai = jamSelesai ? formatJamTitik(jamSelesai) : null;
  return selesai ? `${mulai}–${selesai}` : mulai;
}

export function formatKegiatanLokasiSingkat(lokasi: string): string {
  return lokasi.replace(/\s+Al-Amanah$/i, '').trim() || lokasi;
}

export const KEGIATAN_MOCK: KegiatanItem[] = [
  {
    id: 'keg-01',
    judul: 'Kajian Akhlak dan Amanah',
    deskripsi:
      'Kajian rutin membahas akhlak, amanah, dan adab menjaga privasi sesama jamaah.',
    jadwal: '2026-11-27T09:00',
    jamSelesai: '11:00',
    lokasi: 'Aula Masjid Al-Amanah',
    foto: fotoDefault,
  },
  {
    id: 'keg-02',
    judul: 'Kerja Bakti Lingkungan Masjid',
    deskripsi:
      'Kegiatan gotong royong membersihkan area masjid, tempat wudhu, dan taman halaman.',
    jadwal: '2026-11-29T07:00',
    lokasi: 'Halaman Masjid Al-Amanah',
    foto: fotoDefault,
  },
  {
    id: 'keg-03',
    judul: 'Kajian Keluarga Muslim',
    deskripsi:
      'Pembinaan keluarga sakinah dan komunikasi harmonis bersama jamaah Masjid Al-Amanah.',
    jadwal: '2026-12-05T09:00',
    lokasi: 'Aula Masjid Al-Amanah',
    foto: fotoDefault,
  },
];

export const PENGUMUMAN_MOCK: PengumumanItem[] = [
  {
    id: 'png-01',
    judul: 'Perubahan Jadwal Kajian',
    isi: 'Informasi penyesuaian waktu kegiatan pekan ini.',
    status: 'Tayang',
    tampilkanUntuk: 'Publik dan Jamaah',
  },
  {
    id: 'png-02',
    judul: 'Kerja Bakti Hari Ahad',
    isi: 'Mari ikut menjaga kebersihan lingkungan masjid.',
    status: 'Tayang',
    tampilkanUntuk: 'Publik dan Jamaah',
  },
  {
    id: 'png-03',
    judul: 'Informasi Layanan Jamaah',
    isi: 'Perbarui profil Anda jika diperlukan.',
    status: 'Tayang',
    tampilkanUntuk: 'Publik dan Jamaah',
  },
];

export function formatLogWaktu(date: Date = new Date()): string {
  const day = String(date.getDate()).padStart(2, '0');
  const month = BULAN_SINGKAT_ID[date.getMonth()];
  const year = date.getFullYear();
  const hour = String(date.getHours()).padStart(2, '0');
  const minute = String(date.getMinutes()).padStart(2, '0');
  return `${day} ${month} ${year} · ${hour}.${minute}`;
}

export const DEMO_USER: UserAccount = {
  id: 'usr-aisyah-01',
  name: 'Aisyah Putri',
  email: 'aisyah@demo.test',
  password: 'demo12345',
  role: 'Jamaah',
  status: 'Aktif',
  createdAt: '2026-11-01T08:00:00.000Z',
};

export const DEMO_PENGURUS: UserAccount = {
  id: 'usr-rizki-01',
  name: 'Rizki Maulana',
  email: 'pengurus@demo.test',
  password: 'demo12345',
  role: 'Pengurus',
  status: 'Aktif',
  createdAt: '2026-11-01T08:00:00.000Z',
};

export const DEMO_ADMIN: UserAccount = {
  id: 'usr-admin-01',
  name: 'Admin Masjid',
  email: 'admin@demo.test',
  password: 'demo12345',
  role: 'Admin',
  status: 'Aktif',
  createdAt: '2026-11-01T08:00:00.000Z',
};

export const INITIAL_USERS_MOCK: UserAccount[] = [
  DEMO_USER,
  DEMO_PENGURUS,
  DEMO_ADMIN,
];

export const INITIAL_USER_RECORDS_MOCK: UserRecord[] = [
  {
    id: DEMO_USER.id,
    nama: DEMO_USER.name,
    email: DEMO_USER.email,
    password: DEMO_USER.password,
    peran: DEMO_USER.role,
    status: DEMO_USER.status,
    telepon: DEMO_USER.phone,
    alamat: DEMO_USER.address,
    tanggalDaftar: DEMO_USER.createdAt,
  },
  {
    id: DEMO_PENGURUS.id,
    nama: DEMO_PENGURUS.name,
    email: DEMO_PENGURUS.email,
    password: DEMO_PENGURUS.password,
    peran: DEMO_PENGURUS.role,
    status: DEMO_PENGURUS.status,
    telepon: DEMO_PENGURUS.phone,
    alamat: DEMO_PENGURUS.address,
    tanggalDaftar: DEMO_PENGURUS.createdAt,
  },
  {
    id: DEMO_ADMIN.id,
    nama: DEMO_ADMIN.name,
    email: DEMO_ADMIN.email,
    password: DEMO_ADMIN.password,
    peran: DEMO_ADMIN.role,
    status: DEMO_ADMIN.status,
    telepon: DEMO_ADMIN.phone,
    alamat: DEMO_ADMIN.address,
    tanggalDaftar: DEMO_ADMIN.createdAt,
  },
];

export const INITIAL_ACCESS_LOGS_MOCK: AccessLogEntry[] = [
  {
    id: 'log-01',
    waktu: '04 Des 2026 · 09.10',
    peran: 'Admin',
    aksi: 'Lihat log akses',
  },
  {
    id: 'log-02',
    waktu: '04 Des 2026 · 08.40',
    peran: 'Pengurus',
    aksi: 'Akses data sesuai tugas',
  },
  {
    id: 'log-03',
    waktu: '03 Des 2026 · 16.25',
    peran: 'Jamaah',
    aksi: 'Ekspor data sendiri',
  },
];
