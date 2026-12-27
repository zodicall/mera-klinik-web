import type { Metadata } from 'next';
import { OG_IMAGES } from '@/lib/seo';
import { DepartmentDetailView } from '@/components/views/DepartmentDetailView';
import { DICTIONARIES } from '@/lib/i18n';

const SLUGS = ['dahiliye', 'kardiyoloji', 'dermatoloji'] as const;

export function generateStaticParams() {
  return SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = DICTIONARIES.tr.services.find((s) => s.id === slug) || DICTIONARIES.tr.services[0];
  return {
    title: `${service.name} — Muayene ve Randevu`,
    description: `${service.name}: ${service.summary} Yüz yüze ${service.feeInPerson}, online ${service.feeOnline}.`,
    alternates: {
      canonical: `/tr/bolumler/${service.id}`,
      languages: {
        tr: `/tr/bolumler/${service.id}`,
        en: `/en/departments/${service.id}`,
      },
    },
    openGraph: {
      images: OG_IMAGES,
      title: `${service.name} | Mera Klinik`,
      description: service.summary,
      url: `/tr/bolumler/${service.id}`,
      locale: 'tr_TR',
    },
  };
}

export default async function DepartmentDetailTrPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <DepartmentDetailView lang="tr" slug={slug} />;
}
