import type { Metadata } from 'next';
import { ServicesView } from '@/components/views/ServicesView';

export const metadata: Metadata = {
  title: 'Hizmetler, Ücretler ve Akıllı Triyaj',
  description: 'Dahiliye, Kardiyoloji, Dermatoloji, Pediatri, Psikiyatri ve Check-Up şeffaf ücret tablosu ve akıllı semptom ön değerlendirme.',
  alternates: { canonical: '/tr/hizmetler', languages: { tr: '/tr/hizmetler', en: '/en/services' } },
  openGraph: { title: 'Hizmetler ve Akıllı Triyaj — Mera Klinik', locale: 'tr_TR' },
};

export default function TrServicesPage() {
  return <ServicesView lang="tr" />;
}
