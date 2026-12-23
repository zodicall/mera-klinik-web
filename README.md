# Mera Klinik — Akıllı Klinik Web Uygulaması

Akdeniz Üniversitesi Teknik Bilimler MYO **Grafik ve Animasyon 1** ve **Web Tasarımının Temelleri** final projeleri için geliştirilen, **Mobile First** ve **iki dilli (TR / EN)** akıllı poliklinik web sitesi.

## Canlı Adres ve Demo
- **Canlı Site (Vercel):** `[Vercel deploy sonrası canlı URL'yi buraya ekleyin]`
- **YouTube Tanıtım Videosu:** `[3–5 dakikalık YouTube linkini buraya ekleyin]`

## Sayfalar ve Özellikler
- **Ana Sayfa (`/tr`, `/en`):** Hızlı 3 adımlı randevu çubuğu (tek akıllı özellik), 3 klinik bölüm, 3 hekim, SSS ve Konyaaltı ulaşım haritası.
- **Bölümler & Detay (`/tr/hizmetler`, `/tr/bolumler/[slug]`, `/en/services`, `/en/departments/[slug]`):** İç Hastalıkları, Kardiyoloji ve Dermatoloji muayene süreleri, şeffaf ücretler ve doğrudan randevu.
- **Hekimler (`/tr/hekimler`, `/en/doctors`):** 3 uzman hekim profili, çalışma saatleri ve ön doldurulmuş randevu tetikleyicisi.
- **İletişim (`/tr/iletisim`, `/en/contact`):** Etiketli, hata doğrulamalı ve başarı durumlu iletişim formu.
- **Özel 404 (`/not-found`):** Tasarım sistemine uyumlu TR/EN yönlendirmeli hata sayfası.
- **Navigasyon & Erişilebilirlik:** Aktif sayfa göstergesi, mobilde açılıp kapanan hamburger menü, aynı sayfada kalan TR/EN dil geçişi, klavye odak halkası, `prefers-reduced-motion` desteği.
- **SEO & GEO:** Sayfa bazlı `title`, `description`, Open Graph, `sitemap.xml`, `robots.txt`, JSON-LD (`schema.org`) ve `llms.txt`.

## Tasarım Sistemi (GA1 PSD ↔ Web Ortak Tokenları)
Tek kaynaklı token dosyaları: `app/globals.css` ve `tailwind.config.ts`
- **Grid:** Masaüstü 12 kolon (`max-w-[1200px]`), Tablet `768px`, Mobil `390px` (tek kolon, `20px` kenar boşluğu, ≥44px dokunma hedefi).
- **Renkler (Açık):** Yüzey `#FFFFFF`, Zemin `#FAFBF9`, Mürekkep `#0E1110`, İkincil Metin `#525B58`, Kenarlık `#E6EAE6`, Ana Yeşil `#0C453E`, Vurgu Tonu `#EAF3F1`.
- **Tipografi:** `Source Serif 4` (başlıklar) + `Source Sans 3` (16px gövde, `tabular-nums`).
- **Butonlar:** `10px` yarıçap, `48px` yükseklik (`normal`, `hover`, `focus-visible`, `disabled`).

## Kullanılan Teknolojiler
- Next.js 15.5 (App Router + Static Export desteği)
- React 19 + TypeScript 5.7
- Tailwind CSS 3.4 + Lucide React SVG İkonları

## Kurulum ve Çalıştırma
```bash
npm install
npm run dev
```

Üretim derlemesi ve statik dışa aktarım:
```bash
npm run typecheck
npm run build
npm run build:static
```

## Not
Bu çalışma bir öğrenci projesidir; hekim isimleri, saatler ve ücretler temsilidir.
