'use client';

import React from 'react';
import { ArrowRight } from 'lucide-react';
import { BookingSeed } from './AppointmentDrawer';

interface BookTriggerButtonProps {
  label: string;
  seed?: BookingSeed;
  variant?: 'primary' | 'secondary';
  className?: string;
}

export function BookTriggerButton({
  label,
  seed,
  variant = 'primary',
  className = '',
}: BookTriggerButtonProps) {
  const styles =
    variant === 'primary'
      ? 'bg-primary text-white border border-primary hover:bg-primary-hover'
      : 'bg-surface text-primary border border-primary hover:bg-primary-tint';

  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new CustomEvent('mera:open-drawer', { detail: seed }))}
      className={`pressable inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[10px] px-5 text-base font-semibold ${styles} ${className}`.trim()}
    >
      <span>{label}</span>
      <ArrowRight className="h-4 w-4" aria-hidden="true" />
    </button>
  );
}
