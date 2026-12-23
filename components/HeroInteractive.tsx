'use client';

import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Check, ChevronDown, Clock, MapPin, X } from 'lucide-react';
import { ClinicPicture } from './ClinicPicture';
import { Dictionary } from '@/lib/i18n';

const DEPT_SLOTS: Record<string, { today: string[]; tomorrow: string[] }> = {
  dahiliye: {
    today: ['14:30', '15:15', '16:00'],
    tomorrow: ['09:30', '10:30', '11:30'],
  },
  kardiyoloji: {
    today: ['16:00', '16:50', '17:40'],
    tomorrow: ['10:00', '11:00', '14:00'],
  },
  dermatoloji: {
    today: [],
    tomorrow: ['10:00', '11:30', '14:00'],
  },
};

export function HeroInteractive({ dict }: { dict: Dictionary }) {
  const isTr = dict.lang === 'tr';
  const depts = dict.services.slice(0, 3);

  const [mode, setMode] = useState<'in-person' | 'online'>('in-person');
  const [deptId, setDeptId] = useState<string>(depts[0]?.id || 'dahiliye');
  const [slot, setSlot] = useState<string>('14:30');
  const [listOpen, setListOpen] = useState(false);

  const listboxRef = useRef<HTMLDivElement>(null);
  const touchStartY = useRef<number | null>(null);

  // Hydrate selection from URL query params
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const qMode = params.get('tur');
    const qDept = params.get('bolum');
    const qSlot = params.get('saat');

    if (qMode === 'online' || qMode === 'in-person') setMode(qMode);
    if (qDept && DEPT_SLOTS[qDept]) {
      setDeptId(qDept);
      const map = DEPT_SLOTS[qDept];
      const available = map.today.length > 0 ? map.today : map.tomorrow;
      setSlot(qSlot && available.includes(qSlot) ? qSlot : available[0]);
    } else if (qSlot && DEPT_SLOTS.dahiliye.today.includes(qSlot)) {
      setSlot(qSlot);
    }
  }, []);

  // Sync selection to URL query params without scroll jump
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const url = new URL(window.location.href);
    url.searchParams.set('tur', mode);
    url.searchParams.set('bolum', deptId);
    url.searchParams.set('saat', slot);
    window.history.replaceState({}, '', url.toString());
  }, [mode, deptId, slot]);

  // Close custom listbox on outside click or Escape
  useEffect(() => {
    if (!listOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setListOpen(false);
    };
    const onClick = (e: MouseEvent) => {
      if (listboxRef.current && !listboxRef.current.contains(e.target as Node)) {
        setListOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onClick);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onClick);
    };
  }, [listOpen]);

  const activeDept = depts.find((d) => d.id === deptId) || depts[0];
  const slotData = DEPT_SLOTS[deptId] || DEPT_SLOTS.dahiliye;
  const isTodayEmpty = slotData.today.length === 0;
  const activeSlots = isTodayEmpty ? slotData.tomorrow : slotData.today;
  const slotPrefix = isTodayEmpty ? (isTr ? 'Yarın ' : 'Tomorrow ') : '';

  const selectDepartment = (id: string) => {
    setDeptId(id);
    const nextMap = DEPT_SLOTS[id] || DEPT_SLOTS.dahiliye;
    setSlot(nextMap.today[0] || nextMap.tomorrow[0]);
    setListOpen(false);
  };

  const openBooking = () => {
    window.dispatchEvent(
      new CustomEvent('mera:open-drawer', {
        detail: {
          deptId,
          mode,
          slot: `${slotPrefix}${slot}`,
          skipToDetails: true,
        },
      })
    );
  };

  return (
    <section
      id="hero-section"
      aria-labelledby="hero-heading"
      className="bg-surface pb-10 pt-5 md:pb-16 md:pt-10"
    >
      <div className="mx-auto max-w-grid px-5 md:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-12 md:gap-8">
          {/* Left 6 cols: Status + Headline + Quick-Book Dock */}
          <div className="md:col-span-7 lg:col-span-6">
            <div className="inline-flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-muted">
              <span className="inline-flex items-center gap-1.5 font-medium text-primary">
                <MapPin className="h-4 w-4" aria-hidden="true" />
                Konyaaltı, Antalya
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1.5 tabular-nums">
                <Clock className="h-4 w-4" aria-hidden="true" />
                08:30 – 20:00
              </span>
            </div>

            <h1
              id="hero-heading"
              className="mt-3 font-serif text-[2rem] font-normal leading-[1.12] text-ink sm:text-[2.5rem] lg:text-[3rem]"
            >
              {isTr
                ? 'Beklemeden doğru hekime, şeffaf ücretle ulaşın.'
                : 'See the right physician today, with clear pricing.'}
            </h1>

            <p className="mt-3 max-w-xl text-base leading-relaxed text-muted">
              {isTr
                ? 'Bölümünüzü ve uygun saati seçin; yüz yüze veya online muayene randevunuzu 3 adımda onaylayın.'
                : 'Pick your department and time slot to confirm an in-clinic or video visit in 3 quick steps.'}
            </p>

            {/* Quick-Book Dock (Single Smart Feature) */}
            <div className="mt-5 rounded-[10px] border border-border bg-ground p-4 sm:p-5">
              {/* Row 1: Visit Mode + Department Listbox */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <span className="mb-1.5 block text-sm font-semibold text-ink">
                    {isTr ? 'Görüşme Türü' : 'Visit Type'}
                  </span>
                  <div className="grid grid-cols-2 gap-2" role="group" aria-label={isTr ? 'Görüşme türü seçimi' : 'Visit type selection'}>
                    {(['in-person', 'online'] as const).map((m) => (
                      <button
                        key={m}
                        type="button"
                        aria-pressed={mode === m}
                        onClick={() => setMode(m)}
                        className={`pressable min-h-[44px] rounded-full border px-3 text-sm font-semibold ${
                          mode === m
                            ? 'border-primary bg-primary-tint text-primary'
                            : 'border-border bg-surface text-ink hover:border-primary'
                        }`}
                      >
                        {m === 'in-person' ? (isTr ? 'Yüz Yüze' : 'In-Person') : 'Online (20 dk)'}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Custom accessible listbox (bottom sheet on mobile) */}
                <div ref={listboxRef} className="relative">
                  <span id="dept-listbox-label" className="mb-1.5 block text-sm font-semibold text-ink">
                    {isTr ? 'Bölüm' : 'Department'}
                  </span>
                  <button
                    type="button"
                    aria-haspopup="listbox"
                    aria-expanded={listOpen}
                    aria-labelledby="dept-listbox-label"
                    onClick={() => setListOpen((prev) => !prev)}
                    className="pressable flex min-h-[44px] w-full items-center justify-between rounded-[10px] border border-border bg-surface px-3.5 text-left text-base font-medium text-ink hover:border-primary"
                  >
                    <span className="truncate">{activeDept.name}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-muted transition-transform duration-150 ${
                        listOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {/* Desktop Dropdown Listbox */}
                  {listOpen && (
                    <ul
                      role="listbox"
                      aria-labelledby="dept-listbox-label"
                      className="absolute left-0 right-0 z-30 mt-1.5 hidden rounded-[10px] border border-border bg-surface p-1.5 shadow-lg md:block"
                    >
                      {depts.map((dept) => {
                        const selected = dept.id === deptId;
                        return (
                          <li key={dept.id} role="option" aria-selected={selected}>
                            <button
                              type="button"
                              onClick={() => selectDepartment(dept.id)}
                              className={`flex min-h-[44px] w-full items-center justify-between rounded-[8px] px-3 text-left text-sm font-medium ${
                                selected
                                  ? 'bg-primary-tint font-semibold text-primary'
                                  : 'text-ink hover:bg-ground'
                              }`}
                            >
                              <span>{dept.name}</span>
                              {selected && <Check className="h-4 w-4" aria-hidden="true" />}
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  )}

                  {/* Mobile Swipeable Bottom Sheet */}
                  {listOpen && (
                    <div
                      className="fixed inset-0 z-50 flex items-end bg-ink/40 md:hidden"
                      onClick={(e) => {
                        if (e.target === e.currentTarget) setListOpen(false);
                      }}
                    >
                      <div
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="dept-sheet-title"
                        className="w-full rounded-t-[14px] border-t border-border bg-surface p-5 pb-safe"
                        onTouchStart={(e) => {
                          touchStartY.current = e.touches[0].clientY;
                        }}
                        onTouchEnd={(e) => {
                          if (
                            touchStartY.current !== null &&
                            e.changedTouches[0].clientY - touchStartY.current > 60
                          ) {
                            setListOpen(false);
                          }
                          touchStartY.current = null;
                        }}
                      >
                        <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-border" aria-hidden="true" />
                        <div className="mb-3 flex items-center justify-between">
                          <h2 id="dept-sheet-title" className="font-serif text-lg font-medium text-ink">
                            {isTr ? 'Bölüm Seçin' : 'Select Department'}
                          </h2>
                          <button
                            type="button"
                            onClick={() => setListOpen(false)}
                            aria-label={isTr ? 'Kapat' : 'Close'}
                            className="inline-flex h-11 w-11 items-center justify-center rounded-[10px] border border-border text-ink"
                          >
                            <X className="h-5 w-5" aria-hidden="true" />
                          </button>
                        </div>
                        <ul role="listbox" className="space-y-2">
                          {depts.map((dept) => {
                            const selected = dept.id === deptId;
                            return (
                              <li key={dept.id} role="option" aria-selected={selected}>
                                <button
                                  type="button"
                                  onClick={() => selectDepartment(dept.id)}
                                  className={`flex min-h-[48px] w-full items-center justify-between rounded-[10px] border px-4 text-left text-base font-medium ${
                                    selected
                                      ? 'border-primary bg-primary-tint font-semibold text-primary'
                                      : 'border-border bg-surface text-ink'
                                  }`}
                                >
                                  <span>{dept.name}</span>
                                  <span className="text-sm tabular-nums text-muted">
                                    {mode === 'online' ? dept.feeOnline : dept.feeInPerson}
                                  </span>
                                </button>
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Row 2: Nearest 3 Selectable Time Chips */}
              <div className="mt-4">
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-ink">
                    {isTodayEmpty
                      ? isTr
                        ? 'Bugün dolu, en yakın: yarın 10:00'
                        : 'Full today, earliest: tomorrow 10:00'
                      : isTr
                        ? 'Bugün En Yakın Saatler'
                        : 'Nearest Slots Today'}
                  </span>
                  <span className="text-sm font-semibold tabular-nums text-muted">
                    {mode === 'online' ? activeDept.feeOnline : activeDept.feeInPerson}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {activeSlots.map((s) => (
                    <button
                      key={s}
                      type="button"
                      aria-pressed={slot === s}
                      onClick={() => setSlot(s)}
                      className={`pressable min-h-[44px] rounded-full border px-4 text-sm font-semibold tabular-nums ${
                        slot === s
                          ? 'border-primary bg-primary-tint text-primary'
                          : 'border-border bg-surface text-ink hover:border-primary'
                      }`}
                    >
                      {slotPrefix}{s}
                    </button>
                  ))}
                </div>
              </div>

              {/* Primary CTA echoing selection */}
              <button
                type="button"
                onClick={openBooking}
                className="pressable mt-4 flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[10px] bg-primary px-5 text-base font-semibold text-white hover:bg-primary-hover"
              >
                <span>
                  {isTr
                    ? `${slotPrefix}${slot} için devam et`
                    : `Continue for ${slotPrefix}${slot}`}
                </span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Right 6 cols: Architectural Daylight Clinic Photo (top-aligned on desktop) */}
          <div className="md:col-span-5 lg:col-span-6">
            <div className="overflow-hidden rounded-[14px] border border-border bg-ground">
              <ClinicPicture
                name="hero-clinic"
                alt={dict.hero.imageAlt}
                width={1440}
                height={960}
                priority
                className="aspect-[16/10] w-full object-cover md:aspect-[4/3]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
