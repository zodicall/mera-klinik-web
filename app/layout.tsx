import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import { ScrollProgress } from '@/components/ScrollProgress';
import { BackToTop } from '@/components/BackToTop';
import { SITE_URL } from '@/lib/i18n';
import { OG_IMAGES } from '@/lib/seo';
import './globals.css';

// Fontlar projeyle birlikte gelir; derleme Google Fonts'a bagli degildir.
const sourceSerif4 = localFont({
  src: [
    { path: './fonts/SourceSerif4-Regular.woff2', weight: '400' },
    { path: './fonts/SourceSerif4-Semibold.woff2', weight: '600' },
  ],
  variable: '--font-source-serif-4',
  display: 'swap',
});

const sourceSans3 = localFont({
  src: [
    { path: './fonts/SourceSans3-Regular.woff2', weight: '400' },
    { path: './fonts/SourceSans3-Semibold.woff2', weight: '600' },
  ],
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
    images: OG_IMAGES,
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
