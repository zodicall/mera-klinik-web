import type { Metadata } from 'next';
import { OG_IMAGES } from '@/lib/seo';
import { DoctorsView } from '@/components/views/DoctorsView';

export const metadata: Metadata = {
  title: 'Physicians & Clinic Standards',
  description: 'Meet the Mera Clinic medical team, consultation schedules, spoken languages, and telehealth availability.',
  alternates: { canonical: '/en/doctors', languages: { tr: '/tr/hekimler', en: '/en/doctors' } },
  openGraph: { images: OG_IMAGES, title: 'Physicians — Mera Clinic', locale: 'en_US' },
};

export default function EnDoctorsPage() {
  return <DoctorsView lang="en" />;
}
