import React from 'react';
import Link from 'next/link';
import { ArrowRight, ExternalLink, Globe, MapPin } from 'lucide-react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { HeroInteractive } from '@/components/HeroInteractive';
import { ClinicPicture } from '@/components/ClinicPicture';
import { FaqSection } from '@/components/FaqSection';
import { AskAiCard } from '@/components/AskAiCard';
import { BookTriggerButton } from '@/components/BookTriggerButton';
import { LangSync } from '@/components/LangSync';
import { JsonLd } from '@/components/JsonLd';
import { DICTIONARIES, Locale, ROUTE_MAP } from '@/lib/i18n';

export function HomeView({ lang }: { lang: Locale }) {
  const dict = DICTIONARIES[lang];
  const isTr = lang === 'tr';
  const coreDepts = dict.services.slice(0, 3);
  const deptBasePath = isTr ? '/tr/bolumler' : '/en/departments';

  return (
    <>
      <LangSync lang={lang} />
      <JsonLd lang={lang} />
      <Header dict={dict} />

      <main id="main-content" className="flex-1">
        <HeroInteractive dict={dict} />

        {/* Bölümler — 3 Departments (Mobile: compact ~88px rows, Desktop: 3 cards on 12-col grid) */}
        <section
          id="bolumler"
          aria-labelledby="services-heading"
          className="border-t border-border bg-ground py-14 md:py-20"
        >
          <div className="mx-auto max-w-grid px-5 md:px-8 lg:px-10">
            <div className="flex items-end justify-between gap-4">
              <h2 id="services-heading" className="font-serif text-3xl font-normal text-ink md:text-4xl">
                {isTr ? 'Bölümler' : 'Departments'}
              </h2>
              <Link
                href={ROUTE_MAP.services[lang]}
                className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
              >
                <span>{isTr ? 'Tümünü gör' : 'View all'}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            {/* Mobile: compact clickable rows (~88px) */}
            <div className="mt-6 divide-y divide-border overflow-hidden rounded-[10px] border border-border bg-surface md:hidden">
              {coreDepts.map((service) => (
                <Link
                  key={service.id}
                  href={`${deptBasePath}/${service.id}`}
                  className="pressable flex min-h-[88px] items-center justify-between gap-4 px-4 py-3.5 hover:bg-ground"
                >
                  <div className="min-w-0">
                    <h3 className="font-serif text-lg font-medium text-ink">{service.name}</h3>
                    <p className="mt-0.5 line-clamp-1 text-sm text-muted">
                      {service.duration} · {service.summary}
                    </p>
                  </div>
                  <div className="shrink-0 text-right">
                    <p className="text-sm font-semibold tabular-nums text-primary">{service.nextSlot}</p>
                    <p className="mt-0.5 text-sm font-semibold tabular-nums text-ink">{service.feeInPerson}</p>
                  </div>
                </Link>
              ))}
            </div>

            {/* Tablet/Desktop: 3 cards */}
            <div className="mt-8 hidden gap-6 md:grid md:grid-cols-3">
              {coreDepts.map((service) => (
                <Link
                  key={service.id}
                  href={`${deptBasePath}/${service.id}`}
                  className="pressable group flex flex-col justify-between rounded-[10px] border border-border bg-surface p-6 hover:border-primary"
                >
                  <div>
                    <span className="inline-flex items-center rounded-[6px] bg-primary-tint px-2.5 py-1 text-sm font-semibold tabular-nums text-primary">
                      {service.nextSlot}
                    </span>
                    <h3 className="mt-4 font-serif text-2xl font-medium text-ink group-hover:text-primary">
                      {service.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {service.duration} · {service.summary}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-border pt-4">
                    <span className="font-serif text-xl tabular-nums text-ink">{service.feeInPerson}</span>
                    <ArrowRight
                      className="h-4 w-4 text-muted transition-transform group-hover:translate-x-1 group-hover:text-primary"
                      aria-hidden="true"
                    />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Yapay Zekaya Sor — Kompakt Akıllı Ön Yönlendirme */}
        <AskAiCard lang={lang} />

        {/* Hekimler — 3 Distinct Named Physicians with Matched-Lighting Portraits */}
        <section
          id="hekimler"
          aria-labelledby="doctors-heading"
          className="border-t border-border bg-surface py-14 md:py-20"
        >
          <div className="mx-auto max-w-grid px-5 md:px-8 lg:px-10">
            <div className="flex items-end justify-between gap-4">
              <h2 id="doctors-heading" className="font-serif text-3xl font-normal text-ink md:text-4xl">
                {isTr ? 'Hekimler' : 'Physicians'}
              </h2>
              <Link
                href={ROUTE_MAP.doctors[lang]}
                className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
              >
                <span>{isTr ? 'Tüm kadro' : 'All physicians'}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {dict.physicians.map((doc) => (
                <article
                  key={doc.id}
                  className="flex flex-col overflow-hidden rounded-[10px] border border-border bg-ground"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-surface-subtle">
                    <ClinicPicture
                      name={doc.portrait || 'dr-selin-kaya'}
                      alt={`${doc.roleTitle} — ${doc.specialty}`}
                      width={640}
                      height={640}
                      className="h-full w-full object-cover object-top"
                      style={{ viewTransitionName: `doctor-${doc.id}` }}
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <h3 className="font-serif text-xl font-medium text-ink">{doc.roleTitle}</h3>
                      <p className="mt-1 text-sm text-muted">{doc.specialty}</p>
                      <p className="mt-2 text-sm text-muted">
                        {doc.languages.join(' · ')}
                      </p>
                    </div>
                    <div className="mt-4 flex items-center justify-between border-t border-border pt-3.5 text-sm">
                      <span className="font-semibold tabular-nums text-primary">
                        {isTr ? 'En yakın:' : 'Next:'} {doc.nextSlot}
                      </span>
                      <Link
                        href={ROUTE_MAP.doctors[lang]}
                        className="inline-flex min-h-[44px] items-center gap-1 font-semibold text-ink hover:text-primary"
                      >
                        <span>{isTr ? 'Profil' : 'Profile'}</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Antalya Uluslararası Hasta Desteği — Kompakt 1 Satırlık Şerit */}
        <section
          id="antalya"
          aria-labelledby="antalya-heading"
          className="border-t border-border bg-ground py-12 md:py-14"
        >
          <div className="mx-auto max-w-grid px-5 md:px-8 lg:px-10">
            <div className="flex flex-col justify-between gap-6 rounded-[14px] border border-primary/25 bg-surface p-6 md:flex-row md:items-center md:p-8">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-1.5 rounded-md bg-primary-tint px-2.5 py-1 text-xs font-semibold text-primary">
                  <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{isTr ? 'Antalya · Uluslararası Hasta' : 'Antalya · International Patients'}</span>
                </div>
                <h2 id="antalya-heading" className="mt-3 font-serif text-2xl font-normal text-ink md:text-3xl">
                  {isTr
                    ? 'Yurt dışından Antalya’ya planlı muayene desteği'
                    : 'Planned outpatient care for international visitors in Antalya'}
                </h2>
                <p className="mt-2 text-base text-muted">
                  {isTr
                    ? 'İngilizce konuşan uzman hekimler, gelmeden önce online ön görüşme ve tek noktadan şeffaf randevu planlaması.'
                    : 'English-speaking specialists, pre-arrival online consultations, and transparent single-point scheduling in Konyaaltı.'}
                </p>
              </div>
              <div className="shrink-0">
                <BookTriggerButton
                  label={isTr ? 'Ücretsiz ön görüşme iste' : 'Request free pre-consultation'}
                  seed={{ mode: 'online', deptId: 'dahiliye' }}
                  variant="secondary"
                  className="w-full md:w-auto"
                />
              </div>
            </div>
          </div>
        </section>

        {/* SSS */}
        <FaqSection lang={lang} />

        {/* Ulaşım & Pinned Static Map */}
        <section
          id="konum"
          aria-labelledby="visit-heading"
          className="border-t border-border bg-surface py-14 md:py-20"
        >
          <div className="mx-auto max-w-grid px-5 md:px-8 lg:px-10">
            <div className="grid grid-cols-1 items-start gap-8 rounded-[10px] border border-border bg-ground p-6 sm:p-8 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <p className="text-sm font-semibold text-primary">
                  {isTr ? 'Ulaşım' : 'Location'}
                </p>
                <h2 id="visit-heading" className="mt-2 font-serif text-3xl font-normal text-ink">
                  {isTr ? 'Konyaaltı, Antalya' : 'Konyaaltı, Antalya'}
                </h2>
                <p className="mt-3 text-base text-muted">{dict.footer.address}</p>
                <p className="mt-1.5 text-base tabular-nums text-muted">
                  {isTr ? 'Pzt – Cmt · 08:30 – 20:00' : 'Mon – Sat · 08:30 – 20:00'}
                </p>
                <p className="mt-1.5 text-base font-semibold tabular-nums text-ink">
                  {dict.footer.phone}
                </p>

                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=Konyaalti+Antalya+Turkey"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pressable inline-flex min-h-[48px] items-center gap-2 rounded-[10px] border border-primary bg-surface px-5 text-base font-semibold text-primary hover:bg-primary-tint"
                  >
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                    <span>{isTr ? 'Yol tarifi al' : 'Get directions'}</span>
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <Link
                    href={ROUTE_MAP.contact[lang]}
                    className="pressable inline-flex min-h-[48px] items-center gap-2 rounded-[10px] px-4 text-base font-semibold text-primary hover:bg-primary-tint"
                  >
                    <span>{isTr ? 'İletişim formu' : 'Contact form'}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              {/* Clean Pinned Static Map Visual */}
              <div className="lg:col-span-6">
                <div className="overflow-hidden rounded-[10px] border border-border bg-surface">
                  <svg
                    viewBox="0 0 600 320"
                    className="block h-56 w-full sm:h-64"
                    role="img"
                    aria-label={isTr ? 'Mera Klinik Konyaaltı harita konumu' : 'Mera Clinic Konyaaltı map pin'}
                  >
                    <rect width="600" height="320" fill="var(--color-ground)" />
                    {/* Mediterranean coast band */}
                    <path d="M0 245 Q180 230 360 250 T600 240 L600 320 L0 320 Z" fill="var(--color-primary-tint)" />
                    {/* Clean street grid */}
                    <g stroke="var(--color-border)" strokeWidth="2">
                      <line x1="0" y1="90" x2="600" y2="90" />
                      <line x1="0" y1="165" x2="600" y2="165" />
                      <line x1="140" y1="0" x2="140" y2="245" />
                      <line x1="300" y1="0" x2="300" y2="245" />
                      <line x1="460" y1="0" x2="460" y2="245" />
                    </g>
                    {/* Main boulevard */}
                    <line x1="0" y1="195" x2="600" y2="195" stroke="var(--color-primary)" strokeWidth="3" strokeOpacity="0.35" />
                    {/* Pin */}
                    <circle cx="300" cy="145" r="22" fill="var(--color-primary)" fillOpacity="0.16" />
                    <path
                      d="M300 112c-11 0-20 9-20 20 0 15 20 34 20 34s20-19 20-34c0-11-9-20-20-20z"
                      fill="var(--color-primary)"
                    />
                    <circle cx="300" cy="132" r="7" fill="#FFFFFF" />
                    <text x="300" y="218" textAnchor="middle" fill="var(--color-ink)" fontSize="13" fontWeight="600">
                      Atatürk Blv. · Konyaaltı
                    </text>
                    <text x="300" y="286" textAnchor="middle" fill="var(--color-primary)" fontSize="12" fontWeight="600">
                      {isTr ? 'Akdeniz Sahili (400 m)' : 'Mediterranean Coast (400 m)'}
                    </text>
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer dict={dict} />
    </>
  );
}
