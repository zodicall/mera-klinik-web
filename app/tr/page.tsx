import type { Metadata } from 'next';
import { OG_IMAGES } from '@/lib/seo';
import { HomeView } from '@/components/views/HomeView';

export const metadata: Metadata = {
  title: 'Ana Sayfa — Antalya Akıllı Poliklinik',
  description: 'Akıllı semptom ön değerlendirme, şeffaf muayene ücretleri ve aynı gün yüz yüze veya online hekim randevusu.',
  alternates: { canonical: '/tr', languages: { tr: '/tr', en: '/en' } },
  openGraph: { images: OG_IMAGES, title: 'Mera Klinik — Antalya Akıllı Poliklinik', locale: 'tr_TR' },
};

export default function TrHomePage() {
  return <HomeView lang="tr" />;
}
