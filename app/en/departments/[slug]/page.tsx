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
  const service = DICTIONARIES.en.services.find((s) => s.id === slug) || DICTIONARIES.en.services[0];
  return {
    title: `${service.name} — Care & Booking`,
    description: `${service.name}: ${service.summary} In-person ${service.feeInPerson}, online ${service.feeOnline}.`,
    alternates: {
      canonical: `/en/departments/${service.id}`,
      languages: {
        tr: `/tr/bolumler/${service.id}`,
        en: `/en/departments/${service.id}`,
      },
    },
    openGraph: {
      images: OG_IMAGES,
      title: `${service.name} | Mera Clinic`,
      description: service.summary,
      url: `/en/departments/${service.id}`,
      locale: 'en_US',
    },
  };
}

export default async function DepartmentDetailEnPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <DepartmentDetailView lang="en" slug={slug} />;
}
