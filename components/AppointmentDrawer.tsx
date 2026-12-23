'use client';

import React, { useEffect, useRef, useState } from 'react';
import { AlertCircle, CheckCircle2, Edit2, Loader2, X } from 'lucide-react';
import { Dictionary } from '@/lib/i18n';

export interface BookingSeed {
  deptId?: string;
  doctorName?: string;
  mode?: 'in-person' | 'online';
  slot?: string;
  skipToDetails?: boolean;
}

interface AppointmentDrawerProps {
  open: boolean;
  onClose: () => void;
  dict: Dictionary;
  seed?: BookingSeed;
}

const SLOT_MAP: Record<string, { today: string[]; tomorrow: string[] }> = {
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

export function AppointmentDrawer({ open, onClose, dict, seed }: AppointmentDrawerProps) {
  const isTr = dict.lang === 'tr';
  const depts = dict.services.slice(0, 3);

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [mode, setMode] = useState<'in-person' | 'online'>('in-person');
  const [deptId, setDeptId] = useState<string>(depts[0]?.id || 'dahiliye');
  const [doctorName, setDoctorName] = useState<string>('');
  const [day, setDay] = useState<'today' | 'tomorrow'>('today');
  const [slot, setSlot] = useState<string>('14:30');
  const [loadingSlots, setLoadingSlots] = useState(false);

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [refCode, setRefCode] = useState('');

  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const initDept = seed?.deptId && SLOT_MAP[seed.deptId] ? seed.deptId : depts[0]?.id || 'dahiliye';
    const slotsForDept = SLOT_MAP[initDept] || SLOT_MAP.dahiliye;
    const isTodayEmpty = slotsForDept.today.length === 0;
    const initDay =
      seed?.slot?.toLowerCase().includes('yarın') ||
      seed?.slot?.toLowerCase().includes('tomorrow') ||
      isTodayEmpty
        ? 'tomorrow'
        : 'today';
    const cleanSlot = seed?.slot
      ? seed.slot.replace(/^(Yarın|Tomorrow)\s+/i, '')
      : initDay === 'today'
        ? slotsForDept.today[0]
        : slotsForDept.tomorrow[0];

    setMode(seed?.mode || 'in-person');
    setDeptId(initDept);
    setDoctorName(seed?.doctorName || '');
    setDay(initDay);
    setSlot(cleanSlot || '10:00');
    setErrorMsg('');
    setStep(seed?.skipToDetails && cleanSlot ? 2 : 1);
    closeRef.current?.focus();
  }, [open, seed, depts]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const activeDept = depts.find((d) => d.id === deptId) || depts[0];
  const deptSlots = SLOT_MAP[deptId] || SLOT_MAP.dahiliye;
  const visibleSlots = day === 'today' ? deptSlots.today : deptSlots.tomorrow;
  const dayLabel = day === 'today' ? (isTr ? 'Bugün' : 'Today') : isTr ? 'Yarın' : 'Tomorrow';
  const modeLabel = mode === 'online' ? (isTr ? 'Online (20 dk)' : 'Online (20 min)') : isTr ? 'Yüz Yüze' : 'In-Person';
  const priceLabel = mode === 'online' ? activeDept.feeOnline : activeDept.feeInPerson;

  const handleDeptChange = (nextDeptId: string) => {
    setLoadingSlots(true);
    setDeptId(nextDeptId);
    setDoctorName('');
    setTimeout(() => {
      const nextMap = SLOT_MAP[nextDeptId] || SLOT_MAP.dahiliye;
      setDay('today');
      setSlot(nextMap.today[0] || nextMap.tomorrow[0]);
      setLoadingSlots(false);
    }, 150);
  };

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    if (fullName.trim().length < 3 || phone.trim().length < 7) {
      setErrorMsg(
        isTr
          ? 'Lütfen ad soyad ve geçerli bir telefon numarası girin. Girdiğiniz bilgiler korundu.'
          : 'Please enter your full name and a valid phone number. Your entries were preserved.'
      );
      return;
    }
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setRefCode(`MK-${Math.floor(100000 + Math.random() * 900000)}`);
      setStep(3);
    }, 250);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-ink/45 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="flex h-full w-full flex-col bg-surface text-ink sm:max-w-lg sm:border-l sm:border-border">
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <div>
            <h2 id="drawer-title" className="font-serif text-xl font-medium text-ink">
              {isTr ? 'Randevu Al' : 'Book Appointment'}
            </h2>
            <p className="text-sm text-muted">
              {step === 1 && (isTr ? 'Adım 1/3 · Saat seçimi' : 'Step 1/3 · Select time')}
              {step === 2 && (isTr ? 'Adım 2/3 · Kişisel bilgiler' : 'Step 2/3 · Your details')}
              {step === 3 && (isTr ? 'Adım 3/3 · Randevu onayı' : 'Step 3/3 · Confirmed')}
            </p>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label={dict.drawer.closeLabel}
            className="pressable inline-flex h-11 w-11 items-center justify-center rounded-[10px] border border-border text-ink hover:bg-ground"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Always-visible editable selection summary */}
        <div className="border-b border-border bg-ground px-5 py-3">
          <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
            <div className="flex flex-wrap items-center gap-1.5 text-ink">
              <span className="font-semibold">{activeDept.name}</span>
              <span className="text-muted">·</span>
              <span>{modeLabel}</span>
              <span className="text-muted">·</span>
              <span className="font-semibold tabular-nums text-primary">
                {dayLabel} {slot}
              </span>
              {doctorName && (
                <>
                  <span className="text-muted">·</span>
                  <span className="text-muted">{doctorName}</span>
                </>
              )}
            </div>
            {step === 2 && (
              <button
                type="button"
                onClick={() => setStep(1)}
                className="inline-flex min-h-[44px] items-center gap-1 rounded-[10px] px-2.5 text-sm font-semibold text-primary hover:bg-primary-tint"
              >
                <Edit2 className="h-3.5 w-3.5" aria-hidden="true" />
                {isTr ? 'Değiştir' : 'Edit'}
              </button>
            )}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-5">
          {step === 1 && (
            <div className="space-y-5">
              <div>
                <p className="mb-2 text-sm font-semibold text-ink">
                  {isTr ? 'Görüşme Türü' : 'Visit Type'}
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {(['in-person', 'online'] as const).map((m) => (
                    <button
                      key={m}
                      type="button"
                      aria-pressed={mode === m}
                      onClick={() => setMode(m)}
                      className={`pressable min-h-[44px] rounded-full border px-4 text-sm font-semibold ${
                        mode === m
                          ? 'border-primary bg-primary-tint text-primary'
                          : 'border-border bg-surface text-ink hover:border-primary'
                      }`}
                    >
                      {m === 'in-person' ? (isTr ? 'Yüz Yüze' : 'In-Person') : isTr ? 'Online (20 dk)' : 'Online (20 min)'}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="mb-2 text-sm font-semibold text-ink">
                  {isTr ? 'Bölüm' : 'Department'}
                </p>
                <div className="grid grid-cols-1 gap-2">
                  {depts.map((dept) => (
                    <button
                      key={dept.id}
                      type="button"
                      aria-pressed={deptId === dept.id}
                      onClick={() => handleDeptChange(dept.id)}
                      className={`pressable flex min-h-[48px] items-center justify-between rounded-[10px] border px-4 py-2.5 text-left ${
                        deptId === dept.id
                          ? 'border-primary bg-primary-tint text-primary'
                          : 'border-border bg-surface text-ink hover:border-primary'
                      }`}
                    >
                      <span className="text-base font-semibold">{dept.name}</span>
                      <span className="text-sm tabular-nums text-muted">
                        {mode === 'online' ? dept.feeOnline : dept.feeInPerson}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="mb-2 flex items-center justify-between">
                  <p className="text-sm font-semibold text-ink">
                    {isTr ? 'Uygun Saatler' : 'Available Times'}
                  </p>
                  <div className="flex gap-1.5">
                    {(['today', 'tomorrow'] as const).map((d) => (
                      <button
                        key={d}
                        type="button"
                        aria-pressed={day === d}
                        onClick={() => {
                          setDay(d);
                          const list = d === 'today' ? deptSlots.today : deptSlots.tomorrow;
                          if (list[0]) setSlot(list[0]);
                        }}
                        className={`min-h-[44px] rounded-full px-3.5 text-sm font-semibold ${
                          day === d ? 'bg-primary-tint text-primary' : 'text-muted hover:text-ink'
                        }`}
                      >
                        {d === 'today' ? (isTr ? 'Bugün' : 'Today') : isTr ? 'Yarın' : 'Tomorrow'}
                      </button>
                    ))}
                  </div>
                </div>

                {loadingSlots ? (
                  <div className="flex items-center gap-2 rounded-[10px] border border-border bg-ground p-4 text-sm text-muted">
                    <Loader2 className="h-4 w-4 animate-spin text-primary" aria-hidden="true" />
                    <span>{isTr ? 'Saatler yükleniyor…' : 'Loading slots…'}</span>
                  </div>
                ) : visibleSlots.length === 0 ? (
                  <div className="rounded-[10px] border border-border bg-ground p-4">
                    <p className="text-sm font-medium text-ink">
                      {isTr ? 'Bugün dolu, en yakın: yarın 10:00' : 'Full today, earliest: tomorrow 10:00'}
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setDay('tomorrow');
                        setSlot(deptSlots.tomorrow[0]);
                      }}
                      className="pressable mt-3 inline-flex min-h-[44px] items-center rounded-[10px] border border-primary bg-surface px-4 text-sm font-semibold text-primary hover:bg-primary-tint"
                    >
                      {isTr ? 'Yarın 10:00 saatini seç' : 'Select tomorrow 10:00'}
                    </button>
                  </div>
                ) : (
                  <div className="flex flex-wrap gap-2">
                    {visibleSlots.map((s) => (
                      <button
                        key={s}
                        type="button"
                        aria-pressed={slot === s}
                        onClick={() => setSlot(s)}
                        className={`pressable min-h-[44px] rounded-full border px-5 text-sm font-semibold tabular-nums ${
                          slot === s
                            ? 'border-primary bg-primary text-white'
                            : 'border-border bg-surface text-ink hover:border-primary'
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <button
                type="button"
                disabled={visibleSlots.length === 0 && day === 'today'}
                onClick={() => setStep(2)}
                className="pressable flex min-h-[48px] w-full items-center justify-center rounded-[10px] bg-primary px-5 text-base font-semibold text-white hover:bg-primary-hover disabled:bg-disabled-bg disabled:text-disabled-text"
              >
                {isTr ? `${dayLabel} ${slot} için devam et` : `Continue for ${dayLabel} ${slot}`}
              </button>
            </div>
          )}

          {step === 2 && (
            <form onSubmit={handleConfirm} noValidate className="space-y-4">
              {errorMsg && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded-[10px] border border-danger/40 bg-danger/10 p-3.5 text-sm text-danger"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <div>
                <label htmlFor="bk-name" className="mb-1.5 block text-sm font-semibold text-ink">
                  {isTr ? 'Ad Soyad' : 'Full Name'}
                </label>
                <input
                  id="bk-name"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder={isTr ? 'Örn. Ayşe Yılmaz' : 'e.g. Alex Morgan'}
                  className="min-h-[48px] w-full rounded-[10px] border border-border bg-surface px-3.5 text-base text-ink focus:border-primary focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="bk-phone" className="mb-1.5 block text-sm font-semibold text-ink">
                  {isTr ? 'Telefon' : 'Phone'}
                </label>
                <input
                  id="bk-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+90 5XX XXX XX XX"
                  className="min-h-[48px] w-full rounded-[10px] border border-border bg-surface px-3.5 text-base text-ink focus:border-primary focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="bk-email" className="mb-1.5 block text-sm font-semibold text-ink">
                  {isTr ? 'E-posta (isteğe bağlı)' : 'Email (optional)'}
                </label>
                <input
                  id="bk-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="ornek@eposta.com"
                  className="min-h-[48px] w-full rounded-[10px] border border-border bg-surface px-3.5 text-base text-ink focus:border-primary focus:outline-none"
                />
              </div>

              <div className="flex items-center justify-between rounded-[10px] border border-border bg-ground px-4 py-3 text-sm">
                <span className="text-muted">{isTr ? 'Muayene Ücreti' : 'Visit Fee'}</span>
                <strong className="font-semibold tabular-nums text-ink">{priceLabel}</strong>
              </div>

              <div className="flex gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="pressable min-h-[48px] flex-1 rounded-[10px] border border-primary bg-surface px-4 text-base font-semibold text-primary hover:bg-primary-tint"
                >
                  {isTr ? 'Geri' : 'Back'}
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="pressable inline-flex min-h-[48px] flex-[2] items-center justify-center gap-2 rounded-[10px] bg-primary px-5 text-base font-semibold text-white hover:bg-primary-hover disabled:opacity-70"
                >
                  {submitting && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
                  {isTr ? 'Randevuyu Onayla' : 'Confirm Booking'}
                </button>
              </div>
            </form>
          )}

          {step === 3 && (
            <div className="space-y-5 text-center">
              <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary-tint text-primary">
                <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-serif text-2xl font-medium text-ink">
                  {isTr ? 'Randevunuz Onaylandı' : 'Appointment Confirmed'}
                </h3>
                <p className="mt-1 text-sm text-muted">
                  {fullName} · {activeDept.name} · {dayLabel} {slot}
                </p>
              </div>

              <div className="rounded-[10px] border border-border bg-ground p-5">
                <p className="text-sm text-muted">{isTr ? 'Randevu Kodu' : 'Booking Reference'}</p>
                <p className="mt-1 font-mono text-2xl font-semibold tracking-wider text-primary">
                  {refCode}
                </p>
                <p className="mt-2 text-sm text-muted">
                  {isTr ? 'Bilgilendirme numaranıza SMS olarak iletilir.' : 'Confirmation details will be sent to your phone.'}
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  setStep(1);
                  onClose();
                }}
                className="pressable flex min-h-[48px] w-full items-center justify-center rounded-[10px] border border-primary bg-surface px-5 text-base font-semibold text-primary hover:bg-primary-tint"
              >
                {isTr ? 'Tamam' : 'Done'}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
