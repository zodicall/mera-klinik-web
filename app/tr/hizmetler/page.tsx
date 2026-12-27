import type { Metadata } from 'next';
import { OG_IMAGES } from '@/lib/seo';
import { ServicesView } from '@/components/views/ServicesView';

export const metadata: Metadata = {
  title: 'Bölümler ve Şeffaf Ücretler',
  description: 'İç Hastalıkları, Kardiyoloji ve Dermatoloji muayene süreleri, yüz yüze ve online görüşme ücretleri.',
  alternates: { canonical: '/tr/hizmetler', languages: { tr: '/tr/hizmetler', en: '/en/services' } },
  openGraph: { images: OG_IMAGES, title: 'Bölümler ve Ücretler — Mera Klinik', locale: 'tr_TR' },
};

export default function TrServicesPage() {
  return <ServicesView lang="tr" />;
}
