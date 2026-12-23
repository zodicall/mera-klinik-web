import type { Metadata } from 'next';
import { HomeView } from '@/components/views/HomeView';

export const metadata: Metadata = {
  title: 'Home — Antalya Smart Outpatient Clinic',
  description: 'Smart symptom pre-check, upfront transparent fees, and same-day in-person or video consultations in Antalya.',
  alternates: { canonical: '/en', languages: { tr: '/tr', en: '/en' } },
  openGraph: { title: 'Mera Clinic — Antalya Smart Outpatient Clinic', locale: 'en_US' },
};

export default function EnHomePage() {
  return <HomeView lang="en" />;
}
