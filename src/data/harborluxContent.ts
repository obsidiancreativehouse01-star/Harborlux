export type LocaleCode = 'en' | 'fr' | 'ja';

export type NavSectionId = 'home' | 'firm' | 'homes' | 'contact';

export interface ScrollChapter {
  id: string;
  indexLabel: string;
  title: string;
  subtitle: string;
  scrollStop: number; // 0..1 position inside hero track
  videoFraction: number; // 0..1 fraction of video duration
}

export interface ResidenceProfile {
  id: string;
  name: string;
  level: string;
  category: 'pool' | 'salon' | 'crown';
  categoryLabel: string;
  headline: string;
  description: string;
  interiorArea: string;
  terraceArea: string;
  exposure: string;
  guidePrice: string;
  highlights: string[];
  chapterStop: number;
}

export interface LocaleDictionary {
  nav: {
    home: string;
    firm: string;
    homes: string;
    contact: string;
    enquire: string;
    langLabel: string;
  };
  hero: {
    kicker: string;
    word: string;
    loadingLabel: string;
    scrollPrompt: string;
    finaleTitle: string;
    finaleSubtitle: string;
    chapters: ScrollChapter[];
  };
  firm: {
    eyebrow: string;
    heading: string;
    lead: string;
    body: string;
    metrics: Array<{value: string; label: string}>;
  };
  homes: {
    eyebrow: string;
    heading: string;
    filters: {
      all: string;
      pool: string;
      crown: string;
    };
    specsLabels: {
      interior: string;
      terrace: string;
      exposure: string;
      guide: string;
    };
    previewTour: string;
    requestDossier: string;
    residences: ResidenceProfile[];
  };
  contact: {
    eyebrow: string;
    heading: string;
    subheading: string;
    salonTitle: string;
    salonAddress: string;
    salonHours: string;
    salonPhone: string;
    form: {
      nameLabel: string;
      namePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      suiteLabel: string;
      formatLabel: string;
      formatInPerson: string;
      formatVirtual: string;
      messageLabel: string;
      messagePlaceholder: string;
      submit: string;
      successTitle: string;
      successBody: string;
      sendAnother: string;
      errors: {
        name: string;
        email: string;
        message: string;
      };
    };
    footerCopyright: string;
    footerNote: string;
  };
  modal: {
    title: string;
    subtitle: string;
    closeLabel: string;
  };
}

export const CONTENT: Record<LocaleCode, LocaleDictionary> = {
  en: {
    nav: {
      home: 'Home',
      firm: 'The Firm',
      homes: 'Skyline Homes',
      contact: 'Talk To Us',
      enquire: 'Enquire',
      langLabel: 'Eng',
    },
    hero: {
      kicker: 'Claim Your',
      word: 'Summit',
      loadingLabel: 'Preparing residence film',
      scrollPrompt: 'Scroll to tour the residence',
      finaleTitle: 'Fourteen Sky Residences Above the Harbour',
      finaleSubtitle: 'Continue scrolling to explore floorplans and private viewings.',
      chapters: [
        {
          id: 'approach',
          indexLabel: '01',
          title: 'Harbour Approach',
          subtitle: 'Terraced travertine architecture poised above the waterfront.',
          scrollStop: 0.0,
          videoFraction: 0.0,
        },
        {
          id: 'pool',
          indexLabel: '02',
          title: 'Infinity Horizon',
          subtitle: 'Private saltwater lap terrace framed by olive trees and cedar soffits.',
          scrollStop: 0.22,
          videoFraction: 0.2,
        },
        {
          id: 'salon',
          indexLabel: '03',
          title: 'Marble Salon & Hearth',
          subtitle: 'Calacatta waterfall kitchen flowing into a sculpted stone hearth.',
          scrollStop: 0.46,
          videoFraction: 0.45,
        },
        {
          id: 'terrace',
          indexLabel: '04',
          title: 'Twilight Sky Terrace',
          subtitle: 'Sheer-draped harbour balcony and freestanding travertine spa bath.',
          scrollStop: 0.72,
          videoFraction: 0.7,
        },
        {
          id: 'crown',
          indexLabel: '05',
          title: 'The Crown Finale',
          subtitle: 'Rooftop firepit lounge overlooking the illuminated city skyline.',
          scrollStop: 0.94,
          videoFraction: 0.95,
        },
      ],
    },
    firm: {
      eyebrow: '01. Architectural Practice',
      heading: 'Coastal limestone, quiet acoustics, and uninterrupted water sightlines.',
      lead: 'Harborlux develops limited-edition residential towers engineered for buyers who value architectural permanence over ornament.',
      body: 'Every terrace is cast in honed Roman travertine and paired with triple-laminated acoustic glazing, recessed cedar soffits, and private lift lobbies opening directly into the harbour panorama.',
      metrics: [
        {value: '14', label: 'Private full-floor and half-floor residences'},
        {value: '270°', label: 'Protected harbour and city skyline orientation'},
        {value: '4.2 m', label: 'Clear floor-to-soffit living salon ceiling height'},
      ],
    },
    homes: {
      eyebrow: '02. Skyline Homes',
      heading: 'Three signature penthouses captured in the film.',
      filters: {
        all: 'All Suites',
        pool: 'Pool Residences',
        crown: 'Full-Floor Crown',
      },
      specsLabels: {
        interior: 'Interior Area',
        terrace: 'Terrace & Pool',
        exposure: 'Orientation',
        guide: 'Guide Price',
      },
      previewTour: 'Preview in Hero Film',
      requestDossier: 'Request Dossier',
      residences: [
        {
          id: 'horizon-terrace',
          name: 'The Horizon Terrace',
          level: 'Level 38 · South-West Wing',
          category: 'pool',
          categoryLabel: 'Pool Residence',
          headline: 'Cantilevered lap pool overlooking the golden-hour harbour channel.',
          description:
            'Anchored by a 14-metre heated saltwater lap pool, manicured olive planters, and seamless indoor-outdoor cedar decking connecting directly to the Calacatta marble kitchen.',
          interiorArea: '465 sq m',
          terraceArea: '180 sq m',
          exposure: 'North-West Harbour',
          guidePrice: '$14,800,000',
          highlights: [
            '14 m heated infinity lap pool with underwater timber lighting',
            'Book-matched Calacatta marble waterfall island & butler pantry',
            'Private double-car subterranean gallery lift',
          ],
          chapterStop: 0.22,
        },
        {
          id: 'harbour-salon',
          name: 'The Harbour Salon',
          level: 'Level 41 · Panoramic Corner',
          category: 'pool',
          categoryLabel: 'Pool Residence',
          headline: 'Sculpted basalt hearth and sheer-curtained twilight sky loggia.',
          description:
            'Designed for evening entertaining with a linear monolithic fireplace, custom walnut library joinery, and a frosted-glass spa suite overlooking the illuminated skyline.',
          interiorArea: '520 sq m',
          terraceArea: '135 sq m',
          exposure: '270° City & Bay',
          guidePrice: '$17,250,000',
          highlights: [
            'Honed basalt hearth with recessed linear flame ribbon',
            'Monolithic carved travertine soaking bath facing city skyline',
            'Climate-controlled 480-bottle wine cellar',
          ],
          chapterStop: 0.46,
        },
        {
          id: 'crown-pavilion',
          name: 'The Crown Pavilion',
          level: 'Levels 44–45 · Full-Floor Summit',
          category: 'crown',
          categoryLabel: 'Full-Floor Crown',
          headline: 'Private rooftop sunken firepit lounge crowning the entire building.',
          description:
            'Occupies the uppermost crown of Harborlux with 360-degree glass balustrades, an architectural travertine firepit deck, and dual internal lift access.',
          interiorArea: '780 sq m',
          terraceArea: '310 sq m',
          exposure: '360° Full Horizon',
          guidePrice: '$26,500,000',
          highlights: [
            'Private rooftop sunken firepit salon for 16 guests',
            'Dual primary suites with individual dressing galleries',
            'Direct private concierge foyer and acoustic glazing',
          ],
          chapterStop: 0.94,
        },
      ],
    },
    contact: {
      eyebrow: '03. Private Appointments',
      heading: 'Arrange a confidential viewing.',
      subheading:
        'Our architectural directors host private twilight walkthroughs by appointment seven days a week.',
      salonTitle: 'Harborlux Private Salon',
      salonAddress: 'Level 18, 1 Macquarie Harbour Promenade',
      salonHours: 'Monday – Sunday · 09:00 – 20:00',
      salonPhone: '+61 2 8004 9210',
      form: {
        nameLabel: 'Full Name',
        namePlaceholder: 'Claire Beaumont',
        emailLabel: 'Email Address',
        emailPlaceholder: 'claire@beaumont-capital.com',
        suiteLabel: 'Residence of Interest',
        formatLabel: 'Viewing Format',
        formatInPerson: 'Private Evening Viewing',
        formatVirtual: 'Architectural Dossier & Film',
        messageLabel: 'Notes or Timing',
        messagePlaceholder: 'Preferred viewing dates or floorplan enquiries...',
        submit: 'Request Private Appointment',
        successTitle: 'Appointment Request Received',
        successBody:
          'A Harborlux senior partner will confirm your confidential viewing slot within four business hours.',
        sendAnother: 'Submit Another Enquiry',
        errors: {
          name: 'Please enter your full name.',
          email: 'Please provide a valid email address.',
          message: 'Please include a brief note or preferred timing.',
        },
      },
      footerCopyright: 'HARBORLUX · Harbour-View Penthouses',
      footerNote: 'Private appointments only. Architectural details subject to final survey.',
    },
    modal: {
      title: 'Private Enquiry',
      subtitle: 'Receive floorplans, finish schedules, or reserve a twilight salon viewing.',
      closeLabel: 'Close enquiry modal',
    },
  },
  fr: {
    nav: {
      home: 'Accueil',
      firm: 'La Maison',
      homes: 'Résidences',
      contact: 'Contact',
      enquire: 'Demander',
      langLabel: 'Fra',
    },
    hero: {
      kicker: 'Conquérez Votre',
      word: 'Summit',
      loadingLabel: 'Préparation du film résidentiel',
      scrollPrompt: 'Faites défiler pour visiter la résidence',
      finaleTitle: 'Quatorze Résidences Suspendues Sur le Port',
      finaleSubtitle: 'Poursuivez pour découvrir les plans et visites privées.',
      chapters: [
        {
          id: 'approach',
          indexLabel: '01',
          title: 'Approche du Port',
          subtitle: 'Architecture en travertin sculptée face à la baie.',
          scrollStop: 0.0,
          videoFraction: 0.0,
        },
        {
          id: 'pool',
          indexLabel: '02',
          title: 'Horizon Infini',
          subtitle: 'Bassin à débordement bordé d’oliviers et de cèdre chaud.',
          scrollStop: 0.22,
          videoFraction: 0.2,
        },
        {
          id: 'salon',
          indexLabel: '03',
          title: 'Salon & Foyer',
          subtitle: 'Îlot en marbre Calacatta et cheminée monumentale en pierre.',
          scrollStop: 0.46,
          videoFraction: 0.45,
        },
        {
          id: 'terrace',
          indexLabel: '04',
          title: 'Terrasse Crépusculaire',
          subtitle: 'Loggia voilée face au port et baignoire sculptée en travertin.',
          scrollStop: 0.72,
          videoFraction: 0.7,
        },
        {
          id: 'crown',
          indexLabel: '05',
          title: 'Le Couronnement',
          subtitle: 'Salon-braséro sur le toit surplombant la ville illuminée.',
          scrollStop: 0.94,
          videoFraction: 0.95,
        },
      ],
    },
    firm: {
      eyebrow: '01. Architecture & Savoir-Faire',
      heading: 'Pierre côtière, silence acoustique et vues maritimes absolues.',
      lead: 'Harborlux conçoit des résidences en édition limitée pour une clientèle exigeante.',
      body: 'Chaque terrasse associe travertin romain adouci, vitrage acoustique triple épaisseur et accès par ascenseur privé directement sur le panorama portuaire.',
      metrics: [
        {value: '14', label: 'Résidences privées sur étage complet ou demi-étage'},
        {value: '270°', label: 'Orientation protégée sur le port et la ville'},
        {value: '4.2 m', label: 'Hauteur libre sous plafond dans les salons'},
      ],
    },
    homes: {
      eyebrow: '02. Résidences d’Exception',
      heading: 'Trois penthouses emblématiques présentés dans le film.',
      filters: {
        all: 'Toutes',
        pool: 'Avec Bassin',
        crown: 'Étage Sommital',
      },
      specsLabels: {
        interior: 'Surface Intérieure',
        terrace: 'Terrasse & Bassin',
        exposure: 'Orientation',
        guide: 'Prix Indicatif',
      },
      previewTour: 'Voir dans le Film',
      requestDossier: 'Demander le Dossier',
      residences: [
        {
          id: 'horizon-terrace',
          name: 'The Horizon Terrace',
          level: 'Niveau 38 · Aile Sud-Ouest',
          category: 'pool',
          categoryLabel: 'Résidence Bassin',
          headline: 'Bassin à débordement suspendu face au soleil couchant.',
          description:
            'Dotée d’un couloir de nage chauffé de 14 mètres, d’oliviers taillés et d’une cuisine ouverte en marbre Calacatta.',
          interiorArea: '465 m²',
          terraceArea: '180 m²',
          exposure: 'Nord-Ouest Port',
          guidePrice: '$14,800,000',
          highlights: [
            'Bassin infini chauffé de 14 m avec éclairage immergé',
            'Îlot monobloc en marbre Calacatta et arrière-cuisine',
            'Ascenseur privatif vers galerie souterraine',
          ],
          chapterStop: 0.22,
        },
        {
          id: 'harbour-salon',
          name: 'The Harbour Salon',
          level: 'Niveau 41 · Angle Panoramique',
          category: 'pool',
          categoryLabel: 'Résidence Bassin',
          headline: 'Cheminée en basalte sculpté et loggia du soir.',
          description:
            'Pensée pour recevoir avec foyer linéaire en pierre sombre, bibliothèque en noyer et salle de bain panoramique.',
          interiorArea: '520 m²',
          terraceArea: '135 m²',
          exposure: '270° Ville & Baie',
          guidePrice: '$17,250,000',
          highlights: [
            'Foyer monolithique en basalte adouci',
            'Baignoire îlot en travertin face à la skyline',
            'Cave à vin climatisée pour 480 bouteilles',
          ],
          chapterStop: 0.46,
        },
        {
          id: 'crown-pavilion',
          name: 'The Crown Pavilion',
          level: 'Niveaux 44–45 · Sommet Privé',
          category: 'crown',
          categoryLabel: 'Étage Sommital',
          headline: 'Salon-braséro privé couronnant l’ensemble de la tour.',
          description:
            'Occupe tout le sommet de Harborlux avec garde-corps vitrés à 360° et double accès ascenseur privatif.',
          interiorArea: '780 m²',
          terraceArea: '310 m²',
          exposure: '360° Horizon Total',
          guidePrice: '$26,500,000',
          highlights: [
            'Salon extérieur avec braséro central pour 16 convives',
            'Deux suites principales avec galeries de dressing',
            'Hall de conciergerie dédié et vitrage acoustique',
          ],
          chapterStop: 0.94,
        },
      ],
    },
    contact: {
      eyebrow: '03. Rendez-Vous Privés',
      heading: 'Organiser une visite confidentielle.',
      subheading:
        'Nos directeurs accueillent des visites privées au crépuscule sur rendez-vous uniquement.',
      salonTitle: 'Salon Privé Harborlux',
      salonAddress: 'Niveau 18, 1 Macquarie Harbour Promenade',
      salonHours: 'Lundi – Dimanche · 09:00 – 20:00',
      salonPhone: '+61 2 8004 9210',
      form: {
        nameLabel: 'Nom Complet',
        namePlaceholder: 'Claire Beaumont',
        emailLabel: 'Adresse E-mail',
        emailPlaceholder: 'claire@beaumont-capital.com',
        suiteLabel: 'Résidence Souhaitée',
        formatLabel: 'Format de Visite',
        formatInPerson: 'Visite Privée en Soirée',
        formatVirtual: 'Dossier Architectural & Film',
        messageLabel: 'Disponibilités',
        messagePlaceholder: 'Dates souhaitées ou questions sur les plans...',
        submit: 'Demander un Rendez-Vous',
        successTitle: 'Demande Enregistrée',
        successBody:
          'Un associé Harborlux confirmera votre créneau privé sous quatre heures ouvrées.',
        sendAnother: 'Nouvelle Demande',
        errors: {
          name: 'Veuillez saisir votre nom complet.',
          email: 'Veuillez saisir une adresse e-mail valide.',
          message: 'Veuillez préciser vos disponibilités.',
        },
      },
      footerCopyright: 'HARBORLUX · Penthouses Vue Port',
      footerNote: 'Visites strictement sur rendez-vous.',
    },
    modal: {
      title: 'Demande Privée',
      subtitle: 'Recevez les plans détaillés ou réservez une visite privée.',
      closeLabel: 'Fermer la fenêtre',
    },
  },
  ja: {
    nav: {
      home: 'ホーム',
      firm: '建築哲学',
      homes: 'レジデンス',
      contact: 'お問い合わせ',
      enquire: '資料請求',
      langLabel: 'Jpn',
    },
    hero: {
      kicker: 'Claim Your',
      word: 'Summit',
      loadingLabel: 'レジデンス映像を読み込み中',
      scrollPrompt: 'スクロールして邸宅ツアーを操作',
      finaleTitle: '港湾を見晴らすわずか14邸のスカイレジデンス',
      finaleSubtitle: 'スクロールを続けて間取りとプライベート内覧をご覧ください。',
      chapters: [
        {
          id: 'approach',
          indexLabel: '01',
          title: 'ハーバー・アプローチ',
          subtitle: '黄金色の湾岸に佇むトラバーチン石積みのテラス建築。',
          scrollStop: 0.0,
          videoFraction: 0.0,
        },
        {
          id: 'pool',
          indexLabel: '02',
          title: 'インフィニティ・プール',
          subtitle: 'オリーブと杉材の軒が包むプライベート・ラッププール。',
          scrollStop: 0.22,
          videoFraction: 0.2,
        },
        {
          id: 'salon',
          indexLabel: '03',
          title: '大理石サロンと暖炉',
          subtitle: 'カラカッタ大理石アイランドと重厚な石造りハース。',
          scrollStop: 0.46,
          videoFraction: 0.45,
        },
        {
          id: 'terrace',
          indexLabel: '04',
          title: 'トワイライト・スカイテラス',
          subtitle: '夜景を望むシアーバルコニーと彫刻的スパバスルーム。',
          scrollStop: 0.72,
          videoFraction: 0.7,
        },
        {
          id: 'crown',
          indexLabel: '05',
          title: 'クラウン・フィナーレ',
          subtitle: '都市の煌めきを一望する屋上サンクン・ファイヤーピット。',
          scrollStop: 0.94,
          videoFraction: 0.95,
        },
      ],
    },
    firm: {
      eyebrow: '01. 建築思想',
      heading: '海岸の天然石、静謐な遮音性、遮るもののない眺望。',
      lead: 'Harborluxは装飾ではなく建築的永続性を求めるオーナーのための限定レジデンスです。',
      body: 'すべてのテラスにローマ産トラバーチンを採用し、3重遮音ガラスと直通プライベートエレベーターを備えています。',
      metrics: [
        {value: '14', label: '限定フルフロア＆ハーフフロア邸宅'},
        {value: '270°', label: '湾岸と都心スカイラインのパノラマ視界'},
        {value: '4.2 m', label: 'リビングサロンの天井高'},
      ],
    },
    homes: {
      eyebrow: '02. スカイライン・ホームズ',
      heading: '映像に収められた3つの象徴的ペントハウス。',
      filters: {
        all: 'すべて',
        pool: 'プール付邸宅',
        crown: '最上階クラウン',
      },
      specsLabels: {
        interior: '専有面積',
        terrace: 'テラス＆プール',
        exposure: '方位',
        guide: '参考価格',
      },
      previewTour: '映像で確認',
      requestDossier: '資料請求',
      residences: [
        {
          id: 'horizon-terrace',
          name: 'The Horizon Terrace',
          level: '38階 · 南西ウイング',
          category: 'pool',
          categoryLabel: 'プール付邸宅',
          headline: '夕暮れの湾岸へ張り出す14mインフィニティ・ラッププール。',
          description:
            '温水ラッププールとオリーブの植栽、カラカッタ大理石キッチンがシームレスに繋がる水辺の邸宅。',
          interiorArea: '465 ㎡',
          terraceArea: '180 ㎡',
          exposure: '北西ハーバービュー',
          guidePrice: '$14,800,000',
          highlights: [
            '14m温水インフィニティ・ラッププール',
            'カラカッタ大理石アイランド＆バトラーパントリー',
            '地下ギャラリー直結プライベートエレベーター',
          ],
          chapterStop: 0.22,
        },
        {
          id: 'harbour-salon',
          name: 'The Harbour Salon',
          level: '41階 · パノラマコーナー',
          category: 'pool',
          categoryLabel: 'プール付邸宅',
          headline: '玄武岩の暖炉と夜景を映すトワイライト・ロッジア。',
          description:
            'リニア暖炉を備えたメインサロンと、街の灯りを望む彫刻的バスタブ付きスパバスを完備。',
          interiorArea: '520 ㎡',
          terraceArea: '135 ㎡',
          exposure: '270° シティ＆ベイ',
          guidePrice: '$17,250,000',
          highlights: [
            '玄武岩モノリス・リニア暖炉',
            'スカイラインを望むトラバーチン・バスタブ',
            '480本収納の定温ワインセラー',
          ],
          chapterStop: 0.46,
        },
        {
          id: 'crown-pavilion',
          name: 'The Crown Pavilion',
          level: '44–45階 · 最上階メゾネット',
          category: 'crown',
          categoryLabel: '最上階クラウン',
          headline: '建物の頂点を飾る屋上ファイヤーピット・ラウンジ。',
          description:
            '360度ガラス手摺りのルーフトップデッキと2基の専用エレベーターを備えた最上級ペントハウス。',
          interiorArea: '780 ㎡',
          terraceArea: '310 ㎡',
          exposure: '360° フルパノラマ',
          guidePrice: '$26,500,000',
          highlights: [
            '16名収容の屋上サンクン・ファイヤーピット',
            '独立ドレッシングルーム付デュアル主寝室',
            '専任コンシェルジュ直通ロビー',
          ],
          chapterStop: 0.94,
        },
      ],
    },
    contact: {
      eyebrow: '03. プライベート内覧予約',
      heading: '完全予約制の個別内覧を承ります。',
      subheading: '建築ディレクターによる夕暮れ時のプライベートご案内を毎日実施しています。',
      salonTitle: 'Harborlux プライベートサロン',
      salonAddress: 'Level 18, 1 Macquarie Harbour Promenade',
      salonHours: '月曜 – 日曜 · 09:00 – 20:00',
      salonPhone: '+61 2 8004 9210',
      form: {
        nameLabel: 'お名前',
        namePlaceholder: '山田 太郎',
        emailLabel: 'メールアドレス',
        emailPlaceholder: 'name@company.com',
        suiteLabel: 'ご希望の邸宅',
        formatLabel: 'ご案内形式',
        formatInPerson: '現地プライベート内覧',
        formatVirtual: '詳細資料＆オンライン説明',
        messageLabel: 'ご希望日時・ご質問',
        messagePlaceholder: 'ご希望の日時や間取りに関するご質問をご記入ください...',
        submit: '内覧を予約する',
        successTitle: 'ご予約を承りました',
        successBody: '4営業時間以内に専任パートナーより確定日時をご連絡いたします。',
        sendAnother: '別のお問い合わせを送る',
        errors: {
          name: 'お名前をご入力ください。',
          email: '有効なメールアドレスをご入力ください。',
          message: 'ご希望日時または内容をご入力ください。',
        },
      },
      footerCopyright: 'HARBORLUX · Harbour-View Penthouses',
      footerNote: '完全予約制。仕様は最終設計図書に準じます。',
    },
    modal: {
      title: '個別お問い合わせ',
      subtitle: '詳細パンフレットのご請求・夕暮れ時の個別内覧予約',
      closeLabel: 'モーダルを閉じる',
    },
  },
};
