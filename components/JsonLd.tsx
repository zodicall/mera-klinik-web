import React from 'react';
import { buildClinicJsonLd } from '@/lib/schema';
import type { Locale } from '@/lib/i18n';

export function JsonLd({ lang }: { lang: Locale }) {
  const data = buildClinicJsonLd(lang);
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
