import React from 'react';
import { AlertTriangle, Clock, MapPin, Phone } from 'lucide-react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { ContactForm } from '@/components/ContactForm';
import { LangSync } from '@/components/LangSync';
import { DICTIONARIES, Locale } from '@/lib/i18n';

export function ContactView({ lang }: { lang: Locale }) {
  const dict = DICTIONARIES[lang];
  const c = dict.contactPage;

  return (
    <>
      <LangSync lang={lang} />
      <Header dict={dict} />
      <main id="main-content" className="flex-1 py-12 md:py-16">
        <div className="mx-auto max-w-grid px-5 md:px-10 lg:px-20">
          <div className="max-w-3xl pb-10">
            <h1 className="font-serif text-3xl font-bold text-ink md:text-4xl">{c.title}</h1>
            <p className="mt-3 text-base text-muted md:text-lg">{c.subtitle}</p>
          </div>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <ContactForm dict={dict} />
            </div>

            <aside className="lg:col-span-5 space-y-6">
              <div className="rounded-lg border border-border bg-surface p-6 space-y-5">
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 shrink-0 text-primary mt-0.5" aria-hidden="true" />
                  <div>
                    <h2 className="font-sans text-sm font-bold text-ink">{c.addressLabel}</h2>
                    <p className="mt-1 text-sm text-muted">{c.addressValue}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 border-t border-border pt-5">
                  <Phone className="h-5 w-5 shrink-0 text-primary mt-0.5" aria-hidden="true" />
                  <div>
                    <h2 className="font-sans text-sm font-bold text-ink">{c.phoneLabel}</h2>
                    <p className="mt-1 text-sm text-muted">{c.phoneValue}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 border-t border-border pt-5">
                  <Clock className="h-5 w-5 shrink-0 text-primary mt-0.5" aria-hidden="true" />
                  <div>
                    <h2 className="font-sans text-sm font-bold text-ink">{c.hoursLabel}</h2>
                    <p className="mt-1 text-sm text-muted">{c.hoursValue}</p>
                  </div>
                </div>
              </div>

              <div className="rounded-lg border border-accent/30 bg-accent-tint p-5 text-sm text-ink flex items-start gap-3">
                <AlertTriangle className="h-5 w-5 shrink-0 text-accent mt-0.5" aria-hidden="true" />
                <p>{c.emergencyNote}</p>
              </div>
            </aside>
          </div>
        </div>
      </main>
      <Footer dict={dict} />
    </>
  );
}
