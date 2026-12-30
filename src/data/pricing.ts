import type { services } from './services';

export interface PriceItem {
  service: (typeof services)[number]['slug'];
  name: string;
  nameEn: string;
  /** 新台幣；沒有 to 就是起價 */
  from: number;
  to?: number;
  /** 計價單位，沒有就是整案 */
  unit?: string;
  unitEn?: string;
  scope: string;
  scopeEn: string;
  /** 價格區間往上會多包含什麼 */
  more?: string;
  moreEn?: string;
  extra: string;
  extraEn: string;
  /** 有填就會顯示在首頁的網站卡片 */
  homeLabel?: string;
  homeLabelEn?: string;
}

// 一頁式、形象網站與電商網站由站主訂定；其餘依 2026 年 12 月查到的台灣公開行情，金流取中位數，SEO 健檢取最低的付費方案
export const pricing: PriceItem[] = [
  {
    service: 'website', name: '一頁式網站', nameEn: 'One-page website', from: 18000,
    scope: '單一頁面、手機版、聯絡按鈕與基本 SEO 設定。', scopeEn: 'A single page with mobile layout, contact buttons and basic SEO setup.',
    extra: '文案撰寫、攝影', extraEn: 'copywriting, photography',
    homeLabel: '一頁式網站', homeLabelEn: 'One-page website',
  },
  {
    service: 'website', name: '客製形象網站', nameEn: 'Custom business website', from: 30000, to: 80000,
    scope: '首頁與視覺照品牌重新設計，含手機版、內容後台與基本 SEO 設定。', scopeEn: 'Homepage and visuals designed around your brand, with mobile layout, content editing and basic SEO setup.',
    extra: '多語系、會員或預約功能', extraEn: 'extra languages, membership or booking features',
  },
  {
    service: 'ecommerce', name: '客製電商網站', nameEn: 'Custom e-commerce website', from: 80000, to: 200000,
    scope: '8 萬元是簡單購物車網站：商品上架、購物車、結帳、訂單通知，加上一家金流的信用卡一次付清。', scopeEn: 'NT$80,000 covers a simple online store: product listings, cart, checkout, order notifications and one-time card payments through one provider.',
    more: '會員、庫存管理、完整訂單後台、優惠券，依需要的功能往上加。', moreEn: 'Membership, inventory management, full order admin and coupons are added as you need them.',
    extra: '大量舊資料搬移、ERP 等外部系統整合', extraEn: 'large data migrations, ERP and other external integrations',
    homeLabel: '電商網站', homeLabelEn: 'Online store',
  },
  {
    service: 'payment', name: '金流串接', nameEn: 'Payment integration', from: 17500,
    scope: '既有網站串接一家金流的信用卡一次付清，含付款失敗與重複通知的處理。', scopeEn: 'One provider and one-time card payments on an existing site, including failed payments and duplicate notifications.',
    extra: '分期、定期扣款、電子發票', extraEn: 'installments, subscriptions, e-invoices',
  },
  {
    service: 'seo', name: '基礎 SEO 健檢', nameEn: 'Basic SEO audit', from: 3500, unit: '／次', unitEn: ' per audit',
    scope: '用檢測工具搭配 AI 檢查索引、速度與結構化資料，整理成優先修正清單。', scopeEn: 'Testing tools and AI-assisted checks of indexing, speed and structured data, delivered as a prioritized fix list.',
    extra: '實際修正、關鍵字與內容規劃', extraEn: 'implementing fixes, keyword and content planning',
  },
];

export const formatFrom = ({ from }: PriceItem, en = false) => {
  const amount = `NT$${from.toLocaleString('en-US')}`;
  return en ? `from ${amount}` : `${amount} 起`;
};

export const formatPrice = ({ from, to, unit = '', unitEn = '' }: PriceItem, en = false) => {
  const amount = `NT$${from.toLocaleString('en-US')}`;
  if (to) return `${amount}${en ? '–' : '～'}${to.toLocaleString('en-US')}${en ? unitEn : unit}`;
  return en ? `From ${amount}${unitEn}` : `${amount} 起${unit}`;
};
