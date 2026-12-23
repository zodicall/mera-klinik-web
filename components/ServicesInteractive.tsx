'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Dictionary } from '@/lib/i18n';

const CORE_DEPT_IDS = new Set(['dahiliye', 'kardiyoloji', 'dermatoloji']);

export function ServicesInteractive({ dict }: { dict: Dictionary }) {
  const isTr = dict.lang === 'tr';
  const departments = dict.services.filter((s) => CORE_DEPT_IDS.has(s.id));

  return (
    <div className="space-y-12">
      <section aria-labelledby="dept-list-heading">
        <h2 id="dept-list-heading" className="sr-only">
          {dict.servicesPage.feeTableHeading}
        </h2>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {departments.map((dept) => {
            const href = isTr ? `/tr/bolumler/${dept.id}` : `/en/departments/${dept.id}`;
            return (
              <Link
                key={dept.id}
                href={href}
                className="group flex flex-col justify-between rounded-[14px] border border-border bg-surface p-6 transition-colors hover:border-primary/40"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs font-semibold text-primary">
                    <span className="rounded-md bg-primary-tint px-2.5 py-1">{dept.nextSlot}</span>
                    <span className="text-muted">{dept.duration}</span>
                  </div>
                  <h3 className="mt-3 font-serif text-xl font-semibold text-ink group-hover:text-primary">
                    {dept.name}
                  </h3>
                  <p className="mt-2 text-sm text-muted">{dept.summary}</p>
                </div>

                <div className="mt-6 border-t border-border pt-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted">{dict.servicesPreview.inPersonLabel}</span>
                    <span className="font-semibold text-ink">{dept.feeInPerson}</span>
                  </div>
                  <div className="mt-1 flex items-center justify-between text-sm">
                    <span className="text-muted">{dict.servicesPreview.onlineLabel}</span>
                    <span className="font-semibold text-ink">{dept.feeOnline}</span>
                  </div>
                  <div className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                    <span>{isTr ? 'Bölüm detayı' : 'Department details'}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <section aria-labelledby="fee-table-heading">
        <h2 id="fee-table-heading" className="font-serif text-2xl font-bold text-ink">
          {dict.servicesPage.feeTableHeading}
        </h2>
        <div className="mt-5 overflow-x-auto rounded-[14px] border border-border bg-surface">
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
              {departments.map((d) => (
                <tr key={d.id} className="hover:bg-ground/60">
                  <th scope="row" className="px-4 py-3.5 font-semibold text-ink">{d.name}</th>
                  <td className="px-4 py-3.5 text-muted">{d.duration}</td>
                  <td className="px-4 py-3.5 font-semibold text-ink">{d.feeInPerson}</td>
                  <td className="px-4 py-3.5 text-ink">{d.feeOnline}</td>
                  <td className="px-4 py-3.5 font-medium text-primary">{d.nextSlot}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
