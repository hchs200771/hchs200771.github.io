import lineQr from './assets/line-qr.png';

// 全站設定:個人資訊與連結都集中在這裡改
export const SITE = {
  title: 'Max',
  // 顯示在瀏覽器分頁與 OG 的網站名稱
  name: 'Max | AI 教練 × 電商網站工程師',
  description:
    'Max 的個人網站。教一般人用 AI 打造自己的自動化小幫手，也為品牌打造安全、好維護、搜尋得到的電商網站。',
  locale: 'zh-TW',
  author: 'Max',
  email: 'hchs200771@gmail.com',
  // LINE 官方帳號 QR Code，桌機版顯示給訪客用手機掃
  lineQr,
  // 社群分享預覽圖的預設值（1200×630），文章或作品沒有自己的圖時使用
  ogImage: '/images/og-default.png',
  social: {
    github: 'https://github.com/hchs200771',
    facebook: 'https://www.facebook.com/max.huang.7545',
    instagram: 'https://www.instagram.com/huang_guan_shiue/',
    // LINE 官方帳號的加好友連結。留空時全站的 LINE 按鈕都不顯示，填上後自動出現
    line: 'https://lin.ee/z7MSWTdU',
  },
};
