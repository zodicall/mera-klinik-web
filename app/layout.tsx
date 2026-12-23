import type { Metadata, Viewport } from 'next';
import { Source_Sans_3, Source_Serif_4 } from 'next/font/google';
import { ScrollProgress } from '@/components/ScrollProgress';
import { BackToTop } from '@/components/BackToTop';
import { SITE_URL } from '@/lib/i18n';
import './globals.css';

const sourceSerif4 = Source_Serif_4({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-source-serif-4',
  display: 'swap',
});

const sourceSans3 = Source_Sans_3({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-source-sans-3',
  display: 'swap',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#FFFFFF' },
    { media: '(prefers-color-scheme: dark)', color: '#0B0F0E' },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Mera Klinik — Antalya Akıllı Poliklinik',
    template: '%s | Mera Klinik',
  },
  description:
    'Antalya Konyaaltı merkezli mobil öncelikli akıllı klinik: şeffaf muayene ücretleri, uzman hekimler ve aynı gün yüz yüze veya online randevu.',
  openGraph: {
    type: 'website',
    siteName: 'Mera Klinik',
    images: [
      {
        url: '/images/hero-clinic.webp',
        width: 1440,
        height: 810,
        alt: 'Mera Klinik modern muayene alanı',
      },
    ],
  },
};

const themeInitScript = `
(function() {
  try {
    var saved = localStorage.getItem('mera-theme');
    var dark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    document.documentElement.setAttribute('data-theme', saved === 'light' || saved === 'dark' ? saved : (dark ? 'dark' : 'light'));
  } catch (e) {}
})();
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="tr"
      suppressHydrationWarning
      className={`${sourceSerif4.variable} ${sourceSans3.variable}`}
    >
      <head>
        <link rel="describedby" href="/llms.txt" />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="flex min-h-screen flex-col bg-surface text-ink antialiased">
        <ScrollProgress />
        {children}
        <BackToTop />
      </body>
    </html>
  );
}
