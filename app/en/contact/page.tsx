import type { Metadata } from 'next';
import { OG_IMAGES } from '@/lib/seo';
import { ContactView } from '@/components/views/ContactView';

export const metadata: Metadata = {
  title: 'Contact & Appointment Request',
  description: 'Mera Clinic Konyaalti Antalya address, opening hours, and validated online appointment request form.',
  alternates: { canonical: '/en/contact', languages: { tr: '/tr/iletisim', en: '/en/contact' } },
  openGraph: { images: OG_IMAGES, title: 'Contact & Booking — Mera Clinic', locale: 'en_US' },
};

export default function EnContactPage() {
  return <ContactView lang="en" />;
}
