'use client';

import React, { useState } from 'react';
import { AlertTriangle, ArrowRight, Sparkles } from 'lucide-react';
import { Locale } from '@/lib/i18n';

interface AiRecommendation {
  deptId: 'dahiliye' | 'kardiyoloji' | 'dermatoloji';
  deptName: string;
  doctorName: string;
  duration: string;
  reason: string;
  urgent?: boolean;
}

const CHIPS: Record<Locale, Array<{ id: string; label: string; query: string }>> = {
  tr: [
    { id: 'fever', label: 'Ateş ve halsizlik', query: 'Ateş ve halsizlik hissediyorum' },
    { id: 'heart', label: 'Çarpıntı veya tansiyon', query: 'Çarpıntı ve yüksek tansiyon şikayetim var' },
    { id: 'skin', label: 'Cilt döküntüsü / kaşıntı', query: 'Cildimde döküntü ve kaşıntı başladı' },
    { id: 'check', label: 'Kan tahlili / genel kontrol', query: 'Genel kontrol ve kan tahlili değerlendirmesi istiyorum' },
  ],
  en: [
    { id: 'fever', label: 'Fever & fatigue', query: 'I have fever and fatigue' },
    { id: 'heart', label: 'Palpitations / blood pressure', query: 'I have palpitations and high blood pressure' },
    { id: 'skin', label: 'Skin rash / itching', query: 'I have a skin rash and itching' },
    { id: 'check', label: 'Lab review / general check', query: 'I want a general check and blood test review' },
  ],
};

function analyzeQuery(text: string, lang: Locale): AiRecommendation {
  const q = text.toLowerCase();
  const isTr = lang === 'tr';

  const urgentMatch = /(göğüs ağr|nefes dar|bayıl|felç|kanama|chest pain|shortness of breath|faint|stroke|severe bleeding)/.test(q);
  const skinMatch = /(cilt|deri|döküntü|kaşıntı|egzama|akne|sivilce|ben |leke|saç|rash|itch|skin|acne|eczema|mole|dermat)/.test(q);
  const heartMatch = /(kalp|çarpıntı|tansiyon|nabız|göğüs|ritim|ekg|kardiyo|heart|palpit|pressure|pulse|chest|cardio)/.test(q);

  if (heartMatch || urgentMatch) {
    return {
      deptId: 'kardiyoloji',
      deptName: isTr ? 'Kardiyoloji' : 'Cardiology',
      doctorName: isTr ? 'Uzm. Dr. Kerem Aydın' : 'Dr. Kerem Aydın, MD',
      duration: isTr ? '40 dk · 2.400 ₺' : '40 min · 2,400 ₺',
      reason: urgentMatch
        ? isTr
          ? 'Yazdığınız belirti acil değerlendirme gerektirebilir. Şiddetli göğüs ağrısı veya nefes darlığında beklemeden 112’yi arayın.'
          : 'Your symptom may require urgent medical attention. For severe chest pain or shortness of breath, call 112 immediately.'
        : isTr
          ? 'Tansiyon, ritim ve çarpıntı şikayetlerinde EKG ve kardiyoloji muayenesi ilk doğru adımdır.'
          : 'For blood pressure, rhythm, or palpitation concerns, an ECG and cardiology consultation is the right first step.',
      urgent: urgentMatch,
    };
  }

  if (skinMatch) {
    return {
      deptId: 'dermatoloji',
      deptName: isTr ? 'Dermatoloji' : 'Dermatology',
      doctorName: isTr ? 'Uzm. Dr. Deniz Arslan' : 'Dr. Deniz Arslan, MD',
      duration: isTr ? '25 dk · 2.100 ₺' : '25 min · 2,100 ₺',
      reason: isTr
        ? 'Döküntü, kaşıntı, akne veya leke değerlendirmesi için dermatoloji ve dermatoskopi muayenesi önerilir.'
        : 'For rash, itching, acne, or skin spots, a dermatology and dermoscopy consultation is recommended.',
    };
  }

  return {
    deptId: 'dahiliye',
    deptName: isTr ? 'İç Hastalıkları' : 'Internal Medicine',
    doctorName: isTr ? 'Uzm. Dr. Selin Kaya' : 'Dr. Selin Kaya, MD',
    duration: isTr ? '30 dk · 1.850 ₺' : '30 min · 1,850 ₺',
    reason: isTr
      ? 'Ateş, halsizlik, genel kontrol ve kan tahlili değerlendirmelerinde ilk başvuru bölümü İç Hastalıklarıdır.'
      : 'For fever, fatigue, general check-ups, and blood test reviews, Internal Medicine is the primary starting point.',
  };
}

export function AskAiCard({ lang }: { lang: Locale }) {
  const isTr = lang === 'tr';
  const [input, setInput] = useState('');
  const [activeChip, setActiveChip] = useState<string>('fever');
  const [result, setResult] = useState<AiRecommendation>(() => analyzeQuery(CHIPS[lang][0].query, lang));

  const handleChip = (id: string, query: string) => {
    setActiveChip(id);
    setInput(query);
    setResult(analyzeQuery(query, lang));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = input.trim();
    if (!text) return;
    setActiveChip('');
    setResult(analyzeQuery(text, lang));
  };

  const openBooking = () => {
    window.dispatchEvent(
      new CustomEvent('mera:open-drawer', {
        detail: {
          deptId: result.deptId,
          doctorName: result.doctorName,
          mode: 'in-person',
        },
      })
    );
  };

  return (
    <section
      id="yapay-zeka"
      aria-labelledby="ask-ai-heading"
      className="border-t border-border bg-surface py-12 md:py-16"
    >
      <div className="mx-auto max-w-grid px-5 md:px-8 lg:px-10">
        <div className="rounded-[14px] border border-border bg-ground p-6 md:p-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-1.5 rounded-md bg-primary-tint px-2.5 py-1 text-xs font-semibold text-primary">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{isTr ? 'Yapay Zekaya Sor · Akıllı Ön Yönlendirme' : 'Ask AI · Smart Department Guide'}</span>
              </div>

              <h2 id="ask-ai-heading" className="mt-3 font-serif text-2xl font-normal text-ink md:text-3xl">
                {isTr ? 'Hangi bölüme gideceğinizden emin değil misiniz?' : 'Not sure which department to book?'}
              </h2>
              <p className="mt-2 text-base text-muted">
                {isTr
                  ? 'Şikayetinizi seçin veya kısaca yazın; uygun bölümü ve hekimi saniyeler içinde önerelim.'
                  : 'Pick a common symptom or type yours below to get an instant department and physician match.'}
              </p>

              <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label={isTr ? 'Hızlı şikayet seçenekleri' : 'Quick symptom options'}>
                {CHIPS[lang].map((chip) => {
                  const selected = activeChip === chip.id;
                  return (
                    <button
                      key={chip.id}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => handleChip(chip.id, chip.query)}
                      className={`min-h-[44px] rounded-[10px] border px-3.5 text-sm font-semibold transition-colors ${
                        selected
                          ? 'border-primary bg-primary-tint text-primary'
                          : 'border-border bg-surface text-ink hover:border-primary/40'
                      }`}
                    >
                      {chip.label}
                    </button>
                  );
                })}
              </div>

              <form onSubmit={handleSubmit} className="mt-4 flex flex-col gap-2.5 sm:flex-row">
                <label htmlFor="ask-ai-input" className="sr-only">
                  {isTr ? 'Şikayetinizi yazın' : 'Describe your symptom'}
                </label>
                <input
                  id="ask-ai-input"
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={isTr ? 'Örn: İki gündür baş dönmesi ve çarpıntı...' : 'e.g., Dizziness and palpitations for two days...'}
                  className="min-h-[48px] flex-1 rounded-[10px] border border-border bg-surface px-4 text-base text-ink placeholder:text-muted focus:border-primary focus:outline-none"
                />
                <button
                  type="submit"
                  className="pressable inline-flex min-h-[48px] items-center justify-center rounded-[10px] border border-primary bg-surface px-5 text-base font-semibold text-primary hover:bg-primary-tint"
                >
                  {isTr ? 'Yönlendir' : 'Suggest'}
                </button>
              </form>
            </div>

            <div className="flex flex-col justify-between rounded-[12px] border border-border bg-surface p-5 lg:col-span-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                  {isTr ? 'Önerilen Bölüm' : 'Recommended Department'}
                </p>
                <div className="mt-1.5 flex items-baseline justify-between gap-2">
                  <h3 className="font-serif text-2xl font-medium text-primary">{result.deptName}</h3>
                  <span className="text-xs font-semibold tabular-nums text-muted">{result.duration}</span>
                </div>
                <p className="mt-1 text-sm font-medium text-ink">{result.doctorName}</p>
                <p className="mt-3 text-sm leading-relaxed text-muted">{result.reason}</p>
              </div>

              <div className="mt-5 space-y-3 border-t border-border pt-4">
                <button
                  type="button"
                  onClick={openBooking}
                  className="pressable inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[10px] bg-primary px-5 text-base font-semibold text-white hover:bg-primary-hover"
                >
                  <span>{isTr ? `${result.deptName} randevusuna geç` : `Book ${result.deptName}`}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <p className={`flex items-start gap-2 text-xs leading-relaxed ${result.urgent ? 'font-semibold text-red-700 dark:text-red-400' : 'text-muted'}`}>
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>
                    {isTr
                      ? 'Ön yönlendirme bilgilendirme amaçlıdır, tıbbi tanı koymaz. Acil durumlarda 112’yi arayın.'
                      : 'Guidance is informational and not a medical diagnosis. In emergencies, call 112.'}
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
