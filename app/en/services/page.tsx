import type { Metadata } from 'next';
import { ServicesView } from '@/components/views/ServicesView';

export const metadata: Metadata = {
  title: 'Services, Transparent Fees & Smart Triage',
  description: 'Compare upfront consultation fees across six specialties and use the guided smart symptom pre-check.',
  alternates: { canonical: '/en/services', languages: { tr: '/tr/hizmetler', en: '/en/services' } },
  openGraph: { title: 'Services & Smart Triage — Mera Clinic', locale: 'en_US' },
};

export default function EnServicesPage() {
  return <ServicesView lang="en" />;
}
