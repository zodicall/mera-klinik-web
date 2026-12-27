'use client';

import React, { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { ArrowLeft, Compass } from 'lucide-react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/Button';
import { LangSync } from '@/components/LangSync';
import { DICTIONARIES, Locale, ROUTE_MAP } from '@/lib/i18n';

const COPY = {
  tr: {
    eyebrow: 'Hata 404',
    title: 'Aradığınız sayfa bulunamadı.',
    body: 'Bağlantı taşınmış veya hatalı yazılmış olabilir. Ana sayfaya dönebilir ya da bize yazabilirsiniz.',
    home: 'Ana sayfaya dön',
    contact: 'İletişim',
  },
  en: {
    eyebrow: 'Error 404',
    title: 'We could not find that page.',
    body: 'The link may have moved or been mistyped. Go back to the home page or get in touch.',
    home: 'Back to home',
    contact: 'Contact',
  },
};

export function NotFoundView() {
  const pathname = usePathname() || '';
  // 404 sayfasi tek HTML olarak uretilir; dil, adres okunduktan sonra secilir.
  const [lang, setLang] = useState<Locale>('tr');
  useEffect(() => {
    setLang(/^\/en(\/|$)/.test(pathname) ? 'en' : 'tr');
  }, [pathname]);
  const dict = DICTIONARIES[lang];
  const c = COPY[lang];

  return (
    <>
      <LangSync lang={lang} />
      <Header dict={dict} />
      <main id="main-content" className="flex-1 bg-ground">
        <div className="mx-auto max-w-grid px-5 py-16 md:px-8 lg:px-10">
          <div className="max-w-xl rounded-[10px] border border-border bg-surface p-8 md:p-10">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-[10px] bg-primary-tint text-accent">
              <Compass className="h-6 w-6" aria-hidden="true" />
            </div>
            <p className="mt-5 text-sm font-semibold text-accent">{c.eyebrow}</p>
            <h1 className="type-h1 mt-2 text-ink">{c.title}</h1>
            <p className="mt-3 text-base text-muted">{c.body}</p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Button href={ROUTE_MAP.home[lang]} variant="primary">
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                {c.home}
              </Button>
              <Button href={ROUTE_MAP.contact[lang]} variant="secondary">
                {c.contact}
              </Button>
            </div>
          </div>
        </div>
      </main>
      <Footer dict={dict} />
    </>
  );
}
