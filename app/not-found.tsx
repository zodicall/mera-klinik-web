import type { Metadata } from 'next';
import React from 'react';
import { ArrowLeft, Compass } from 'lucide-react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/Button';
import { DICTIONARIES, ROUTE_MAP } from '@/lib/i18n';

export const metadata: Metadata = {
  title: '404 — Sayfa Bulunamadı',
  description: 'Aradığınız sayfa Mera Klinik üzerinde bulunamadı. Ana sayfaya dönerek randevu alabilirsiniz.',
};

export default function NotFound() {
  const dict = DICTIONARIES.tr;

  return (
    <>
      <Header dict={dict} />
      <main id="main-content" className="flex-1 bg-ground">
        <div className="mx-auto max-w-grid px-5 py-16 md:px-8 lg:px-10">
          <div className="max-w-xl rounded-[10px] border border-border bg-surface p-8 md:p-10">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-[10px] bg-primary-tint text-primary">
              <Compass className="h-6 w-6" aria-hidden="true" />
            </div>
            <p className="mt-5 text-sm font-semibold uppercase tracking-wider text-primary">
              Hata 404 · Page Not Found
            </p>
            <h1 className="mt-2 font-serif text-3xl font-normal text-ink md:text-4xl">
              Aradığınız sayfa klinikte bulunamadı.
            </h1>
            <p className="mt-3 text-base text-muted">
              Bağlantı taşınmış veya hatalı yazılmış olabilir. Ana sayfaya dönebilirsiniz. / The requested page could not be found.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Button href={ROUTE_MAP.home.tr} variant="primary">
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Ana Sayfaya Dön (TR)
              </Button>
              <Button href={ROUTE_MAP.home.en} variant="secondary">
                Return Home (EN)
              </Button>
            </div>
          </div>
        </div>
      </main>
      <Footer dict={dict} />
    </>
  );
}
