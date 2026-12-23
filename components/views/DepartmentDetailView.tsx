import React from 'react';
import Link from 'next/link';
import { ArrowLeft, CheckCircle2, Clock } from 'lucide-react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { ClinicPicture } from '@/components/ClinicPicture';
import { BookTriggerButton } from '@/components/BookTriggerButton';
import { LangSync } from '@/components/LangSync';
import { DICTIONARIES, Locale, ROUTE_MAP } from '@/lib/i18n';

export function DepartmentDetailView({ lang, slug }: { lang: Locale; slug: string }) {
  const dict = DICTIONARIES[lang];
  const isTr = lang === 'tr';
  const service = dict.services.find((s) => s.id === slug) || dict.services[0];
  const doctor = dict.physicians.find((p) => p.deptId === service.id) || dict.physicians[0];

  return (
    <>
      <LangSync lang={lang} />
      <Header dict={dict} />
      <main id="main-content" className="flex-1 py-12 md:py-16">
        <div className="mx-auto max-w-grid px-5 md:px-8 lg:px-10">
          <Link
            href={ROUTE_MAP.services[lang]}
            className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>{isTr ? 'Tüm bölümlere dön' : 'Back to all departments'}</span>
          </Link>

          <div className="mt-6 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-flex rounded-[6px] bg-primary-tint px-2.5 py-1 text-sm font-semibold tabular-nums text-primary">
                {isTr ? 'En yakın saat:' : 'Earliest slot:'} {service.nextSlot}
              </span>
              <h1 className="mt-3 font-serif text-3xl font-normal text-ink md:text-4xl">
                {service.name}
              </h1>
              <p className="mt-3 text-base leading-relaxed text-muted">{service.summary}</p>

              <div className="mt-6 grid grid-cols-1 gap-4 rounded-[10px] border border-border bg-ground p-5 sm:grid-cols-3">
                <div>
                  <p className="text-sm text-muted">{isTr ? 'Yüz Yüze Muayene' : 'In-Person Visit'}</p>
                  <p className="mt-1 font-serif text-2xl tabular-nums text-ink">{service.feeInPerson}</p>
                </div>
                <div>
                  <p className="text-sm text-muted">{isTr ? 'Online Görüşme (20 dk)' : 'Online Visit (20 min)'}</p>
                  <p className="mt-1 font-serif text-2xl tabular-nums text-ink">{service.feeOnline}</p>
                </div>
                <div>
                  <p className="text-sm text-muted">{isTr ? 'Ortalama Süre' : 'Average Duration'}</p>
                  <p className="mt-1 inline-flex items-center gap-1.5 font-serif text-2xl tabular-nums text-ink">
                    <Clock className="h-5 w-5 text-primary" aria-hidden="true" />
                    {service.duration}
                  </p>
                </div>
              </div>

              <section aria-labelledby="symptoms-heading" className="mt-8">
                <h2 id="symptoms-heading" className="font-serif text-2xl font-normal text-ink">
                  {isTr ? 'Hangi durumlarda başvurulur?' : 'When to book this department'}
                </h2>
                <ul className="mt-4 space-y-2.5">
                  {service.symptoms.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-base text-ink">
                      <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <div className="mt-8">
                <BookTriggerButton
                  label={isTr ? `${service.name} Randevusu Al` : `Book ${service.name}`}
                  variant="primary"
                  seed={{
                    deptId: service.id,
                    doctorName: doctor.roleTitle,
                    slot: service.nextSlot,
                  }}
                />
              </div>
            </div>

            <aside className="lg:col-span-5">
              <div className="overflow-hidden rounded-[10px] border border-border bg-ground">
                <div className="aspect-[4/3] w-full overflow-hidden bg-surface-subtle">
                  <ClinicPicture
                    name={doctor.portrait || 'dr-selin-kaya'}
                    alt={`${doctor.roleTitle} — ${doctor.specialty}`}
                    width={640}
                    height={640}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div className="p-5">
                  <p className="text-sm font-semibold text-primary">
                    {isTr ? 'Bölüm Hekimi' : 'Department Physician'}
                  </p>
                  <h2 className="mt-1 font-serif text-2xl font-medium text-ink">{doctor.roleTitle}</h2>
                  <p className="mt-1 text-sm text-muted">{doctor.experience} · {doctor.languages.join(' · ')}</p>
                  <p className="mt-3 text-sm text-ink">{doctor.focus}</p>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </main>
      <Footer dict={dict} />
    </>
  );
}
