import type { Metadata } from 'next';
import { OG_IMAGES } from '@/lib/seo';
import { DoctorsView } from '@/components/views/DoctorsView';

export const metadata: Metadata = {
  title: 'Hekim Kadrosu ve Klinik Yaklaşımı',
  description: 'Mera Klinik uzman hekim kadrosu, çalışma saatleri, konuşulan diller ve yüz yüze veya online görüşme seçenekleri.',
  alternates: { canonical: '/tr/hekimler', languages: { tr: '/tr/hekimler', en: '/en/doctors' } },
  openGraph: { images: OG_IMAGES, title: 'Hekim Kadrosu — Mera Klinik', locale: 'tr_TR' },
};

export default function TrDoctorsPage() {
  return <DoctorsView lang="tr" />;
}
