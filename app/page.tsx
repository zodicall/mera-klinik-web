import type { Metadata } from 'next';
import { HomeView } from '@/components/views/HomeView';

export const metadata: Metadata = {
  title: 'Mera Klinik — Antalya Akıllı Poliklinik',
  description: 'Beklemeden doğru hekime, şeffaf ücretle ulaşın. Antalya Konyaaltı yüz yüze ve online akıllı poliklinik.',
  alternates: { canonical: '/tr', languages: { tr: '/tr', en: '/en' } },
};

export default function RootPage() {
  return <HomeView lang="tr" />;
}
