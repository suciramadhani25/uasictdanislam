import { Link } from 'react-router';
import { Badge, Button, Card, CardContent, CardDescription, CardHeader, CardTitle, PageHeader } from '../components/ui';

export interface RoutePlaceholderProps {
  title: string;
  subtitle: string;
  routePath: string;
  standalone?: boolean;
}

export function RoutePlaceholder({
  title,
  subtitle,
  routePath,
  standalone = false,
}: RoutePlaceholderProps) {
  const content = (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Sistem Informasi Masjid Al-Amanah"
        title={title}
        subtitle={subtitle}
        actions={
          standalone ? (
            <Link to="/">
              <Button variant="secondary" size="md">
                Kembali ke Beranda
              </Button>
            </Link>
          ) : undefined
        }
      />

      <Card>
        <CardHeader>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <CardTitle>Kerangka Halaman</CardTitle>
            <Badge variant="default">Rute: {routePath}</Badge>
          </div>
          <CardDescription>
            Placeholder ini disiapkan untuk pengembangan halaman {title.toLowerCase()} pada tahap berikutnya.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-[10px] bg-[var(--am-pastel)] px-4 py-3 text-sm text-[var(--am-text-title)]">
            Fondasi tema, komponen antarmuka, mock data klien, dan autentikasi lokal sudah siap digunakan di rute ini.
          </div>
        </CardContent>
      </Card>
    </div>
  );

  if (standalone) {
    return (
      <div className="min-h-screen bg-[var(--am-bg-page)] px-4 py-10 sm:px-8">
        <div className="mx-auto max-w-2xl">{content}</div>
      </div>
    );
  }

  return content;
}
