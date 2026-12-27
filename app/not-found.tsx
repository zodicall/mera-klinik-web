import type { Metadata } from 'next';
import { NotFoundView } from '@/components/views/NotFoundView';

export const metadata: Metadata = {
  title: '404 — Sayfa Bulunamadı / Page Not Found',
  description: 'Aradığınız sayfa Mera Klinik üzerinde bulunamadı. / The requested page could not be found.',
};

export default function NotFound() {
  return <NotFoundView />;
}
