'use client';

import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { Locale } from '@/lib/i18n';

export function FaqSection({ lang }: { lang: Locale }) {
  const isTr = lang === 'tr';
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const items = isTr
    ? [
        {
          q: 'Tahlil sonuçları ne zaman çıkar?',
          a: 'Rutin kan panelleri aynı gün içinde Tek Dijital Dosya > Tahliller sekmesine yüklenir.',
        },
        {
          q: 'Online muayene nasıl yapılır?',
          a: 'Randevu saatinden 10 dakika önce şifreli video bağlantısı SMS ve e-posta ile iletilir.',
        },
        {
          q: 'Özel sağlık sigortası geçerli mi?',
          a: 'Anlaşmalı özel sigorta ve tamamlayıcı poliçeler resepsiyonda ön provizyonla işlenir.',
        },
        {
          q: 'Randevumu iptal veya erteleyebilir miyim?',
          a: 'Muayene saatinden 2 saat öncesine kadar ücretsiz değişiklik yapabilirsiniz.',
        },
      ]
    : [
        {
          q: 'When are lab results available?',
          a: 'Routine blood panels appear the same day under One Digital Record > Labs.',
        },
        {
          q: 'How do video consultations work?',
          a: 'An encrypted video link is sent via SMS and email 10 minutes before your visit.',
        },
        {
          q: 'Do you accept private health insurance?',
          a: 'Partnered insurance policies are processed directly at reception with pre-authorization.',
        },
        {
          q: 'Can I reschedule my appointment?',
          a: 'Changes and cancellations are free up to 2 hours before your scheduled time.',
        },
      ];

  return (
    <section aria-labelledby="faq-heading" className="border-t border-border bg-surface py-16 md:py-24">
      <div className="mx-auto max-w-grid px-5 md:px-10 lg:px-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="faq-heading" className="font-serif text-3xl font-normal text-ink md:text-4xl">
              {isTr ? 'Sık Sorulanlar' : 'Questions'}
            </h2>
            <p className="mt-2 text-sm text-muted">
              {isTr ? 'Randevu ve süreç hakkında kısa yanıtlar.' : 'Quick answers before your visit.'}
            </p>
          </div>

          <div className="lg:col-span-8">
            <div className="divide-y divide-border border-y border-border">
              {items.map((item, idx) => {
                const open = openIdx === idx;
                return (
                  <div key={item.q}>
                    <button
                      type="button"
                      onClick={() => setOpenIdx(open ? null : idx)}
                      aria-expanded={open}
                      className="flex w-full items-center justify-between gap-4 py-5 text-left"
                    >
                      <span className="font-serif text-lg font-medium text-ink">{item.q}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-muted transition-transform duration-200 ${
                          open ? 'rotate-180 text-primary' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {open && (
                      <p className="pb-5 pr-8 text-sm leading-relaxed text-muted">{item.a}</p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
