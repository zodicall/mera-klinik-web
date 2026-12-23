import type { Metadata } from 'next';
import { ServicesView } from '@/components/views/ServicesView';

export const metadata: Metadata = {
  title: 'Departments & Transparent Fees',
  description: 'Upfront consultation durations and in-person or online fees for Internal Medicine, Cardiology, and Dermatology.',
  alternates: { canonical: '/en/services', languages: { tr: '/tr/hizmetler', en: '/en/services' } },
  openGraph: { title: 'Departments & Fees — Mera Clinic', locale: 'en_US' },
};

export default function EnServicesPage() {
  return <ServicesView lang="en" />;
}
