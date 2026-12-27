import React from 'react';
import Link from 'next/link';
import { Dictionary, ROUTE_MAP } from '@/lib/i18n';

export function Footer({ dict }: { dict: Dictionary }) {
  const isTr = dict.lang === 'tr';

  return (
    <footer className="border-t border-border bg-ground text-ink">
      <div className="mx-auto max-w-grid px-5 py-12 md:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link
              href={ROUTE_MAP.home[dict.lang]}
              className="inline-flex min-h-[44px] items-center font-serif text-xl font-semibold tracking-[0.22em] text-ink"
            >
              MERA
            </Link>
            <p className="mt-3 max-w-xs text-sm text-muted">
              {isTr
                ? 'Konyaaltı, Antalya. Yüz yüze ve online poliklinik.'
                : 'Konyaaltı, Antalya. In-clinic and online outpatient care.'}
            </p>
            <p className="mt-3 text-sm text-muted">
              {isTr ? 'Acil durumlarda 112’yi arayın.' : 'In emergencies, call 112.'}
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-sans text-sm font-semibold text-ink">
              {isTr ? 'Menü' : 'Menu'}
            </h3>
            <ul className="mt-3 space-y-1.5 text-sm">
              <li>
                <Link href={ROUTE_MAP.home[dict.lang]} className="inline-flex min-h-[44px] items-center text-muted hover:text-accent">
                  {isTr ? 'Ana Sayfa' : 'Home'}
                </Link>
              </li>
              <li>
                <Link href={ROUTE_MAP.services[dict.lang]} className="inline-flex min-h-[44px] items-center text-muted hover:text-accent">
                  {isTr ? 'Bölümler' : 'Departments'}
                </Link>
              </li>
              <li>
                <Link href={ROUTE_MAP.doctors[dict.lang]} className="inline-flex min-h-[44px] items-center text-muted hover:text-accent">
                  {isTr ? 'Hekimler' : 'Physicians'}
                </Link>
              </li>
              <li>
                <Link href={ROUTE_MAP.contact[dict.lang]} className="inline-flex min-h-[44px] items-center text-muted hover:text-accent">
                  {isTr ? 'İletişim' : 'Contact'}
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="font-sans text-sm font-semibold text-ink">
              {isTr ? 'Klinik Bilgileri' : 'Clinic Info'}
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-muted">
              <li>{dict.footer.address}</li>
              <li className="tabular-nums">{isTr ? 'Pzt – Cmt · 08:30 – 20:00' : 'Mon – Sat · 08:30 – 20:00'}</li>
              <li className="tabular-nums text-ink">{dict.footer.phone}</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-6 text-sm text-muted">
          <span>
            {isTr
              ? '© 2026 Mera Klinik · Öğrenci projesi, kişiler ve veriler temsilidir.'
              : '© 2026 Mera Clinic · Student project; people and data are illustrative.'}
          </span>
          <a href="/llms.txt" className="inline-flex min-h-[44px] items-center hover:text-ink">
            llms.txt
          </a>
        </div>
      </div>
    </footer>
  );
}
