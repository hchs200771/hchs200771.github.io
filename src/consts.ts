import lineQr from './assets/line-qr.png';

// 全站設定:個人資訊與連結都集中在這裡改
export const SITE = {
  title: 'Max',
  // 顯示在瀏覽器分頁與 OG 的網站名稱
  name: 'Max | AI 教練 × 網站製作',
  description:
    'AI Coding 課程與網站製作。Max 教非工程師用 AI 打造自動化小幫手，也為品牌製作形象網站與電商網站，處理金流串接、技術 SEO 與資安。',
  locale: 'zh-TW',
  author: 'Max',
  authorDescription: '後端工程師出身的 AI Coding 教練，多年電商系統開發經驗，教大家用 AI 打造自動化小幫手，也為品牌製作形象網站與電商網站、處理技術 SEO 與資安。',
  email: 'hchs200771@gmail.com',
  ga4Id: 'G-XQ2DBTLCMW',
  // 表單後端（Google Apps Script，原始碼在 apps-script/forms.gs）
  formEndpoint:
    'https://script.google.com/macros/s/AKfycbwQBDml7d0yOAOTfItoykw1ktFi5UYb42rUv7OzYZ5vDW9O5y1vHSoa1lc0_j4NIX7_yA/exec',
  // LINE 官方帳號 Basic ID，用來產生「預先填好訊息」的連結
  lineBasicId: '@067apohv',
  // LINE 官方帳號 QR Code，桌機版顯示給訪客用手機掃
  lineQr,
  // 作者照片（結構化資料用的固定網址）
  authorImage: '/images/max.jpg',
  // 社群分享預覽圖的預設值
  ogImage: { src: '/images/og-default.png', width: 1200, height: 630 },
  social: {
    github: 'https://github.com/hchs200771',
    facebook: 'https://www.facebook.com/max.huang.7545',
    instagram: 'https://www.instagram.com/huang_guan_shiue/',
    // LINE 官方帳號的加好友連結。留空時全站的 LINE 按鈕都不顯示，填上後自動出現
    line: 'https://lin.ee/z7MSWTdU',
  },
};
