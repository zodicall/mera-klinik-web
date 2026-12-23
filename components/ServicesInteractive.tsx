'use client';

import React, { useState } from 'react';
import { AlertCircle, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Button } from './Button';
import { Dictionary, ROUTE_MAP, ServiceItem } from '@/lib/i18n';

type CategoryFilter = 'all' | ServiceItem['category'];

export function ServicesInteractive({ dict }: { dict: Dictionary }) {
  const [filter, setFilter] = useState<CategoryFilter>('all');
  const [selectedTriageId, setSelectedTriageId] = useState<string>(dict.triageOptions[0].id);

  const filteredServices =
    filter === 'all' ? dict.services : dict.services.filter((s) => s.category === filter);

  const activeTriage =
    dict.triageOptions.find((t) => t.id === selectedTriageId) || dict.triageOptions[0];

  const filterButtons: Array<{ id: CategoryFilter; label: string }> = [
    { id: 'all', label: dict.servicesPage.filterAll },
    { id: 'primary', label: dict.servicesPage.filterPrimary },
    { id: 'specialist', label: dict.servicesPage.filterSpecialist },
    { id: 'diagnostics', label: dict.servicesPage.filterDiagnostics },
  ];

  return (
    <div className="space-y-16">
      {/* Category Filter + Department Grid */}
      <section aria-labelledby="dept-list-heading">
        <div className="flex flex-wrap items-center gap-2 border-b border-border pb-5">
          {filterButtons.map((btn) => {
            const active = filter === btn.id;
            return (
              <button
                key={btn.id}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(btn.id)}
                className={`min-h-[44px] rounded-md px-4 text-sm font-semibold transition-colors ${
                  active
                    ? 'bg-primary text-white'
                    : 'border border-border bg-surface text-ink hover:bg-primary-tint'
                }`}
              >
                {btn.label}
              </button>
            );
          })}
        </div>

        <h2 id="dept-list-heading" className="sr-only">
          {dict.servicesPage.feeTableHeading}
        </h2>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredServices.map((service) => (
            <article
              key={service.id}
              className="flex flex-col justify-between rounded-md border border-border bg-surface p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs font-semibold text-primary">
                  <span>{service.duration}</span>
                  <span>{service.nextSlot}</span>
                </div>
                <h3 className="mt-2 font-serif text-xl font-semibold text-ink">{service.name}</h3>
                <p className="mt-2 text-sm text-muted">{service.summary}</p>
              </div>

              <div className="mt-6 border-t border-border pt-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted">{dict.servicesPreview.inPersonLabel}</span>
                  <span className="font-semibold text-ink">{service.feeInPerson}</span>
                </div>
                <div className="mt-1 flex items-center justify-between text-sm">
                  <span className="text-muted">{dict.servicesPreview.onlineLabel}</span>
                  <span className="font-semibold text-ink">{service.feeOnline}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Interactive Smart Triage Tool */}
      <section
        id="akilli-triyaj"
        aria-labelledby="triage-heading"
        className="rounded-lg border border-border bg-surface p-6 md:p-10"
      >
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 id="triage-heading" className="font-serif text-2xl font-bold text-ink md:text-3xl">
              {dict.servicesPage.triageHeading}
            </h2>
            <p className="mt-2 text-sm text-muted">{dict.servicesPage.triageSubtitle}</p>

            <fieldset className="mt-6">
              <legend className="text-sm font-semibold text-ink">
                {dict.servicesPage.triagePrompt}
              </legend>
              <div className="mt-3 space-y-2.5">
                {dict.triageOptions.map((opt) => {
                  const selected = opt.id === selectedTriageId;
                  return (
                    <label
                      key={opt.id}
                      className={`flex min-h-[48px] cursor-pointer items-center gap-3 rounded-md border px-4 py-3 text-sm font-medium transition-colors ${
                        selected
                          ? 'border-primary bg-primary-tint text-ink'
                          : 'border-border bg-ground text-ink hover:bg-surface-subtle'
                      }`}
                    >
                      <input
                        type="radio"
                        name="triage-symptom"
                        value={opt.id}
                        checked={selected}
                        onChange={() => setSelectedTriageId(opt.id)}
                        className="h-4 w-4 accent-primary"
                      />
                      <span>{opt.label}</span>
                    </label>
                  );
                })}
              </div>
            </fieldset>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between rounded-md border border-primary/25 bg-ground p-6">
            <div>
              <div className="inline-flex items-center gap-1.5 rounded-sm bg-accent-tint px-2.5 py-1 text-xs font-semibold text-accent">
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                {activeTriage.urgency}
              </div>
              <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-muted">
                {dict.servicesPage.triageResultPrefix}
              </p>
              <h3 className="mt-1 font-serif text-2xl font-bold text-primary">
                {activeTriage.recommendedDept}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink">{activeTriage.actionNote}</p>
            </div>

            <div className="mt-6 space-y-4">
              <Button href={ROUTE_MAP.contact[dict.lang]} variant="primary" className="w-full">
                {dict.servicesPage.triageBookCta}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <p className="flex items-start gap-2 text-xs text-muted">
                <AlertCircle className="h-4 w-4 shrink-0 text-accent mt-0.5" aria-hidden="true" />
                <span>{dict.servicesPage.triageDisclaimer}</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Transparent Fee Table */}
      <section aria-labelledby="fee-table-heading">
        <h2 id="fee-table-heading" className="font-serif text-2xl font-bold text-ink">
          {dict.servicesPage.feeTableHeading}
        </h2>
        <div className="mt-5 overflow-x-auto rounded-md border border-border bg-surface">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-border bg-ground text-xs uppercase tracking-wider text-muted">
              <tr>
                <th scope="col" className="px-4 py-3.5 font-semibold">{dict.servicesPage.colDept}</th>
                <th scope="col" className="px-4 py-3.5 font-semibold">{dict.servicesPage.colDuration}</th>
                <th scope="col" className="px-4 py-3.5 font-semibold">{dict.servicesPage.colInPerson}</th>
                <th scope="col" className="px-4 py-3.5 font-semibold">{dict.servicesPage.colOnline}</th>
                <th scope="col" className="px-4 py-3.5 font-semibold">{dict.servicesPage.colSlot}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {dict.services.map((s) => (
                <tr key={s.id} className="hover:bg-ground/60">
                  <th scope="row" className="px-4 py-3.5 font-semibold text-ink">{s.name}</th>
                  <td className="px-4 py-3.5 text-muted">{s.duration}</td>
                  <td className="px-4 py-3.5 font-semibold text-ink">{s.feeInPerson}</td>
                  <td className="px-4 py-3.5 text-ink">{s.feeOnline}</td>
                  <td className="px-4 py-3.5 text-primary font-medium">{s.nextSlot}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
