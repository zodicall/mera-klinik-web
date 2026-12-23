import React from 'react';
import { Clock, Globe, Video } from 'lucide-react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { ClinicPicture } from '@/components/ClinicPicture';
import { BookTriggerButton } from '@/components/BookTriggerButton';
import { LangSync } from '@/components/LangSync';
import { DICTIONARIES, Locale } from '@/lib/i18n';

export function DoctorsView({ lang }: { lang: Locale }) {
  const dict = DICTIONARIES[lang];
  const isTr = lang === 'tr';

  return (
    <>
      <LangSync lang={lang} />
      <Header dict={dict} />
      <main id="main-content" className="flex-1 py-12 md:py-16">
        <div className="mx-auto max-w-grid px-5 md:px-8 lg:px-10">
          <div className="max-w-2xl border-b border-border pb-8">
            <h1 className="font-serif text-3xl font-normal text-ink md:text-4xl">
              {dict.doctorsPage.title}
            </h1>
            <p className="mt-3 text-base text-muted">{dict.doctorsPage.subtitle}</p>
          </div>

          <section aria-labelledby="physicians-grid-heading" className="mt-10">
            <h2 id="physicians-grid-heading" className="sr-only">
              {dict.doctorsPage.filterAll}
            </h2>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {dict.physicians.map((doc) => (
                <article
                  key={doc.id}
                  className="flex flex-col overflow-hidden rounded-[10px] border border-border bg-surface"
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
                      <span className="inline-flex rounded-[6px] bg-primary-tint px-2.5 py-1 text-sm font-semibold tabular-nums text-primary">
                        {isTr ? 'En yakın:' : 'Next:'} {doc.nextSlot}
                      </span>
                      <h3 className="mt-3 font-serif text-xl font-medium text-ink">
                        {doc.roleTitle}
                      </h3>
                      <p className="mt-0.5 text-sm font-semibold text-primary">{doc.specialty}</p>
                      <p className="mt-1 text-sm text-muted">{doc.experience}</p>
                      <p className="mt-3 text-sm leading-relaxed text-ink">{doc.focus}</p>

                      <dl className="mt-4 space-y-2 border-t border-border pt-4 text-sm">
                        <div className="flex items-center gap-2 text-muted">
                          <Clock className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                          <dt className="sr-only">{dict.doctorsPage.hoursLabel}</dt>
                          <dd>{doc.hours}</dd>
                        </div>
                        <div className="flex items-center gap-2 text-muted">
                          <Globe className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                          <dt className="sr-only">{dict.doctorsPage.languagesLabel}</dt>
                          <dd>{doc.languages.join(' · ')}</dd>
                        </div>
                        <div className="flex items-center gap-2 text-muted">
                          <Video className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                          <dt className="sr-only">{dict.doctorsPage.modeLabel}</dt>
                          <dd>{doc.mode}</dd>
                        </div>
                      </dl>
                    </div>

                    <div className="mt-6">
                      <BookTriggerButton
                        label={dict.doctorsPage.bookDoctor}
                        variant="secondary"
                        className="w-full"
                        seed={{
                          deptId: doc.deptId,
                          doctorName: doc.roleTitle,
                          slot: doc.nextSlot,
                        }}
                      />
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <p className="mt-8 text-sm text-muted">
              {isTr
                ? 'Öğrenci projesi kapsamında hekim isimleri ve çalışma saatleri temsilidir.'
                : 'Physician names and schedules are illustrative for this student project.'}
            </p>
          </section>
        </div>
      </main>
      <Footer dict={dict} />
    </>
  );
}
