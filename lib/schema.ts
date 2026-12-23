import { DICTIONARIES, Locale, SITE_URL } from './i18n';

const CORE_DEPT_IDS = new Set(['dahiliye', 'kardiyoloji', 'dermatoloji']);

export function buildClinicJsonLd(lang: Locale) {
  const dict = DICTIONARIES[lang];
  const coreServices = dict.services.filter((s) => CORE_DEPT_IDS.has(s.id));

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'MedicalClinic',
        '@id': `${SITE_URL}/#clinic`,
        name: dict.brand,
        description:
          lang === 'tr'
            ? 'Konyaaltı, Antalya merkezli akıllı poliklinik: İç Hastalıkları, Kardiyoloji ve Dermatoloji branşlarında şeffaf ücretli yüz yüze ve online muayene randevusu.'
            : 'Konyaaltı, Antalya smart outpatient clinic offering transparent in-person and online appointments in Internal Medicine, Cardiology, and Dermatology.',
        url: `${SITE_URL}/${lang}`,
        telephone: '+90-242-555-0140',
        image: `${SITE_URL}/images/hero-clinic.webp`,
        currenciesAccepted: 'TRY',
        paymentAccepted: 'Cash, Credit Card, Private Insurance',
        priceRange: '1250-2400 TRY',
        availableLanguage: ['Turkish', 'English'],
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
        ],
        availableService: coreServices.map((s) => ({
          '@type': 'MedicalProcedure',
          name: s.name,
          description: s.summary,
        })),
      },
      ...dict.physicians.slice(0, 3).map((doc) => ({
        '@type': 'Physician',
        '@id': `${SITE_URL}/#${doc.id}`,
        name: doc.roleTitle,
        medicalSpecialty: doc.specialtySchema,
        availableLanguage: ['Turkish', 'English'],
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
