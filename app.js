(() => {
  'use strict';

  const STORAGE_LANG = 'rene_event_lang_v1';
  const STORAGE_CONSENT = 'rene_event_consent_v1';
  let targetEmail = 'info@reneevent.com';
  let targetWaDisplay = '+90 506 954 88 19';
  let targetWaDigits = '905069548819';
  let ga4MeasurementId = '';
  let web3formsKey = 'aa1b9526-b807-4c88-9f91-2bca801c95fe';

  const I18N = {
    tr: {
      pageTitle: 'RENE EVENT: Etkinlik, Yaratıcı Hizmetler ve Kurumsal Çözümler',
      pageDesc: 'RENE EVENT, kurumların toplantı, etkinlik, lojistik, tasarım, matbaa, promosyon, kırtasiye ve kurumsal tedarik ihtiyaçlarını tek noktadan karşılayan ana yüklenici iş ortağıdır.',
      skip: 'İçeriğe geç',
      'nav.home': 'Ana Sayfa',
      'nav.about': 'Hakkımızda',
      'nav.services': 'Hizmetlerimiz',
      'nav.quote': 'Teklif Al',
      'nav.contact': 'İletişim',
      'nav.menu': 'Menü',
      'hero.title': 'Tek iş ortağı. Bütünleşik çözümler.',
      'hero.lead': 'Etkinlik, tasarım, baskı, promosyon ve kurumsal tedarik tek noktada.',
      'hero.ctaPrimary': 'Teklif Al',
      'hero.ctaSecondary': 'Hizmetlerimiz',
      'hero.caption': 'Etkinlik, yaratıcı hizmetler ve kurumsal çözümler.',
      'about.heading': 'Kurumsal süreçlerde tek ana yüklenici.',
      'about.body': 'Rene Event; uluslararası kuruluşlar, kamu kurumları, belediyeler, üniversiteler ve özel şirketler için organizasyon, tasarım, baskı ve tedariki tek sözleşmede yönetir.',
      'about.f1.title': 'Teklif ve sözleşme',
      'about.f1.desc': 'Tek muhatapla doğrudan sözleşme ve bütçe yönetimi.',
      'about.f2.title': 'Koordinasyon',
      'about.f2.desc': 'Otel, ulaşım, baskı ve sahne ekiplerinin tek planı.',
      'about.f3.title': 'Kalite kontrol',
      'about.f3.desc': 'Şartnameye uygun üretim ve saha denetimi.',
      'about.f4.title': 'Teslimat',
      'about.f4.desc': 'Zamanında kurulum, baskı ve kurumsal teslim.',
      'about.caption': 'Tasarım, baskı ve üretim süreçleri lisanslı iş ortaklarıyla yürütülür.',
      'services.heading': 'Sekiz temel hizmet alanı.',
      'services.lead': 'Toplantı organizasyonundan kurumsal tedarike tüm ihtiyaçlar tek listede.',
      'services.selectBtn': 'Teklif seç',
      'srv.01.title': 'Toplantı ve konferans',
      'srv.01.desc': 'Ulusal ve uluslararası kongreler, seminerler, çalıştaylar ve yönetim toplantıları.',
      'srv.02.title': 'Etkinlik organizasyonu',
      'srv.02.desc': 'Kurumsal açılışlar, lansmanlar, fuar ve sergiler, ödül törenleri ve gala yemekleri.',
      'srv.03.title': 'Konaklama ve lojistik koordinasyonu',
      'srv.03.desc': 'Otel, salon, bilet, transfer, araç kiralama ve catering koordinasyonu.',
      'srv.04.title': 'Grafik ve görsel tasarım',
      'srv.04.desc': 'Kurumsal kimlik, katalog, broşür, rapor, afiş, sunum, ambalaj ve etkinlik görsel kimliği.',
      'srv.05.title': 'Matbaa ve baskı',
      'srv.05.desc': 'Kitap, katalog, kartvizit, roll-up, bayrak, branda ve tekstil baskısı.',
      'srv.06.title': 'Promosyon ürünleri',
      'srv.06.desc': 'Logolu tekstil, bez çanta, ajanda, kalem, termos, plaket ve kurumsal konferans kitleri.',
      'srv.07.title': 'Kırtasiye',
      'srv.07.desc': 'Kurumsal ofis kırtasiyesi, sarf malzemeleri, eğitim materyalleri ve toplantı setleri.',
      'srv.08.title': 'Kurumsal tedarik',
      'srv.08.desc': 'Bilgisayar ve elektronik ekipman, ofis mobilyası, iş kıyafetleri ve proje bazlı malzeme tedariki.',
      'showcase.heading': 'Sahne, baskı ve görünürlük.',
      'showcase.lead': 'Konferans salonlarından baskı atölyelerine tüm uygulama sahada yönetilir.',
      'showcase.cap1': 'Ses, ışık, LED ekran, sahne ve simultane altyapı.',
      'showcase.cap2': 'Etkinlik fotoğrafçılığı, kurumsal film, baskı ve promosyon teslimi.',
      'quote.heading': 'Kurumsal teklif talep formu.',
      'quote.lead': 'Seçtiğiniz hizmet alanı için talebinizi iletin, teklifinizi hazırlayalım.',
      'quote.specServiceLabel': 'Seçili hizmet',
      'quote.specEmailLabel': 'Teklif adresi',
      'quote.specWaLabel': 'WhatsApp hattı',
      'form.companyLabel': 'Kurum veya şirket adı (zorunlu)',
      'form.contactLabel': 'Yetkili adı soyadı (zorunlu)',
      'form.emailLabel': 'Kurumsal e-posta (zorunlu)',
      'form.phoneLabel': 'Telefon veya WhatsApp',
      'form.serviceLabel': 'Hizmet alanı',
      'form.serviceMulti': 'Birden fazla hizmet',
      'form.scopeLabel': 'Tahmini tarih veya katılımcı',
      'form.notesLabel': 'Proje ve talep detayı',
      'form.kvkkLabel': '6698 sayılı KVKK kapsamında verilerimin teklif için işlenmesini onaylıyorum (zorunlu).',
      'form.kvkkLink': 'KVKK Aydınlatma Metni',
      'form.submit': 'Teklif Talebi Oluştur',
      'form.directWa': 'WhatsApp ile yaz',
      'form.sendEmailDraft': 'info@reneevent.com adresine gönder',
      'form.sendWaDraft': 'WhatsApp (+90 506 954 88 19) ile gönder',
      'contact.heading': 'Teklif ve koordinasyon.',
      'contact.lead': 'Etkinlik, ihale, baskı ve kurumsal tedarik projeleriniz için doğrudan ulaşın.',
      'contact.emailLabel': 'Kurumsal e-posta',
      'contact.waLabel': 'WhatsApp iletişim',
      'contact.scopeLabel': 'Kapsam',
      'contact.scopeValue': 'Ulusal ve uluslararası kurumsal projeler',
      'contact.kvkkLabel': 'Veri güvenliği ve KVKK',
      'contact.kvkkAction': 'KVKK Aydınlatma Metni',
      'footer.kvkk': 'KVKK ve Çerez Politikası',
      'footer.positioning': 'Rene Event, Tek İş Ortağı, Bütünleşik Çözümler.',
      'kvkk.title': 'KVKK Aydınlatma Metni ve Çerez Politikası',
      'kvkk.fallback': '6698 sayılı KVKK uyarınca form verileri yalnızca teklif hazırlama amacıyla işlenir.',
      'kvkk.analyticsToggle': 'İstatistik ve ölçüm çerezlerine izin ver',
      'kvkk.save': 'Tercihi Kaydet',
      'dialog.close': 'Kapat'
    },
    en: {
      pageTitle: 'RENE EVENT: Events, Creative Services and Corporate Solutions',
      pageDesc: 'RENE EVENT is a single-point prime contractor delivering meetings, events, logistics, design, print, promotional goods, stationery, and corporate supply.',
      skip: 'Skip to content',
      'nav.home': 'Home',
      'nav.about': 'About',
      'nav.services': 'Services',
      'nav.quote': 'Get a Quote',
      'nav.contact': 'Contact',
      'nav.menu': 'Menu',
      'hero.title': 'One partner. Complete solutions.',
      'hero.lead': 'Events, design, print, promotional items, and corporate supply in one place.',
      'hero.ctaPrimary': 'Get a Quote',
      'hero.ctaSecondary': 'Services',
      'hero.caption': 'Events, creative services and corporate solutions.',
      'about.heading': 'Single prime contractor for institutional delivery.',
      'about.body': 'RENE EVENT manages event organization, creative design, printing, and institutional procurement under a single agreement with vetted, licensed partners for UN agencies, NGOs, public institutions, municipalities, universities, and private companies.',
      'about.f1.title': 'Proposals and contracting',
      'about.f1.desc': 'Single-point contracting and consolidated budget control.',
      'about.f2.title': 'Coordination',
      'about.f2.desc': 'Unified schedule across venues, travel, print, and crews.',
      'about.f3.title': 'Quality assurance',
      'about.f3.desc': 'Specification-compliant production and on-site inspection.',
      'about.f4.title': 'Delivery',
      'about.f4.desc': 'On-time installation, print fulfillment, and handover.',
      'about.caption': 'Design, print and production run through licensed partners.',
      'services.heading': 'Eight core service areas.',
      'services.lead': 'From conference management to institutional supply in one structured list.',
      'services.selectBtn': 'Select for quote',
      'srv.01.title': 'Meetings and conferences',
      'srv.01.desc': 'National and international congresses, seminars, workshops, panels, and executive meetings.',
      'srv.02.title': 'Event organization',
      'srv.02.desc': 'Corporate openings, product launches, trade fairs, exhibitions, award ceremonies, and gala dinners.',
      'srv.03.title': 'Accommodation and logistics coordination',
      'srv.03.desc': 'Hotels, conference halls, ticketing, transfers, car rental, and catering via licensed partners.',
      'srv.04.title': 'Graphic and visual design',
      'srv.04.desc': 'Brand identity, catalogues, brochures, reports, posters, decks, packaging, and event identity.',
      'srv.05.title': 'Offset and digital printing',
      'srv.05.desc': 'Books, magazines, catalogues, stationery, roll-ups, flags, banners, signage, and textile printing.',
      'srv.06.title': 'Promotional products',
      'srv.06.desc': 'Branded apparel, tote bags, planners, pens, thermoses, plaques, and conference kits.',
      'srv.07.title': 'Stationery',
      'srv.07.desc': 'Corporate office stationery, consumables, training materials, and meeting supplies.',
      'srv.08.title': 'Corporate supply',
      'srv.08.desc': 'Computers and electronics, office furniture, workwear, and project-based equipment procurement.',
      'showcase.heading': 'Stage, print and visibility.',
      'showcase.lead': 'From conference halls to print workshops, execution runs on site.',
      'showcase.cap1': 'Audio, lighting, LED screens, staging, and simultaneous interpretation.',
      'showcase.cap2': 'Event photography, corporate films, print, and promotional delivery.',
      'quote.heading': 'Corporate quote request form.',
      'quote.lead': 'Submit your requirements for your selected service and we will prepare a proposal.',
      'quote.specServiceLabel': 'Selected service',
      'quote.specEmailLabel': 'Proposal email',
      'quote.specWaLabel': 'WhatsApp line',
      'form.companyLabel': 'Organization or company name (required)',
      'form.contactLabel': 'Authorized contact person (required)',
      'form.emailLabel': 'Corporate email (required)',
      'form.phoneLabel': 'Phone or WhatsApp',
      'form.serviceLabel': 'Service area',
      'form.serviceMulti': 'Multiple services',
      'form.scopeLabel': 'Estimated date or headcount',
      'form.notesLabel': 'Project and request details',
      'form.kvkkLabel': 'I consent to the processing of my personal data for preparing a corporate quote under Turkish Law No. 6698 (KVKK) (required).',
      'form.kvkkLink': 'KVKK Privacy Notice',
      'form.submit': 'Create Quote Request',
      'form.directWa': 'Message on WhatsApp',
      'form.sendEmailDraft': 'Send to info@reneevent.com',
      'form.sendWaDraft': 'Send via WhatsApp (+90 506 954 88 19)',
      'contact.heading': 'Tenders and project desk.',
      'contact.lead': 'Reach our coordination desk for events, tenders, print, and institutional supply.',
      'contact.emailLabel': 'Corporate email',
      'contact.waLabel': 'WhatsApp contact',
      'contact.scopeLabel': 'Coverage',
      'contact.scopeValue': 'National and international corporate event and supply projects',
      'contact.kvkkLabel': 'Data privacy and KVKK',
      'contact.kvkkAction': 'KVKK Privacy Notice',
      'footer.kvkk': 'KVKK and Cookie Policy',
      'footer.positioning': 'Rene Event, One Partner. Complete Solutions.',
      'kvkk.title': 'KVKK Privacy Notice and Cookie Policy',
      'kvkk.fallback': 'Under Turkish Law No. 6698 (KVKK), personal data submitted through the quote form is processed solely for preparing corporate proposals and project coordination.',
      'kvkk.analyticsToggle': 'Allow analytics and measurement cookies',
      'kvkk.save': 'Save Preference',
      'dialog.close': 'Close'
    }
  };

  const KVKK_SECTIONS = {
    tr: [
      {
        h: '1. Veri Sorumlusu',
        p: '6698 sayılı Kişisel Verilerin Korunması Kanunu ("KVKK") uyarınca kişisel verileriniz, veri sorumlusu sıfatıyla RENE EVENT tarafından aşağıda açıklanan kapsamda işlenmektedir. İletişim kanalları: info@reneevent.com ve +90 506 954 88 19.'
      },
      {
        h: '2. İşlenen Kişisel Veri Kategorileri',
        ul: [
          'Kimlik ve yetkili bilgileri: ad, soyad.',
          'İletişim bilgileri: kurumsal e-posta adresi, telefon veya WhatsApp numarası.',
          'Kurumsal bilgiler: kurum, kuruluş veya şirket unvanı.',
          'Talep ve proje bilgileri: seçilen hizmet alanı, tahmini tarih/katılımcı sayısı ve teklif notları.',
          'İşlem güvenliği ve tercih verileri: dil tercihi ve çerez onay kaydı.'
        ]
      },
      {
        h: '3. Kişisel Verilerin İşlenme Amaçları',
        p: 'Toplanan kişisel verileriniz; kurumsal teklif taleplerinizin alınması ve değerlendirilmesi, hizmet ve bütçe teklifinin hazırlanması, sözleşme öncesi görüşmelerin ve proje koordinasyonunun yürütülmesi, iletişim taleplerinizin yanıtlanması ve mevzuattan doğan yükümlülüklerin yerine getirilmesi amaçlarıyla işlenmektedir.'
      },
      {
        h: '4. Toplama Yöntemi ve Hukuki Sebepler',
        p: 'Verileriniz web sitemizdeki teklif talep formu, e-posta veya WhatsApp kanalları aracılığıyla elektronik ortamda toplanır. İşleme faaliyetleri; KVKK m. 5/2-(c) uyarınca bir sözleşmenin kurulması veya ifasıyla doğrudan doğruya ilgili olması, m. 5/2-(ç) hukuki yükümlülüğün yerine getirilmesi ve m. 5/2-(f) meşru menfaat hukuki sebeplerine dayanır. Zorunlu olmayan istatistik çerezleri ve ticari elektronik ileti süreçleri (6563 sayılı Kanun kapsamında) ise KVKK m. 5/1 uyarınca açık rızanıza tabidir.'
      },
      {
        h: '5. Verilerin Aktarılması ve Saklama Süresi',
        p: 'Kişisel verileriniz üçüncü kişilere pazarlama amacıyla aktarılmaz. Teklifin hazırlanması veya projenin yürütülmesi için zorunlu olduğu ölçüde gizlilik yükümlülüğü altındaki lisanslı çözüm ortaklarıyla ve kanunen yetkili kamu kurumlarıyla KVKK m. 8 kapsamında paylaşılabilir. Veriler, teklif ve sözleşme ilişkisinin gerektirdiği süre ve Türk Ticaret Kanunu ile Vergi Usul Kanunu kapsamındaki yasal zamanaşımı süreleri boyunca saklanır; süre sonunda KVKK m. 7 uyarınca silinir, yok edilir veya anonim hale getirilir.'
      },
      {
        h: '6. İlgili Kişinin KVKK m. 11 Kapsamındaki Hakları',
        ul: [
          'Kişisel verilerinizin işlenip işlenmediğini öğrenme ve işlenmişse buna ilişkin bilgi talep etme,',
          'İşlenme amacını ve amacına uygun kullanılıp kullanılmadığını öğrenme,',
          'Yurt içinde veya yurt dışında aktarıldığı üçüncü kişileri bilme,',
          'Eksik veya yanlış işlenmiş verilerin düzeltilmesini ve KVKK m. 7 kapsamında silinmesini veya yok edilmesini isteme,',
          'Düzeltme ve silme işlemlerinin aktarılan üçüncü kişilere bildirilmesini talep etme,',
          'Münhasıran otomatik sistemler ile analiz edilmesi nedeniyle aleyhinize bir sonucun ortaya çıkmasına itiraz etme ve kanuna aykırı işleme sebebiyle zararın giderilmesini talep etme.'
        ]
      },
      {
        h: '7. Veri Sorumlusuna Başvuru Usulü',
        p: 'KVKK m. 11 kapsamındaki taleplerinizi, Veri Sorumlusuna Başvuru Usul ve Esasları Hakkında Tebliğ uyarınca info@reneevent.com adresine yazılı veya kayıtlı elektronik iletişim kanalları üzerinden iletebilirsiniz. Başvurularınız niteliğine göre en kısa sürede ve en geç 30 (otuz) gün içinde ücretsiz olarak sonuçlandırılır.'
      },
      {
        h: '8. Çerez Politikası',
        p: 'Sitemizde dil seçimi ve form güvenliği için yalnızca zorunlu tarayıcı depolaması (localStorage) kullanılır. İstatistik ve ölçüm çerezleri yalnızca aşağıdaki onay kutusunu işaretleyip kaydetmeniz halinde etkinleştirilir.'
      }
    ],
    en: [
      {
        h: '1. Data Controller',
        p: 'Under Turkish Law No. 6698 on the Protection of Personal Data ("KVKK"), your personal data is processed by RENE EVENT as data controller. Contact channels: info@reneevent.com and +90 506 954 88 19.'
      },
      {
        h: '2. Categories of Personal Data Processed',
        ul: [
          'Identity data: full name of the authorized contact person.',
          'Contact data: corporate email address, phone or WhatsApp number.',
          'Corporate data: organization, institution, or company name.',
          'Request details: selected service area, estimated date/headcount, and project notes.',
          'Preference data: language selection and cookie consent preference.'
        ]
      },
      {
        h: '3. Purposes of Processing',
        p: 'Your personal data is processed to receive and evaluate corporate quote requests, prepare commercial proposals, conduct pre-contractual coordination, respond to inquiries, and fulfill statutory obligations.'
      },
      {
        h: '4. Collection Method and Legal Bases',
        p: 'Data is collected electronically via the quote request form, email, or WhatsApp. Processing relies on KVKK Art. 5/2-(c) (pre-contractual/contractual necessity), Art. 5/2-(ç) (legal obligation), and Art. 5/2-(f) (legitimate interest). Non-essential analytics cookies and commercial communications (under Law No. 6563) rely solely on explicit consent under KVKK Art. 5/1.'
      },
      {
        h: '5. Data Transfers and Retention',
        p: 'Personal data is never sold or shared for third-party marketing. Where strictly required for proposal preparation or execution, data may be shared under confidentiality with licensed partners and authorized public authorities pursuant to KVKK Art. 8. Data is retained only for the duration of the commercial relationship and statutory limitation periods under Turkish law, then deleted, destroyed, or anonymized under KVKK Art. 7.'
      },
      {
        h: '6. Rights Under KVKK Article 11',
        p: 'You have the right to learn whether your data is processed, request information, learn the purpose and third-party recipients, request rectification or erasure/destruction under Art. 7, request notification to recipients, object to adverse automated decisions, and claim compensation for unlawful processing.'
      },
      {
        h: '7. How to Exercise Your Rights',
        p: 'Requests under KVKK Art. 11 may be submitted to info@reneevent.com in accordance with the Communiqué on Principles and Procedures for Application to the Data Controller. Applications are concluded free of charge as soon as possible and within 30 days at the latest.'
      },
      {
        h: '8. Cookie Policy',
        p: 'Only essential browser storage (localStorage) is used to preserve your language and consent settings. Analytics cookies remain disabled unless you explicitly opt in below.'
      }
    ]
  };

  let currentLang = 'tr';

  function sanitizeDigits(v) {
    return String(v || '').replace(/\D+/g, '');
  }

  function applyContactBindings() {
    document.querySelectorAll('[data-contact-email]').forEach((el) => {
      el.href = `mailto:${targetEmail}`;
      el.textContent = targetEmail;
    });
    document.querySelectorAll('[data-contact-wa]').forEach((el) => {
      el.href = `https://wa.me/${targetWaDigits}`;
      if (el.getAttribute('data-contact-wa') !== 'btn') {
        el.textContent = targetWaDisplay;
      }
    });
    I18N.tr['form.sendEmailDraft'] = `${targetEmail} adresine gönder`;
    I18N.tr['form.sendWaDraft'] = `WhatsApp (${targetWaDisplay}) ile gönder`;
    I18N.en['form.sendEmailDraft'] = `Send to ${targetEmail}`;
    I18N.en['form.sendWaDraft'] = `Send via WhatsApp (${targetWaDisplay})`;
  }

  function loadGa4(id) {
    if (!id || !/^G-[A-Z0-9]+$/i.test(id)) return;
    if (document.getElementById('ga4-script')) return;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag() { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', id, { anonymize_ip: true });
    const s = document.createElement('script');
    s.id = 'ga4-script';
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
    document.head.appendChild(s);
  }

  function mergeContentJson(json) {
    if (!json || typeof json !== 'object') return;

    if (json.contact) {
      if (json.contact.email) targetEmail = String(json.contact.email).trim();
      if (json.contact.whatsapp) {
        targetWaDisplay = String(json.contact.whatsapp).trim();
        const digits = sanitizeDigits(targetWaDisplay);
        if (digits) targetWaDigits = digits;
      }
      if (json.contact.ga4Id) ga4MeasurementId = String(json.contact.ga4Id).trim();
      if (json.contact.web3formsKey) web3formsKey = String(json.contact.web3formsKey).trim();
    }

    ['tr', 'en'].forEach((lang) => {
      const src = json[lang];
      if (!src || typeof src !== 'object') return;
      const map = {
        heroTitle: 'hero.title',
        heroLead: 'hero.lead',
        heroCaption: 'hero.caption',
        aboutHeading: 'about.heading',
        aboutBody: 'about.body',
        aboutCaption: 'about.caption',
        servicesHeading: 'services.heading',
        servicesLead: 'services.lead',
        showcaseHeading: 'showcase.heading',
        showcaseLead: 'showcase.lead',
        showcaseCap1: 'showcase.cap1',
        showcaseCap2: 'showcase.cap2',
        quoteHeading: 'quote.heading',
        quoteLead: 'quote.lead',
        contactHeading: 'contact.heading',
        contactLead: 'contact.lead',
        contactScope: 'contact.scopeValue',
        footerPositioning: 'footer.positioning'
      };
      Object.entries(map).forEach(([srcKey, i18nKey]) => {
        if (src[srcKey]) I18N[lang][i18nKey] = String(src[srcKey]);
      });
      if (Array.isArray(src.services)) {
        src.services.forEach((item, idx) => {
          const num = String(idx + 1).padStart(2, '0');
          if (item && item.title) I18N[lang][`srv.${num}.title`] = String(item.title);
          if (item && item.desc) I18N[lang][`srv.${num}.desc`] = String(item.desc);
        });
      }
    });

    if (json.images && typeof window.hallmarkSlots === 'function') {
      const slotMap = {};
      if (json.images.hero) slotMap.hero = json.images.hero;
      if (json.images.showcase) slotMap['showcase-stage'] = json.images.showcase;
      if (json.images.production) slotMap.production = json.images.production;
      if (Object.keys(slotMap).length > 0) window.hallmarkSlots(slotMap);
    }

    applyContactBindings();
    applyLang(currentLang);

    try {
      const savedConsent = JSON.parse(localStorage.getItem(STORAGE_CONSENT) || 'null');
      if (savedConsent && savedConsent.analytics && ga4MeasurementId) {
        loadGa4(ga4MeasurementId);
      }
    } catch (_) {}
  }

  function renderKvkkContent(lang) {
    const container = document.getElementById('kvkk-content');
    if (!container) return;
    const sections = KVKK_SECTIONS[lang] || KVKK_SECTIONS.tr;
    container.replaceChildren();

    sections.forEach((sec) => {
      const h = document.createElement('h3');
      h.textContent = sec.h;
      container.appendChild(h);

      if (sec.p) {
        const p = document.createElement('p');
        p.textContent = sec.p;
        container.appendChild(p);
      }
      if (sec.ul) {
        const ul = document.createElement('ul');
        sec.ul.forEach((item) => {
          const li = document.createElement('li');
          li.textContent = item;
          ul.appendChild(li);
        });
        container.appendChild(ul);
      }
    });
  }

  function syncSelectedServiceSpec() {
    const select = document.getElementById('q-service');
    const spec = document.getElementById('spec-selected-service');
    if (!select || !spec) return;
    const opt = select.options[select.selectedIndex];
    if (opt) spec.textContent = opt.textContent;
  }

  function applyLang(lang) {
    currentLang = I18N[lang] ? lang : 'tr';
    const dict = I18N[currentLang];
    document.documentElement.lang = currentLang;
    document.title = dict.pageTitle;
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', dict.pageDesc);

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) el.textContent = dict[key];
    });

    document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
      btn.setAttribute('aria-pressed', btn.getAttribute('data-lang-btn') === currentLang ? 'true' : 'false');
    });

    renderKvkkContent(currentLang);
    syncSelectedServiceSpec();

    try {
      localStorage.setItem(STORAGE_LANG, currentLang);
    } catch (_) {}
  }

  function initLang() {
    let saved = 'tr';
    try {
      const v = localStorage.getItem(STORAGE_LANG);
      if (v && I18N[v]) saved = v;
    } catch (_) {}
    applyLang(saved);

    document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
      btn.addEventListener('click', () => {
        applyLang(btn.getAttribute('data-lang-btn'));
      });
    });
  }

  function initNav() {
    const toggle = document.getElementById('nav-toggle');
    const nav = document.getElementById('primary-nav');
    if (!toggle || !nav) return;

    const closeNav = () => {
      nav.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
    };

    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });

    nav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeNav);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) {
        closeNav();
        toggle.focus();
      }
    });
  }

  function initServiceSelect() {
    const select = document.getElementById('q-service');
    if (!select) return;

    select.addEventListener('change', syncSelectedServiceSpec);

    document.querySelectorAll('[data-select-service]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const val = btn.getAttribute('data-select-service');
        if (val) {
          select.value = val;
          syncSelectedServiceSpec();
        }
        const quoteSection = document.getElementById('teklif');
        if (quoteSection) {
          quoteSection.scrollIntoView({ behavior: 'smooth' });
        }
        const companyInput = document.getElementById('q-company');
        if (companyInput) {
          setTimeout(() => companyInput.focus({ preventScroll: true }), 250);
        }
      });
    });
  }

  function initQuoteForm() {
    const form = document.getElementById('quote-form');
    if (!form) return;

    const status = document.getElementById('quote-status');
    const handoff = document.getElementById('quote-handoff');
    const emailDraftLink = document.getElementById('handoff-email-link');
    const waDraftLink = document.getElementById('handoff-wa-link');
    const submitBtn = document.getElementById('quote-submit-btn');

    const requiredFields = ['q-company', 'q-contact', 'q-email', 'q-kvkk']
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    function validateField(el) {
      const help = document.getElementById(`${el.id}-help`);
      const ok = el.checkValidity();
      el.toggleAttribute('aria-invalid', !ok);
      if (help) {
        if (ok) {
          help.textContent = '';
          el.removeAttribute('aria-describedby');
        } else {
          el.setAttribute('aria-describedby', help.id);
          if (el.type === 'email') {
            help.textContent = currentLang === 'en'
              ? 'Enter a valid corporate email address such as name@company.com.'
              : 'Geçerli bir kurumsal e-posta adresi girin (ad@kurum.com).';
          } else if (el.type === 'checkbox') {
            help.textContent = currentLang === 'en'
              ? 'Please confirm the KVKK privacy notice before continuing.'
              : 'Devam etmek için KVKK onay kutusunu işaretleyin.';
          } else {
            help.textContent = currentLang === 'en'
              ? 'This field is required for a corporate quote.'
              : 'Kurumsal teklif talebi için bu alan zorunludur.';
          }
        }
      }
      return ok;
    }

    requiredFields.forEach((el) => {
      let touched = false;
      el.addEventListener('blur', () => {
        touched = true;
        validateField(el);
      });
      el.addEventListener('input', () => {
        if (touched) validateField(el);
      });
      el.addEventListener('change', () => {
        if (touched) validateField(el);
      });
    });

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      let firstInvalid = null;
      requiredFields.forEach((el) => {
        if (!validateField(el) && !firstInvalid) firstInvalid = el;
      });
      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }

      const data = new FormData(form);
      const summary = [
        `Kurum: ${data.get('company')}`,
        `Yetkili: ${data.get('contact')}`,
        `E-posta: ${data.get('email')}`,
        `Telefon: ${data.get('phone') || '-'}`,
        `Hizmet: ${data.get('service')}`,
        `Tarih / Katılımcı: ${data.get('scope') || '-'}`,
        `Detay: ${data.get('notes') || '-'}`
      ].join('\n');

      const subject = encodeURIComponent(`RENE EVENT Teklif Talebi: ${data.get('company')}`);
      const body = encodeURIComponent(summary);
      if (emailDraftLink) {
        emailDraftLink.href = `mailto:${targetEmail}?subject=${subject}&body=${body}`;
      }
      if (waDraftLink) {
        waDraftLink.href = `https://wa.me/${targetWaDigits}?text=${body}`;
      }

      const endpoint = form.dataset.endpoint;
      const isNetlifyHosted = location.protocol === 'https:' ||
        (location.protocol === 'http:' && !/^(localhost|127\.0\.0\.1)$/i.test(location.hostname));

      if (!endpoint && !web3formsKey && !isNetlifyHosted) {
        if (status) {
          status.textContent = currentLang === 'en'
            ? `Local preview mode: no live server is active here. Use the buttons below to send directly to ${targetEmail} or WhatsApp.`
            : `Yerel önizleme modunda sunucu gönderimi yapılmaz. Hazırlanan talebinizi aşağıdaki butonlarla doğrudan ${targetEmail} adresine veya WhatsApp hattına iletebilirsiniz.`;
        }
        if (handoff) handoff.hidden = false;
        return;
      }

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.setAttribute('aria-busy', 'true');
      }
      try {
        let ok = false;
        if (endpoint) {
          const res = await fetch(endpoint, { method: 'POST', body: data });
          ok = res.ok;
        } else if (web3formsKey) {
          const res = await fetch('https://api.web3forms.com/submit', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Accept: 'application/json'
            },
            body: JSON.stringify({
              access_key: web3formsKey,
              subject: `RENE EVENT Teklif Talebi: ${data.get('company')}`,
              from_name: String(data.get('contact') || data.get('company') || 'RENE EVENT Web'),
              replyto: String(data.get('email') || ''),
              botcheck: String(data.get('bot-field') || ''),
              Kurum: String(data.get('company') || ''),
              Yetkili: String(data.get('contact') || ''),
              Eposta: String(data.get('email') || ''),
              Telefon: String(data.get('phone') || '-'),
              Hizmet: String(data.get('service') || ''),
              'Tarih / Katilimci': String(data.get('scope') || '-'),
              Detay: String(data.get('notes') || '-'),
              KVKK: data.get('kvkk') ? 'Onaylandi' : 'Onaylanmadi'
            })
          });
          const payload = await res.json().catch(() => ({}));
          ok = res.ok && payload.success !== false;
        } else {
          const res = await fetch('/', {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            body: new URLSearchParams(data).toString()
          });
          ok = res.ok;
        }

        if (status) {
          status.textContent = ok
            ? (currentLang === 'en' ? `Your quote request was sent to ${targetEmail}.` : `Teklif talebiniz ${targetEmail} ekibine başarıyla iletildi.`)
            : (currentLang === 'en' ? 'The server returned an error. Use email or WhatsApp below.' : 'Sunucu yanıt vermedi. Aşağıdaki e-posta veya WhatsApp seçeneğini kullanabilirsiniz.');
        }
        if (ok) {
          if (handoff) handoff.hidden = true;
          form.reset();
          syncSelectedServiceSpec();
        } else if (handoff) {
          handoff.hidden = false;
        }
      } catch (_) {
        if (status) {
          status.textContent = currentLang === 'en'
            ? 'Network error while sending. Use email or WhatsApp below.'
            : 'Bağlantı hatası oluştu. Aşağıdaki e-posta veya WhatsApp seçeneğini kullanabilirsiniz.';
        }
        if (handoff) handoff.hidden = false;
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.removeAttribute('aria-busy');
        }
      }
    });
  }

  function initKvkkDialog() {
    const dialog = document.getElementById('dialog-kvkk');
    if (!dialog) return;
    const closeBtn = document.getElementById('close-kvkk-btn');
    const toggle = document.getElementById('kvkk-analytics-toggle');
    const saveBtn = document.getElementById('save-kvkk-btn');
    const saveStatus = document.getElementById('kvkk-save-status');

    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_CONSENT) || 'null');
      if (toggle && saved) toggle.checked = Boolean(saved.analytics);
    } catch (_) {}

    document.querySelectorAll('[data-open-kvkk]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (saveStatus) saveStatus.textContent = '';
        if (typeof dialog.showModal === 'function') {
          dialog.showModal();
        } else {
          dialog.setAttribute('open', '');
        }
      });
    });

    if (closeBtn) {
      closeBtn.addEventListener('click', () => {
        if (typeof dialog.close === 'function') {
          dialog.close();
        } else {
          dialog.removeAttribute('open');
        }
      });
    }

    if (saveBtn) {
      saveBtn.addEventListener('click', () => {
        const analytics = toggle ? toggle.checked : false;
        try {
          localStorage.setItem(STORAGE_CONSENT, JSON.stringify({
            analytics,
            updatedAt: new Date().toISOString()
          }));
        } catch (_) {}
        if (analytics && ga4MeasurementId) {
          loadGa4(ga4MeasurementId);
        }
        if (saveStatus) {
          saveStatus.textContent = currentLang === 'en'
            ? 'Your cookie preference has been saved.'
            : 'Çerez tercihiniz kaydedildi.';
        }
      });
    }
  }

  applyContactBindings();
  initLang();
  initNav();
  initServiceSelect();
  initQuoteForm();
  initKvkkDialog();

  if (location.protocol === 'http:' || location.protocol === 'https:') {
    fetch('./content.json', { cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : null))
      .then((json) => { if (json) mergeContentJson(json); })
      .catch(() => {});
  }
})();
