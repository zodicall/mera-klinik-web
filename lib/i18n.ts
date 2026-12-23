export type Locale = 'tr' | 'en';

export const SITE_URL = 'https://mera-klinik.vercel.app';

export const ROUTE_MAP: Record<string, Record<Locale, string>> = {
  home: { tr: '/tr', en: '/en' },
  services: { tr: '/tr/hizmetler', en: '/en/services' },
  doctors: { tr: '/tr/hekimler', en: '/en/doctors' },
  contact: { tr: '/tr/iletisim', en: '/en/contact' },
};

export function getAlternatePath(pathname: string, targetLocale: Locale): string {
  const clean = pathname.replace(/\/+$/, '') || '/tr';
  for (const key of Object.keys(ROUTE_MAP)) {
    const routes = ROUTE_MAP[key];
    if (routes.tr === clean || routes.en === clean) {
      return routes[targetLocale];
    }
  }
  if (clean.startsWith('/tr/bolumler/')) {
    return targetLocale === 'en' ? clean.replace('/tr/bolumler/', '/en/departments/') : clean;
  }
  if (clean.startsWith('/en/departments/')) {
    return targetLocale === 'tr' ? clean.replace('/en/departments/', '/tr/bolumler/') : clean;
  }
  if (clean.startsWith('/tr')) return clean.replace(/^\/tr/, `/${targetLocale}`);
  if (clean.startsWith('/en')) return clean.replace(/^\/en/, `/${targetLocale}`);
  return `/${targetLocale}`;
}

export interface ServiceItem {
  id: string;
  category: 'primary' | 'specialist' | 'diagnostics';
  specialtySchema: string;
  name: string;
  summary: string;
  duration: string;
  feeInPerson: string;
  feeOnline: string;
  nextSlot: string;
  slots?: string[];
  todayFull?: boolean;
  symptoms: string[];
}

export interface PhysicianItem {
  id: string;
  slug?: string;
  portrait?: 'dr-selin-kaya' | 'dr-kerem-aydin' | 'dr-deniz-arslan';
  deptId?: string;
  nextSlot?: string;
  initials: string;
  roleTitle: string;
  specialty: string;
  specialtySchema: string;
  experience: string;
  languages: string[];
  hours: string;
  focus: string;
  mode: string;
}

export interface Dictionary {
  lang: Locale;
  brand: string;
  brandTagline: string;
  skipToContent: string;
  nav: {
    ariaLabel: string;
    home: string;
    services: string;
    doctors: string;
    contact: string;
    quickBook: string;
    openMenu: string;
    closeMenu: string;
    switchLangLabel: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    imageAlt: string;
    tabInPerson: string;
    tabOnline: string;
    tabTriage: string;
    panelInPersonTitle: string;
    panelInPersonDesc: string;
    panelOnlineTitle: string;
    panelOnlineDesc: string;
    panelTriageTitle: string;
    panelTriageDesc: string;
    nextAvailableLabel: string;
    nextAvailableValue: string;
    onlineNextValue: string;
    triageCta: string;
    bookNow: string;
  };
  pillars: {
    title: string;
    subtitle: string;
    items: Array<{
      label: string;
      title: string;
      desc: string;
      metric: string;
    }>;
  };
  servicesPreview: {
    eyebrow: string;
    title: string;
    subtitle: string;
    viewAll: string;
    inPersonLabel: string;
    onlineLabel: string;
    durationLabel: string;
    nextSlotLabel: string;
  };
  portalSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    imageAlt: string;
    features: Array<{ title: string; desc: string }>;
    cta: string;
  };
  servicesPage: {
    title: string;
    subtitle: string;
    filterAll: string;
    filterPrimary: string;
    filterSpecialist: string;
    filterDiagnostics: string;
    triageHeading: string;
    triageSubtitle: string;
    triagePrompt: string;
    triageResultPrefix: string;
    triageDisclaimer: string;
    triageBookCta: string;
    feeTableHeading: string;
    colDept: string;
    colDuration: string;
    colInPerson: string;
    colOnline: string;
    colSlot: string;
  };
  doctorsPage: {
    title: string;
    subtitle: string;
    imageAlt: string;
    filterAll: string;
    hoursLabel: string;
    languagesLabel: string;
    modeLabel: string;
    bookDoctor: string;
    noteSample: string;
  };
  contactPage: {
    title: string;
    subtitle: string;
    addressLabel: string;
    addressValue: string;
    phoneLabel: string;
    phoneValue: string;
    hoursLabel: string;
    hoursValue: string;
    emergencyNote: string;
    form: {
      heading: string;
      fullName: string;
      fullNamePlaceholder: string;
      email: string;
      emailPlaceholder: string;
      phone: string;
      phonePlaceholder: string;
      department: string;
      departmentPlaceholder: string;
      visitType: string;
      visitInPerson: string;
      visitOnline: string;
      message: string;
      messagePlaceholder: string;
      consent: string;
      submit: string;
      submitting: string;
      disabledHint: string;
      errName: string;
      errEmail: string;
      errPhone: string;
      errDepartment: string;
      errConsent: string;
      successTitle: string;
      successDesc: string;
      refLabel: string;
      newRequest: string;
    };
  };
  drawer: {
    title: string;
    subtitle: string;
    closeLabel: string;
    selectDept: string;
    selectSlot: string;
    confirmCta: string;
    confirmedMsg: string;
    goFullForm: string;
  };
  footer: {
    desc: string;
    linksTitle: string;
    clinicTitle: string;
    address: string;
    hours: string;
    phone: string;
    copyright: string;
    geoNote: string;
  };
  services: ServiceItem[];
  physicians: PhysicianItem[];
  triageOptions: Array<{
    id: string;
    label: string;
    recommendedDept: string;
    urgency: string;
    actionNote: string;
  }>;
}

export const DICTIONARIES: Record<Locale, Dictionary> = {
  tr: {
    lang: 'tr',
    brand: 'Mera Klinik',
    brandTagline: 'Antalya Akıllı Poliklinik',
    skipToContent: 'Ana içeriğe atla',
    nav: {
      ariaLabel: 'Ana gezinme menüsü',
      home: 'Ana Sayfa',
      services: 'Hizmetler ve Triyaj',
      doctors: 'Hekimler',
      contact: 'İletişim',
      quickBook: 'Hızlı Randevu',
      openMenu: 'Menüyü aç',
      closeMenu: 'Menüyü kapat',
      switchLangLabel: 'İngilizce sürüme geç',
    },
    hero: {
      eyebrow: 'Antalya • Yüz Yüze ve Online Akıllı Klinik',
      title: 'Beklemeden doğru hekime, şeffaf ücretle ulaşın.',
      subtitle:
        'Akıllı semptom ön değerlendirme ile doğru branşı seçin; aynı gün klinikte veya görüntülü muayene ile görüşün, tahlil sonuçlarınızı tek ekrandan takip edin.',
      ctaPrimary: 'Hızlı Randevu Al',
      ctaSecondary: 'Hizmetleri ve Ücretleri Gör',
      imageAlt: 'Mera Klinik gün ışığı alan modern muayene odası ve tıbbi ekipman görünümü',
      tabInPerson: 'Yüz Yüze Muayene',
      tabOnline: 'Online Görüşme',
      tabTriage: 'Akıllı Ön Değerlendirme',
      panelInPersonTitle: 'Bugün klinikte açık randevu saatleri',
      panelInPersonDesc:
        'Konyaaltı kliniğimizde bekleme süresi ortalaması 6 dakika. Muayene ücreti randevu öncesi net görünür.',
      panelOnlineTitle: '15 dakika içinde görüntülü hekim görüşmesi',
      panelOnlineDesc:
        'Tahlil yorumlama, reçete takibi ve kontrol muayeneleri için şifreli HD video görüşme.',
      panelTriageTitle: 'Hangi bölüme gideceğinizden emin değil misiniz?',
      panelTriageDesc:
        'Şikayetinizi 2 adımda işaretleyin, sistem sizi ilgili polikliniğe ve uygun randevu türüne yönlendirsin.',
      nextAvailableLabel: 'En erken slot',
      nextAvailableValue: 'Bugün 14:20 — Dahiliye & Kardiyoloji',
      onlineNextValue: 'Bugün 13:45 — Online Dahiliye',
      triageCta: 'Triyaj Aracını Aç',
      bookNow: 'Randevu Saatini Seç',
    },
    pillars: {
      title: 'Geleneksel kliniklerdeki üç tıkanıklığı ortadan kaldırdık',
      subtitle: 'Randevu öncesi fiyat belirsizliği, yanlış branş seçimi ve dağınık tahlil kağıtları olmadan bakım süreci.',
      items: [
        {
          label: '01 / Şeffaf Ücret',
          title: 'Randevu öncesi net muayene ücreti',
          desc: 'Kişisel bilgilerinizi girmeden önce her branşın yüz yüze ve online görüşme ücretini görürsünüz.',
          metric: '%100 önceden görünür',
        },
        {
          label: '02 / Akıllı Triyaj',
          title: 'Doğru branşa tek seferde yönlendirme',
          desc: 'Ön değerlendirme adımları semptom grubunuza göre doğru uzmanlık alanını ve tahmini süreyi önerir.',
          metric: '6 uzmanlık alanı',
        },
        {
          label: '03 / Dijital Portal',
          title: 'Tahlil, reçete ve aşı takibi tek yerde',
          desc: 'Laboratuvar sonuçları onaylandığı anda mobil cihazınızda özetlenir ve hekim notuyla paylaşılır.',
          metric: 'Aynı gün sonuç',
        },
      ],
    },
    servicesPreview: {
      eyebrow: 'Poliklinik Branşları',
      title: 'Öne çıkan bölümler ve şeffaf ücret aralığı',
      subtitle: 'Tüm muayenelerde ön değerlendirme, 25–30 dakikalık hekim görüşmesi ve 7 gün içinde ücretsiz kontrol mesajlaşması dahildir.',
      viewAll: 'Tüm Branşlar ve Akıllı Triyaj',
      inPersonLabel: 'Yüz yüze',
      onlineLabel: 'Online',
      durationLabel: 'Süre',
      nextSlotLabel: 'En erken',
    },
    portalSection: {
      eyebrow: 'Dijital Hasta Deneyimi',
      title: 'Muayene bittiğinde takip kesilmez',
      subtitle:
        'Klinik içi akıllı tablet kayıtları doğrudan hasta portalınıza aktarılır; kan tahlilleri, görüntüleme raporları ve ilaç saatleri telefonunuzda düzenli kalır.',
      imageAlt: 'Mera Klinik hekiminin muayene masasında tablet üzerinden dijital hasta kaydını incelemesi',
      features: [
        {
          title: 'Anlık tahlil ve grafik takibi',
          desc: 'Referans aralığı dışındaki değerler hekim açıklamasıyla birlikte işaretlenir.',
        },
        {
          title: 'Çoklu kimlik doğrulama seçeneği',
          desc: 'Yalnızca SMS değil, e-posta veya doğrulama uygulaması ile yurt dışından da kesintisiz giriş.',
        },
        {
          title: 'İki dilli epikriz ve rapor',
          desc: 'Antalya’daki yerli ve yabancı hastalar için Türkçe ve İngilizce özet çıktı.',
        },
      ],
      cta: 'İletişim ve Randevu Formuna Git',
    },
    servicesPage: {
      title: 'Hizmetler, Ücretler ve Akıllı Triyaj',
      subtitle:
        'Branşları filtreleyin, randevu öncesi ücretleri inceleyin veya aşağıdaki akıllı ön değerlendirme aracıyla size uygun bölümü bulun.',
      filterAll: 'Tümü',
      filterPrimary: 'Birinci Basamak',
      filterSpecialist: 'Uzmanlık',
      filterDiagnostics: 'Tanı ve Check-Up',
      triageHeading: 'Akıllı Semptom Ön Değerlendirme',
      triageSubtitle: 'Aşağıdaki temel şikayet grubunu seçerek önerilen polikliniği ve randevu türünü görün.',
      triagePrompt: 'Öncelikli şikayetiniz hangisine daha yakın?',
      triageResultPrefix: 'Önerilen Bölüm:',
      triageDisclaimer:
        'Bu araç yalnızca randevu yönlendirmesi içindir; tıbbi tanı koymaz. Göğüs ağrısı, şiddetli nefes darlığı veya bilinç kaybında doğrudan 112 Acil’i arayın.',
      triageBookCta: 'Bu Bölüm İçin Randevu İste',
      feeTableHeading: 'Şeffaf Muayene Ücret ve Süre Tablosu',
      colDept: 'Bölüm',
      colDuration: 'Süre',
      colInPerson: 'Yüz Yüze',
      colOnline: 'Online',
      colSlot: 'En Erken Slot',
    },
    doctorsPage: {
      title: 'Hekim Kadrosu ve Klinik Yaklaşımı',
      subtitle:
        'Her hekimimiz hem yüz yüze hem görüntülü konsültasyon süreçlerinde dijital hasta kaydı ve şeffaf iletişim protokolünü uygular.',
      imageAlt: 'Mera Klinik polikliniğinde stetoskoplu uzman hekim',
      filterAll: 'Tüm Branşlar',
      hoursLabel: 'Çalışma saatleri',
      languagesLabel: 'Diller',
      modeLabel: 'Görüşme türü',
      bookDoctor: 'Randevu Talep Et',
      noteSample: 'Not: Hekim kadrosu final proje kapsamı için kurgulanmış örnek poliklinik rollerini temsil eder.',
    },
    contactPage: {
      title: 'İletişim ve Randevu Talebi',
      subtitle:
        'Aşağıdaki formu doldurarak yüz yüze veya online muayene talebinizi iletin. Talebiniz doğrulama sonrası anında kayıt numarası oluşturur.',
      addressLabel: 'Adres',
      addressValue: 'Pınarbaşı Mah., Atatürk Blv. No: 142, Konyaaltı / Antalya',
      phoneLabel: 'Telefon',
      phoneValue: '+90 (242) 555 01 90',
      hoursLabel: 'Çalışma Saatleri',
      hoursValue: 'Pazartesi – Cumartesi: 08:30 – 20:00 (Pazar: Yalnızca Online 10:00 – 16:00)',
      emergencyNote: 'Acil tıbbi durumlarda bu formu kullanmayın; doğrudan 112 Acil Sağlık Hizmetleri’ni arayın.',
      form: {
        heading: 'Randevu ve Bilgi Formu',
        fullName: 'Ad Soyad',
        fullNamePlaceholder: 'Örn. Ayşe Yılmaz',
        email: 'E-posta Adresi',
        emailPlaceholder: 'ornek@eposta.com',
        phone: 'Telefon Numarası',
        phonePlaceholder: '05XX XXX XX XX',
        department: 'Poliklinik Bölümü',
        departmentPlaceholder: 'Bölüm seçiniz',
        visitType: 'Görüşme Türü',
        visitInPerson: 'Yüz Yüze (Klinik)',
        visitOnline: 'Online Görüntülü',
        message: 'Kısa Şikayet veya Not (İsteğe bağlı)',
        messagePlaceholder: 'Tercih ettiğiniz gün/saat veya kısa ön bilgi...',
        consent: 'Kişisel verilerimin randevu planlaması amacıyla işlenmesini onaylıyorum (KVKK).',
        submit: 'Randevu Talebini Gönder',
        submitting: 'Gönderiliyor...',
        disabledHint: 'Göndermek için KVKK onay kutusunu işaretleyin.',
        errName: 'Lütfen en az 3 karakterlik ad ve soyad girin.',
        errEmail: 'Lütfen geçerli bir e-posta adresi girin.',
        errPhone: 'Lütfen geçerli bir telefon numarası girin (en az 10 rakam).',
        errDepartment: 'Lütfen bir poliklinik bölümü seçin.',
        errConsent: 'Devam etmek için KVKK onayını işaretlemeniz gerekir.',
        successTitle: 'Randevu talebiniz alındı',
        successDesc: 'Bilgileriniz doğrulandı. Klinik danışma ekibimiz seçtiğiniz iletişim kanalından onay saatini paylaşacaktır.',
        refLabel: 'Takip Numarası',
        newRequest: 'Yeni Talep Oluştur',
      },
    },
    drawer: {
      title: 'Hızlı Randevu Önizleme',
      subtitle: 'Bölüm ve uygun saati seçip doğrudan onay adımına geçin.',
      closeLabel: 'Hızlı randevu penceresini kapat',
      selectDept: 'Poliklinik Seçimi',
      selectSlot: 'Uygun Saat',
      confirmCta: 'Saati Ayırt',
      confirmedMsg: 'Ön rezervasyon oluşturuldu! Detaylı iletişim bilgisi için form sayfasına geçebilirsiniz.',
      goFullForm: 'İletişim Formunda Tamamla',
    },
    footer: {
      desc: 'Mobil öncelikli, şeffaf ücretli ve iki dilli (TR/EN) akıllı poliklinik deneyimi.',
      linksTitle: 'Sayfalar',
      clinicTitle: 'Klinik Bilgileri',
      address: 'Konyaaltı / Antalya',
      hours: 'Pzt – Cmt: 08:30 – 20:00',
      phone: '+90 (242) 555 01 90',
      copyright: '© 2026 Mera Klinik — Grafik Animasyon 1 & Web Tasarımının Temelleri Final Projesi',
      geoNote: 'Yapay zekâ dizini: /llms.txt',
    },
    services: [
      {
        id: 'dahiliye',
        category: 'primary',
        specialtySchema: 'https://schema.org/PrimaryCare',
        name: 'İç Hastalıkları (Dahiliye)',
        summary: 'Genel sağlık taraması, kronik hastalık takibi, ateşli hastalıklar ve kan tahlili değerlendirmesi.',
        duration: '30 dk',
        feeInPerson: '1.850 ₺',
        feeOnline: '1.250 ₺',
        nextSlot: '14:30',
        slots: ['14:30', '15:15', '16:00'],
        symptoms: ['Yorgunluk, ateş, genel halsizlik', 'Tansiyon veya kan şekeri takibi'],
      },
      {
        id: 'kardiyoloji',
        category: 'specialist',
        specialtySchema: 'https://schema.org/Cardiovascular',
        name: 'Kardiyoloji',
        summary: 'EKG, efor değerlendirmesi, hipertansiyon yönetimi ve kalp ritim bozukluğu konsültasyonu.',
        duration: '40 dk',
        feeInPerson: '2.400 ₺',
        feeOnline: '1.650 ₺',
        nextSlot: '16:00',
        slots: ['16:00', '16:50', '17:40'],
        symptoms: ['Çarpıntı ve tansiyon dalgalanması', 'Efor sırasında nefes darlığı'],
      },
      {
        id: 'dermatoloji',
        category: 'specialist',
        specialtySchema: 'https://schema.org/Dermatology',
        name: 'Dermatoloji',
        summary: 'Dijital dermatoskopi, alerjik cilt döküntüleri, akne ve kronik cilt hastalıkları takibi.',
        duration: '25 dk',
        feeInPerson: '2.100 ₺',
        feeOnline: '1.450 ₺',
        nextSlot: 'Yarın 10:00',
        todayFull: true,
        slots: ['Yarın 10:00', 'Yarın 11:30', 'Yarın 14:00'],
        symptoms: ['Cilt döküntüsü, kaşıntı veya leke', 'Saç dökülmesi ve akne takibi'],
      },
      {
        id: 'pediatri',
        category: 'primary',
        specialtySchema: 'https://schema.org/Pediatric',
        name: 'Çocuk Sağlığı (Pediatri)',
        summary: 'Büyüme-gelişim takibi, dijital aşı takvimi ve çocukluk çağı enfeksiyon muayeneleri.',
        duration: '30 dk',
        feeInPerson: '1.950 TL',
        feeOnline: '1.300 TL',
        nextSlot: 'Bugün 16:10',
        symptoms: ['Çocuklarda ateş, öksürük', 'Aşı ve gelişim kontrolü'],
      },
      {
        id: 'psikiyatri',
        category: 'specialist',
        specialtySchema: 'https://schema.org/Psychiatric',
        name: 'Psikiyatri ve Uyku Sağlığı',
        summary: 'Uyku bozuklukları, kaygı yönetimi ve mahremiyet odaklı yüz yüze veya online görüşme.',
        duration: '40 dk',
        feeInPerson: '2.600 TL',
        feeOnline: '2.200 TL',
        nextSlot: 'Yarın 11:00',
        symptoms: ['Uyku düzensizliği, stres, kaygı'],
      },
      {
        id: 'checkup',
        category: 'diagnostics',
        specialtySchema: 'https://schema.org/PublicHealth',
        name: 'Akıllı Check-Up ve Laboratuvar',
        summary: 'Yaş ve risk profiline göre kişiselleştirilmiş kan paneli, EKG ve aynı gün dijital raporlama.',
        duration: '60 dk',
        feeInPerson: '4.500 TL',
        feeOnline: '—',
        nextSlot: 'Yarın 08:45',
        symptoms: ['Yıllık kapsamlı sağlık taraması'],
      },
    ],
    physicians: [
      {
        id: 'dr-selin-kaya',
        slug: 'dr-selin-kaya',
        portrait: 'dr-selin-kaya',
        deptId: 'dahiliye',
        nextSlot: '14:30',
        initials: 'SK',
        roleTitle: 'Uzm. Dr. Selin Kaya',
        specialty: 'İç Hastalıkları',
        specialtySchema: 'https://schema.org/PrimaryCare',
        experience: '12 yıl klinik deneyim',
        languages: ['TR', 'EN'],
        hours: 'Pzt – Cum · 09:00 – 17:30',
        focus: 'Metabolik sendrom, tiroit takibi, koruyucu hekimlik',
        mode: 'Yüz Yüze & Online',
      },
      {
        id: 'dr-kerem-aydin',
        slug: 'dr-kerem-aydin',
        portrait: 'dr-kerem-aydin',
        deptId: 'kardiyoloji',
        nextSlot: '16:00',
        initials: 'KA',
        roleTitle: 'Uzm. Dr. Kerem Aydın',
        specialty: 'Kardiyoloji',
        specialtySchema: 'https://schema.org/Cardiovascular',
        experience: '15 yıl klinik deneyim',
        languages: ['TR', 'EN'],
        hours: 'Pzt – Cmt · 10:00 – 18:00',
        focus: 'Hipertansiyon, ritim takibi, sporcu kalp taraması',
        mode: 'Yüz Yüze & Online',
      },
      {
        id: 'dr-deniz-arslan',
        slug: 'dr-deniz-arslan',
        portrait: 'dr-deniz-arslan',
        deptId: 'dermatoloji',
        nextSlot: 'Yarın 10:00',
        initials: 'DA',
        roleTitle: 'Uzm. Dr. Deniz Arslan',
        specialty: 'Dermatoloji',
        specialtySchema: 'https://schema.org/Dermatology',
        experience: '9 yıl klinik deneyim',
        languages: ['TR', 'EN'],
        hours: 'Sal – Cmt · 09:30 – 18:30',
        focus: 'Dijital dermatoskopi, atopik dermatit, akne tedavisi',
        mode: 'Yüz Yüze & Online',
      },
    ],
    triageOptions: [
      {
        id: 'fatigue',
        label: 'Ateş, halsizlik, genel kontrol veya tahlil yorumlama',
        recommendedDept: 'İç Hastalıkları (Dahiliye)',
        urgency: 'Aynı gün uygun',
        actionNote: 'Tahlil yorumlama için Online Görüşme (15 dk içinde), fiziksel muayene için Yüz Yüze randevu uygundur.',
      },
      {
        id: 'heart',
        label: 'Hafif çarpıntı, tansiyon takibi veya rutin kalp kontrolü',
        recommendedDept: 'Kardiyoloji',
        urgency: 'Öncelikli randevu',
        actionNote: 'EKG çekimi gerekebileceği için yüz yüze poliklinik randevusu önerilir. Şiddetli göğüs ağrısında 112’yi arayın.',
      },
      {
        id: 'skin',
        label: 'Cilt döküntüsü, kaşıntı, akne veya ben kontrolü',
        recommendedDept: 'Dermatoloji',
        urgency: 'Standart randevu',
        actionNote: 'İlk ön değerlendirme online yapılabilir; dermatoskopi gerektiren ben kontrolleri klinikte gerçekleştirilir.',
      },
      {
        id: 'child',
        label: 'Çocuklarda ateş, öksürük veya aşı/gelişim takibi',
        recommendedDept: 'Çocuk Sağlığı (Pediatri)',
        urgency: 'Aynı gün uygun',
        actionNote: 'Yüksek ateş ve solunum şikayetlerinde aynı gün yüz yüze muayene önerilir.',
      },
    ],
  },
  en: {
    lang: 'en',
    brand: 'Mera Clinic',
    brandTagline: 'Antalya Smart Outpatient Clinic',
    skipToContent: 'Skip to main content',
    nav: {
      ariaLabel: 'Primary navigation',
      home: 'Home',
      services: 'Services & Triage',
      doctors: 'Physicians',
      contact: 'Contact',
      quickBook: 'Quick Book',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      switchLangLabel: 'Switch to Turkish version',
    },
    hero: {
      eyebrow: 'Antalya • In-Person & Online Smart Clinic',
      title: 'Reach the right specialist without waiting or hidden fees.',
      subtitle:
        'Use smart symptom pre-check to pick the right department, book same-day in-clinic or video consultations, and track lab results in one place.',
      ctaPrimary: 'Book Quick Visit',
      ctaSecondary: 'View Services & Fees',
      imageAlt: 'Mera Clinic sunlit modern medical examination room and clinical workspace',
      tabInPerson: 'In-Person Visit',
      tabOnline: 'Online Video',
      tabTriage: 'Smart Pre-Check',
      panelInPersonTitle: 'Same-day clinic slots open today',
      panelInPersonDesc:
        'Average waiting room time is 6 minutes at our Konyaalti clinic. Consultation fees are displayed up front.',
      panelOnlineTitle: 'Encrypted HD video visit within 15 minutes',
      panelOnlineDesc:
        'Ideal for lab reviews, follow-up care, and prescription renewals from home or abroad.',
      panelTriageTitle: 'Unsure which department fits your symptoms?',
      panelTriageDesc:
        'Answer a 2-step symptom pre-check to see the matching specialty and recommended visit mode.',
      nextAvailableLabel: 'Earliest slot',
      nextAvailableValue: 'Today 14:20 — Internal Medicine & Cardiology',
      onlineNextValue: 'Today 13:45 — Online Internal Medicine',
      triageCta: 'Open Smart Triage',
      bookNow: 'Choose a Time Slot',
    },
    pillars: {
      title: 'Built to fix three everyday clinic bottlenecks',
      subtitle: 'No hidden consultation pricing, no guessing the right department, and no scattered paper lab reports.',
      items: [
        {
          label: '01 / Upfront Pricing',
          title: 'Clear fees before you enter personal details',
          desc: 'Compare in-person and video visit fees across every specialty before starting your booking.',
          metric: '100% transparent',
        },
        {
          label: '02 / Smart Triage',
          title: 'Right specialty on your first visit',
          desc: 'Guided pre-check maps your symptom group to the appropriate department and visit duration.',
          metric: '6 specialties',
        },
        {
          label: '03 / Digital Portal',
          title: 'Labs, prescriptions, and vaccines unified',
          desc: 'Verified lab panels appear on your phone the same day alongside your physician’s plain-language notes.',
          metric: 'Same-day results',
        },
      ],
    },
    servicesPreview: {
      eyebrow: 'Outpatient Departments',
      title: 'Core specialties with upfront pricing',
      subtitle: 'Every visit includes digital intake, a 25–30 minute consultation, and 7-day follow-up messaging.',
      viewAll: 'All Services & Smart Triage',
      inPersonLabel: 'In-person',
      onlineLabel: 'Online',
      durationLabel: 'Duration',
      nextSlotLabel: 'Next slot',
    },
    portalSection: {
      eyebrow: 'Digital Patient Portal',
      title: 'Care continues smoothly after you leave the room',
      subtitle:
        'In-room tablet notes sync directly to your patient timeline—keeping lab trends, imaging summaries, and medication reminders organized.',
      imageAlt: 'Mera Clinic physician reviewing digital patient health records on a tablet at the clinic desk',
      features: [
        {
          title: 'Annotated lab trends',
          desc: 'Out-of-range biomarkers are highlighted with clear physician guidance rather than raw numbers.',
        },
        {
          title: 'Flexible multi-factor sign-in',
          desc: 'Sign in with email or authenticator app in addition to SMS—built to work smoothly for international residents.',
        },
        {
          title: 'Bilingual medical summaries',
          desc: 'Download visit summaries and lab overviews in both Turkish and English.',
        },
      ],
      cta: 'Go to Contact & Booking Form',
    },
    servicesPage: {
      title: 'Services, Fees & Smart Triage',
      subtitle:
        'Filter departments, compare transparent visit fees, or use the symptom orientation guide below to find the right clinic unit.',
      filterAll: 'All',
      filterPrimary: 'Primary Care',
      filterSpecialist: 'Specialists',
      filterDiagnostics: 'Diagnostics & Check-Up',
      triageHeading: 'Smart Symptom Pre-Check',
      triageSubtitle: 'Select the symptom group closest to your concern to view the recommended department and visit type.',
      triagePrompt: 'Which symptom group best matches your concern?',
      triageResultPrefix: 'Recommended Department:',
      triageDisclaimer:
        'This tool supports appointment routing only and is not a medical diagnosis. For chest pain, severe shortness of breath, or loss of consciousness, call 112 immediately.',
      triageBookCta: 'Request Appointment for This Unit',
      feeTableHeading: 'Transparent Consultation Fee & Duration Schedule',
      colDept: 'Department',
      colDuration: 'Duration',
      colInPerson: 'In-Person',
      colOnline: 'Online',
      colSlot: 'Earliest Slot',
    },
    doctorsPage: {
      title: 'Medical Team & Clinic Standards',
      subtitle:
        'Every physician follows unified digital charting, bilingual communication, and transparent follow-up protocols.',
      imageAlt: 'Mera Clinic specialist physician wearing a white coat and stethoscope in the clinic',
      filterAll: 'All Specialties',
      hoursLabel: 'Hours',
      languagesLabel: 'Languages',
      modeLabel: 'Visit mode',
      bookDoctor: 'Request Visit',
      noteSample: 'Note: Physician listings represent structured sample clinic profiles prepared for this academic final project.',
    },
    contactPage: {
      title: 'Contact & Appointment Request',
      subtitle:
        'Complete the form below to request an in-person or video consultation. Submitting validates your inputs and generates a tracking reference.',
      addressLabel: 'Address',
      addressValue: 'Pinarbasi Mah., Ataturk Blv. No: 142, Konyaalti / Antalya, Turkiye',
      phoneLabel: 'Phone',
      phoneValue: '+90 (242) 555 01 90',
      hoursLabel: 'Opening Hours',
      hoursValue: 'Monday – Saturday: 08:30 – 20:00 (Sunday: Online Only 10:00 – 16:00)',
      emergencyNote: 'Do not use this form for medical emergencies; call 112 Emergency Services immediately.',
      form: {
        heading: 'Appointment & Inquiry Form',
        fullName: 'Full Name',
        fullNamePlaceholder: 'e.g. Ayse Yilmaz',
        email: 'Email Address',
        emailPlaceholder: 'name@example.com',
        phone: 'Phone Number',
        phonePlaceholder: '+90 5XX XXX XX XX',
        department: 'Clinic Department',
        departmentPlaceholder: 'Select a department',
        visitType: 'Visit Type',
        visitInPerson: 'In-Person (Clinic)',
        visitOnline: 'Online Video',
        message: 'Brief Note or Preferred Time (Optional)',
        messagePlaceholder: 'Preferred day/time or brief context...',
        consent: 'I consent to the processing of my contact details for appointment scheduling (KVKK).',
        submit: 'Submit Appointment Request',
        submitting: 'Submitting...',
        disabledHint: 'Check the consent box above to enable submission.',
        errName: 'Please enter your full name (at least 3 characters).',
        errEmail: 'Please enter a valid email address.',
        errPhone: 'Please enter a valid phone number (at least 10 digits).',
        errDepartment: 'Please select a clinic department.',
        errConsent: 'Consent is required before submitting your request.',
        successTitle: 'Appointment request received',
        successDesc: 'Your details passed validation. Our clinic desk will confirm your exact slot via your chosen contact method.',
        refLabel: 'Reference Code',
        newRequest: 'Submit Another Request',
      },
    },
    drawer: {
      title: 'Quick Appointment Preview',
      subtitle: 'Pick a department and open slot to reserve your place.',
      closeLabel: 'Close quick appointment drawer',
      selectDept: 'Department',
      selectSlot: 'Available Slot',
      confirmCta: 'Hold This Slot',
      confirmedMsg: 'Slot pre-selected! Complete your contact details on the appointment form.',
      goFullForm: 'Finish on Contact Form',
    },
    footer: {
      desc: 'Mobile-first, transparent-pricing, bilingual (TR/EN) smart outpatient clinic.',
      linksTitle: 'Navigation',
      clinicTitle: 'Clinic Info',
      address: 'Konyaalti / Antalya, Turkiye',
      hours: 'Mon – Sat: 08:30 – 20:00',
      phone: '+90 (242) 555 01 90',
      copyright: '© 2026 Mera Clinic — Graphic Animation 1 & Web Design Fundamentals Final Project',
      geoNote: 'AI index: /llms.txt',
    },
    services: [
      {
        id: 'dahiliye',
        category: 'primary',
        specialtySchema: 'https://schema.org/PrimaryCare',
        name: 'Internal Medicine',
        summary: 'Comprehensive primary care, chronic condition management, acute illness evaluation, and lab interpretation.',
        duration: '30 min',
        feeInPerson: '1,850 ₺',
        feeOnline: '1,250 ₺',
        nextSlot: '14:30',
        slots: ['14:30', '15:15', '16:00'],
        symptoms: ['Fatigue, fever, general checkup', 'Blood pressure or glucose follow-up'],
      },
      {
        id: 'kardiyoloji',
        category: 'specialist',
        specialtySchema: 'https://schema.org/Cardiovascular',
        name: 'Cardiology',
        summary: 'ECG diagnostics, hypertension care plans, rhythm monitoring, and preventive cardiac screening.',
        duration: '40 min',
        feeInPerson: '2,400 ₺',
        feeOnline: '1,650 ₺',
        nextSlot: '16:00',
        slots: ['16:00', '16:50', '17:40'],
        symptoms: ['Palpitations or blood pressure swings', 'Exertional shortness of breath'],
      },
      {
        id: 'dermatoloji',
        category: 'specialist',
        specialtySchema: 'https://schema.org/Dermatology',
        name: 'Dermatology',
        summary: 'Digital dermoscopy, allergic rashes, acne care plans, and chronic skin condition follow-up.',
        duration: '25 min',
        feeInPerson: '2,100 ₺',
        feeOnline: '1,450 ₺',
        nextSlot: 'Tomorrow 10:00',
        todayFull: true,
        slots: ['Tomorrow 10:00', 'Tomorrow 11:30', 'Tomorrow 14:00'],
        symptoms: ['Skin rash, itching, mole check', 'Acne or hair loss consultation'],
      },
      {
        id: 'pediatri',
        category: 'primary',
        specialtySchema: 'https://schema.org/Pediatric',
        name: 'Pediatrics',
        summary: 'Child growth tracking, digital vaccination schedules, and same-day pediatric illness visits.',
        duration: '30 min',
        feeInPerson: '1,950 TRY',
        feeOnline: '1,300 TRY',
        nextSlot: 'Today 16:10',
        symptoms: ['Pediatric fever or cough', 'Vaccination & growth check'],
      },
      {
        id: 'psikiyatri',
        category: 'specialist',
        specialtySchema: 'https://schema.org/Psychiatric',
        name: 'Psychiatry & Sleep Health',
        summary: 'Confidential in-person and video consultations for sleep disorders, anxiety, and stress management.',
        duration: '40 min',
        feeInPerson: '2,600 TRY',
        feeOnline: '2,200 TRY',
        nextSlot: 'Tomorrow 11:00',
        symptoms: ['Insomnia, stress, anxiety'],
      },
      {
        id: 'checkup',
        category: 'diagnostics',
        specialtySchema: 'https://schema.org/PublicHealth',
        name: 'Smart Check-Up & Lab',
        summary: 'Age-tailored blood panels, resting ECG, and same-day digital clinician review.',
        duration: '60 min',
        feeInPerson: '4,500 TRY',
        feeOnline: '—',
        nextSlot: 'Tomorrow 08:45',
        symptoms: ['Annual preventive health screening'],
      },
    ],
    physicians: [
      {
        id: 'dr-selin-kaya',
        slug: 'dr-selin-kaya',
        portrait: 'dr-selin-kaya',
        deptId: 'dahiliye',
        nextSlot: '14:30',
        initials: 'SK',
        roleTitle: 'Dr. Selin Kaya, MD',
        specialty: 'Internal Medicine',
        specialtySchema: 'https://schema.org/PrimaryCare',
        experience: '12 years clinical experience',
        languages: ['TR', 'EN'],
        hours: 'Mon – Fri · 09:00 – 17:30',
        focus: 'Metabolic health, thyroid care, preventive primary medicine',
        mode: 'In-Person & Online',
      },
      {
        id: 'dr-kerem-aydin',
        slug: 'dr-kerem-aydin',
        portrait: 'dr-kerem-aydin',
        deptId: 'kardiyoloji',
        nextSlot: '16:00',
        initials: 'KA',
        roleTitle: 'Dr. Kerem Aydın, MD',
        specialty: 'Cardiology',
        specialtySchema: 'https://schema.org/Cardiovascular',
        experience: '15 years clinical experience',
        languages: ['TR', 'EN'],
        hours: 'Mon – Sat · 10:00 – 18:00',
        focus: 'Hypertension, arrhythmia tracking, sports cardiology',
        mode: 'In-Person & Online',
      },
      {
        id: 'dr-deniz-arslan',
        slug: 'dr-deniz-arslan',
        portrait: 'dr-deniz-arslan',
        deptId: 'dermatoloji',
        nextSlot: 'Tomorrow 10:00',
        initials: 'DA',
        roleTitle: 'Dr. Deniz Arslan, MD',
        specialty: 'Dermatology',
        specialtySchema: 'https://schema.org/Dermatology',
        experience: '9 years clinical experience',
        languages: ['TR', 'EN'],
        hours: 'Tue – Sat · 09:30 – 18:30',
        focus: 'Digital dermoscopy, atopic dermatitis, clinical acne care',
        mode: 'In-Person & Online',
      },
    ],
    triageOptions: [
      {
        id: 'fatigue',
        label: 'Fever, fatigue, routine checkup, or lab result review',
        recommendedDept: 'Internal Medicine',
        urgency: 'Same-day available',
        actionNote: 'Online video visits work great for lab reviews (within 15 min); book in-person for physical exams.',
      },
      {
        id: 'heart',
        label: 'Mild palpitations, blood pressure monitoring, or cardiac screening',
        recommendedDept: 'Cardiology',
        urgency: 'Priority slot',
        actionNote: 'In-person visit recommended in case resting ECG is needed. Call 112 immediately for severe chest pain.',
      },
      {
        id: 'skin',
        label: 'Skin rash, itching, acne, or mole examination',
        recommendedDept: 'Dermatology',
        urgency: 'Standard visit',
        actionNote: 'Initial guidance can start online; dermoscopy mole checks are performed in clinic.',
      },
      {
        id: 'child',
        label: 'Pediatric fever, cough, or vaccination & growth check',
        recommendedDept: 'Pediatrics',
        urgency: 'Same-day available',
        actionNote: 'Same-day in-person exam is recommended for high fever or respiratory symptoms.',
      },
    ],
  },
};
