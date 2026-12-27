'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { AppointmentDrawer, BookingSeed } from './AppointmentDrawer';
import { ThemeToggle } from './ThemeToggle';
import { Dictionary, getAlternatePath, ROUTE_MAP } from '@/lib/i18n';

interface HeaderProps {
  dict: Dictionary;
}

export function Header({ dict }: HeaderProps) {
  const pathname = usePathname() || ROUTE_MAP.home[dict.lang];
  const [menuOpen, setMenuOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [bookingSeed, setBookingSeed] = useState<BookingSeed | undefined>(undefined);
  const [scrolled, setScrolled] = useState(false);
  const [heroVisible, setHeroVisible] = useState(false);

  const otherLang = dict.lang === 'tr' ? 'en' : 'tr';
  const switchHref = getAlternatePath(pathname, otherLang);
  const isTr = dict.lang === 'tr';

  const navItems = [
    { href: ROUTE_MAP.home[dict.lang], label: isTr ? 'Ana Sayfa' : 'Home', exact: true },
    { href: ROUTE_MAP.services[dict.lang], label: isTr ? 'Bölümler' : 'Departments', exact: false },
    { href: ROUTE_MAP.doctors[dict.lang], label: isTr ? 'Hekimler' : 'Physicians', exact: false },
    { href: ROUTE_MAP.contact[dict.lang], label: isTr ? 'İletişim' : 'Contact', exact: false },
  ];

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const heroEl = document.getElementById('hero-section');
    if (!heroEl || typeof IntersectionObserver === 'undefined') {
      setHeroVisible(false);
      return;
    }
    setHeroVisible(true);
    const observer = new IntersectionObserver(
      (entries) => {
        setHeroVisible(entries[0]?.isIntersecting ?? false);
      },
      { threshold: 0.1 }
    );
    observer.observe(heroEl);
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    const onOpenDrawer = (e: Event) => {
      const detail = (e as CustomEvent<BookingSeed>).detail;
      setBookingSeed(detail);
      setDrawerOpen(true);
    };
    window.addEventListener('mera:open-drawer', onOpenDrawer);
    return () => window.removeEventListener('mera:open-drawer', onOpenDrawer);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  const isActive = (href: string, exact: boolean) => {
    const clean = pathname.replace(/\/+$/, '') || '/tr';
    if (exact) return clean === href;
    if (href === ROUTE_MAP.services[dict.lang]) {
      return clean === href || clean.startsWith('/tr/bolumler/') || clean.startsWith('/en/departments/');
    }
    return clean === href || clean.startsWith(`${href}/`);
  };

  return (
    <>
      <a href="#main-content" className="skip-link">
        {dict.skipToContent}
      </a>

      <header
        className={`sticky top-0 z-40 border-b bg-surface/95 backdrop-blur-md transition-colors duration-200 ${
          scrolled ? 'border-border shadow-[0_6px_20px_rgba(14,17,16,0.05)]' : 'border-border/60'
        }`}
      >
        <div className="mx-auto flex max-w-grid items-center justify-between px-5 py-3 md:px-8 lg:px-10">
          <Link
            href={ROUTE_MAP.home[dict.lang]}
            className="inline-flex min-h-[44px] items-center font-serif text-xl font-semibold tracking-[0.22em] text-ink"
          >
            MERA
          </Link>

          <nav aria-label={dict.nav.ariaLabel} className="hidden items-center gap-7 md:flex">
            {navItems.map((item) => {
              const active = isActive(item.href, item.exact);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  className={`inline-flex min-h-[44px] items-center border-b-2 text-sm font-medium transition-colors ${
                    active
                      ? 'border-primary font-semibold text-accent'
                      : 'border-transparent text-muted hover:text-ink'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Link
              href={switchHref}
              aria-label={`${otherLang.toUpperCase()} — ${dict.nav.switchLangLabel}`}
              className="pressable inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-[10px] text-sm font-semibold uppercase tracking-wider text-muted hover:bg-ground hover:text-ink"
            >
              {otherLang.toUpperCase()}
            </Link>

            <button
              type="button"
              onClick={() => {
                setBookingSeed(undefined);
                setDrawerOpen(true);
              }}
              className={`pressable hidden min-h-[48px] items-center justify-center rounded-[10px] px-5 text-sm font-semibold sm:inline-flex ${
                heroVisible
                  ? 'border border-primary bg-surface text-accent hover:bg-primary-tint'
                  : 'border border-primary bg-primary text-white hover:bg-primary-hover'
              }`}
            >
              {isTr ? 'Randevu Al' : 'Book Now'}
            </button>

            <button
              type="button"
              aria-label={menuOpen ? dict.nav.closeMenu : dict.nav.openMenu}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              onClick={() => setMenuOpen((prev) => !prev)}
              className="pressable inline-flex h-11 w-11 items-center justify-center rounded-[10px] border border-border text-ink md:hidden"
            >
              {menuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div id="mobile-nav-drawer" className="border-t border-border bg-surface px-5 py-4 md:hidden">
            <nav aria-label={dict.nav.ariaLabel} className="flex flex-col gap-1">
              {navItems.map((item) => {
                const active = isActive(item.href, item.exact);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? 'page' : undefined}
                    onClick={() => setMenuOpen(false)}
                    className={`flex min-h-[48px] items-center rounded-[10px] px-3 text-base font-medium ${
                      active ? 'bg-primary-tint font-semibold text-accent' : 'text-ink hover:bg-ground'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                setBookingSeed(undefined);
                setDrawerOpen(true);
              }}
              className="pressable mt-3 flex min-h-[48px] w-full items-center justify-center rounded-[10px] bg-primary text-base font-semibold text-white hover:bg-primary-hover"
            >
              {isTr ? 'Randevu Al' : 'Book Now'}
            </button>
          </div>
        )}
      </header>

      <AppointmentDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        dict={dict}
        seed={bookingSeed}
      />
    </>
  );
}
