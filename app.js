const VARIANTS = {
  full: { chat: true, report: true },
  lite: { chat: false, report: false }
};

const INDUSTRIES = ['製造業', 'IT・システム', 'DX支援', '物流', '建設', 'クリエイティブ', '観光', '食品', '医療', 'プロモーション', 'コンサルティング'];

const DEFAULT_BUSINESSES = [
  {
    name: '相模金属工業株式会社',
    industries: ['製造業', 'DX支援'],
    locations: ['神奈川県 相模原市'],
    contacts: ['info@sagamimetal.jp', '042-111-0000'],
    url: 'https://sagamimetal.jp'
  },
  {
    name: '湘南セレクトフーズ株式会社',
    industries: ['食品', '小売'],
    locations: ['神奈川県 藤沢市'],
    contacts: ['contact@shonan-foods.jp', '0466-123-456'],
    url: 'https://shonan-foods.jp'
  },
  {
    name: '東都建設ホールディングス',
    industries: ['建設'],
    locations: ['東京都 町田市'],
    contacts: ['info@tohto-build.jp', '03-9876-5432'],
    url: 'https://tohto-build.jp'
  },
  {
    name: '厚木ロジスティクスサービス株式会社',
    industries: ['物流', 'IT・システム'],
    locations: ['神奈川県 厚木市'],
    contacts: ['support@atsugi-logi.jp', '046-222-9090'],
    url: 'https://atsugi-logi.jp'
  }
];

const OWNER_PROFILES = {
  '相模金属工業株式会社': {
    area: '神奈川県東部・東京',
    bio: '相模原市で創業70年。精密板金と試作加工を得意とし、製造ラインのIoT化やセンサー導入の社内実装実績があります。現場改善とDX推進をワンチームで伴走します。'
  },
  '湘南セレクトフーズ株式会社': {
    area: '二宮町',
    bio: '湘南エリアの食品メーカーとして、地場原料を活かした加工とEC展開を強みとしています。販路開拓とリブランディングを同時に進める企画力が特徴です。'
  },
  'メディカルリンク株式会社': {
    area: '神奈川県東部・東京',
    bio: '医療機関向けSaaSを提供し、導入・定着支援のカスタマーサクセス体制を内製しています。医療現場のワークフローに寄り添った改善提案が可能です。'
  },
  '東都建設ホールディングス': {
    area: '秦野市',
    bio: '首都圈の建設・土木案件を手掛ける中堅企業。安全教育や現場研修のデジタル化を進め、AR/VR研修や動画マニュアル制作のパートナーを探しています。'
  },
  '厚木ロジスティクスサービス株式会社': {
    area: '開成町',
    bio: '厚木エリアを中心に中距離輸送と倉庫運営を行う物流事業者です。ドライバーアプリや動態管理のPoC経験があり、現場の試行と改善サイクルを重視しています。'
  },
  '箱根旅館連合 推進室': {
    area: '箱根町',
    bio: '箱根地区の旅館・ホテルが参画する連合組織。訪日客向けの多言語対応や体験型プログラム開発を重点テーマとし、デジタル接客の強化を図っています。'
  },
  '平塚印刷株式会社': {
    area: '南足柄市',
    bio: 'BtoB向け販促物を制作する老舗印刷会社。企画から制作・納品までワンストップで対応し、ブランドトーン設計や営業資料リニューアルの支援実績が豊富です。'
  },
  '厚木ローカルストレージ株式会社': {
    area: '松田町',
    bio: '地域密着型の倉庫事業を展開し、余剰スペースを活用したマッチングサービスを構築中。営業プロモーションとDX活用に意欲的です。'
  },
  'テックリンクス合同会社': {
    area: '神奈川県東部・東京',
    bio: '製造業DXやIoT実装を専門とする小規模チーム。現場ヒアリングからPoC、定着化までをフルスタックで支援し、ハード・ソフト双方に対応します。'
  },
  '株式会社リッジワークス': {
    area: '小田原市',
    bio: '観光・クリエイティブ領域の制作会社。動画・LP制作に加え、多言語プロモーションやSNS広告運用を組み合わせた集客施策を得意とします。'
  },
  '株式会社ロジカルトレイル': {
    area: '山北町',
    bio: '物流・製造向けの業務改善コンサルティング会社。現場観察から改善提案、補助金活用のアドバイスまで提供し、短期集中のワークショップ運営に強みがあります。'
  }
};

const SEARCH_MODE_CONFIG = {
  order: {
    intent: 'receive',
    hint: '受注希望の事業者や登録事業者からパートナーを探せます。',
    resultLabel: '受注希望のカード',
    emptyTitle: '該当する受注希望が見つかりません',
    emptyMessage: 'キーワードや業種条件を見直す、取引エリアを広げるなどして再検索してください。',
    emptyPrimary: { label: '登録事業者一覧を見る', tab: 'directory' }
  },
  receive: {
    intent: 'order',
    hint: '公開中の発注案件から気になる仕事を探せます。',
    resultLabel: '発注案件',
    emptyTitle: '条件に合う発注案件が見つかりません',
    emptyMessage: 'フィルターを緩める、キーワードを減らす、または新規カードを投稿して募集しましょう。',
    emptyPrimary: { label: 'カードを投稿する', tab: 'post' }
  }
};

const state = {
  currentTab: 'search',
  activeVariant: 'lite',
  searchMode: 'receive',
  filters: {
    keywords: '',
    industry: [...INDUSTRIES],
    budget: '',
    location: []
  },
  businessSearchTerm: '',
  staffDashboardTab: 'matches',
  cards: [
    {
      id: 'CARD-101',
      title: '製造業DX推進の伴走パートナー募集',
      summary: '神奈川県で金属加工を営む企業が、IoTセンサー導入と生産ラインの可視化を推進するためのDX伴走パートナーを求めています。意思決定の早さと現場理解がポイントです。',
      budget: '30-100',
      budgetLabel: '30〜100万円',
      location: '神奈川県 相模原市',
      industries: ['製造業', 'DX支援'],
      intent: 'order',
      owner: '相模金属工業株式会社',
      response: '平均レスポンス 4h',
      status: 'published'
    },
    {
      id: 'CARD-102',
      title: '地域食品ブランドのEC立ち上げ支援',
      summary: '湘南エリアの食品メーカーが、自社ブランドの全国展開に向けてECサイト構築とデジタルマーケティング支援を求めています。食品物流経験者歓迎。',
      budget: '10-30',
      budgetLabel: '10〜30万円',
      location: '神奈川県 藤沢市',
      industries: ['小売', '食品'],
      intent: 'order',
      owner: '湘南セレクトフーズ株式会社',
      response: '平均レスポンス 8h',
      status: 'published'
    },
    {
      id: 'CARD-103',
      title: '医療機関向けカスタマーサクセス人材派遣',
      summary: '川崎市内のSaaS企業が、医療機関向け導入支援を行うカスタマーサクセス人材を短期派遣で募集。医療業界経験がある事業者歓迎。',
      budget: '100+',
      budgetLabel: '100万円〜',
      location: '神奈川県 川崎市',
      industries: ['IT・システム', '医療'],
      intent: 'order',
      owner: 'メディカルリンク株式会社',
      response: '平均レスポンス 6h',
      status: 'published'
    },
    {
      id: 'CARD-104',
      title: '中堅建設会社の安全教育動画制作',
      summary: '建設現場での安全教育を刷新するため、マイクロラーニング動画やARマニュアルの制作パートナーを探しています。建設現場の撮影経験があるとスムーズです。',
      budget: '30-100',
      budgetLabel: '30〜100万円',
      location: '東京都 町田市',
      industries: ['建設', 'クリエイティブ'],
      intent: 'order',
      owner: '東都建設ホールディングス',
      response: '平均レスポンス 12h',
      status: 'published'
    },
    {
      id: 'CARD-105',
      title: '地域密着型物流DX PoCパートナー',
      summary: '厚木市の物流会社が、配送ルート最適化とドライバー向けアプリ検証を行うPoCパートナーを募集。柔軟な改善提案ができる方を歓迎。',
      budget: '30-100',
      budgetLabel: '30〜100万円',
      location: '神奈川県 厚木市',
      industries: ['物流', 'IT・システム'],
      intent: 'order',
      owner: '厚木ロジスティクスサービス株式会社',
      response: '平均レスポンス 5h',
      status: 'published'
    },
    {
      id: 'CARD-106',
      title: '観光DX：英語対応チャットコンシェルジュ導入支援',
      summary: '箱根の旅館グループが、訪日客向けに多言語チャットボット導入とスタッフ教育を依頼できる事業者を探しています。',
      budget: '10-30',
      budgetLabel: '10〜30万円',
      location: '神奈川県 箱根町',
      industries: ['観光', 'IT・システム'],
      intent: 'order',
      owner: '箱根旅館連合 推進室',
      response: '平均レスポンス 9h',
      status: 'published'
    },
    {
      id: 'CARD-107',
      title: '老舗印刷会社の営業資料デザイン刷新',
      summary: '創業70年の印刷会社が、営業資料とブランドトーンの見直しを希望。BtoB向けのトンマナ設計に長けたデザイナーを募集します。',
      budget: '10-30',
      budgetLabel: '10〜30万円',
      location: '神奈川県 平塚市',
      industries: ['クリエイティブ'],
      intent: 'order',
      owner: '平塚印刷株式会社',
      response: '平均レスポンス 3h',
      status: 'published'
    },
    {
      id: 'CARD-108',
      title: '余剰倉庫スペースのマッチング支援',
      summary: '厚木市の倉庫事業者が、余剰スペースを地域中小企業向けにマッチングするためのプロモーション・営業支援パートナーを求めています。',
      budget: '30-100',
      budgetLabel: '30〜100万円',
      location: '神奈川県 厚木市',
      industries: ['物流', 'プロモーション'],
      intent: 'order',
      owner: '厚木ローカルストレージ株式会社',
      response: '平均レスポンス 7h',
      status: 'published'
    },
    {
      id: 'CARD-201',
      title: '製造業向けDX実装チームの受注パッケージ',
      summary: '相模原市を拠点に、IoTセンサー導入と可視化ツール構築をワンストップで支援します。現場ヒアリングからPoC、定着化まで伴走対応。製造ラインのデータ活用実績あり。',
      budget: '30-100',
      budgetLabel: '30〜100万円',
      location: '神奈川県 相模原市',
      industries: ['製造業', 'DX支援'],
      intent: 'receive',
      owner: 'テックリンクス合同会社',
      response: '平均レスポンス 2h',
      status: 'published'
    },
    {
      id: 'CARD-202',
      title: '観光プロモーションの多言語クリエイティブ制作',
      summary: '箱根エリアの観光施設向けに、英語・中国語対応の動画とLP制作を提供します。年間40件の観光案件を担当しており、SNS広告運用のセット提案も可能です。',
      budget: '10-30',
      budgetLabel: '10〜30万円',
      location: '神奈川県 小田原市',
      industries: ['観光', 'クリエイティブ'],
      intent: 'receive',
      owner: '株式会社リッジワークス',
      response: '平均レスポンス 3h',
      status: 'published'
    },
    {
      id: 'CARD-203',
      title: '物流業向け業務改善ワークショップの受注希望',
      summary: '現場観察から業務整理、改善提案のワークショップまでを3週間で実施します。倉庫・配送の改善実績多数。中小企業向けには補助金活用の相談も対応可能です。',
      budget: '30-100',
      budgetLabel: '30〜100万円',
      location: '神奈川県 厚木市',
      industries: ['物流', 'コンサルティング'],
      intent: 'receive',
      owner: '株式会社ロジカルトレイル',
      response: '平均レスポンス 4h',
      status: 'published'
    }
  ],
  applications: {
    inbox: [
      {
        id: 'APP-IN-401',
        company: '株式会社ミライロジスティクス',
        title: '物流DXコンサルティングのご提案',
        summary: '配送ルート最適化とスタッフ研修をワンストップで支援します。初回打合せはオンライン対応可能です。',
        receivedAt: '本日 09:24',
        industries: ['物流', 'DX支援'],
        cardId: 'CARD-105',
        cardOwner: '厚木ロジスティクスサービス株式会社',
        status: 'pending'
      },
      {
        id: 'APP-IN-402',
        company: '湘南クリエイト合同会社',
        title: 'ブランド刷新に関するご相談',
        summary: '印刷業界の知見を活かし、営業資料とウェブサイトの一貫性を設計します。',
        receivedAt: '昨日 18:11',
        industries: ['クリエイティブ'],
        cardId: 'CARD-107',
        cardOwner: '平塚印刷株式会社',
        status: 'pending'
      }
    ],
    sent: [
      {
        id: 'APP-OUT-501',
        company: '箱根旅館連合',
        title: '観光DXチャットボット導入のご支援',
        summary: '多言語対応のシナリオ作成とスタッフ教育のスケジュール案をお送りします。',
        sentAt: '本日 08:55',
        industries: ['観光', 'IT・システム'],
        status: 'waiting'
      }
    ]
  },
  mailQueue: [
    {
      id: 'MAIL-9001',
      company: '湘南セレクトフーズ株式会社',
      contact: 'contact@shonan-foods.jp',
      cardTitle: '地域食品ブランドのEC立ち上げ支援',
      type: 'マッチング通知（申請受付）',
      blockedAt: '本日 18:05',
      retryAt: '翌日 07:00',
      reason: '日次20件の上限超過',
      status: 'pending'
    },
    {
      id: 'MAIL-9002',
      company: '東都建設ホールディングス',
      contact: 'info@tohto-build.jp',
      cardTitle: '中堅建設会社の安全教育動画制作',
      type: 'マッチング通知（自動連絡）',
      blockedAt: '本日 17:52',
      retryAt: '翌日 07:00',
      reason: 'メールキュー停止：上限超過',
      status: 'pending'
    },
    {
      id: 'MAIL-9003',
      company: '株式会社ロジカルトレイル',
      contact: 'contact@logicaltrail.jp',
      cardTitle: '物流業向け業務改善ワークショップの受注希望',
      type: 'マッチング通知（督促）',
      blockedAt: '昨日 19:10',
      retryAt: '本日 07:00',
      reason: '送信上限リセット待ち',
      status: 'scheduled',
      scheduledFor: '本日 07:00 自動送付済'
    }
  ],
  mailQueueSelection: [],
  matches: [
    {
      id: 'MATCH-701',
      partner: '株式会社シティコントラクト',
      contact: {
        email: 'contact@city-contract.jp',
        phone: '03-1234-7890',
        url: 'https://city-contract.jp/contact'
      },
      cardId: 'CARD-104',
      cardOwner: '東都建設ホールディングス',
      cardTitle: '中堅建設会社の安全教育動画制作',
      matchedAt: '2024/07/12 14:21',
      matchedAtTimestamp: Date.now() - 2 * 24 * 60 * 60 * 1000,
      responseSla: '< 3h',
      notes: '承認後すぐに初回打合せを実施予定。',
      chatMessages: [
        {
          id: 'm-701-1',
          author: 'partner',
          text: 'マッチありがとうございます。安全教育動画の進め方についてご相談させてください。',
          timestamp: '09:12',
          createdAt: Date.now() - 20 * 60 * 1000
        },
        {
          id: 'm-701-2',
          author: 'self',
          text: 'こちらこそありがとうございます。要件を整理し、午後に資料をお送りします。',
          timestamp: '09:20',
          createdAt: Date.now() - 12 * 60 * 1000
        }
      ]
    }
  ],
  activeChat: null,
  chatSearchTerm: '',
  analytics: {
    matchTrend: [
      { label: '月', matches: 4, chats: 2, registrations: 6 },
      { label: '火', matches: 6, chats: 3, registrations: 7 },
      { label: '水', matches: 5, chats: 2, registrations: 5 },
      { label: '木', matches: 7, chats: 4, registrations: 9 },
      { label: '金', matches: 8, chats: 5, registrations: 10 },
      { label: '土', matches: 3, chats: 1, registrations: 4 },
      { label: '日', matches: 2, chats: 1, registrations: 3 }
    ]
  },
  industries: [...INDUSTRIES],
  locations: ['神奈川県', '東京都', '埼玉県', '千葉県', '静岡県'],
  budgets: [
    { value: '~10', label: '〜10万円' },
    { value: '10-30', label: '10〜30万円' },
    { value: '30-100', label: '30〜100万円' },
    { value: '100+', label: '100万円〜' }
  ]
};

const elements = {
  navItems: () => document.querySelectorAll('.nav-item'),
  tabPanels: () => document.querySelectorAll('.tab-panel'),
  cardGrid: () => document.querySelector('[data-card-grid]'),
  resultCount: () => document.querySelector('.result-count'),
  selectedFilters: () => document.querySelector('.selected-filters'),
  skeleton: () => document.querySelector('[data-skeleton]'),
  emptyState: () => document.querySelector('[data-empty]'),
  searchModeButtons: () => document.querySelectorAll('[data-search-mode]'),
  searchHint: () => document.querySelector('[data-search-hint]'),
  searchDirectory: () => document.querySelector('[data-search-directory]'),
  toastRegion: () => document.querySelector('.toast-region'),
  modalBackdrop: () => document.querySelector('[data-modal-backdrop]'),
  modalTitle: () => document.getElementById('modal-title'),
  modalBody: () => document.querySelector('.modal-body'),
  modalConfirm: () => document.querySelector('[data-modal-confirm]'),
  modalCancel: () => document.querySelector('[data-modal-cancel]'),
  searchInput: () => document.getElementById('searchKeywords'),
  variantOptions: () => document.querySelectorAll('[data-variant-select]'),
  cardForm: () => document.querySelector('[data-card-form]'),
  profileForm: () => document.querySelector('[data-profile-form]'),
  profilePreview: () => document.querySelector('[data-profile-preview]'),
  matchList: () => document.querySelector('[data-match-list]'),
  matchCount: () => document.querySelector('[data-match-count]'),
  inboxList: () => document.querySelector('[data-inbox-list]'),
  sentList: () => document.querySelector('[data-sent-list]'),
  chatList: () => document.querySelector('[data-chat-list]'),
  chatPane: () => document.querySelector('[data-chat-pane]'),
  businessDirectories: () => document.querySelectorAll('[data-business-directory]'),
  businessSearchInputs: () => document.querySelectorAll('[data-business-search]'),
  businessCounts: () => document.querySelectorAll('[data-business-count]'),
  staffTabButtons: () => document.querySelectorAll('[data-staff-tab]'),
  staffPanels: () => document.querySelectorAll('[data-staff-panel]')
};

let modalState = {
  resolve: null,
  onConfirm: null,
  confirmLabel: 'OK',
  cancelLabel: 'キャンセル'
};

function getVariantConfig(variant = state.activeVariant) {
  return VARIANTS[variant] || VARIANTS.lite;
}

function featureEnabled(feature) {
  const config = getVariantConfig();
  return Boolean(config?.[feature]);
}

function getSearchModeConfig(mode = state.searchMode) {
  return SEARCH_MODE_CONFIG[mode] || SEARCH_MODE_CONFIG.receive;
}

function getOwnerProfile(ownerName) {
  return OWNER_PROFILES[ownerName] || {};
}

function getTargetIntent(mode = state.searchMode) {
  const config = getSearchModeConfig(mode);
  return config.intent;
}

function updateEmptyState(config = getSearchModeConfig()) {
  const empty = elements.emptyState();
  if (!empty) return;
  const title = empty.querySelector('h2');
  const message = empty.querySelector('p');
  if (title) title.textContent = config.emptyTitle;
  if (message) message.textContent = config.emptyMessage;
  const primary = empty.querySelector('[data-open-tab]');
  if (primary) {
    const primaryConfig = config.emptyPrimary || {};
    primary.textContent = primaryConfig.label || primary.textContent;
    if (primaryConfig.tab) {
      primary.dataset.openTab = primaryConfig.tab;
    }
  }
}

function initVariantToggle() {
  elements.variantOptions().forEach((btn) => {
    btn.addEventListener('click', () => {
      applyVariant(btn.dataset.variantSelect);
    });
  });
}

function applyVariant(variant) {
  if (!VARIANTS[variant]) {
    return;
  }
  state.activeVariant = variant;
  updateVariantToggleUI();
  updateFeatureVisibility();
  if (!featureEnabled('chat')) {
    if (state.currentTab === 'chat') {
      activateTab('search');
    }
    state.activeChat = null;
    state.chatSearchTerm = '';
  }
  if (!state.filters.industry.length) {
    state.filters.industry = [...state.industries];
  }
  renderSelectedFilters();
  renderMatches();
  renderChatList();
  renderChatPane(featureEnabled('chat') ? state.activeChat : null);
  setSearchMode(state.searchMode);
  updateVariantCopies();
  renderBusinessDirectory();
  setStaffDashboardTab(state.staffDashboardTab);
}

function updateVariantToggleUI() {
  elements.variantOptions().forEach((btn) => {
    const active = btn.dataset.variantSelect === state.activeVariant;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', String(active));
  });
}

function updateFeatureVisibility() {
  const config = getVariantConfig();
  document.querySelectorAll('[data-feature]').forEach((el) => {
    if (el.dataset.featureOriginalAriaHidden === undefined) {
      el.dataset.featureOriginalAriaHidden = el.hasAttribute('aria-hidden') ? el.getAttribute('aria-hidden') : 'null';
    }
    const features = (el.dataset.feature || '').split(/\s+/).filter(Boolean);
    const enabled = features.every((feature) => Boolean(config[feature]));
    if (enabled) {
      const originalAria = el.dataset.featureOriginalAriaHidden;
      if (originalAria === 'null') {
        el.removeAttribute('aria-hidden');
      } else {
        el.setAttribute('aria-hidden', originalAria);
      }
      if (el.dataset.featurePrevHidden !== undefined) {
        el.hidden = el.dataset.featurePrevHidden === 'true';
        delete el.dataset.featurePrevHidden;
      }
    } else {
      el.dataset.featurePrevHidden = el.hidden ? 'true' : 'false';
      el.hidden = true;
      el.setAttribute('aria-hidden', 'true');
      if (el.classList.contains('active')) {
        el.classList.remove('active');
      }
    }
  });
}

function updateVariantCopies() {
  document.querySelectorAll('[data-variant-copy]').forEach((el) => {
    if (!el.dataset.variantOriginal) {
      el.dataset.variantOriginal = el.textContent.trim();
    }
    const variantKey = `variant${state.activeVariant.charAt(0).toUpperCase()}${state.activeVariant.slice(1)}`;
    const replacement = el.dataset[variantKey];
    el.textContent = replacement || el.dataset.variantOriginal;
  });
}

function initStaffTabs() {
  const buttons = elements.staffTabButtons();
  if (!buttons.length) return;
  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      setStaffDashboardTab(btn.dataset.staffTab);
    });
  });
  setStaffDashboardTab(state.staffDashboardTab);
}

function setStaffDashboardTab(tab) {
  if (tab === 'matches' && !featureEnabled('report')) {
    tab = 'mailQueue';
  }
  if (!tab) return;
  state.staffDashboardTab = tab;
  const buttons = elements.staffTabButtons();
  const panels = elements.staffPanels();
  buttons.forEach((btn) => {
    const active = btn.dataset.staffTab === tab;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-selected', String(active));
    btn.setAttribute('tabindex', active ? '0' : '-1');
    btn.disabled = btn.dataset.staffTab === 'matches' && !featureEnabled('report');
    btn.setAttribute('aria-disabled', String(btn.disabled));
  });
  panels.forEach((panel) => {
    const active = panel.dataset.staffPanel === tab;
    panel.classList.toggle('active', active);
    panel.hidden = !active;
  });
}

function init() {
  initVariantToggle();
  initNavigation();
  initSearch();
  initFilterChips();
  initCardForm();
  initProfileForm();
  initSegmentedControls();
  initSearchModeToggle();
  initApplications();
  initMatches();
  initBusinessDirectory();
  initTabLinks();
  initOverlayFlows();
  initAccessibilityTriggers();
  initDashboardActions();
  initStaffTabs();
  renderSelectedFilters();
  showSkeleton(true);
  setTimeout(() => {
    renderCards();
    showSkeleton(false);
  }, 420);
  applyVariant(state.activeVariant);
}

function initNavigation() {
  elements.navItems().forEach((btn) => {
    btn.addEventListener('click', () => {
      activateTab(btn.dataset.tab);
    });
  });
}

function activateTab(tab) {
  if (tab === 'chat' && !featureEnabled('chat')) {
    return;
  }
  state.currentTab = tab;
  elements.navItems().forEach((btn) => {
    const active = btn.dataset.tab === tab;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-selected', String(active));
  });
  elements.tabPanels().forEach((panel) => {
    const active = panel.id === `tab-${tab}`;
    panel.classList.toggle('active', active);
    panel.toggleAttribute('hidden', !active);
  });
  if (tab === 'chat') {
    renderChatList();
    if (state.activeChat) {
      renderChatPane(state.activeChat);
    }
  }
  if (tab === 'search') {
    setSearchMode(state.searchMode);
  }
  if (tab === 'directory') {
    renderBusinessDirectory();
  }
}

function initSearch() {
  const input = elements.searchInput();
  if (input) {
    input.addEventListener('input', (event) => {
      state.filters.keywords = event.target.value.trim();
      debounceFilter();
    });
    input.addEventListener('keydown', (event) => {
      if (event.key === 'Enter') {
        event.preventDefault();
        applyFilters();
      }
    });
  }
  const trigger = document.querySelector('[data-trigger-search]');
  if (trigger) {
    trigger.addEventListener('click', applyFilters);
  }
}

function initSearchModeToggle() {
  const buttons = elements.searchModeButtons();
  if (!buttons.length) return;
  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      setSearchMode(button.dataset.searchMode);
    });
  });
  setSearchMode(state.searchMode);
}

function setSearchMode(mode) {
  const buttons = elements.searchModeButtons();
  if (!buttons.length) return;
  const normalized = mode === 'order' ? 'order' : 'receive';
  state.searchMode = normalized;
  buttons.forEach((button) => {
    const active = button.dataset.searchMode === normalized;
    button.classList.toggle('active', active);
    button.setAttribute('aria-checked', String(active));
    button.setAttribute('aria-selected', String(active));
    button.setAttribute('tabindex', active ? '0' : '-1');
  });
  const config = getSearchModeConfig(normalized);
  const hint = elements.searchHint();
  if (hint) {
    hint.textContent = config.hint;
  }
  const directory = elements.searchDirectory();
  if (directory) {
    directory.hidden = normalized !== 'order';
  }
  updateEmptyState(config);
  renderCards();
  renderSelectedFilters();
  if (normalized === 'order') {
    renderBusinessDirectory();
  }
}

function initFilterChips() {
  document.querySelectorAll('[data-filter]').forEach((chip) => {
    chip.addEventListener('click', () => {
      openFilterModal(chip.dataset.filter);
    });
  });
}

function renderCards() {
  const grid = elements.cardGrid();
  if (!grid) return;
  const config = getSearchModeConfig();
  const targetIntent = getTargetIntent();
  const results = state.cards.filter((card) => {
    const cardIntent = card.intent || 'order';
    if (targetIntent && cardIntent !== targetIntent) {
      return false;
    }
    return filterCard(card);
  });
  const resultCount = elements.resultCount();
  if (resultCount) {
    resultCount.textContent = `${config.resultLabel} ${results.length} 件`;
  }
  grid.innerHTML = '';
  if (!results.length) {
    const empty = elements.emptyState();
    if (empty) empty.hidden = false;
    updateEmptyState(config);
    return;
  }
  const empty = elements.emptyState();
  if (empty) empty.hidden = true;
  results.forEach((card) => {
    grid.appendChild(renderCard(card));
  });
  updateEmptyState(config);
}

function filterCard(card) {
  const { keywords, industry, budget, location } = state.filters;
  const haystack = `${card.title} ${card.summary} ${card.industries.join(' ')}`.toLowerCase();
  if (keywords) {
    const terms = keywords.toLowerCase().split(/\s+/).filter(Boolean);
    const keywordMatches = terms.every((term) => haystack.includes(term));
    if (!keywordMatches) return false;
  }
  if (industry.length) {
    const matchesIndustry = industry.some((selected) => card.industries.includes(selected));
    if (!matchesIndustry) return false;
  }
  if (budget && card.budget !== budget) {
    return false;
  }
  if (location.length) {
    const matchesLocation = location.some((loc) => card.location.startsWith(loc));
    if (!matchesLocation) return false;
  }
  return true;
}

function renderCard(card) {
  const article = document.createElement('article');
  article.className = 'card';
  const intent = card.intent || 'order';
  const intentLabel = intent === 'receive' ? '受注希望' : '発注案件';
  const intentClass = intent === 'receive' ? 'card-intent card-intent--receive' : 'card-intent';
  const primaryLabel = intent === 'receive' ? '発注の相談をする' : '申請する';
  const secondaryLabel = intent === 'receive' ? 'サービス詳細' : '詳細を見る';
  const industries = card.industries && card.industries.length ? card.industries : ['業種未設定'];
  article.innerHTML = `
    <span class="${intentClass}" aria-label="カード種別">${intentLabel}</span>
    <div>
      <h2>${card.title}</h2>
      <p>${card.summary}</p>
    </div>
    <div class="card-meta">
      <span>予算帯：${card.budgetLabel}</span>
      <span>所在地：${card.location}</span>
      <span>${card.response}</span>
    </div>
    <div class="tag-list" role="list">
      ${industries.map((industry) => `<span class="tag" role="listitem">${industry}</span>`).join('')}
    </div>
    <div class="card-actions">
      <div class="action-buttons">
        <button class="btn" data-card-apply="${card.id}">${primaryLabel}</button>
        <button class="btn ghost" data-card-preview="${card.id}">${secondaryLabel}</button>
      </div>
    </div>
  `;
  return article;
}

let filterTimer;
function debounceFilter() {
  clearTimeout(filterTimer);
  filterTimer = setTimeout(applyFilters, 250);
}

function applyFilters() {
  if (!state.filters.industry.length) {
    state.filters.industry = [...state.industries];
  }
  showSkeleton(true);
  setTimeout(() => {
    renderCards();
    renderSelectedFilters();
    showSkeleton(false);
  }, 280);
}

function renderSelectedFilters() {
  const container = elements.selectedFilters();
  container.innerHTML = '';
  const { keywords, industry, budget, location } = state.filters;
  const createChip = (type, value, label) => {
    const chip = document.createElement('button');
    chip.type = 'button';
    chip.className = 'chip active';
    chip.dataset.removeFilter = type;
    chip.dataset.filterValue = value;
    chip.textContent = label;
    chip.setAttribute('aria-label', `${label} を解除`);
    container.appendChild(chip);
  };
  if (keywords) {
    createChip('keywords', 'keywords', `キーワード：${keywords}`);
  }
  industry.forEach((item) => createChip('industry', item, `業種：${item}`));
  if (budget) {
    const budgetLabel = state.budgets.find((b) => b.value === budget)?.label || budget;
    createChip('budget', budget, `予算帯：${budgetLabel}`);
  }
  location.forEach((loc) => createChip('location', loc, `所在地：${loc}`));
  if (!container.children.length) {
    const placeholder = document.createElement('span');
    placeholder.textContent = 'フィルター未選択';
    placeholder.style.color = 'var(--color-text-500)';
    container.appendChild(placeholder);
  }
}

document.addEventListener('click', (event) => {
  const removeTarget = event.target.closest('[data-remove-filter]');
  if (removeTarget) {
    const type = removeTarget.dataset.removeFilter;
    const value = removeTarget.dataset.filterValue;
    switch (type) {
      case 'keywords':
        state.filters.keywords = '';
        elements.searchInput().value = '';
        break;
      case 'industry':
        state.filters.industry = state.filters.industry.filter((item) => item !== value);
        break;
      case 'budget':
        state.filters.budget = '';
        break;
      case 'location':
        state.filters.location = state.filters.location.filter((item) => item !== value);
        break;
    }
    applyFilters();
  }
  const applyTarget = event.target.closest('[data-card-apply]');
  if (applyTarget) {
    const cardId = applyTarget.dataset.cardApply;
    const card = state.cards.find((c) => c.id === cardId);
    if (card) {
      openApplyModal(card);
    }
  }
  const staffTabTarget = event.target.closest('[data-staff-tab]');
  if (staffTabTarget && !staffTabTarget.disabled) {
    event.preventDefault();
    setStaffDashboardTab(staffTabTarget.dataset.staffTab);
    return;
  }
  const previewTarget = event.target.closest('[data-card-preview]');
  if (previewTarget) {
    const cardId = previewTarget.dataset.cardPreview;
    const card = state.cards.find((c) => c.id === cardId);
    if (card) {
      openCardPreview(card);
    }
  }
  const openTabTarget = event.target.closest('[data-open-tab]');
  if (openTabTarget) {
    const tab = openTabTarget.dataset.openTab;
    activateTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  const chatToggleTarget = event.target.closest('[data-chat-toggle]');
  if (chatToggleTarget) {
    if (!featureEnabled('chat')) return;
    event.preventDefault();
    toggleChat(chatToggleTarget.dataset.chatToggle);
    return;
  }
  const chatSendTarget = event.target.closest('[data-chat-send]');
  if (chatSendTarget) {
    if (!featureEnabled('chat')) return;
    event.preventDefault();
    sendChatMessage(chatSendTarget.dataset.chatSend);
    return;
  }
  const chatThreadTarget = event.target.closest('[data-chat-thread]');
  if (chatThreadTarget) {
    if (!featureEnabled('chat')) return;
    event.preventDefault();
    setActiveChat(chatThreadTarget.dataset.chatThread);
    return;
  }
  const exportMatchesTarget = event.target.closest('[data-export-matches]');
  if (exportMatchesTarget) {
    if (!featureEnabled('report')) return;
    event.preventDefault();
    exportMatchCsv();
    return;
  }
  const sendMailQueueTarget = event.target.closest('[data-mail-send-selected]');
  if (sendMailQueueTarget) {
    event.preventDefault();
    sendSelectedMailQueue();
    return;
  }
  const openFlowTarget = event.target.closest('[data-open-flow]');
  if (openFlowTarget) {
    const flow = openFlowTarget.dataset.openFlow;
    openFlow(flow);
  }
  const closeFlowTarget = event.target.closest('[data-close-flow]');
  if (closeFlowTarget) {
    const section = closeFlowTarget.closest('.overlay-flow');
    if (section) {
      closeFlow(section.dataset.flow);
    }
  }
  const suggestTarget = event.target.closest('[data-suggest]');
  if (suggestTarget) {
    handleSuggestion(suggestTarget.dataset.suggest);
  }
  const previewProfileTarget = event.target.closest('[data-preview-profile]');
  if (previewProfileTarget) {
    openProfilePreviewModal();
  }
  const sampleTarget = event.target.closest('[data-open-sample]');
  if (sampleTarget) {
    openSampleCardTemplate();
  }
  const exportTarget = event.target.closest('[data-export-snapshot]');
  if (exportTarget) {
    if (!featureEnabled('report')) return;
    simulateExport();
  }
  const applyTabTarget = event.target.closest('[data-apply-tab]');
  if (applyTabTarget) {
    const tab = applyTabTarget.dataset.applyTab;
    switchApplyTab(tab);
  }
  const applyActionTarget = event.target.closest('[data-apply-action]');
  if (applyActionTarget) {
    handleApplicationAction(applyActionTarget.dataset.applyAction, applyActionTarget.dataset.applyId, applyActionTarget.dataset.applyTab);
  }
  const copyTarget = event.target.closest('[data-copy-contact]');
  if (copyTarget) {
    copyToClipboard(copyTarget.dataset.copyContact);
  }
  const mailTarget = event.target.closest('[data-open-mail]');
  if (mailTarget) {
    window.location.href = `mailto:${mailTarget.dataset.openMail}`;
  }
  const telTarget = event.target.closest('[data-open-tel]');
  if (telTarget) {
    window.location.href = `tel:${telTarget.dataset.openTel}`;
  }
});

document.addEventListener('change', (event) => {
  const mailSelect = event.target.closest('[data-mail-select]');
  if (mailSelect) {
    toggleMailSelection(mailSelect.dataset.mailSelect, event.target.checked);
    return;
  }
  const mailSelectAll = event.target.closest('[data-mail-select-all]');
  if (mailSelectAll) {
    toggleAllMailSelection(event.target.checked);
  }
});

function showSkeleton(show) {
  const skeleton = elements.skeleton();
  skeleton.hidden = !show;
}

function openFilterModal(type) {
  let content;
  let multi = true;
  let options = [];
  switch (type) {
    case 'industry':
      options = state.industries;
      break;
    case 'budget':
      options = state.budgets.map((item) => item.label);
      multi = false;
      break;
    case 'location':
      options = state.locations;
      break;
  }
  content = document.createElement('div');
  content.className = 'filter-panel';
  const titleMap = {
    industry: '業種を選択',
    budget: '予算帯を選択',
    location: '所在地を選択'
  };
  const description = {
    industry: '複数選択可能です。',
    budget: '最適な予算帯を1つ選択してください。',
    location: '主要な活動エリアを選択します。'
  };
  const currentValues = {
    industry: state.filters.industry,
    budget: state.filters.budget,
    location: state.filters.location
  };
  const list = document.createElement('div');
  list.className = 'filter-options';
  options.forEach((option, index) => {
    const id = `${type}-${index}`;
    const label = document.createElement('label');
    const input = document.createElement('input');
    input.type = multi ? 'checkbox' : 'radio';
    const value = type === 'budget' ? state.budgets[index].value : option;
    input.value = value;
    input.name = `filter-${type}`;
    if (multi) {
      input.checked = currentValues[type]?.includes(value);
    } else {
      input.checked = currentValues[type] === value;
    }
    label.htmlFor = id;
    input.id = id;
    label.appendChild(input);
    const span = document.createElement('span');
    span.textContent = option;
    label.appendChild(span);
    list.appendChild(label);
  });
  content.innerHTML = `
    <h2>${titleMap[type]}</h2>
    <p>${description[type]}</p>
  `;
  content.appendChild(list);
  openModal({
    title: titleMap[type],
    content,
    confirmLabel: '適用',
    onConfirm: () => {
      const selected = Array.from(list.querySelectorAll('input:checked')).map((input) => input.value);
      if (type === 'industry') {
      state.filters.industry = selected;
      } else if (type === 'budget') {
        state.filters.budget = selected[0] || '';
      } else if (type === 'location') {
        state.filters.location = selected;
      }
      applyFilters();
    }
  });
}

function initCardForm() {
  const form = elements.cardForm();
  if (!form) return;
  const syncIntentControl = () => {
    const intentControl = form.querySelector('[data-card-intent]');
    const intentInput = form.querySelector('input[name="intent"]');
    if (!intentControl || !intentInput) return;
    const value = intentInput.value || 'order';
    intentControl.querySelectorAll('.segment').forEach((btn) => {
      const active = btn.dataset.intent === value;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-checked', String(active));
    });
  };
  form.addEventListener('reset', () => {
    setTimeout(syncIntentControl, 0);
  });
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const formData = new FormData(form);
    const title = formData.get('title');
    const summary = formData.get('summary');
    if (!title || !summary) {
      showToast({
        title: '入力エラー',
        message: '必須項目を確認してください。',
        variant: 'error'
      });
      const firstInvalid = form.querySelector(':invalid');
      if (firstInvalid) firstInvalid.focus();
      return;
    }
    const industriesInput = (formData.get('industries') || '')
      .split(/[、,\n]+/)
      .map((text) => text.trim())
      .filter(Boolean)
      .slice(0, 3);
    const intent = formData.get('intent') || 'order';
    openModal({
      title: '保存内容を確認',
      content: createCardPreviewNode({
        title,
        summary,
        budget: state.budgets.find((item) => item.value === formData.get('budget'))?.label || '未設定',
        location: formData.get('location') || '任意未入力',
        industries: industriesInput,
        intent
      }),
      confirmLabel: 'この内容で保存',
      onConfirm: () => {
        showToast({
          title: 'カードを保存しました',
          message: '公開ステータスとコンプライアンスチェックへ進みます。',
          variant: 'success'
        });
        form.reset();
        syncIntentControl();
      }
    });
  });
}

function createCardPreviewNode(card) {
  const wrapper = document.createElement('div');
  wrapper.className = 'profile-card';
  const intent = card.intent || 'order';
  const intentLabel = intent === 'receive' ? '受注希望（サービス紹介）' : '発注案件';
  wrapper.innerHTML = `
    <h3>${card.title}</h3>
    <p class="profile-tag">タイプ：${intentLabel}</p>
    <p class="profile-tag">予算帯：${card.budget}</p>
    <p class="profile-contact">所在地：${card.location}</p>
    <p class="profile-bio">${card.summary}</p>
    <div class="tag-list">${(card.industries && card.industries.length ? card.industries : ['業種未設定'])
      .map((industry) => `<span class="tag">${industry}</span>`)
      .join('')}</div>
  `;
  return wrapper;
}

function initProfileForm() {
  const form = elements.profileForm();
  if (!form) return;
  const preview = elements.profilePreview();
  let photoPreviewUrl = '';
  const renderPreview = () => {
    const formData = new FormData(form);
    const company = formData.get('company') || '会社名がここに表示されます';
    const industry = formData.get('industry');
    const area = formData.get('area');
    const email = formData.get('email') || 'メールアドレス（非公開）';
    const bio = formData.get('bio') || '自己紹介を入力するとここに表示されます。最大1000字。';
    const tagParts = [industry, area].filter(Boolean).join(' / ');
    const tagsText = tagParts || '業種・エリアを設定してください';
    const safeCompany = escapeHtml(company);
    const safeTags = escapeHtml(tagsText);
    const safeEmail = escapeHtml(email);
    const safeBio = escapeHtml(bio);
    const photoMarkup = photoPreviewUrl
      ? `<div class="profile-photo"><img src="${photoPreviewUrl}" alt="${safeCompany}の写真" /></div>`
      : '<div class="profile-photo placeholder" aria-hidden="true">写真を追加</div>';
    preview.innerHTML = `
      ${photoMarkup}
      <h3>${safeCompany}</h3>
      <p class="profile-tag">${safeTags}</p>
      <p class="profile-contact">メール：${safeEmail}（マッチ成立で自動開示）</p>
      <p class="profile-bio">${safeBio}</p>
    `;
  };
  const photoInput = form.querySelector('[data-profile-photo]');
  if (photoInput) {
    photoInput.addEventListener('change', () => {
      if (photoPreviewUrl && photoPreviewUrl.startsWith('blob:')) {
        URL.revokeObjectURL(photoPreviewUrl);
      }
      const [file] = photoInput.files || [];
      if (file) {
        photoPreviewUrl = URL.createObjectURL(file);
      } else {
        photoPreviewUrl = '';
      }
      renderPreview();
    });
  }
  form.addEventListener('input', renderPreview);
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const invalid = form.querySelector(':invalid');
    if (invalid) {
      invalid.focus();
      showToast({
        title: '入力エラー',
        message: '必須項目を確認してください。',
        variant: 'error'
      });
      return;
    }
    showToast({
      title: 'プロフィールを更新',
      message: '公開プロフィールが更新されました。',
      variant: 'success'
    });
  });
  renderPreview();
}

function initSegmentedControls() {
  document.querySelectorAll('.segmented-control').forEach((control) => {
    const buttons = control.querySelectorAll('.segment');
    const hiddenInput = control.parentElement.querySelector('input[type="hidden"]');
    buttons.forEach((button) => {
      button.addEventListener('click', () => {
        buttons.forEach((btn) => {
          btn.classList.toggle('active', btn === button);
          btn.setAttribute('aria-checked', String(btn === button));
        });
        if (hiddenInput) {
          hiddenInput.value = button.dataset.status || button.dataset.range || button.dataset.intent || '';
        }
      });
    });
  });
}

function initApplications() {
  renderApplications();
}

function renderApplications() {
  const inbox = elements.inboxList();
  const sent = elements.sentList();
  inbox.innerHTML = '';
  sent.innerHTML = '';
  if (!state.applications.inbox.length) {
    inbox.innerHTML = '<li class="timeline-placeholder">受信中の申請はありません。新しい案件に申請を送りましょう。</li>';
  } else {
    state.applications.inbox.forEach((item) => inbox.appendChild(createApplicationItem(item, 'inbox')));
  }
  if (!state.applications.sent.length) {
    sent.innerHTML = '<li class="timeline-placeholder">送信済み申請はまだありません。気になるカードに申請しましょう。</li>';
  } else {
    state.applications.sent.forEach((item) => sent.appendChild(createApplicationItem(item, 'sent')));
  }
}

function createApplicationItem(item, tab) {
  const li = document.createElement('li');
  li.className = 'timeline-item';
  li.innerHTML = `
    <div class="timeline-header">
      <span>${item.company}</span>
      <span>${tab === 'inbox' ? item.receivedAt : item.sentAt}</span>
    </div>
    <div class="timeline-body">
      <strong>${item.title}</strong>
      <p>${item.summary}</p>
      <div class="tag-list">${(item.industries || []).map((industry) => `<span class="tag">${industry}</span>`).join('')}</div>
      ${item.comment ? `<p class="timeline-comment">${escapeHtml(item.comment)}</p>` : ''}
    </div>
  `;
  const actions = document.createElement('div');
  actions.className = 'apply-actions';
  if (tab === 'inbox') {
    if (item.status === 'pending') {
      actions.innerHTML = `
        <button class="btn" data-apply-action="approve" data-apply-id="${item.id}" data-apply-tab="${tab}">承認して連絡先を開示</button>
        <button class="btn ghost" data-apply-action="decline" data-apply-id="${item.id}" data-apply-tab="${tab}">却下</button>
      `;
    } else {
      actions.innerHTML = `<span class="secondary-text">対応済み</span>`;
    }
  } else {
    actions.innerHTML = `
      <button class="btn ghost" data-apply-action="cancel" data-apply-id="${item.id}" data-apply-tab="${tab}">申請を取消</button>
    `;
  }
  li.appendChild(actions);
  return li;
}

function handleApplicationAction(action, id, tab) {
  if (tab === 'inbox') {
    const item = state.applications.inbox.find((app) => app.id === id);
    if (!item) return;
    if (action === 'approve') {
      item.status = 'approved';
      showToast({
        title: '相互承認が成立',
        message: `${item.company}と連絡先を共有しました。`,
        variant: 'success'
      });
      const now = new Date();
      const card = item.cardId ? state.cards.find((c) => c.id === item.cardId) : null;
      const cardOwner = item.cardOwner || card?.owner || '自社';
      const newMatch = {
        id: `MATCH-${Math.floor(Math.random() * 900 + 100)}`,
        partner: item.company,
        contact: {
          email: 'intro@example.com',
          phone: '042-000-9999',
          url: 'https://example.com/contact'
        },
        cardId: item.cardId || null,
        cardOwner,
        cardTitle: item.title,
        matchedAt: now.toLocaleString('ja-JP'),
        matchedAtTimestamp: now.getTime(),
        responseSla: '< 6h',
        notes: '次回アクション：初回ヒアリング日程調整',
        chatMessages: [
          {
            id: `m-${now.getTime()}-1`,
            author: 'partner',
            text: 'マッチありがとうございます。こちらの要望を共有させてください。',
            timestamp: formatTime(new Date()),
            createdAt: now.getTime()
          }
        ]
      };
      state.matches.push(newMatch);
      setActiveChat(newMatch.id);
    }
    if (action === 'decline') {
      state.applications.inbox = state.applications.inbox.filter((app) => app.id !== id);
      showToast({
        title: '申請を却下しました',
        message: '相手には丁寧なメッセージを自動送信します。',
        variant: 'neutral'
      });
    }
  } else {
    const item = state.applications.sent.find((app) => app.id === id);
    if (!item) return;
    if (action === 'cancel') {
      openModal({
        title: '申請を取消しますか？',
        content: `<p>取消すると相手側のタイムラインからも削除されます。</p>`,
        confirmLabel: '取消する',
        onConfirm: () => {
          state.applications.sent = state.applications.sent.filter((app) => app.id !== id);
          renderApplications();
          showToast({
            title: '申請を取り消しました',
            message: '再申請する場合は案件詳細から行えます。',
            variant: 'neutral'
          });
        }
      });
      return;
    }
  }
  renderApplications();
}

function initMatches() {
  renderMatches();
}

function renderMatches() {
  const list = elements.matchList();
  const countEl = elements.matchCount();
  list.innerHTML = '';
  const chatEnabled = featureEnabled('chat');
  if (!state.matches.length) {
    const empty = document.createElement('article');
    empty.className = 'match-card match-card--empty';
    const helperText = chatEnabled
      ? '検索結果から気になるパートナーに申請することで、連絡先が自動で開示されます。チャットでの初回調整にも対応できます。'
      : '検索結果から気になるパートナーに申請することで、連絡先が自動で開示されます。電話やメールで初回調整を進めましょう。';
    empty.innerHTML = `
      <h2>まだマッチはありません</h2>
      <p>${helperText}</p>
      <button class="btn" data-open-tab="search">案件を探す</button>
    `;
    list.appendChild(empty);
  } else {
    state.matches.slice().reverse().forEach((match) => {
      list.appendChild(createMatchCard(match));
    });
  }
  countEl.textContent = state.matches.length;
  renderStaffDashboard();
  renderBusinessDirectory();
}

function renderChatList() {
  const container = elements.chatList();
  if (!container) return;
  if (!featureEnabled('chat')) {
    container.innerHTML = '';
    return;
  }
  const term = (state.chatSearchTerm || '').toLowerCase();
  const chats = state.matches
    .filter((match) => match.chatMessages && match.chatMessages.length)
    .map((match) => {
      const lastMessage = match.chatMessages[match.chatMessages.length - 1];
      const createdAt = lastMessage?.createdAt ?? Date.now();
      const owner = resolveCardOwner(match);
      return {
        id: match.id,
        partner: match.partner,
        owner,
        cardTitle: match.cardTitle,
        lastMessage,
        createdAt
      };
    })
    .filter((item) => {
      if (!term) return true;
      const body = `${item.partner} ${item.owner} ${item.cardTitle} ${item.lastMessage?.text || ''}`.toLowerCase();
      return body.includes(term);
    })
    .sort((a, b) => b.createdAt - a.createdAt);

  const searchValue = escapeHtml(state.chatSearchTerm || '');
  const listMarkup = chats
    .map((item) => {
      const activeClass = state.activeChat === item.id ? 'chat-thread-preview--active' : '';
      const previewText = item.lastMessage?.text ? truncateText(item.lastMessage.text, 60) : 'メッセージはまだありません';
      const previewTime = item.lastMessage?.timestamp || '';
      return `
        <li class="chat-thread-preview ${activeClass}" data-chat-thread="${item.id}">
          <div class="chat-thread-preview__title">${escapeHtml(item.partner)}</div>
          <div class="chat-thread-preview__meta">
            <span>${escapeHtml(item.owner)} → ${escapeHtml(item.partner)}</span>
            <span>${escapeHtml(previewTime)}</span>
          </div>
          <p class="chat-thread-preview__excerpt">${escapeHtml(previewText)}</p>
        </li>
      `;
    })
    .join('');

  container.innerHTML = `
    <div class="chat-list__head">
      <h2 class="chat-list__title">チャット ${chats.length} 件</h2>
    </div>
    <div class="chat-search">
      <input type="search" placeholder="会社名・案件名・本文で検索" data-chat-search value="${searchValue}" />
    </div>
    <ul>
      ${listMarkup || '<li class="chat-thread-preview"><p class="chat-thread-preview__excerpt">まだチャットはありません。マッチからチャットを開始するとここに表示されます。</p></li>'}
    </ul>
  `;

  const searchInput = container.querySelector('[data-chat-search]');
  if (searchInput) {
    searchInput.addEventListener('input', (event) => {
      state.chatSearchTerm = event.target.value;
      renderChatList();
    });
  }
}

function renderChatPane(matchId) {
  const pane = elements.chatPane();
  if (!pane) return;
  if (!featureEnabled('chat')) {
    pane.innerHTML = '';
    return;
  }
  if (!matchId) {
    pane.innerHTML = `
      <div class="chat-pane__placeholder">
        <h2>スレッドを選択してください</h2>
        <p>マッチ一覧からチャットを開始した相手がここに表示されます。メール・電話と併用して初回調整を進めましょう。</p>
      </div>
    `;
    return;
  }
  const match = state.matches.find((item) => item.id === matchId);
  if (!match) {
    pane.innerHTML = `
      <div class="chat-pane__placeholder">
        <h2>チャットが見つかりません</h2>
        <p>再読み込みしても表示されない場合は管理者にお問い合わせください。</p>
      </div>
    `;
    return;
  }
  const messages = match.chatMessages || [];
  const owner = resolveCardOwner(match);
  const conversation = messages.length
    ? messages
        .map((message) => {
          const direction = message.author === 'self' ? 'outbound' : 'inbound';
          return `
            <div class="chat-message ${direction}">
              <p>${escapeHtml(message.text)}</p>
              <span>${message.author === 'self' ? '自社' : '相手'} ｜ ${escapeHtml(message.timestamp || '')}</span>
            </div>
          `;
        })
        .join('')
    : '<div class="chat-empty">まだメッセージはありません。挨拶から始めましょう。</div>';

  pane.innerHTML = `
    <div class="chat-pane__header">
      <div>
        <h2>${escapeHtml(match.partner)}</h2>
        <p class="chat-pane__meta">カード事業者：${escapeHtml(owner)} ｜ 申請事業者：${escapeHtml(match.partner)} ｜ 成立日時：${escapeHtml(match.matchedAt)}</p>
        <p class="chat-pane__meta">案件：${escapeHtml(match.cardTitle)}</p>
      </div>
      <div class="contact-list">
        <span>メール：<strong>${escapeHtml(match.contact.email)}</strong> <button class="icon-button" data-copy-contact="${escapeHtml(match.contact.email)}" aria-label="メールアドレスをコピー">📋</button></span>
        <span>電話：<strong>${escapeHtml(match.contact.phone)}</strong> <button class="icon-button" data-copy-contact="${escapeHtml(match.contact.phone)}" aria-label="電話番号をコピー">📋</button></span>
        <span>サイト：<a href="${escapeHtml(match.contact.url)}" target="_blank" rel="noopener">${escapeHtml(match.contact.url)}</a></span>
      </div>
    </div>
    <div class="match-chat open" data-chat-panel="${match.id}">
      <div class="match-chat__label">チャット履歴</div>
      <div class="chat-thread">${conversation}</div>
      <div class="chat-input-row">
        <label class="visually-hidden" for="chat-pane-${match.id}">メッセージを入力</label>
        <textarea id="chat-pane-${match.id}" data-chat-input="${match.id}" rows="3" placeholder="メッセージを入力（Ctrl+Enterで送信）"></textarea>
        <button class="btn" data-chat-send="${match.id}">送信</button>
      </div>
    </div>
  `;
  setTimeout(() => {
    const thread = pane.querySelector('.chat-thread');
    if (thread) {
      thread.scrollTop = thread.scrollHeight;
    }
  }, 0);
}

function resolveCardOwner(match) {
  if (match.cardOwner) return match.cardOwner;
  if (match.cardId) {
    const card = state.cards.find((c) => c.id === match.cardId);
    if (card && card.owner) return card.owner;
  }
  return '自社';
}

function collectBusinesses() {
  const map = new Map();
  const ensureEntry = (name) => {
    if (!name) return null;
    if (!map.has(name)) {
      map.set(name, {
        id: `BUS-${map.size + 1}`,
        name,
        industries: new Set(),
        locations: new Set(),
        highlights: new Set(),
        cards: new Set(),
        contacts: new Set(),
        lastInteraction: null
      });
    }
    return map.get(name);
  };

  DEFAULT_BUSINESSES.forEach((business) => {
    const entry = ensureEntry(business.name);
    if (!entry) return;
    (business.industries || []).forEach((industry) => entry.industries.add(industry));
    (business.locations || []).forEach((location) => entry.locations.add(location));
    (business.contacts || []).forEach((contact) => entry.contacts.add(contact));
    if (business.url) entry.cards.add(business.url);
  });

  state.cards.forEach((card) => {
    const entry = ensureEntry(card.owner);
    if (!entry) return;
    (card.industries || []).forEach((industry) => entry.industries.add(industry));
    if (card.location) entry.locations.add(card.location);
    entry.cards.add(card.title);
  });

  state.matches.forEach((match) => {
    const partnerEntry = ensureEntry(match.partner);
    if (partnerEntry) {
      if (match.contact?.email) partnerEntry.contacts.add(match.contact.email);
      if (match.contact?.phone) partnerEntry.contacts.add(match.contact.phone);
      if (match.matchedAtTimestamp) {
        const current = partnerEntry.lastInteraction || 0;
        partnerEntry.lastInteraction = Math.max(current, match.matchedAtTimestamp);
      }
    }
    const owner = resolveCardOwner(match);
    const ownerEntry = ensureEntry(owner);
    if (ownerEntry) {
      if (match.matchedAtTimestamp) {
        const current = ownerEntry.lastInteraction || 0;
        ownerEntry.lastInteraction = Math.max(current, match.matchedAtTimestamp);
      }
    }
  });

  [...state.applications.inbox, ...state.applications.sent].forEach((application) => {
    const entry = ensureEntry(application.company);
    if (!entry) return;
    if (application.industries) {
      application.industries.forEach((industry) => entry.industries.add(industry));
    }
  });

  return Array.from(map.values())
    .map((entry) => ({
      ...entry,
      industries: Array.from(entry.industries),
      locations: Array.from(entry.locations),
      highlights: Array.from(entry.highlights),
      cards: Array.from(entry.cards),
      contacts: Array.from(entry.contacts),
      lastInteraction: entry.lastInteraction
    }))
    .sort((a, b) => a.name.localeCompare(b.name, 'ja'));
}

function renderBusinessDirectory() {
  const containers = elements.businessDirectories();
  if (!containers.length) return;
  const businesses = collectBusinesses();
  const term = (state.businessSearchTerm || '').toLowerCase();
  const filtered = businesses.filter((business) => {
    if (!term) return true;
    const haystack = [
      business.name,
      business.industries.join(' '),
      business.locations.join(' '),
      business.cards.join(' ')
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(term);
  });
  const emptyMarkup =
    '<li class="business-directory__empty">該当する事業者が見つかりません。条件を緩めてお試しください。</li>';
  let listMarkup = '';
  if (filtered.length) {
    const formatter = new Intl.DateTimeFormat('ja-JP', { month: 'short', day: 'numeric' });
    listMarkup = filtered
      .map((business) => {
        const industries = business.industries.length ? business.industries.join(' / ') : '業種情報なし';
        const locations = business.locations.length ? business.locations.join(' / ') : '所在地情報なし';
        const activity = business.lastInteraction
          ? `最終マッチ：${formatter.format(new Date(business.lastInteraction))}`
          : '';
        const contacts = business.contacts.length
          ? business.contacts.map((contact) => `<span>${escapeHtml(contact)}</span>`).join(' / ')
          : '未登録';
        return `
          <li class="business-directory__item">
            <div class="business-directory__head">
              <h2>${escapeHtml(business.name)}</h2>
              <p class="business-directory__meta">業種：${escapeHtml(industries)}</p>
              <p class="business-directory__meta">所在地：${escapeHtml(locations)}</p>
            </div>
            <div class="business-directory__profile">
              <p class="business-directory__contacts">連絡先：${contacts}</p>
              ${activity ? `<p class="business-directory__activity">${activity}</p>` : ''}
            </div>
          </li>
        `;
      })
      .join('');
  }
  containers.forEach((container) => {
    const list = container.querySelector('[data-business-list]');
    const countEl = container.querySelector('[data-business-count]');
    if (!list || !countEl) return;
    countEl.textContent = `${filtered.length} 社`;
    list.innerHTML = filtered.length ? listMarkup : emptyMarkup;
  });
}

function initBusinessDirectory() {
  const inputs = Array.from(elements.businessSearchInputs());
  if (inputs.length) {
    inputs.forEach((input) => {
      input.value = state.businessSearchTerm;
      input.addEventListener('input', (event) => {
        state.businessSearchTerm = event.target.value;
        syncBusinessSearchInputs(event.target);
        renderBusinessDirectory();
      });
    });
  }
  syncBusinessSearchInputs();
  renderBusinessDirectory();
}

function syncBusinessSearchInputs(source) {
  elements.businessSearchInputs().forEach((input) => {
    if (!source || input !== source) {
      input.value = state.businessSearchTerm;
    }
  });
}

function renderMailQueue() {
  const body = document.querySelector('[data-mail-rows]');
  const countEl = document.querySelector('[data-mail-count]');
  const selectAll = document.querySelector('[data-mail-select-all]');
  const sendBtn = document.querySelector('[data-mail-send-selected]');
  if (!body) return;
  const selected = new Set(state.mailQueueSelection);
  const selectable = state.mailQueue.filter((item) => item.status !== 'scheduled');
  if (countEl) {
    countEl.textContent = `${state.mailQueue.length} 件が送信待ち`;
  }
  if (sendBtn) {
    sendBtn.disabled = !selected.size;
    sendBtn.textContent = selected.size ? `${selected.size}件を翌日送付` : '翌日一括送付';
  }
  if (selectAll) {
    const allChecked = selectable.length > 0 && selectable.every((item) => selected.has(item.id));
    const someChecked = selectable.some((item) => selected.has(item.id));
    selectAll.checked = allChecked;
    selectAll.indeterminate = !allChecked && someChecked;
  }
  if (!state.mailQueue.length) {
    body.innerHTML =
      '<tr><td colspan="6" class="mail-queue__empty">未送信のメールはありません。送信上限を超過するとここに表示されます。</td></tr>';
    return;
  }
  const rows = state.mailQueue
    .map((item) => {
      const disabled = item.status === 'scheduled';
      const checked = selected.has(item.id);
      const statusBadge =
        item.status === 'scheduled'
          ? '<span class="mail-status scheduled">送付予約済</span>'
          : '<span class="mail-status">送付待ち</span>';
      const retryLabel = escapeHtml(item.scheduledFor || item.retryAt || '翌営業日 朝');
      return `
        <tr>
          <td>
            <input type="checkbox" data-mail-select="${item.id}" ${disabled ? 'disabled' : ''} ${
              checked ? 'checked' : ''
            } aria-label="${escapeHtml(item.company)}を選択" />
          </td>
          <td>
            <p class="mail-queue__target">${escapeHtml(item.company)}</p>
            <p class="mail-queue__meta">${escapeHtml(item.contact)}</p>
          </td>
          <td>
            <p class="mail-queue__target">${escapeHtml(item.cardTitle)}</p>
            <p class="mail-queue__meta">${escapeHtml(item.type || 'マッチング通知')}</p>
          </td>
          <td>
            <p class="mail-queue__reason">${escapeHtml(item.reason || '送信上限超過')}</p>
          </td>
          <td>
            <p class="mail-queue__target">${escapeHtml(item.blockedAt || '-')}</p>
          </td>
          <td>
            <p class="mail-queue__target">${retryLabel}</p>
            ${statusBadge}
          </td>
        </tr>
      `;
    })
    .join('');
  body.innerHTML = rows;
}

function toggleMailSelection(id, checked) {
  const selection = new Set(state.mailQueueSelection);
  if (checked) {
    selection.add(id);
  } else {
    selection.delete(id);
  }
  state.mailQueueSelection = Array.from(selection);
  renderMailQueue();
}

function toggleAllMailSelection(checked) {
  if (checked) {
    state.mailQueueSelection = state.mailQueue.filter((item) => item.status !== 'scheduled').map((item) => item.id);
  } else {
    state.mailQueueSelection = [];
  }
  renderMailQueue();
}

function getNextMorningLabel() {
  const next = new Date();
  next.setDate(next.getDate() + 1);
  next.setHours(7, 0, 0, 0);
  return next.toLocaleString('ja-JP', { month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' });
}

function sendSelectedMailQueue() {
  const selected = new Set(state.mailQueueSelection);
  if (!selected.size) return;
  const nextMorning = getNextMorningLabel();
  state.mailQueue = state.mailQueue.map((item) => {
    if (!selected.has(item.id)) return item;
    return {
      ...item,
      status: 'scheduled',
      scheduledFor: `${nextMorning} 自動送付予定`
    };
  });
  state.mailQueueSelection = [];
  renderMailQueue();
  showToast({
    title: '翌日送付を予約',
    message: `${selected.size}件の未送信メールを ${nextMorning} に送付するキューへ移動しました。`,
    variant: 'success'
  });
}

function renderStaffDashboard() {
  const matches = state.matches;
  const totalMatches = matches.length;
  const chatMatchesCount = matches.filter((match) => match.chatMessages && match.chatMessages.length).length;
  const totalBusinesses = new Set([
    ...matches.map((match) => match.partner),
    ...matches.map((match) => resolveCardOwner(match))
  ]).size;
  renderMailQueue();

  const matchTotalEl = document.querySelector('[data-kpi="matchTotal"]');
  const matchBusinessEl = document.querySelector('[data-kpi="matchBusinesses"]');
  const chatMatchEl = document.querySelector('[data-kpi="chatMatches"]');
  if (matchTotalEl) matchTotalEl.textContent = totalMatches;
  if (matchBusinessEl) matchBusinessEl.textContent = totalBusinesses;
  if (chatMatchEl) chatMatchEl.textContent = featureEnabled('chat') ? chatMatchesCount : '--';

  const cardsEl = document.querySelector('[data-kpi="cards"]');
  if (cardsEl) cardsEl.textContent = state.cards.length;

  if (featureEnabled('report')) {
    renderDashboardChart();
  }

  const tableBody = document.querySelector('[data-staff-match-rows]');
  if (!tableBody) return;
  if (!matches.length) {
    tableBody.innerHTML = '<tr><td colspan="6">表示できるマッチがありません。</td></tr>';
    return;
  }
  const rows = matches
    .slice()
    .sort((a, b) => (b.matchedAtTimestamp || 0) - (a.matchedAtTimestamp || 0))
    .map((match) => {
      const lastMessage = match.chatMessages && match.chatMessages.length ? match.chatMessages[match.chatMessages.length - 1] : null;
      const lastText = lastMessage ? truncateText(lastMessage.text, 40) : '---';
      const lastUpdated = lastMessage ? lastMessage.timestamp : '---';
      const owner = resolveCardOwner(match);
      return `
        <tr>
          <td>${escapeHtml(match.matchedAt || '')}</td>
          <td>${escapeHtml(match.partner)}</td>
          <td>${escapeHtml(owner)}</td>
          <td>${escapeHtml(match.cardTitle)}</td>
          <td>${escapeHtml(lastText)}</td>
          <td>${escapeHtml(lastUpdated)}</td>
        </tr>
      `;
    })
    .join('');
  tableBody.innerHTML = rows;
}

function renderDashboardChart() {
  const canvas = document.getElementById('matchTrend');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const dpr = window.devicePixelRatio || 1;
  const width = canvas.clientWidth || 640;
  const height = canvas.clientHeight || 320;
  if (!width || !height) return;
  canvas.width = width * dpr;
  canvas.height = height * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, width, height);

  const data = state.analytics?.matchTrend || [];
  if (!data.length) return;

  const padding = { top: 28, right: 32, bottom: 36, left: 52 };
  const chartWidth = width - padding.left - padding.right;
  const chartHeight = height - padding.top - padding.bottom;
  const maxValue = Math.max(...data.map((item) => Math.max(item.matches, item.registrations)), 1);
  const yMax = Math.ceil((maxValue + 2) / 2) * 2;
  const stepX = data.length > 1 ? chartWidth / (data.length - 1) : 0;
  const barWidth = Math.min(28, chartWidth / data.length * 0.5);

  const yScale = (value) => padding.top + chartHeight - (value / yMax) * chartHeight;
  const xScale = (index) => padding.left + stepX * index;

  ctx.fillStyle = 'rgba(15, 23, 42, 0.04)';
  ctx.fillRect(padding.left, padding.top, chartWidth, chartHeight);

  ctx.strokeStyle = 'rgba(15, 23, 42, 0.08)';
  ctx.lineWidth = 1;
  ctx.font = '12px "Inter", "Noto Sans JP", sans-serif';
  ctx.fillStyle = 'rgba(15, 23, 42, 0.45)';
  const gridLines = 4;
  for (let i = 0; i <= gridLines; i += 1) {
    const value = (yMax / gridLines) * i;
    const y = yScale(value);
    ctx.beginPath();
    ctx.moveTo(padding.left, y);
    ctx.lineTo(padding.left + chartWidth, y);
    ctx.stroke();
    ctx.fillText(`${value}`, padding.left - 32, y + 4);
  }

  data.forEach((point, index) => {
    const x = xScale(index);
    const barHeight = chartHeight - (point.registrations / yMax) * chartHeight;
    const barX = x - barWidth / 2;
    ctx.fillStyle = 'rgba(14, 165, 233, 0.2)';
    ctx.fillRect(barX, padding.top + barHeight, barWidth, chartHeight - barHeight);
    ctx.fillStyle = 'rgba(14, 165, 233, 0.5)';
    ctx.fillRect(barX, padding.top + barHeight + (chartHeight - barHeight) * 0.4, barWidth, (chartHeight - barHeight) * 0.6);
  });

  const gradient = ctx.createLinearGradient(0, padding.top, 0, padding.top + chartHeight);
  gradient.addColorStop(0, 'rgba(59, 130, 246, 0.35)');
  gradient.addColorStop(1, 'rgba(59, 130, 246, 0.05)');
  ctx.beginPath();
  data.forEach((point, index) => {
    const x = xScale(index);
    const y = yScale(point.matches);
    if (index === 0) {
      ctx.moveTo(x, padding.top + chartHeight);
      ctx.lineTo(x, y);
    } else {
      ctx.lineTo(x, y);
    }
  });
  const lastX = xScale(data.length - 1);
  ctx.lineTo(lastX, padding.top + chartHeight);
  ctx.closePath();
  ctx.fillStyle = gradient;
  ctx.fill();

  ctx.beginPath();
  data.forEach((point, index) => {
    const x = xScale(index);
    const y = yScale(point.matches);
    if (index === 0) {
      ctx.moveTo(x, y);
    } else {
      ctx.lineTo(x, y);
    }
  });
  ctx.strokeStyle = 'rgba(37, 99, 235, 0.9)';
  ctx.lineWidth = 2.5;
  ctx.stroke();

  ctx.strokeStyle = 'rgba(16, 185, 129, 0.9)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  data.forEach((point, index) => {
    const x = xScale(index);
    const y = yScale(point.chats);
    if (index === 0) {
      ctx.moveTo(x, y);
    } else {
      ctx.lineTo(x, y);
    }
  });
  ctx.stroke();

  data.forEach((point, index) => {
    const matchesX = xScale(index);
    const matchesY = yScale(point.matches);
    ctx.fillStyle = '#2563eb';
    ctx.beginPath();
    ctx.arc(matchesX, matchesY, 4, 0, Math.PI * 2);
    ctx.fill();

    const chatsY = yScale(point.chats);
    ctx.fillStyle = '#0f766e';
    ctx.beginPath();
    ctx.arc(matchesX, chatsY, 3, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = 'rgba(15, 23, 42, 0.6)';
    ctx.fillText(point.label, matchesX - 10, height - padding.bottom + 18);
  });

  const legendY = padding.top - 12;
  const drawLegend = (text, color, x) => {
    ctx.fillStyle = color;
    ctx.fillRect(x, legendY, 12, 12);
    ctx.fillStyle = 'rgba(15, 23, 42, 0.7)';
    ctx.fillText(text, x + 18, legendY + 10);
  };
  ctx.font = '12px "Inter", "Noto Sans JP", sans-serif';
  drawLegend('マッチ数', '#2563eb', padding.left);
  drawLegend('チャット数', '#0f766e', padding.left + 120);
  drawLegend('新規登録', 'rgba(14, 165, 233, 0.6)', padding.left + 240);
}

function createMatchCard(match) {
  const article = document.createElement('article');
  article.className = 'match-card';
  const chatEnabled = featureEnabled('chat');
  const chatOpen = chatEnabled && state.activeChat === match.id;
  const messages = chatEnabled && match.chatMessages && match.chatMessages.length ? match.chatMessages : [];
  const owner = resolveCardOwner(match);
  const conversation = chatEnabled
    ? messages.length
      ? messages
          .map((message) => {
            const direction = message.author === 'self' ? 'outbound' : 'inbound';
            return `
              <div class="chat-message ${direction}">
                <p>${escapeHtml(message.text)}</p>
                <span>${message.author === 'self' ? '自社' : '相手'} ｜ ${escapeHtml(message.timestamp || '')}</span>
              </div>
            `;
          })
          .join('')
      : '<div class="chat-empty">まだメッセージはありません。最初の挨拶を送りましょう。</div>'
    : '';
  const contactDetails = [
    `<span>メール：<strong>${escapeHtml(match.contact.email)}</strong> <button class="icon-button" data-copy-contact="${escapeHtml(match.contact.email)}" aria-label="メールアドレスをコピー">📋</button></span>`,
    `<span>電話：<strong>${escapeHtml(match.contact.phone)}</strong> <button class="icon-button" data-copy-contact="${escapeHtml(match.contact.phone)}" aria-label="電話番号をコピー">📋</button></span>`,
    `<span>サイト：<a href="${escapeHtml(match.contact.url)}" target="_blank" rel="noopener">${escapeHtml(match.contact.url)}</a></span>`
  ];
  const chatToggle = chatEnabled
    ? `<div class="contact-actions"><button class="btn chat-toggle" data-chat-toggle="${match.id}">${chatOpen ? 'チャットを閉じる' : 'チャットを開く'}</button></div>`
    : '';
  const chatMarkup = chatEnabled
    ? `
    <div class="match-chat ${chatOpen ? 'open' : ''}" data-chat-panel="${match.id}">
      <div class="match-chat__label">チャットでのやり取り</div>
      <div class="chat-thread">${conversation}</div>
      <div class="chat-input-row">
        <label class="visually-hidden" for="chat-${match.id}">メッセージを入力</label>
        <textarea id="chat-${match.id}" data-chat-input="${match.id}" rows="2" placeholder="メッセージを入力（Ctrl+Enterで送信）"></textarea>
        <button class="btn" data-chat-send="${match.id}">送信</button>
      </div>
    </div>
  `
    : '';
  article.innerHTML = `
    <div>
      <h2>${escapeHtml(match.partner)}</h2>
      <p class="match-companies">${escapeHtml(owner)} ↔ ${escapeHtml(match.partner)}</p>
      <p class="profile-tag">成立日時：${escapeHtml(match.matchedAt || '')}</p>
      <p class="profile-contact">対応目安：${escapeHtml(match.responseSla || '')}</p>
      <p>${escapeHtml(match.cardTitle)}</p>
      <p class="profile-bio">${escapeHtml(match.notes || '')}</p>
    </div>
    <div class="contact-list">
      ${contactDetails.join('\n      ')}
    </div>
    ${chatToggle}
    ${chatMarkup}
  `;
  return article;
}

function openApplyModal(card) {
  const intent = card.intent || 'order';
  const isOrderCard = intent === 'order';
  const modalTitle = isOrderCard ? `${card.title} に申請` : `${card.title} に相談`;
  const introMessage = isOrderCard
    ? '2クリックで申請完了。承認されると連絡先が自動で開示されます。'
    : '相談内容を送信すると、先方に通知されます。マッチすると連絡先が開示されます。';
  const confirmLabel = isOrderCard ? '申請を送信' : '相談リクエストを送信';
  openModal({
    title: modalTitle,
    content: `
      <p>${introMessage}</p>
      <div class="profile-card">
        <h3>${card.title}</h3>
        <p class="profile-tag">${card.location} ｜ 予算 ${card.budgetLabel}</p>
        <p class="profile-bio">${card.summary}</p>
        <div class="tag-list">${(card.industries && card.industries.length ? card.industries : ['業種未設定'])
          .map((industry) => `<span class="tag">${industry}</span>`)
          .join('')}</div>
      </div>
      <label class="field" style="margin-top: var(--space-3); display: grid; gap: var(--space-2);">
        <span class="field-label">補足コメント（任意）</span>
        <textarea data-apply-comment rows="3" maxlength="280" placeholder="先方に伝えたい内容があれば入力してください"></textarea>
      </label>
    `,
    confirmLabel,
    onConfirm: () => {
      const commentField = document.querySelector('[data-apply-comment]');
      const comment = commentField ? commentField.value.trim() : '';
      const summaryPreview = card.summary.length > 120 ? `${card.summary.slice(0, 120)}…` : card.summary;
      const newApplication = {
        id: `APP-OUT-${Math.floor(Math.random() * 900 + 600)}`,
        company: card.owner || card.title,
        title: card.title,
        summary: summaryPreview,
        sentAt: '送信済み：今しがた',
        industries: card.industries,
        status: 'waiting',
        comment
      };
      state.applications.sent.unshift(newApplication);
      renderApplications();
      showToast({
        title: isOrderCard ? '申請を送信しました' : '相談リクエストを送信しました',
        message: '相手に通知しました。承認されるとマッチ一覧で連絡先が開示されます。',
        variant: 'success'
      });
    }
  });
}

function openCardPreview(card) {
  const intent = card.intent || 'order';
  const intentLabel = intent === 'receive' ? '受注希望（サービス紹介）' : '発注案件';
  const confirmLabel = intent === 'receive' ? '発注の相談をする' : '申請する';
  const ownerName = card.owner || '事業者名非公開';
  const ownerProfile = getOwnerProfile(card.owner);
  const area =
    ownerProfile.area ||
    card.area ||
    (card.location ? card.location.split(' ').slice(-1)[0] : '') ||
    'エリア未設定';
  const summary = card.summary || '';
  const industriesMarkup = (card.industries && card.industries.length ? card.industries : ['業種未設定'])
    .map((industry) => `<span class="tag" role="listitem">${escapeHtml(industry)}</span>`)
    .join('');
  const safeTitle = escapeHtml(card.title);
  const safeOwner = escapeHtml(ownerName);
  const safeIntent = escapeHtml(intentLabel);
  const safeArea = escapeHtml(area);
  const safeBudget = escapeHtml(card.budgetLabel || '予算未設定');
  const safeSummary = escapeHtml(summary);
  const safeBio = escapeHtml(ownerProfile.bio || '自己紹介が設定されていません。');
  openModal({
    title: safeTitle,
    content: `
      <div class="profile-card">
        <h3>${safeOwner}</h3>
        <p class="profile-tag">エリア：${safeArea}</p>
        <div class="profile-divider" aria-hidden="true"></div>
        <h4 class="profile-section-title">案件概要</h4>
        <ul class="profile-summary">
          <li><span>タイプ</span><span>${safeIntent}</span></li>
          <li><span>予算帯</span><span>${safeBudget}</span></li>
        </ul>
        <p class="profile-bio">${safeSummary}</p>
        <div class="tag-list" role="list">
          ${industriesMarkup}
        </div>
        <div class="profile-divider" aria-hidden="true"></div>
        <h4 class="profile-section-title">自己紹介</h4>
        <p class="profile-bio">${safeBio}</p>
      </div>
    `,
    confirmLabel,
    onConfirm: () => openApplyModal(card)
  });
}

function handleSuggestion(type) {
  if (type === 'filters') {
    openModal({
      title: '条件の緩和ヒント',
      content: `
        <ul>
          <li>予算帯を一段広げると候補が2倍になります。</li>
          <li>所在地を神奈川県全域に広げてみましょう。</li>
          <li>業種を1~2件のみに絞ると候補が見つかりやすくなります。</li>
        </ul>
      `,
      confirmLabel: '閉じる',
      onConfirm: () => {}
    });
  }
}

function openProfilePreviewModal() {
  const preview = elements.profilePreview().cloneNode(true);
  openModal({
    title: 'プロフィールプレビュー',
    content: preview,
    confirmLabel: '閉じる',
    onConfirm: () => {}
  });
}

function openSampleCardTemplate() {
  openModal({
    title: 'カードテンプレート',
    content: `
      <div class="profile-card">
        <h3>【背景】</h3>
        <p class="profile-bio">創業◯年の◯◯業。◯◯の体制強化を目的に外部パートナーを探しています。</p>
        <h3>【ご依頼したいこと】</h3>
        <ul>
          <li>現状課題のヒアリング（オンライン30分）</li>
          <li>改善案のご提案とお見積り提出</li>
          <li>初期施策の伴走支援（3ヶ月想定）</li>
        </ul>
        <h3>【歓迎するスキル・実績】</h3>
        <p class="profile-bio">◯◯業界での支援実績 / チームでのプロジェクト経験 / レスポンスが早い方</p>
      </div>
    `,
    confirmLabel: '閉じる',
    onConfirm: () => {}
  });
}

function simulateExport() {
  showToast({
    title: 'レポートを生成中',
    message: 'CSV出力を開始します（サンプル）。',
    variant: 'neutral'
  });
  setTimeout(() => {
    showToast({
      title: 'エクスポート完了',
      message: '日次スナップショットCSVをダウンロードしました（モック）。',
      variant: 'success'
    });
  }, 1200);
}

function switchApplyTab(tab) {
  document.querySelectorAll('[data-apply-tab]').forEach((btn) => {
    const active = btn.dataset.applyTab === tab;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-selected', String(active));
  });
  document.querySelectorAll('[data-apply-panel]').forEach((panel) => {
    const active = panel.dataset.applyPanel === tab;
    panel.classList.toggle('active', active);
    panel.hidden = !active;
  });
}

function openFlow(flow) {
  if (flow === 'chat' && !featureEnabled('chat')) {
    return;
  }
  const section = document.querySelector(`.overlay-flow[data-flow="${flow}"]`);
  if (section) {
    section.hidden = false;
    section.setAttribute('aria-hidden', 'false');
    if (flow === 'staff') {
      renderStaffDashboard();
      setStaffDashboardTab(state.staffDashboardTab);
    }
  }
}

function closeFlow(flow) {
  const section = document.querySelector(`.overlay-flow[data-flow="${flow}"]`);
  if (section) {
    section.hidden = true;
    section.setAttribute('aria-hidden', 'true');
  }
}

function initOverlayFlows() {
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeModal();
      document.querySelectorAll('.overlay-flow').forEach((section) => {
        if (!section.hidden) {
          closeFlow(section.dataset.flow);
        }
      });
    }
  });
}

function initTabLinks() {
  // Already delegated via event listener for [data-open-tab]
}

function initAccessibilityTriggers() {
  // Additional accessibility interactions can be handled here if needed
}

function initDashboardActions() {
  document.querySelectorAll('[data-range]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const value = btn.dataset.range;
      document.querySelectorAll('[data-range]').forEach((segment) => {
        const active = segment === btn;
        segment.classList.toggle('active', active);
        segment.setAttribute('aria-checked', String(active));
      });
    });
  });
}

function showToast({ title, message, variant = 'neutral', action }) {
  const region = elements.toastRegion();
  if (!region) return;
  const toast = document.createElement('div');
  toast.className = `toast ${variant}`;
  toast.innerHTML = `
    <div class="toast-header">
      <span>${title}</span>
      <button type="button" class="icon-button" aria-label="閉じる">×</button>
    </div>
    <div>${message}</div>
  `;
  if (action) {
    const footer = document.createElement('div');
    footer.className = 'toast-actions';
    const btn = document.createElement('button');
    btn.className = 'btn ghost';
    btn.textContent = action.label;
    btn.addEventListener('click', action.onClick);
    footer.appendChild(btn);
    toast.appendChild(footer);
  }
  region.appendChild(toast);
  const remove = () => {
    toast.classList.add('toast-leave');
    toast.addEventListener('transitionend', () => toast.remove(), { once: true });
    toast.style.opacity = '0';
  };
  toast.querySelector('.icon-button').addEventListener('click', remove);
  setTimeout(remove, 4200);
}

function openModal({ title, content, confirmLabel = 'OK', onConfirm }) {
  const backdrop = elements.modalBackdrop();
  const modalTitle = elements.modalTitle();
  const body = elements.modalBody();
  const confirmBtn = elements.modalConfirm();
  const cancelBtn = elements.modalCancel();
  modalTitle.textContent = title || '確認';
  body.innerHTML = '';
  if (typeof content === 'string') {
    body.innerHTML = content;
  } else if (content instanceof Node) {
    body.appendChild(content);
  }
  confirmBtn.textContent = confirmLabel;
  confirmBtn.hidden = onConfirm === null;
  confirmBtn.disabled = false;
  modalState.onConfirm = onConfirm;
  backdrop.hidden = false;
  backdrop.setAttribute('aria-hidden', 'false');
  confirmBtn.focus();
  confirmBtn.onclick = () => {
    if (typeof modalState.onConfirm === 'function') {
      modalState.onConfirm();
    }
    closeModal();
  };
  cancelBtn.onclick = closeModal;
  backdrop.querySelector('[data-modal-close]').onclick = closeModal;
}

function closeModal() {
  const backdrop = elements.modalBackdrop();
  if (backdrop.hidden) return;
  backdrop.hidden = true;
  backdrop.setAttribute('aria-hidden', 'true');
  modalState.onConfirm = null;
}

function copyToClipboard(text) {
  if (!navigator.clipboard) {
    showToast({
      title: 'コピーできません',
      message: 'ブラウザがクリップボードAPIに対応していません。',
      variant: 'error'
    });
    return;
  }
  navigator.clipboard
    .writeText(text)
    .then(() => {
      showToast({
        title: 'コピーしました',
        message: '連絡先をクリップボードに保存しました。',
        variant: 'success'
      });
    })
    .catch(() => {
      showToast({
        title: 'コピーできません',
        message: 'クリップボードへのアクセスが拒否されました。',
        variant: 'error'
      });
    });
}

function toggleChat(matchId) {
  if (!featureEnabled('chat')) return;
  const nextState = state.activeChat === matchId ? null : matchId;
  if (nextState) {
    setActiveChat(nextState);
  } else {
    state.activeChat = null;
    renderMatches();
    renderChatList();
    renderChatPane(null);
  }
}

function sendChatMessage(matchId) {
  if (!featureEnabled('chat')) return;
  const match = state.matches.find((item) => item.id === matchId);
  const input = document.querySelector(`[data-chat-input="${matchId}"]`);
  if (!match || !input) return;
  const text = input.value.trim();
  if (!text) {
    showToast({
      title: 'メッセージを入力してください',
      message: '空のメッセージは送信できません。',
      variant: 'error'
    });
    return;
  }
  if (!match.chatMessages) {
    match.chatMessages = [];
  }
  match.chatMessages.push({
    id: `m-${matchId}-${Date.now()}`,
    author: 'self',
    text,
    timestamp: formatTime(new Date()),
    createdAt: Date.now()
  });
  input.value = '';
  renderMatches();
  renderChatList();
  renderChatPane(matchId);
  setTimeout(() => {
    const refreshedInput = document.querySelector(`[data-chat-input="${matchId}"]`);
    if (refreshedInput) refreshedInput.focus();
    const thread = document.querySelector(`[data-chat-panel="${matchId}"] .chat-thread`);
    if (thread) thread.scrollTop = thread.scrollHeight;
  }, 0);
  showToast({
    title: 'メッセージを送信',
    message: 'チャットスレッドにメッセージを追加しました。',
    variant: 'success'
  });
  scheduleAutoReply(matchId);
}

function scheduleAutoReply(matchId) {
  if (!featureEnabled('chat')) return;
  setTimeout(() => {
    const targetMatch = state.matches.find((item) => item.id === matchId);
    if (!targetMatch) return;
    if (!targetMatch.chatMessages) {
      targetMatch.chatMessages = [];
    }
    targetMatch.chatMessages.push({
      id: `m-${matchId}-${Date.now()}-reply`,
      author: 'partner',
      text: 'ありがとうございます。内容を確認のうえ、追って詳細をご連絡いたします。',
      timestamp: formatTime(new Date()),
      createdAt: Date.now()
    });
    renderMatches();
    renderChatList();
    if (state.activeChat === matchId) {
      renderChatPane(matchId);
      setTimeout(() => {
        const thread = document.querySelector(`[data-chat-panel="${matchId}"] .chat-thread`);
        if (thread) thread.scrollTop = thread.scrollHeight;
      }, 0);
    }
  }, 1500);
}

function setActiveChat(matchId) {
  if (!featureEnabled('chat')) {
    state.activeChat = null;
    renderMatches();
    renderChatList();
    renderChatPane(null);
    return;
  }
  state.activeChat = matchId;
  renderMatches();
  renderChatList();
  renderChatPane(matchId);
  if (matchId) {
    setTimeout(() => {
      const input = document.querySelector(`[data-chat-input="${matchId}"]`);
      if (input) input.focus();
      const thread = document.querySelector(`[data-chat-panel="${matchId}"] .chat-thread`);
      if (thread) thread.scrollTop = thread.scrollHeight;
    }, 0);
  }
}

function truncateText(text, maxLength) {
  if (!text) return '';
  return text.length > maxLength ? `${text.slice(0, maxLength)}…` : text;
}

function exportMatchCsv() {
  if (!featureEnabled('report')) {
    return;
  }
  if (!state.matches.length) {
    showToast({
      title: 'エクスポート対象なし',
      message: 'マッチが存在しないためCSVを作成できません。',
      variant: 'neutral'
    });
    return;
  }
  const headers = ['成立日時', '申請事業者', 'カード事業者', '案件', '連絡先', '最新メッセージ'];
  const rows = state.matches.map((match) => {
    const lastMessage = match.chatMessages && match.chatMessages.length ? match.chatMessages[match.chatMessages.length - 1] : null;
    const contactInfo = `${match.contact.email} / ${match.contact.phone}`;
    const latest = lastMessage ? `${lastMessage.author === 'self' ? '自社' : '相手'}: ${lastMessage.text}` : '';
    const owner = resolveCardOwner(match);
    return [match.matchedAt || '', match.partner, owner, match.cardTitle, contactInfo, latest];
  });
  const csvContent = [headers, ...rows]
    .map((columns) => columns.map((col) => `"${String(col).replace(/"/g, '""')}"`).join(','))
    .join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `matches_${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
  showToast({
    title: 'CSVを出力',
    message: '最新のマッチ一覧をエクスポートしました。',
    variant: 'success'
  });
}

function formatTime(date) {
  return date.toLocaleTimeString('ja-JP', { hour: '2-digit', minute: '2-digit' });
}

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    closeModal();
    return;
  }
  const target = event.target;
  if (target && target.matches('[data-chat-input]') && event.key === 'Enter' && (event.ctrlKey || event.metaKey)) {
    if (!featureEnabled('chat')) return;
    event.preventDefault();
    sendChatMessage(target.dataset.chatInput);
  }
});

document.addEventListener('DOMContentLoaded', init);
