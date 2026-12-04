import lineQr from './assets/line-qr.png';

// 全站設定:個人資訊與連結都集中在這裡改
export const SITE = {
  title: 'Max',
  // 顯示在瀏覽器分頁與 OG 的網站名稱
  name: 'Max | AI 教練 × 電商網站工程師',
  description:
    'AI Coding 課程、電商網站開發與技術 SEO。Max 教非工程師用 AI 打造自動化小幫手，也為品牌提供電商開發與網站資安服務。',
  locale: 'zh-TW',
  author: 'Max',
  authorDescription: '後端工程師出身的 AI Coding 教練，多年電商系統開發經驗，教一般人用 AI 打造自動化小幫手，也為品牌打造電商網站、處理技術 SEO 與資安。',
  email: 'hchs200771@gmail.com',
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
