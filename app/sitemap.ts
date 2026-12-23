import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/i18n';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const routes = [
    '/tr',
    '/en',
    '/tr/hizmetler',
    '/en/services',
    '/tr/bolumler/dahiliye',
    '/tr/bolumler/kardiyoloji',
    '/tr/bolumler/dermatoloji',
    '/en/departments/dahiliye',
    '/en/departments/kardiyoloji',
    '/en/departments/dermatoloji',
    '/tr/hekimler',
    '/en/doctors',
    '/tr/iletisim',
    '/en/contact',
  ];

  return routes.map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified: now,
    changeFrequency: route === '/tr' || route === '/en' ? 'weekly' : 'monthly',
    priority: route === '/tr' || route === '/en' ? 1 : 0.8,
  }));
}
