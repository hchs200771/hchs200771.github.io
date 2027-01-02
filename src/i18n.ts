// 中英雙語：中文版在根路徑，英文版在 /en/ 底下，slug 相同以便 hreflang 配對。
export type Lang = 'zh' | 'en';

export const langOfPath = (pathname: string): Lang =>
  pathname === '/en' || pathname.startsWith('/en/') ? 'en' : 'zh';

/** 中文路徑 → 英文路徑；英文路徑 → 中文路徑 */
export const alternatePath = (pathname: string): string =>
  langOfPath(pathname) === 'en'
    ? pathname.replace(/^\/en(?=\/|$)/, '') || '/'
    : pathname === '/'
      ? '/en/'
      : `/en${pathname}`;

/** 把站內路徑轉成指定語言版本 */
export const localizedPath = (path: string, lang: Lang): string =>
  lang === 'en' ? (path === '/' ? '/en/' : `/en${path}`) : path;

export const UI = {
  zh: {
    htmlLang: 'zh-TW',
    ogLocale: 'zh_TW',
    siteName: 'Max | AI 教練 × 網站製作',
    siteDescription:
      'AI Coding 課程與網站製作。Max 教非工程師用 AI 打造自動化小幫手，也為品牌製作形象網站與電商網站，處理金流串接、技術 SEO 與資安。',
    authorDescription:
      '後端工程師出身的 AI Coding 教練，多年電商系統開發經驗，教大家用 AI 打造自動化小幫手，也為品牌製作形象網站與電商網站、處理技術 SEO 與資安。',
    jobTitle: 'AI Coding 教練・網站製作',
    knowsAbout: ['AI Coding', 'Claude Code', 'AI Agent', '電商網站開發', '技術 SEO', 'AEO', '網站資安', '後端開發'],
    nav: {
      home: '首頁',
      courses: '課程',
      services: '接案服務',
      portfolio: '作品集',
      blog: '部落格',
      about: '關於我',
      contact: '聯絡我',
    },
    privacy: '隱私權政策',
    cookieSettings: 'Cookie 設定',
    replyNote: '1 個工作天內回覆。',
    footerServices: '服務項目',
    copyright: '本站原創的文章、圖片與課程內容，未經同意禁止轉載，歡迎分享連結。洽談轉載，或認為內容侵害你的權利，請來信',
    switchLabel: 'EN',
    switchAria: 'Switch to English',
  },
  en: {
    htmlLang: 'en',
    ogLocale: 'en_US',
    siteName: 'Max | AI Coaching × Website Development',
    siteDescription:
      'AI coding courses and website development. Max teaches non-engineers to build AI automation assistants, and builds brand and e-commerce websites with payment integration, technical SEO, and security.',
    authorDescription:
      'An AI coding coach with a backend engineering background and years of e-commerce system experience. Max teaches people to build AI automation assistants and builds brand and e-commerce websites, handling technical SEO and security.',
    jobTitle: 'AI Coding Coach · Website Developer',
    knowsAbout: ['AI Coding', 'Claude Code', 'AI Agents', 'E-commerce Website Development', 'Technical SEO', 'AEO', 'Website Security', 'Backend Development'],
    nav: {
      home: 'Home',
      courses: 'Courses',
      services: 'Services',
      portfolio: 'Portfolio',
      blog: 'Blog',
      about: 'About',
      contact: 'Contact',
    },
    privacy: 'Privacy Policy',
    cookieSettings: 'Cookie settings',
    replyNote: 'I reply within 1 business day.',
    footerServices: 'Services',
    copyright: 'Original articles, images and course content may not be republished without permission. Sharing links is welcome. For republishing requests or copyright concerns, email',
    switchLabel: '中文',
    switchAria: '切換到中文版',
  },
} as const;
