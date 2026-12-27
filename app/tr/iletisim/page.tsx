import type { Metadata } from 'next';
import { OG_IMAGES } from '@/lib/seo';
import { ContactView } from '@/components/views/ContactView';

export const metadata: Metadata = {
  title: 'İletişim ve Randevu Talebi',
  description: 'Mera Klinik Konyaaltı Antalya adres, çalışma saatleri ve doğrulamalı online randevu talep formu.',
  alternates: { canonical: '/tr/iletisim', languages: { tr: '/tr/iletisim', en: '/en/contact' } },
  openGraph: { images: OG_IMAGES, title: 'İletişim ve Randevu — Mera Klinik', locale: 'tr_TR' },
};

export default function TrContactPage() {
  return <ContactView lang="tr" />;
}
