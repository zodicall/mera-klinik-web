import { DICTIONARIES, Locale, SITE_URL } from './i18n';

export function buildClinicJsonLd(lang: Locale) {
  const dict = DICTIONARIES[lang];
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'MedicalClinic',
        '@id': `${SITE_URL}/#clinic`,
        name: dict.brand,
        description:
          lang === 'tr'
            ? 'Konyaaltı, Antalya merkezli akıllı poliklinik: hedef odaklı randevu, etkileşimli dijital hasta dosyası, AI ön yönlendirme demosu ve Antalya sağlık turizmi (anlaşmalı otel + AYT VIP transfer koordinasyonu).'
            : 'Konyaaltı, Antalya smart outpatient clinic featuring goal-driven booking, interactive digital patient record, AI pre-check demo, and Antalya international patient care with partner hotel and AYT VIP transfer coordination.',
        url: `${SITE_URL}/${lang}`,
        telephone: '+90-242-555-0190',
        image: `${SITE_URL}/images/hero-clinic.webp`,
        currenciesAccepted: 'TRY, EUR, USD',
        paymentAccepted: 'Cash, Credit Card, Private Insurance',
        priceRange: '1250-4500 TRY (Custom quotes for international care)',
        availableLanguage: ['Turkish', 'English', 'German', 'Russian'],
        hasMap: 'https://www.google.com/maps/search/?api=1&query=Konyaalti+Antalya+Turkey',
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Ataturk Blv. No: 142',
          addressLocality: 'Konyaalti',
          addressRegion: 'Antalya',
          postalCode: '07070',
          addressCountry: 'TR',
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: 36.8686,
          longitude: 30.6378,
        },
        openingHoursSpecification: [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
            opens: '08:30',
            closes: '20:00',
          },
        ],
        medicalSpecialty: [
          'https://schema.org/PrimaryCare',
          'https://schema.org/Cardiovascular',
          'https://schema.org/Dermatology',
          'https://schema.org/Pediatric',
          'https://schema.org/Psychiatric',
          'https://schema.org/PublicHealth',
        ],
        availableService: dict.services.map((s) => ({
          '@type': 'MedicalProcedure',
          name: s.name,
          description: s.summary,
        })),
      },
      ...dict.physicians.map((doc) => ({
        '@type': 'Physician',
        '@id': `${SITE_URL}/#${doc.id}`,
        name: doc.roleTitle,
        medicalSpecialty: doc.specialtySchema,
        availableService: {
          '@type': 'MedicalProcedure',
          name: doc.specialty,
        },
        worksFor: {
          '@id': `${SITE_URL}/#clinic`,
        },
      })),
    ],
  };
}
