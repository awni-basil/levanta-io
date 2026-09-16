import type { TranslationDictionary } from '../types/i18n';

export const tr: TranslationDictionary = {
  meta: {
    title: "Levanta — Özel Yazılım, Mobil Uygulama ve Yapay Zeka Sistemleri",
    description: "İstanbul, Amman ve Körfez'deki işletmeler için özel web platformları, mobil uygulamalar, iş akışı otomasyonu ve yapay zeka ajanları geliştiriyoruz."
  },
  services_meta: {
    title: "Hizmetlerimiz — Özel Yazılım, Mobil Uygulama & Yapay Zeka | Levanta",
    description: "Levanta'nın mühendislik yeteneklerini keşfedin: özel web platformları, yerel iOS/Android mobil uygulamaları, n8n iş akışı otomasyonu ve kurumsal WhatsApp yapay zeka ajanları. %100 kod mülkiyeti."
  },
  nav: {
    services: "Hizmetler",
    work: "Projeler",
    estimator: "Hesaplayıcı",
    faq: "SSS",
    about: "Hakkımızda",
    contact: "İletişim",
    cta: "Projeye Başla"
  },
  hero: {
    eyebrow: "İstanbul · Amman · Körfez",
    title: "İşiniz İçin Özel Yazılım ve Yapay Zeka.",
    subtitle: "Web platformları, mobil uygulamalar, iş akışı otomasyonu ve 7/24 müşterilerinizle ilgilenen yapay zeka asistanları geliştiriyoruz — ekibiniz büyümeye odaklanırken.",
    cta: "Görüşmeye Başlayın",
    secondary: "Proje Maliyetini Hesaplayın"
  },
  metrics: {
    ownership: {
      label: "Kodun Tamamen Size Ait",
      sub: "Aylık platform ücreti yok. Kilit yok. Her satır kod size aittir."
    },
    speed: {
      label: "Hızlı Yükleme",
      sub: "Her cihazda bir saniyenin altında yüklenen sayfalar."
    },
    automation: {
      label: "Haftada Kazanılan Saat",
      sub: "Ekibinizin zamanını tüketen tekrarlayan görevleri otomatikleştirin."
    },
    ai: {
      label: "7/24 Aktif",
      sub: "Gece gündüz müşterilerinizle ilgilenen yapay zeka asistanları."
    }
  },
  about: {
    eyebrow: "Hakkımızda",
    title: "Orta Doğu için inşa edildi.\nBüyüyen işletmeler tarafından tercih ediliyor.",
    desc: "Levanta, İstanbul, Amman ve Körfez'de faaliyet gösteren bir yazılım ve yapay zeka geliştirme ajansıdır. Her şeyi sıfırdan inşa ediyoruz — hazır şablon yok, kısayol yok, platform bağımlılığı yok. Tamamen size ait, temiz ve hızlı yazılımlar."
  },
  quote: {
    text: "Her işletme, tam olarak kendi çalışma biçimine göre inşa edilmiş yazılım hak ediyor — başkası için seçilmiş bir şablona uyarlanmış değil."
  },
  services: {
    eyebrow: "Ne İnşa Ediyoruz",
    title: "Hizmetlerimiz",
    web: {
      badge: "Web Platformları",
      title: "Özel Web Siteniz",
      desc: "Tam olarak istediğiniz gibi yapılmış, hızlı yüklenen ve tamamen size ait web siteniz veya web uygulamanız. Herhangi bir platforma aylık ücret yok, yapabileceklerinizde sınır yok.",
      cta: "Web Hizmetleri Hakkında Bilgi Alın",
      tag1: "1 Saniyede Yüklenir",
      tag2: "Aylık Ücret Yok",
      tag3: "%100 Size Ait",
      tag4: "Sizinle Büyür"
    },
    mobile: {
      badge: "iPhone ve Android",
      title: "Mobil Uygulamalar",
      desc: "Müşterilerinizin telefonlarına indirebileceği bir uygulama — iPhone veya Android. Tasarımdan uygulama mağazasına kadar her şeyi biz hallederiz, siz işinize odaklanırsınız.",
      cta: "Mobil Uygulama Hakkında Bilgi Alın",
      tag1: "iPhone ve Android",
      tag2: "Çevrimdışı Çalışır",
      tag3: "Anlık Bildirimler",
      tag4: "Uygulama Mağazasına Hazır"
    },
    automation: {
      badge: "İş Otomasyonu",
      title: "İş Otomasyonu",
      desc: "WhatsApp, e-posta, müşteri listeniz ve faturalarınızın birbirleriyle konuşmasını sağlarız — böylece rutin işler kendiliğinden olur. Ekibiniz aynı şeyi tekrar tekrar yapmaktan kurtulur.",
      cta: "Otomasyon Hakkında Bilgi Alın",
      tag1: "Haftada 20+ Saat Tasarruf",
      tag2: "WhatsApp ve E-posta",
      tag3: "Ekstra Personel Gerekmez",
      tag4: "Otomatik Çalışır"
    },
    ai: {
      badge: "Yapay Zeka Asistanları",
      title: "Akıllı Asistan",
      desc: "WhatsApp ve web sitenizde müşterilerinizle konuşan akıllı bir asistan — sorularını yanıtlar, talepleri alır ve randevu ayarlar — gece gündüz, siz olmadığınızda bile.",
      cta: "Yapay Zeka Hakkında Bilgi Alın",
      tag1: "Arapça ve İngilizce",
      tag2: "WhatsApp'ta Çalışır",
      tag3: "7/24 Aktif",
      tag4: "İşinizi Öğrenir"
    }
  },
  estimator: {
    eyebrow: "İnteraktif Hesaplayıcı",
    title: "Projenizi Hesaplayın",
    desc: "Proje türünü ve gerekli özellikleri seçin, tahmini süreyi ve kapsamı anında görün.",
    step1: "01. Proje türünüz nedir?",
    step2: "02. Hangi özelliklere ihtiyacınız var?",
    types: {
      web:        { name: "Web Sitesi veya Uygulama", desc: "Online mağaza, müşteri portalı veya özel web sitesi" },
      mobile:     { name: "Mobil Uygulama",           desc: "Müşterileriniz için iPhone ve Android uygulaması" },
      automation: { name: "İş Otomasyonu",             desc: "Araçlarınızı bağlayın, kendiliğinden çalışsın" },
      ai:         { name: "Akıllı Asistan",             desc: "WhatsApp veya web sitenizde akıllı asistan" }
    },
    summary: {
      label:         "Proje Özeti",
      timeline:      "Tahmini Süre:",
      ownership:     "Mülkiyet:",
      hosting:       "Barındırma:",
      security:      "Güvenlik:",
      ownership_val: "%100 Sizin",
      hosting_val:   "Tamamen Kurulmuş",
      security_val:  "Dahili",
      cta:           "Ücretsiz Teklif Alın →"
    },
    tiers: {
      web:        { quick: "Özel Web Sitesi",          full: "Tam Web Platformu" },
      mobile:     { quick: "Uygulama Lansmanı Hazır",  full: "Tam Özellikli Uygulama" },
      automation: { quick: "Odaklı Otomasyon",         full: "Tam İş Otomasyonu" },
      ai:         { quick: "Akıllı Asistan Lansmanı",  full: "Tam Yapay Zeka Sistemi" }
    },
    timelines: {
      web:        { quick: "2 – 4 Hafta", full: "4 – 6 Hafta" },
      mobile:     { quick: "3 – 4 Hafta", full: "4 – 6 Hafta" },
      automation: { quick: "1 – 2 Hafta", full: "2 – 3 Hafta" },
      ai:         { quick: "2 – 3 Hafta", full: "3 – 4 Hafta" }
    },
    features: {
      web: {
        nextjs:     "Müşteri Girişi ve Kullanıcı Hesapları",
        auth:       "Çoklu Personel Rolleri ve İzinleri",
        db:         "Büyük Miktarda Veri Depolama ve Arama",
        payments:   "Çevrimiçi Ödeme Kabul Et",
        cms:        "Kolay İçerik Yönetimi (Kodsuz Düzenleme)",
        i18n:       "Arapça, İngilizce ve Türkçe",
        cdn:        "Tüm Ülkelerde Hızlı Yükleme",
        custom_api: "Diğer Hizmet ve Uygulamalarla Bağlantı"
      },
      mobile: {
        cross:      "iPhone ve Android'de Çalışır",
        offline:    "İnternetsiz Çalışır",
        push:       "Müşterilere Bildirim Gönder",
        biometrics: "Face ID ve Parmak İzi ile Giriş",
        inapp:      "Uygulama İçinde Ödeme Kabul Et",
        store:      "App Store ve Google Play'de Yayınlandı",
        maps:       "Canlı Konum ve Teslimat Takibi"
      },
      automation: {
        n8n_host:  "Otomasyon Kendi Sunucunuzda Çalışır",
        crm_sync:  "Müşteri Veritabanınızla Senkronize",
        webhooks:  "Bir Şey Olduğunda Eylemleri Tetikle",
        invoicing: "Otomatik Faturalama ve Muhasebe",
        retries:   "Bir Şeyler Ters Gittiğinde Uyarı",
        sheets:    "Elektronik Tablolarınızı Otomatik Güncelle",
        erp:       "Stok ve Depo Bağlantısı"
      },
      ai: {
        rag:           "Kendi Ürün ve Bilgilerinizle Eğitildi",
        whatsapp:      "WhatsApp'ta Yanıt Verir",
        web_widget:    "Web Sitenizde Sohbet Penceresi",
        lead_triage:   "7/24 Müşteri Bilgisi Toplar",
        calendar:      "Randevuları Otomatik Ayarlar",
        human_handoff: "Gerektiğinde Gerçek Kişiye Devreder",
        crm_log:       "Her Konuşmayı Otomatik Kaydeder"
      }
    }
  },
  protocol: {
    eyebrow: "Nasıl Çalışıyoruz",
    title: "Çalışma Sürecimiz",
    intro: "Gecikmeleri, sürprizleri ve kapsam kaymasını ortadan kaldıran net, aşama odaklı bir süreç.",
    phase1: {
      title: "Planlama ve Kapsam",
      desc: "1–3. Günler: Ne inşa edeceğimizi haritalıyoruz — veritabanı tasarımı, ekran düzenleri, teknoloji seçimleri ve net bir aşama planı.",
      badge: "Aşama 1 · Planlama"
    },
    phase2: {
      title: "Haftalık İnşaat",
      desc: "Haftalık sprintlerle inşa ediyor, her hafta canlı önizleme paylaşıyoruz. Ürününüzün şekillenirken görebilir ve test edebilirsiniz.",
      badge: "Aşama 2 · Aktif İnşaat"
    },
    phase3: {
      title: "Test ve Lansman",
      desc: "Yayına almadan önce tam performans ve güvenlik testleri. Ürününüz her cihazda hız için optimize edildi.",
      badge: "Aşama 3 · Yayına Hazır"
    },
    phase4: {
      title: "Tam Teslimat",
      desc: "Tam kod tabanını teslim ediyoruz, barındırmayı kuruyoruz ve her şeyi belgeliyoruz. Her şey size ait.",
      badge: "Aşama 4 · Tam Mülkiyet"
    }
  },
  faq: {
    eyebrow: "Sıkça Sorulan Sorular",
    title: "Net ve Doğrudan Yanıtlar",
    q1q: "WordPress veya Shopify yerine neden özel yazılım seçmeliyim?",
    q1a: "WordPress ve Shopify sürekli artan aylık abonelik ücretleri alır, ek eklentiler gerektirir ve sitenizi yavaşlatır. Özel yazılım doğrudan sizin iş akışınıza göre inşa edilir, bir saniyenin altında açılır, aylık lisans ücreti yoktur ve kodun tamamı %100 size aittir.",
    q2q: "İş süreçleri otomasyonu ekibime nasıl zaman kazandırır?",
    q2a: "WhatsApp, e-posta, Excel, CRM ve muhasebe yazılımlarınızı birbirine bağlarız. Yeni bir müşteri yazdığında veya bir sipariş geldiğinde; faturalar, bildirimler ve kayıtlar kimse manuel veri girmeden otomatik olarak işlenir.",
    q3q: "Yapay zeka asistanı mevcut WhatsApp numaramızda çalışabilir mi?",
    q3a: "Evet. Asistanı doğrudan resmi WhatsApp Business numaranıza entegre ederiz. Ürünlerinizi, fiyatlarınızı ve şirket kurallarınızı öğrenir; müşterilerinizle 7/24 Türkçe, Arapça ve İngilizce doğal şekilde konuşur.",
    q4q: "Kodun ve fikri mülkiyetin sahibi kim olur?",
    q4a: "%100 siz olursunuz. Proje teslim edildiği anda tüm kaynak kodlar, veritabanları ve hesaplar adınıza devredilir. Gizli lisanslama ücreti yoktur ve değişiklik yapmak için bize bağımlı kalmazsınız.",
    q5q: "Bir projenin tamamlanması ve yayına alınması ne kadar sürer?",
    q5a: "Çoğu web sitesi, mobil uygulama ve otomasyon projesi 2 ila 4 hafta içinde yayına hazır hale gelir. Haftalık hızlı sprintlerle çalışır ve her hafta test edebileceğiniz çalışan bir sürüm paylaşırız."
  },
  marquee: {
    m1: "Özel Web Siteleri",
    m2: "Mobil Uygulamalar",
    m3: "İş Otomasyonu",
    m4: "İstanbul",
    m5: "Amman",
    m6: "Riyad ve Dubai",
    m7: "Yapay Zeka Asistanları",
    m8: "WhatsApp Entegrasyonu",
    m9: "Kodun %100'ü Size Ait"
  },
  markets: {
    eyebrow: "Nerede Çalışıyoruz",
    title: "Üç ana merkez. Tek odaklanmış mühendislik ekibi.",
    istanbul: {
      name: "İstanbul",
      region: "Türkiye · Teknoloji Üssü",
      desc: "Yazılım mimarisi, ana sistem geliştirme ve stratejik ortaklıklar."
    },
    amman: {
      name: "Amman",
      region: "Ürdün · Levant Operasyonları",
      desc: "Arapça yapay zeka çözümleri ve Orta Doğu operasyonları."
    },
    gulf: {
      name: "Körfez",
      region: "Suudi Arabistan · BAE",
      desc: "Kurumsal sistemler, ZATCA e-fatura uyumu ve özel portallar."
    }
  },
  testimonials: {
    eyebrow: "Müşteri Sonuçları",
    t1: {
      quote: "Levanta e-ticaret altyapımızı sıfırdan kurdu. Yükleme süresi 4.2 saniyeden 0.7 saniyeye düştü ve indirim döneminde 3 kat trafiği tek bir platform komisyonu ödemeden yönettik.",
      role: "Teknoloji Direktörü",
      company: "İstanbul Perakende Grubu"
    },
    t2: {
      quote: "WhatsApp yapay zeka asistanı gece boyunca gelen soruları yanıtlayıp takvimimize onaylı randevular ekliyor. Satışlarımız ilk çeyrekte %40 daha hızlı kapandı.",
      role: "Genel Müdür",
      company: "Amman Tıp Merkezi"
    },
    t3: {
      quote: "Levanta'nın otomasyonu CRM, WhatsApp ve faturalandırmamızı birbirine bağladı. Ekibimize haftada 30 saatten fazla zaman kazandırdı.",
      role: "Operasyon Direktörü",
      company: "Riyadh Assets"
    }
  },
  work: {
    pill: "Vaka Çalışmaları & Projeler",
    eyebrow: "Son Projeler",
    title: "Gerçek Projeler & Kanıtlanmış Sonuçlar",
    subtitle: "İstanbul, Amman, Riyad ve Dubai'deki şirketler için sıfırdan geliştirdiğimiz ve yayına aldığımız yazılımlar.",
    featured_badge: "Öne Çıkan Hikaye",
    read_story: "Projeyi İncele",
    read_more: "Detayları Gör",
    verified: "Teslim Edilmiş Proje",
    c1: {
      market:  "İstanbul",
      service: "E-Ticaret",
      date:    "Ağustos 2026",
      read_time: "4 dk okuma",
      title:   "İstanbul Perakende Mağazasının 3 Kat Trafik ve 0.7 Saniye Hızla Yeniden Doğuşu",
      desc:    "Büyük hacimli bir Türk moda markası, yavaş yükleme süreleri ve yüksek komisyonlar nedeniyle müşteri kaybediyordu. Anlık arama, 1 saniyenin altında ödeme ve 4 depo arasında otomatik stok eşitleme içeren özel bir platform inşa ettik.",
      quote:   "\"Levanta tüm platformu tam gününde teslim etti. Yükleme süremiz 4.2 saniyeden 0.7 saniyeye indi ve rekor alışveriş günlerinde 3 kat trafiği sıfır kesintiyle karşıladık.\"",
      author:  "Murat K. · Teknoloji Direktörü, İstanbul Perakende Grubu",
      tech1:   "0.7s Yükleme Hızı",
      tech2:   "Sıfır Platform Ücreti",
      tech3:   "3× Zirve Kapasite",
      tech4:   "Next.js + Postgres"
    },
    c2: {
      badge:   "Otomasyon",
      market:  "Riyad, KSA",
      service: "Gayrimenkul Otomasyonu",
      date:    "Temmuz 2026",
      read_time: "3 dk okuma",
      client:  "Riyadh Assets",
      title:   "Ticari Gayrimenkul Kiralama Süreçlerinde Haftada 32+ Saat Tasarruf",
      desc:    "CRM, SADAD bankacılık ve otomatik sözleşme yenilemeyi entegre ederek kira sözleşmelerinin, tahsilatların ve kiracı takiplerinin Excel olmadan otomatik yürümesini sağladık.",
      quote:   "\"Operasyon ekibimize her hafta 32 saatten fazla zaman kazandırdı. Kira yenilemeleri ve faturalandırma sıfır manuel hatayla kusursuz işliyor.\"",
      author:  "Faisal Al-Otaibi · COO, Riyadh Assets",
      tech1:   "Haftada 32+ Saat Tasarruf",
      tech2:   "SADAD Faturalama",
      tech3:   "Sıfır Manuel Giriş",
      tech4:   "Node.js + PostgreSQL"
    },
    c3: {
      badge:   "Yapay Zeka Asistanı",
      market:  "Amman, Ürdün",
      service: "Sağlık Yapay Zekası",
      date:    "Haziran 2026",
      read_time: "2 dk okuma",
      client:  "Amman Specialty Care",
      title:   "Hasta Taleplerinin %92'sini 7/24 Yanıtlayan İki Dilli WhatsApp Asistanı",
      desc:    "Amman'daki seçkin bir tıp merkezi için 7/24 WhatsApp asistanı geliştirdik. Doktor randevularını planlar, hatırlatıcılar gönderir ve hasta sorularını Arapça ve İngilizce anında yanıtlar.",
      quote:   "\"Gelen hasta sorularının %92'sini günün her saatinde anında çözüyor. Bekleme süresi bitti, randevu kaçırma sıfırlandı ve danışma ekibimizin iş yükü yarı yarıya hafifledi.\"",
      author:  "Dr. Zein H. · Medikal Direktör, Amman Specialty Care",
      tech1:   "%92 Otomatik Yanıtlama",
      tech2:   "Arapça & İngilizce",
      tech3:   "7/24 Sıfır Bekleme",
      tech4:   "WhatsApp API"
    },
    c4: {
      badge:   "Web Platformu",
      market:  "İstanbul",
      service: "Lojistik Sevkiyat",
      date:    "Mayıs 2026",
      read_time: "4 dk okuma",
      client:  "Bosphorus Trans",
      title:   "1.200'den Fazla Yük Konteynerini Canlı Takip Eden Uluslararası Filo Paneli",
      desc:    "Bölgesel taşımacılık şirketi için anlık konteyner izleme ve otomatik gümrük beyannamesi motoru geliştirdik; 3 saatlik gümrük evrak süresini 4 dakikaya düşürdük.",
      quote:   "\"Konvoy başına 3 saat süren gümrük evrak hazırlığı artık 4 dakikada tamamlanıyor. Sınır ötesi sevkiyat hızımızda olağanüstü bir sıçrama yaşandı.\"",
      author:  "Selim Yılmaz · Lojistik Başkan Yardımcısı, Bosphorus Trans",
      tech1:   "%65 Daha Hızlı Gümrük",
      tech2:   "1.200+ Canlı Konteyner",
      tech3:   "%99.99 Kesintisiz Çalışma",
      tech4:   "FastAPI + WebSockets"
    },
    c5: {
      badge:   "Web Platformu",
      market:  "Dubai (DIFC)",
      service: "Varlık Yönetim Portalı",
      date:    "Mart 2026",
      read_time: "3 dk okuma",
      client:  "Apex MENA Capital",
      title:   "Dubai Varlık Yönetim Şirketi İçin Banka Düzeyinde Şifreli Müşteri Portalı",
      desc:    "AES-256 şifreli evrak kasaları, otomatik çeyreklik PDF portföy raporları ve DIFC standartlarına uyumlu biyometrik giriş içeren güvenli bir yatırımcı portalı kurduk.",
      quote:   "\"DIFC denetimlerinin tamamını ilk başvuruda eksiksiz geçti. Varlıklı yatırımcılarımıza özel bankacılık standartlarında seçkin ve güvenli bir dijital deneyim sağlıyor.\"",
      author:  "Karim Mansoor · Yönetici Ortak, Apex MENA Capital",
      tech1:   "Banka Düzeyi Şifreleme",
      tech2:   "DIFC Uyumlu",
      tech3:   "Anlık PDF Raporları",
      tech4:   "Node.js + PostgreSQL"
    },
    c6: {
      badge:   "Mobil Uygulama",
      market:  "Amman & İstanbul",
      service: "B2B Toptan Sipariş",
      date:    "Nisan 2026",
      read_time: "3 dk okuma",
      client:  "Zaytouna Foods",
      title:   "350'den Fazla Restorana Sıfır Hatayla Hizmet Veren B2B Toptan Sipariş Uygulaması",
      desc:    "Telefon ve Excel karmaşasını tek bir mobil uygulamayla değiştirdik. Restoran siparişleri canlı stok rezervasyonu ve rota optimizasyonuyla doğrudan depoya düşer.",
      quote:   "\"Dört ayrı SaaS yazılımı yerine bize özel tek bir sistem kurduk. Sipariş hataları sıfırlandı ve haftalık sevkiyat hacmimiz %45 yükseldi.\"",
      author:  "Omar Al-Khatib · Dağıtım Direktörü, Zaytouna Foods",
      tech1:   "%45 Daha Fazla Sevkiyat",
      tech2:   "500ms Altı Arama",
      tech3:   "350+ Restoran & Otel",
      tech4:   "Mobil Uygulama + PostgreSQL"
    },
    c7: {
      badge:   "Otomasyon",
      market:  "Riyad & Amman",
      service: "E-Fatura Entegrasyonu",
      date:    "Şubat 2026",
      read_time: "3 dk okuma",
      client:  "Horizon Gulf",
      title:   "Suudi Arabistan ve Ürdün'de Çok Şirketli Otomatik E-Fatura Motoru",
      desc:    "Bölgesel bir holding için ZATCA Faz 2 ve KDV mevzuatına tam uyumlu otomatik faturalandırma ve muhasebe mutabakat sistemi inşa ettik.",
      quote:   "\"ZATCA Faz 2 onayını ilk günde sıfır hatayla aldık. Dört farklı ülkedeki şirketlerimizin muhasebesini tek bir hızlı sistemde birleştirdi.\"",
      author:  "Tariq Al-Ghamdi · Mali İşler Direktörü, Horizon Gulf Holding",
      tech1:   "%100 ZATCA Faz 2 Uyumlu",
      tech2:   "Çoklu Para Birimi & KDV",
      tech3:   "Sıfır Mutabakat Hatası",
      tech4:   "PostgreSQL + Node.js"
    }
  },
  contact: {
    chips: {
      web: "Web Sitesi veya Uygulama",
      mobile: "Mobil Uygulama",
      automation: "İş Otomasyonu",
      ai: "Akıllı Asistan",
      full: "Tam Paket"
    },
    eyebrow: "Proje Başlatın",
    title: "Ne inşa ettiğinizi anlatın.",
    desc: "Mesaj gönderin, bir mühendis bir iş günü içinde net bir plan ve gerçekçi bir teklifle size dönecektir.",
    form: {
      serviceLabel: "Proje Türünü Seçin",
      name: "Ad Soyad",
      email: "E-posta Adresi",
      message: "Proje Detayları",
      namePlaceholder: "Adınız",
      emailPlaceholder: "eposta@adresiniz.com",
      messagePlaceholder: "Projeniz, zaman çizelgeniz ve hedefleriniz hakkında bilgi verin...",
      submit: "Mesaj Gönder",
      success: "Mesajınız alındı. En geç bir iş günü içinde sizinle iletişime geçeceğiz.",
      error: "Bir hata oluştu. Lütfen tekrar deneyin veya doğrudan e-posta gönderin.",
      rateLimit: "Lütfen başka bir mesaj göndermeden önce biraz bekleyin."
    },
    phone: "+90 533 257 0383",
    phone_label: "Doğrudan Arama",
    whatsapp_label: "WhatsApp Doğrudan",
    whatsapp_cta: "WhatsApp ile İletişim"
  },
  whatsapp: {
    defaultMsg: "Merhaba Levanta, bir proje hakkında görüşmek istiyorum (özel yazılım, web, mobil veya yapay zeka). İletişime geçebilir miyiz?",
    cta: "WhatsApp ile Yazın",
    estimatorMsg: "Merhaba Levanta, web sitenizden bir proje tahmini oluşturdum:"
  },
  sticky: {
    text: "Yeni Projelere Açığız",
    cta: "Teklif Alın",
    whatsapp: "WhatsApp"
  },
  footer: {
    tagline: "Modern Orta Doğu için Özel Yazılım ve Yapay Zeka.",
    markets: "Pazarlar",
    terms: "Şartlar ve Koşullar",
    privacy: "Gizlilik Politikası"
  },
  cookies: {
    notice: "Web sitemizin doğru çalışması için temel çerezler kullanıyoruz. Gezintiye devam ederek kabul etmiş olursunuz.",
    accept: "Kabul Et",
    decline: "Reddet"
  },
  about_page: {
    hero: {
      eyebrow: "Levanta Hakkında",
      title: "Size ait olan\nyazılımı inşa ediyoruz.",
      body: "Levanta, İstanbul, Amman ve Körfez'de faaliyet gösteren bir yazılım ve yapay zeka geliştirme ajansıdır. Her şeyi sıfırdan inşa ediyoruz — şablonsuz, kısayolsuz, platform bağımlılığı olmadan."
    },
    values: {
      eyebrow: "İlkelerimiz",
      title: "Hiçbir zaman taviz\nvermediğimiz üç şey.",
      v1t: "Tamamen size ait.",
      v1b: "İnşa ettiğimiz her şey birinci günden itibaren size aittir. Her satır kod, her tasarım dosyası, her otomasyon akışı. Proje tamamlandığında her şeyi hesaplarınıza devrediyoruz. Aylık ücret yok, sistemlerin çalışması için bize bağımlılık yok.",
      v2t: "İlk seferinde doğru yapın.",
      v2b: "Daha hızlı göndermek için köşeleri kesmiyoruz. Her proje uygun planlamayla başlar, temiz geliştirmeden geçer ve yayına girmeden önce test edilir. Doğru yapılmış bir sistem yıllarca sürer. Hızlı yapılmış bir sistem en kötü anda bozulur.",
      v3t: "Her zaman sade bir dil.",
      v3b: "İnşa ettiğimiz şeyi sade bir dille açıklıyoruz. Teknik jargon yok, kafa karışıklığı yok. Ne alacağınızı, her kararı neden verdiğimizi ve bunun işiniz için ne anlama geldiğini — her adımda tam olarak anlamanız gerekir."
    },
    blog: {
      eyebrow: "İçgörüler",
      title: "Ekibimizden.",
      subtitle: "Orta Doğu'da büyüyen işletmeler için yazılım geliştirirken öğrendiklerimiz.",
      a1tag: "Özel Yazılım",
      a1date: "Eylül 2026",
      a1title: "Web Siteniz Neden Size Karşı Çalışıyor",
      a1intro: "Çoğu işletme Shopify, WordPress veya Wix ile başlar çünkü hızlı ve uygun fiyatlı görünür. Bir süre çalışır. Sonra büyürsünüz ve duvarlar belirir.",
      a1p1: "Platformun desteklemediği bir özelliğe ihtiyacınız var. İşleri hızlandırmak istiyorsunuz ama tema sizi yavaşlatıyor. Platform ücretlerinde sürekli artan aylık 200–400 Euro ödüyorsunuz. Kilitlendiniz.",
      a1p2: "Özel yazılım tam olarak işiniz için yapılır — ne fazla ne az. Şişirilmiş tema kodu olmadığı için daha hızlı yüklenir. Tam olarak ihtiyacınız olanı yapar çünkü biz onu öyle tasarladık. Ve tamamen size aittir — aylık kira yok, sürpriz fiyat artışları yok, kilit yok.",
      a1p3: "Ön maliyet daha yüksek. Ancak geçiş yapan işletmeler tutarlı olarak 18 ay içinde para tasarrufu sağladıklarını ve gerçekten onlarla büyüyebilen bir platforma sahip olduklarını görüyor. Birlikte çalıştığımız bir Türk perakende grubu için eski bir platformdan özel yapım bir mağazaya geçiş, aylık işletme maliyetlerini %60 düşürdü ve zirve kapasitelerini — aynı ekip ve bütçeyle — üç katına çıkardı.",
      a1p4: "Doğru soru \"özel yazılım ne kadar tutar?\" değil, \"mevcut platform size her ay ne kadara mal oluyor ve sizi ne yapmaktan alıkoyuyor?\"",
      a2tag: "Otomasyon",
      a2date: "Ağustos 2026",
      a2title: "İşletmeler Haftada 20 Saati Nasıl Geri Kazanıyor",
      a2intro: "Ekibinizin her gün tekrarladığı görevleri düşünün. Bir sistemden diğerine veri kopyalamak. Aynı takip mesajlarını göndermek. Aynı elektronik tabloları güncellemek. Bunlar küçük görünür. Birlikte, haftada 20–40 saat yerler.",
      a2p1: "İş otomasyonu, araçlarınızı birbirine bağlayarak otomatik olarak birlikte çalışmalarını sağlayarak bunu çözer. Müşteri veritabanınız, WhatsApp, e-posta, faturalandırma ve envanter, bir sistemdeki bir eylemin diğerlerinde doğru eylemi tetikleyeceği şekilde bağlanabilir — kimsenin bir düğmeye basması gerekmeden.",
      a2p2: "Birlikte çalıştığımız bir Suudi gayrimenkul şirketi için müşteri takibi ve faturalandırma araçlarını bağlamak, haftada 30 saatin üzerinde manuel çalışmayı ortadan kaldırdı. Satış ekibi idari işleri bırakıp satış yapmaya başladı. Altı ay içinde aynı kadroya sahip olmalarına rağmen %40 daha fazla müşteriyle ilgileniyorlardı.",
      a2p3: "Mantık basit: \"WhatsApp'ta yeni bir talep geldiğinde, iletişim bilgilerini kaydedin, hoş geldiniz mesajı gönderin ve satış ekibini uyarın.\" Biz bu mantığı kurar, özel uygulamalarınızı bağlar, her şey mükemmel çalışana kadar test ederiz ve sonra gece gündüz, kimse yönetmeden çalışmaya devam eder.",
      a2p4b: "Sonuç sadece kazanılan zaman değil.",
      a2p4r: "Daha az hata, daha hızlı takip ve gerçekten işi ileriye taşıyan işe odaklanan bir ekip.",
      a3tag: "Yapay Zeka",
      a3date: "Temmuz 2026",
      a3title: "Bir Yapay Zeka Asistanı İşiniz İçin Gerçekte Ne Yapabilir",
      a3intro: "Muhtemelen bir web sitesinde genel bir sohbet botunu gördünüz — müşteri hizmetlerini aramadan önce yalnızca beş soruya cevap verebilen türden. Bizim inşa ettiğimiz tamamen farklı.",
      a3p1: "Genel bir sohbet botu bir senaryoyu takip eder. Anahtar kelimeleri önceden yazılmış cevaplarla eşleştirir ve biri senaryo dışı bir şey sorduğu anda çöker. Bir yapay zeka asistanı ise dili bir insanın anladığı şekilde anlar. Aynı soruyu on farklı şekilde sorabilirsiniz ve hepsini ele alır.",
      a3p2: "Yapay zeka asistanlarımızı özellikle etkili kılan şey, özellikle işiniz üzerinde eğitilmiş olmalarıdır. Ürün kataloğunuzu, fiyatlandırmanızı, politikalarınızı, en yaygın müşteri sorularınızı besliyoruz. Sonuç, işinizi içten dışa bilerek cevap veren bir asistan — çünkü biliyor.",
      a3p3: "Amman'daki bir lojistik şirketi için, 7/24 Arapça ve İngilizce olarak müşteri sorularının %92'sini ele alan bir asistan inşa ettik. Destek ekipleri artık yalnızca gerçekten insan gerektiren karmaşık vakalara — gelen mesajların yaklaşık %8'ine — odaklanıyor. Diğerleri saniyeler içinde doğru ve yardımcı bir cevap alıyor, Cuma sabahı saat 3'te bile.",
      a3p4: "Bu asistanlar WhatsApp'ta, web sitenizde veya her ikisinde çalışır. Soru yanıtlayabilir, talep alabilir, randevu ayarlayabilir ve durum gerektirdiğinde konuşmaları bir insana devredebilir. Düzenli olarak müşterilerle ilgilenen herhangi bir işletme için yapabileceğiniz en yüksek getirili yatırımlardan biridir."
    },
    cta: {
      eyebrow: "Bizimle Çalışın"
    }
  },
  about_meta: {
    title: "Levanta Hakkında — Orta Doğu İçin Özel Yazılım ve Yapay Zeka",
    description: "İstanbul, Amman ve Körfez genelinde faaliyet gösteren yazılım ve yapay zeka ajansı Levanta hakkında bilgi edinin."
  },
  terms_meta: {
    title: "Kullanım Koşulları — Levanta",
    description: "Levanta'nın dijital hizmetlerinin, platformlarının ve web sitesinin kullanımını düzenleyen Kullanım Koşulları."
  },
  privacy_meta: {
    title: "Gizlilik Politikası — Levanta",
    description: "Levanta Gizlilik Politikası — Kişisel verilerinizin KVKK, GDPR ve Suudi PDPL uyarınca nasıl toplandığı, kullanıldığı ve korunduğu."
  },
  terms: {
    back: "← Ana Sayfaya Dön",
    title: "Kullanım Koşulları",
    meta: "Son güncelleme: 14 Eylül 2026 · Yürürlük tarihi: 14 Eylül 2026",
    intro1: "levanta-io.com adresinde bulunan web sitesini kullanmadan veya Levanta'nın profesyonel hizmetlerinden yararlanmadan önce lütfen bu Kullanım Koşullarını (\"Koşullar\") dikkatlice okuyunuz. Bu Koşullar, tarafınız ile Levanta Digital Infrastructure Ltd. (\"Levanta\", \"biz\") arasında yasal olarak bağlayıcı bir sözleşme teşkil eder.",
    intro2: "Bu web sitesine erişerek veya Levanta ile bir hizmet ilişkisine girerek, bu Koşulları okuduğunuzu, anladığınızı ve bunlara bağlı kalmayı kabul ettiğinizi onaylamış olursunuz. Kabul etmiyorsanız, bu web sitesini veya hizmetlerimizi kullanmamalısınız.",
    s1_title: "1. Levanta Hakkında",
    s1_p1: "Levanta; web ve platform geliştirme, CRM entegrasyonu, iş akışı otomasyonu ve sınır ötesi dijital ticaret danışmanlığı dahil hizmetler sunan bir dijital altyapı ajansıdır. Başlıca Türkiye, Ürdün, Birleşik Arap Emirlikleri ve Suudi Arabistan genelinde faaliyet gösteriyoruz.",
    s1_p2: "Bu Koşullarla ilgili her türlü sorunuz için lütfen bizimle iletişime geçin: <a href=\"mailto:legal@levanta-io.com\">legal@levanta-io.com</a>.",
    s2_title: "2. Hizmetlerin Kapsamı",
    s2_p1: "Levanta ile müşteri arasındaki tüm profesyonel çalışmalar, taraflar arasında akdedilen ayrı bir yazılı sözleşmeye (\"İş Tanımı\" veya \"Hizmet Sözleşmesi\") tabidir. Bu Koşullar, web sitesinin kullanımını ve ayrı bir sözleşmenin bulunmadığı durumlarda her türlü ön görüşmeyi düzenler.",
    s2_p2: "Levanta, gerekçe gösterme yükümlülüğü olmaksızın, tamamen kendi takdirine bağlı olarak herhangi bir projeyi reddetme hakkını saklı tutar.",
    s3_title: "3. Fikri Mülkiyet",
    s3_p1: "Bu web sitesindeki tüm içerik — metinler, görseller, logolar, tasarım, kod ve görsel varlıklar dahil ancak bunlarla sınırlı olmamak üzere — Levanta'nın veya lisans verenlerinin münhasır mülkiyetindedir ve telif hakkı ve fikri mülkiyet yasaları kapsamında korunmaktadır.",
    s3_p2: "Levanta'nın önceden yazılı izni olmaksızın sitedeki hiçbir içeriği çoğaltamaz, dağıtamaz, değiştiremez veya türev çalışmalar oluşturamazsınız.",
    s3_p3: "Müşteri teslimatlarına ilişkin fikri mülkiyet hakları, ilgili Hizmet Sözleşmesinin şartlarına tabidir. Açık bir devir maddesi bulunmadıkça Levanta, geliştirilen tüm varlıkların, kodların ve sistemlerin mülkiyetini saklı tutar.",
    s4_title: "4. Müşteri Yükümlülükleri",
    s4_intro: "Levanta'dan hizmet alan müşteriler şunları kabul eder:",
    s4_li1: "Levanta'nın yükümlülüklerini yerine getirmesi için gerekli olan doğru, eksiksiz ve zamanında bilgi sağlamak;",
    s4_li2: "Teslimatları yazılı olarak kararlaştırılan süreler içerisinde incelemek ve onaylamak;",
    s4_li3: "Teslimatları yasa dışı veya yürürlükteki mevzuata aykırı amaçlarla kullanmamak;",
    s4_li4: "Projelerde kullanılmak üzere Levanta'ya sağlanan materyallerin üçüncü taraf haklarını ihlal etmediğini güvence altına almak.",
    s5_title: "5. Ödeme Koşulları",
    s5_intro: "Tüm ücretler ilgili Hizmet Sözleşmesinde belirtilir. Aksi kararlaştırılmadıkça:",
    s5_li1: "Faturalar, fatura tarihinden itibaren <strong>14 takvim günü</strong> içinde ödenecektir;",
    s5_li2: "Geciken ödemelere aylık <strong>%1.5 oranında</strong> (veya yasanın izin verdiği azami oranda) gecikme faizi uygulanır;",
    s5_li3: "Levanta, faturası 21 günden fazla ödenmemiş projelerdeki aktif çalışmaları gecikme sorumluluğu olmaksızın askıya alma hakkını saklı tutar;",
    s5_li4: "Tüm ücretlere KDV veya geçerli vergiler dahil değildir ve yasal oranda eklenecektir.",
    s6_title: "6. Sorumluluk Sınırı",
    s6_p1: "Yürürlükteki mevzuatın izin verdiği azami ölçüde, Levanta'nın toplam sorumluluğu, müşterinin son <strong>altı (6) ay</strong> içinde ödediği toplam ücreti aşamaz.",
    s6_p2: "Levanta hiçbir durumda dolaylı, arızi veya cezai zararlardan (gelir kaybı, kâr kaybı veya veri kaybı dahil) sorumlu tutulamaz.",
    s7_title: "7. Gizlilik",
    s7_p1: "Levanta, müşteri bilgilerini kesinlikle gizli tutar. Yasal bir zorunluluk olmadıkça bilgileriniz üçüncü taraflarla paylaşılmaz.",
    s7_p2: "Bu gizlilik yükümlülüğü sözleşmenin feshinden sonra üç (3) yıl boyunca devam eder.",
    s8_title: "8. Garantiler ve Feragatler",
    s8_p1: "Bu web sitesi \"olduğu gibi\" esasıyla sunulmaktadır. Levanta, web sitesinin kesintisiz veya hatasız çalışacağını garanti etmez.",
    s8_p2: "Levanta, bu web sitesinin kesintisiz, hatasız veya virüslerden arınmış olacağını garanti etmez.",
    s9_title: "9. Üçüncü Taraf Bağlantıları",
    s9_p1: "Sitemizdeki harici bağlantılar yalnızca bilgilendirme amaçlıdır ve bu siteler üzerindeki sorumluluk kullanıcıya aittir.",
    s10_title: "10. Sözleşmenin Feshi",
    s10_p1: "Taraflar en az <strong>30 takvim günü</strong> önceden yazılı bildirimde bulunarak sözleşmeyi feshedebilir.",
    s10_p2: "Fesih durumunda, tamamlanan çalışmaların bedeli ödenir ve Levanta tamamlanan işleri teslim eder.",
    s11_title: "11. Veri Koruma",
    s11_p1: "Levanta, kişisel verileri <a href=\"privacy.html\">Gizlilik Politikası</a>'na ve başta KVKK (6698 Sayılı Kanun) ve GDPR olmak üzere yürürlükteki mevzuata uygun olarak işler.",
    s12_title: "12. Uygulanacak Hukuk ve Yetki",
    s12_p1: "Bu Koşullar <strong>Türkiye Cumhuriyeti</strong> kanunlarına tabidir.",
    s12_p2: "Uyuşmazlıklarda İstanbul Mahkemeleri ve İcra Daireleri münhasıran yetkilidir.",
    s13_title: "13. Değişiklikler",
    s13_p1: "Levanta bu Koşulları dilediği zaman güncelleyebilir. Değişiklikler bu sayfadaki \"Son güncelleme\" tarihi güncellenerek duyurulur.",
    s14_title: "14. Bütünlük",
    s14_p1: "Bu Koşullar, Hizmet Sözleşmesi ve Gizlilik Politikası ile birlikte taraflar arasındaki anlaşmanın tamamını oluşturur.",
    s15_title: "15. İletişim",
    s15_intro: "Kullanım Koşulları ile ilgili sorularınız için:",
    s15_email: "<strong>E-posta:</strong> <a href=\"mailto:legal@levanta-io.com\">legal@levanta-io.com</a>",
    s15_web: "<strong>Web:</strong> <a href=\"index.html#contact\">levanta-io.com</a>",
    s15_markets: "<strong>Faaliyet Bölgeleri:</strong> İstanbul, Amman, Körfez"
  },
  privacy: {
    back: "← Ana Sayfaya Dön",
    title: "Gizlilik Politikası",
    meta: "Son güncelleme: 14 Eylül 2026 · Yürürlük tarihi: 14 Eylül 2026",
    intro1: "Bu Gizlilik Politikası, Levanta Digital Infrastructure Ltd.'nin (\"Levanta\", \"biz\") <a href=\"https://levanta-io.com\">levanta-io.com</a> web sitesini ziyaret ettiğinizde veya hizmetlerimizi kullandığınızda kişisel verilerinizi nasıl topladığını, işlediğini ve koruduğunu açıklar.",
    intro2: "Verilerinizin gizliliğini korumaya ve şeffaf bir şekilde işlemeye kararlıyız. Bu politika <strong>6698 Sayılı Kişisel Verilerin Korunması Kanunu (KVKK)</strong>, <strong>AB Genel Veri Koruma Tüzüğü (GDPR)</strong> ve <strong>Suudi Kişisel Verileri Koruma Kanunu (PDPL)</strong> ile tam uyumludur.",
    s1_title: "1. Veri Sorumlusu",
    s1_p1: "Levanta Digital Infrastructure Ltd., bu web sitesi ve profesyonel hizmetlerimiz kapsamında işlenen kişisel veriler bakımından veri sorumlusudur.",
    s1_email: "<strong>E-posta:</strong> <a href=\"mailto:privacy@levanta-io.com\">privacy@levanta-io.com</a>",
    s1_markets: "<strong>Faaliyet Bölgeleri:</strong> İstanbul (Türkiye) · Amman (Ürdün) · Körfez (BAE, Suudi Arabistan)",
    s2_title: "2. Toplanan Kişisel Veriler",
    s2_intro: "Aşağıdaki kişisel veri kategorilerini toplamaktayız:",
    s2_li1: "<strong>İletişim bilgileri:</strong> Ad, e-posta adresi ve iletişim formunda gönüllü olarak sağladığınız bilgiler.",
    s2_li2: "<strong>Teknik veriler:</strong> IP adresi, tarayıcı türü, işletim sistemi, ziyaret edilen sayfalar ve oturum süresi.",
    s2_li3: "<strong>Çerez verileri:</strong> Oturum belirteçleri ve dil tercihleri (Bkz. Bölüm 7).",
    s2_li4: "<strong>Ticari bilgiler:</strong> Şirket adı, proje gereksinimleri ve ticari süreçte paylaşılan ayrıntılar.",
    s2_p2: "Özel nitelikli kişisel veriler (sağlık verileri, ırk, etnik köken vb.) kesinlikle toplanmamaktadır.",
    s3_title: "3. Kişisel Verilerin İşlenme Amaçları",
    s3_intro: "Kişisel verileriniz aşağıdaki amaçlarla ve hukuki sebeplerle işlenmektedir:",
    s3_li1: "<strong>Taleplerin ve tekliflerin yanıtlanması</strong> — <em>Hukuki sebep: Meşru menfaat (GDPR Md. 6(1)(f)) ve açık rıza (PDPL).</em>",
    s3_li2: "<strong>Sözleşmenin ifası veya sözleşme öncesi adımlar</strong> — <em>Hukuki sebep: Sözleşme (GDPR Md. 6(1)(b)).</em>",
    s3_li3: "<strong>Web sitesinin yönetimi ve iyileştirilmesi</strong> — <em>Hukuki sebep: Güvenlik ve performans için meşru menfaat.</em>",
    s3_li4: "<strong>Yasal yükümlülüklerin yerine getirilmesi</strong> — <em>Hukuki sebep: Vergi ve muhasebe mevzuatına uyum.</em>",
    s3_p2: "Kişisel verileriniz otomatik karar alma veya profil çıkarma amacıyla kullanılmaz.",
    s4_title: "4. Veri Saklama Süreleri",
    s4_li1: "<strong>İletişim talepleri:</strong> Ticari bir ilişki başlamadıkça son iletişimden itibaren <strong>24 aya kadar</strong> saklanır.",
    s4_li2: "<strong>Müşteri sözleşme verileri:</strong> İlgili mevzuat gereği sözleşme bitiminden itibaren <strong>5 yıl</strong> saklanır.",
    s4_li3: "<strong>Sunucu logları:</strong> Azami <strong>90 gün</strong> saklanır, ardından silinir veya anonim hale getirilir.",
    s4_li4: "<strong>Çerezler:</strong> Çerez türüne göre değişir (Bkz. Bölüm 7).",
    s4_p2: "Süre sonunda veriler güvenli bir şekilde silinir veya anonimleştirilir.",
    s5_title: "5. Kişisel Verilerin Aktarılması",
    s5_intro: "Levanta kişisel verilerinizi satmaz veya kiralamaz. Verileriniz yalnızca şu taraflarla paylaşılabilir:",
    s5_li1: "<strong>Hizmet sağlayıcılar:</strong> E-posta ve altyapı hizmeti sunan, veri işleme sözleşmesiyle bağlı tedarikçiler.",
    s5_li2: "<strong>Yasal merciler:</strong> Yürürlükteki mevzuat veya mahkeme kararı gerektirdiğinde yetkili kurumlara.",
    s5_p2: "Yurt dışına veri aktarımı gerektiğinde standart sözleşme maddeleri (SCC) gibi yasal koruma mekanizmaları uygulanır.",
    s6_title: "6. Uluslararası Veri Transferleri",
    s6_p1: "Levanta; Türkiye, Ürdün ve Körfez bölgesinde faaliyet göstermektedir. Verileriniz bu ülkelerdeki güvenli sunucularda işlenebilir.",
    s7_title: "7. Çerezler",
    s7_p1: "Sitemizde yalnızca web sitesinin çalışması için kesinlikle gerekli olan <strong>temel çerezler</strong> kullanılmaktadır.",
    s7_p2: "Kullanıcı profili oluşturan veya reklam ağlarıyla paylaşılan reklam çerezleri kullanılmaz.",
    s7_p3: "Tarayıcı ayarlarınızdan çerezleri dilediğiniz zaman reddedebilirsiniz.",
    s8_title: "8. Haklarınız (KVKK Madde 11 & GDPR)",
    s8_intro: "İlgili kişi olarak aşağıdaki haklara sahipsiniz:",
    s8_li1: "<strong>Erişim hakkı:</strong> Kişisel verilerinizin işlenip işlenmediğini öğrenme ve bilgi talep etme;",
    s8_li2: "<strong>Düzeltme hakkı:</strong> Eksik veya yanlış işlenen verilerin düzeltilmesini isteme;",
    s8_li3: "<strong>Silme hakkı:</strong> Verilerin silinmesini veya yok edilmesini isteme (\"unutulma hakkı\");",
    s8_li4: "<strong>İşlemenin kısıtlanması:</strong> İşlemenin sınırlandırılmasını talep etme;",
    s8_li5: "<strong>Veri taşınabilirliği:</strong> Verilerin yapılandırılmış formatta iletilmesini talep etme;",
    s8_li6: "<strong>İtiraz hakkı:</strong> Meşru menfaate dayalı işlemeye itiraz etme;",
    s8_li7: "<strong>Rızayı geri alma:</strong> Verilen rızayı dilediğiniz zaman geri alma.",
    s8_p2: "Haklarınızı kullanmak için lütfen <a href=\"mailto:privacy@levanta-io.com\">privacy@levanta-io.com</a> adresine yazınız. Başvurunuz <strong>30 gün</strong> içinde yanıtlanacaktır.",
    s8_p3: "Verilerinizin hukuka aykırı işlendiğini düşünüyorsanız Kişisel Verileri Koruma Kurumu'na (KVKK) şikayette bulunma hakkınız saklıdır.",
    s9_title: "9. Veri Güvenliği",
    s9_p1: "Levanta, verilerinizi yetkisiz erişim ve kayıplara karşı korumak için HTTPS/TLS şifreleme ve gelişmiş erişim kontrolleri uygulamaktadır.",
    s9_p2: "Veri güvenliği azami özenle sağlansa da, internet üzerinden hiçbir iletim yönteminin %100 güvenli olduğu garanti edilemez.",
    s10_title: "10. Çocukların Gizliliği",
    s10_p1: "Hizmetlerimiz yalnızca profesyonel iş dünyasına yöneliktir ve 18 yaş altı kişilerden bilerek veri toplanmaz.",
    s11_title: "11. Üçüncü Taraf Bağlantıları",
    s11_p1: "Sitemiz harici sitelere bağlantılar içerebilir. Bu sitelerin gizlilik politikalarını incelemenizi öneririz.",
    s12_title: "12. Politika Değişiklikleri",
    s12_p1: "Gizlilik politikamız periyodik olarak güncellenebilir. Önemli değişiklikler bu sayfada yayımlanır.",
    s13_title: "13. İletişim",
    s13_intro: "Gizlilik Politikamız ile ilgili tüm sorularınız için:",
    s13_email: "<strong>E-posta:</strong> <a href=\"mailto:privacy@levanta-io.com\">privacy@levanta-io.com</a>",
    s13_time: "<strong>Yanıt süresi:</strong> En geç 30 takvim günü içinde",
    s13_markets: "<strong>Faaliyet Bölgeleri:</strong> İstanbul · Amman · Körfez"
  },
  services_page: {
    hero: {
      eyebrow: "Mühendislik Yetenekleri ve Hizmetler",
      title: "Ölçeklenebilirlik, hız ve %100 kod mülkiyeti için geliştirilmiş sistemler.",
      subtitle: "Yüksek performanslı web platformları ve yerel mobil uygulamalardan otonom iş akışı otomasyonuna ve WhatsApp yapay zeka ajanlarına kadar. Tüm çözümler sıfır aylık platform kirasıyla işletmenize özel geliştirilir.",
      cta_discuss: "Bir Mühendisle Görüşün",
      cta_calc: "Zaman Çizelgesi ve Kapsam Hesapla"
    },
    nav_pills: {
      web: "Web Platformları",
      mobile: "Mobil Uygulamalar",
      automation: "İş Otomasyonu",
      ai: "Yapay Zeka ve WhatsApp",
      process: "Çalışma Süreci",
      models: "İş Birliği Modelleri",
      faq: "SSS"
    },
    s1_web: {
      num: "01",
      badge: "Dijital Mimari & Web",
      title: "Özel Web Platformları & Müşteri Portalları",
      lead: "Maksimum hız, kurumsal dayanıklılık ve üçüncü taraf bağımlılığı olmaksızın sıfırdan tasarlanan yüksek performanslı web uygulamaları ve e-ticaret altyapıları.",
      problem_title: "Hazır Platformların Yarattığı Sorunlar",
      problem_desc: "Shopify ve WordPress gibi hazır sistemler, artan aylık komisyonlar, yavaş yüklenen eklentiler ve büyümeyi engelleyen katı kısıtlamalarla bütçenizi tüketir.",
      solution_title: "Mühendislik Yaklaşımımız",
      solution_desc: "Modern headless mimariler, ultra hızlı uç sunucu (Edge) yönlendirmesi ve bağımsız veri tabanları kullanıyoruz. Her özellik işletmenizin akışına özel üretilir, aylık lisans kirası ödemezsiniz.",
      deliverables_title: "Teslim Edilenler",
      d1: "Özel B2B ve B2C Web Uygulamaları",
      d2: "Güvenli Müşteri ve İş Ortağı Portalları",
      d3: "Headless Yüksek Hızlı E-Ticaret Altyapıları",
      d4: "Operasyonel Yönetim Panelleri ve Dahili ERP Araçları",
      d5: "%100 Git Kaynak Kodu ve Fikri Mülkiyet Devri",
      tech_title: "Temel Teknolojiler",
      metrics_title: "Performans Hedefleri",
      m1_val: "< 0.8 sn",
      m1_lbl: "Küresel Sayfa Yüklenme Hızı",
      m2_val: "%0",
      m2_lbl: "Platform Komisyon Kesintisi",
      m3_val: "%100",
      m3_lbl: "Kaynak Kodu Mülkiyeti"
    },
    s2_mobile: {
      num: "02",
      badge: "Yerel & Çapraz Platform",
      title: "Yüksek Performanslı Mobil Uygulamalar",
      lead: "Yüksek kullanıcı etkileşimi, kesintisiz çalışma ve çevrimdışı kullanım için optimize edilmiş akıcı iOS ve Android uygulamaları.",
      problem_title: "Hantal Web Sarmalayıcılarının Riskleri",
      problem_desc: "Ucuz webview şablonları sıkça çöker, dokunmatik ekranda gecikme hissettirir, çevrimdışı çalışmaz ve genellikle App Store onay süreçlerinden geçemez.",
      solution_title: "Birleşik Yerel Mühendislik",
      solution_desc: "React Native ve Flutter altyapısıyla doğrudan yerel makine koduna derlenen uygulamalar geliştiriyoruz. 60 FPS akıcılık, tüm cihaz donanımlarına erişim ve tek kod tabanıyla bakım maliyetlerinde %50 tasarruf sağlarsınız.",
      deliverables_title: "Teslim Edilenler",
      d1: "iOS ve Android İçin Birleşik Mobil Uygulama",
      d2: "Çevrimdışı Çalışma (Offline-First) ve Yerel Önbellek",
      d3: "Biyometrik Giriş ve Apple/Google Pay Ödeme Entegrasyonu",
      d4: "Güvenilir Anlık Bildirim (Push Notification) Altyapısı",
      d5: "App Store ve Google Play Yayınlama ve Onay Yönetimi",
      tech_title: "Temel Teknolojiler",
      metrics_title: "Mühendislik Hedefleri",
      m1_val: "60 FPS",
      m1_lbl: "Akıcı Yerel Arayüz Hızı",
      m2_val: "%100",
      m2_lbl: "Mağaza Standartlarına Uyum",
      m3_val: "Tek Kod",
      m3_lbl: "Hem iOS Hem Android İçin"
    },
    s3_automation: {
      num: "03",
      badge: "İş Akışı Otomasyonu & n8n",
      title: "Otonom İş Akışları ve Sistem Entegrasyonu",
      lead: "CRM, WhatsApp, e-fatura, bankacılık ve depo sistemlerinizi birbirine bağlayarak manuel veri girişini sıfırlayın ve haftada 20+ saat kazanın.",
      problem_title: "Kopuk Araçların Yarattığı Zaman Kaybı",
      problem_desc: "Çalışanlar WhatsApp, e-postalar, tablolar ve muhasebe programları arasında veri kopyalamakla uğraştığında hatalar kaçınılmaz olur ve siparişler gecikir.",
      solution_title: "Özel Sunucuda Barındırılan Entegrasyon Merkezi",
      solution_desc: "Kendi özel sunucularınıza n8n ve özel webhook altyapısı kuruyoruz. Zapier veya Make gibi görev başına ücret ödemeden sınırsız otomasyon çalıştırır, verilerinizin güvenliğini tam sağlarsınız.",
      deliverables_title: "Teslim Edilenler",
      d1: "CRM ve Satış Hunisi Otomasyon Hatları",
      d2: "Anlık WhatsApp ve E-Posta Tetikleyici Sistemleri",
      d3: "Otomatik E-Fatura ve Muhasebe Entegrasyonları",
      d4: "Depo, Lojistik ve Çoklu Şube Stok Senkronizasyonu",
      d5: "Özel Sunucu Kurulumu, Yedekleme ve Sağlık İzleme",
      tech_title: "Temel Teknolojiler",
      metrics_title: "Verimlilik Hedefleri",
      m1_val: "20–40 Saat",
      m1_lbl: "Ekip Başına Haftalık Tasarruf",
      m2_val: "0 TL",
      m2_lbl: "Görev Başına Ek Maliyet",
      m3_val: "< 2 sn",
      m3_lbl: "Uçtan Uca Tetikleme Hızı"
    },
    s4_ai: {
      num: "04",
      badge: "Akıllı Ajanlar & LLM",
      title: "Kurumsal Yapay Zeka Asistanları & WhatsApp Ajanları",
      lead: "Şirketinizin belgeleri, ürünleri ve prosedürleri ile eğitilmiş; 7/24 müşteri sorularını yanıtlayan, randevu alan ve satış fırsatlarını niteleyen akıllı ajanlar.",
      problem_title: "Geleneksel Robotların Yetersizliği",
      problem_desc: "Sabit butonlu eski chatbotlar müşterileri 'Üzgünüm, anlayamadım' yanıtıyla kaçırır. İnsan destek ekipleri ise gece vardiyalarında yüksek maaş maliyetleri gerektirir.",
      solution_title: "Kurumsal Bağlam Farkında Ajan Mimarisi",
      solution_desc: "En gelişmiş Büyük Dil Modellerini (LLM) şirketinizin canlı ürün ve bilgi bankasına bağlıyoruz. Türkçe, Arapça ve İngilizceyi doğal konuşma dilinde anlayan ajanlar, sistemlerinizde gerçek işlemler gerçekleştirir.",
      deliverables_title: "Teslim Edilenler",
      d1: "Resmi WhatsApp Business Cloud API Kurulumu ve Onayı",
      d2: "Şirket Bilgilerinizle Eğitilmiş Çok Dilli Yapay Zeka Modelleri",
      d3: "Otomatik Takvim Randevusu ve Nitelikli Talep Yakalama",
      d4: "Kritik Müşterilerde Canlı Temsilciye Anında Devir",
      d5: "Kurumsal Veri Gizliliği ve Modelden Veri Sızdırmazlık Garantisi",
      tech_title: "Temel Teknolojiler",
      metrics_title: "Yapay Zeka Hedefleri",
      m1_val: "7/24/365",
      m1_lbl: "Kesintisiz Anında Yanıt",
      m2_val: "%88–94",
      m2_lbl: "İlk Mesajda Çözüm Oranı",
      m3_val: "< 3 sn",
      m3_lbl: "Ortalama Yanıt Süresi"
    },
    process: {
      eyebrow: "Teslimat Standartlarımız",
      title: "4 Adımlı Mühendislik Süreci",
      subtitle: "Gereksinimlerinizi aylar değil haftalar içinde canlı çalışan yazılımlara dönüştüren şeffaf ve çevik bir süreç.",
      step1_num: "01",
      step1_title: "Teknik Mimari ve Kapsam",
      step1_desc: "Kod yazmaya başlamadan önce veri yapılarınızı, kullanıcı akışlarınızı ve API sözleşmelerinizi netleştiren sabit kapsamlı bir teknik plan hazırlarız.",
      step2_num: "02",
      step2_title: "Haftalık Sprintler ve Canlı Demolar",
      step2_desc: "7 günlük odaklanmış adımlarla geliştiririz. Her hafta çalışan bir test bağlantısı üzerinden ilerlemeyi görür ve mühendislerimizle doğrudan iletişim kurarsınız.",
      step3_num: "03",
      step3_title: "Güvenlik Denetimi ve Uç Testleri",
      step3_desc: "Canlıya almadan önce otomatik testler, güvenlik açığı taramaları, veri tabanı indekslemeleri ve küresel hız optimizasyonları uygularız.",
      step4_num: "04",
      step4_title: "%100 Mülkiyet Devri ve Canlıya Geçiş",
      step4_desc: "Git deposu, sunucu şifreleri ve teknik dokümantasyonla birlikte tüm mülkiyeti size devreder; 30 gün boyunca ücretsiz garanti desteği sunarız."
    },
    models: {
      eyebrow: "İş Birliği Modelleri",
      title: "Şeffaf Çalışma Modelleri",
      subtitle: "İşletmenizin hedeflerine ve büyüme hızına en uygun modeli seçin.",
      m1_title: "Sabit Kapsamlı Proje",
      m1_desc: "Net teslimatları ve sınırları belirlenmiş yeni web platformları, mobil uygulamalar veya otomasyon projeleri için idealdir.",
      m1_f1: "Sabit fiyat ve bağlayıcı takvim garantisi",
      m1_f2: "2 ila 4 haftalık hızlı sprintlerle teslimat",
      m1_f3: "Canlıya geçişle birlikte %100 kaynak kod devri",
      m1_f4: "Canlı sonrası 30 gün garanti ve hata düzeltme desteği",
      m1_cta: "Sabit Proje Hakkında Bilgi Alın",
      m2_title: "Özel Mühendislik Hizmeti (Retainer)",
      m2_desc: "Sürekli özellik geliştirme, altyapı bakımı ve hızlı mühendislik kapasitesi arayan yerleşik şirketler için idealdir.",
      m2_f1: "Ürününüze ayrılmış kıdemli yazılım mühendisleri",
      m2_f2: "İki haftada bir canlıya alma ve esnek önceliklendirme",
      m2_f3: "Sürekli performans, veri tabanı ve güvenlik izleme",
      m2_f4: "Slack ve WhatsApp üzerinden doğrudan mühendis erişimi",
      m2_cta: "Mühendislik Hizmeti Hakkında Bilgi Alın"
    },
    faq: {
      eyebrow: "Hizmetler SSS",
      title: "Sıkça Sorulan Sorular",
      q1: "Özel yazılım uzun vadede işletme maliyetlerini nasıl düşürür?",
      a1: "Hazır SaaS platformları kullanıcı başına, işlem başına ücret keser ve ek ücretli eklentiler gerektirir. İş hacminiz büyüdükçe bu abonelikler katlanarak artar. Özel yazılımlarda aylık lisans ücreti yoktur, modern bulut sunucularda çok düşük maliyetlerle çalışır ve şirketinizin bilançosunda değer kazanan bir dijital varlığa dönüşür.",
      q2: "Kodların %100 bize ait olduğunu nasıl garanti ediyorsunuz?",
      a2: "Tüm fikri mülkiyet hakları sözleşmeyle şirketinize devredilir. Kodlar doğrudan sizin adınıza açılan özel Git depolarında geliştirilir, sunucu ve veri tabanı hesapları kurumunuz adına tescil edilir. Hiçbir tescilli kilit veya kısıtlama bulunmaz.",
      q3: "Web sitemizi yenilemeden önce sadece otomasyon veya yapay zekaya başlayabilir miyiz?",
      a3: "Kesinlikle. Birçok müşterimiz ilk olarak en çok vakit kaybettiren süreçleri (WhatsApp taleplerini CRM'e bağlamak veya e-fatura otomasyonu) çözerek anında verimlilik sağlar, ardından ihtiyaçları büyüdükçe özel web veya mobil sistemlerini geliştirir.",
      q4: "Bir projenin tamamlanması ne kadar sürer?",
      a4: "Bağımsız iş akışı otomasyonları ve WhatsApp yapay zeka asistanları genellikle 1-2 hafta içinde canlıya alınır. Kapsamlı özel web platformları ve mobil uygulamalar ise planlamadan lansmana genellikle 3-5 hafta sürer."
    },
    cta_banner: {
      title: "Şirketinizin gerçekten sahibi olacağı bir yazılım geliştirmeye hazır mısınız?",
      desc: "Bugün doğrudan bir kıdemli mühendisle görüşün. 24 saat içinde mimari plan, net takvim ve şeffaf yatırım kapsamınızı alın.",
      btn_contact: "Bir Mühendisle Görüşün",
      btn_whatsapp: "WhatsApp'tan Doğrudan Yazın"
    }
  }
};
