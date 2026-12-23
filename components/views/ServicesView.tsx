import React from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { ServicesInteractive } from '@/components/ServicesInteractive';
import { LangSync } from '@/components/LangSync';
import { DICTIONARIES, Locale } from '@/lib/i18n';

export function ServicesView({ lang }: { lang: Locale }) {
  const dict = DICTIONARIES[lang];

  return (
    <>
      <LangSync lang={lang} />
      <Header dict={dict} />
      <main id="main-content" className="flex-1 py-12 md:py-16">
        <div className="mx-auto max-w-grid px-5 md:px-10 lg:px-20">
          <div className="max-w-3xl pb-8">
            <h1 className="font-serif text-3xl font-bold text-ink md:text-4xl">
              {dict.servicesPage.title}
            </h1>
            <p className="mt-3 text-base text-muted md:text-lg">{dict.servicesPage.subtitle}</p>
          </div>
          <ServicesInteractive dict={dict} />
        </div>
      </main>
      <Footer dict={dict} />
    </>
  );
}
