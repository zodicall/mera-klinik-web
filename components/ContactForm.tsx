'use client';

import React, { useState } from 'react';
import { CheckCircle2, Send } from 'lucide-react';
import { Button } from './Button';
import type { Dictionary } from '@/lib/i18n';

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  department?: string;
  consent?: string;
}

export function ContactForm({ dict }: { dict: Dictionary }) {
  const f = dict.contactPage.form;
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [department, setDepartment] = useState('');
  const [visitType, setVisitType] = useState<'inperson' | 'online'>('inperson');
  const [message, setMessage] = useState('');
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (fullName.trim().length < 3) next.fullName = f.errName;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) next.email = f.errEmail;
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 10) next.phone = f.errPhone;
    if (!department) next.department = f.errDepartment;
    if (!consent) next.consent = f.errConsent;
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const code = `MK-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedRef(code);
  };

  const handleReset = () => {
    setFullName('');
    setEmail('');
    setPhone('');
    setDepartment('');
    setMessage('');
    setConsent(false);
    setErrors({});
    setSubmittedRef(null);
  };

  if (submittedRef) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-lg border border-success/40 bg-surface p-6 md:p-8"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="h-6 w-6 shrink-0 text-success mt-0.5" aria-hidden="true" />
          <div>
            <h2 className="font-serif text-2xl font-bold text-ink">{f.successTitle}</h2>
            <p className="mt-2 text-sm text-muted">{f.successDesc}</p>
            <div className="mt-4 inline-flex items-center gap-2 rounded-md bg-primary-tint px-4 py-2 text-sm font-semibold text-primary">
              <span>{f.refLabel}:</span>
              <span className="font-mono">{submittedRef}</span>
            </div>
            <div className="mt-6">
              <Button type="button" variant="secondary" onClick={handleReset}>
                {f.newRequest}
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      aria-labelledby="contact-form-heading"
      className="rounded-lg border border-border bg-surface p-6 md:p-8 space-y-5"
    >
      <h2 id="contact-form-heading" className="font-serif text-2xl font-bold text-ink">
        {f.heading}
      </h2>

      <div>
        <label htmlFor="contact-name" className="block text-sm font-semibold text-ink">
          {f.fullName} *
        </label>
        <input
          id="contact-name"
          name="fullName"
          type="text"
          autoComplete="name"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          placeholder={f.fullNamePlaceholder}
          aria-invalid={Boolean(errors.fullName)}
          aria-describedby={errors.fullName ? 'err-name' : undefined}
          className="mt-1.5 block w-full min-h-[44px] rounded-md border border-border bg-ground px-3.5 py-2.5 text-base text-ink placeholder:text-muted/80"
        />
        {errors.fullName && (
          <p id="err-name" role="alert" className="mt-1.5 text-sm font-medium text-danger">
            {errors.fullName}
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-email" className="block text-sm font-semibold text-ink">
            {f.email} *
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={f.emailPlaceholder}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'err-email' : undefined}
            className="mt-1.5 block w-full min-h-[44px] rounded-md border border-border bg-ground px-3.5 py-2.5 text-base text-ink placeholder:text-muted/80"
          />
          {errors.email && (
            <p id="err-email" role="alert" className="mt-1.5 text-sm font-medium text-danger">
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="contact-phone" className="block text-sm font-semibold text-ink">
            {f.phone} *
          </label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder={f.phonePlaceholder}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? 'err-phone' : undefined}
            className="mt-1.5 block w-full min-h-[44px] rounded-md border border-border bg-ground px-3.5 py-2.5 text-base text-ink placeholder:text-muted/80"
          />
          {errors.phone && (
            <p id="err-phone" role="alert" className="mt-1.5 text-sm font-medium text-danger">
              {errors.phone}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-dept" className="block text-sm font-semibold text-ink">
            {f.department} *
          </label>
          <select
            id="contact-dept"
            name="department"
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
            aria-invalid={Boolean(errors.department)}
            aria-describedby={errors.department ? 'err-dept' : undefined}
            className="mt-1.5 block w-full min-h-[44px] rounded-md border border-border bg-ground px-3.5 py-2.5 text-base text-ink"
          >
            <option value="">{f.departmentPlaceholder}</option>
            {dict.services.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>
          {errors.department && (
            <p id="err-dept" role="alert" className="mt-1.5 text-sm font-medium text-danger">
              {errors.department}
            </p>
          )}
        </div>

        <fieldset>
          <legend className="text-sm font-semibold text-ink">{f.visitType}</legend>
          <div className="mt-1.5 grid grid-cols-2 gap-2.5">
            <label
              className={`flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-md border px-3 text-sm font-semibold ${
                visitType === 'inperson'
                  ? 'border-primary bg-primary-tint text-primary'
                  : 'border-border bg-ground text-ink'
              }`}
            >
              <input
                type="radio"
                name="visitType"
                value="inperson"
                checked={visitType === 'inperson'}
                onChange={() => setVisitType('inperson')}
                className="accent-primary"
              />
              <span>{f.visitInPerson}</span>
            </label>
            <label
              className={`flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-md border px-3 text-sm font-semibold ${
                visitType === 'online'
                  ? 'border-primary bg-primary-tint text-primary'
                  : 'border-border bg-ground text-ink'
              }`}
            >
              <input
                type="radio"
                name="visitType"
                value="online"
                checked={visitType === 'online'}
                onChange={() => setVisitType('online')}
                className="accent-primary"
              />
              <span>{f.visitOnline}</span>
            </label>
          </div>
        </fieldset>
      </div>

      <div>
        <label htmlFor="contact-message" className="block text-sm font-semibold text-ink">
          {f.message}
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={3}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={f.messagePlaceholder}
          className="mt-1.5 block w-full rounded-md border border-border bg-ground px-3.5 py-2.5 text-base text-ink placeholder:text-muted/80"
        />
      </div>

      <div>
        <label className="flex min-h-[44px] cursor-pointer items-start gap-3 text-sm text-ink">
          <input
            id="contact-consent"
            type="checkbox"
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={errors.consent ? 'err-consent' : undefined}
            className="mt-1 h-5 w-5 shrink-0 accent-primary"
          />
          <span>{f.consent}</span>
        </label>
        {errors.consent && (
          <p id="err-consent" role="alert" className="mt-1 text-sm font-medium text-danger">
            {errors.consent}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between pt-2">
        <Button type="submit" variant="primary" className="w-full sm:w-auto">
          <Send className="h-4 w-4" aria-hidden="true" />
          {f.submit}
        </Button>
        {/* Stil rehberi disabled buton örneği — KVKK onayı olmadan pasif hızlı gönderim göstergesi */}
        <Button
          type="button"
          variant="secondary"
          disabled={!consent}
          onClick={handleSubmit}
          className="w-full sm:w-auto"
        >
          {f.submit} (KVKK)
        </Button>
      </div>
    </form>
  );
}
