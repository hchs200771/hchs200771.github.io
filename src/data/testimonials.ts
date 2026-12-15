import type { ImageMetadata } from 'astro';
import hung from '../assets/testimonials/hung.png';
import wang from '../assets/testimonials/wang.png';

// 只放本人同意公開、看過定稿的真實回饋；頭像是插畫，不是本人照片
export interface Testimonial {
  id: string;
  avatar: ImageMetadata;
  name: string;
  nameEn: string;
  role: string;
  roleEn: string;
  highlight: string;
  highlightEn: string;
  quote: string;
  quoteEn: string;
  link?: string;
}

export const testimonials: Testimonial[] = [
  {
    id: 'hung',
    avatar: hung,
    name: '洪老師',
    nameEn: 'Ms. Hung',
    role: '高雄鋼琴教室・委託獎勵系統',
    roleEn: 'Piano teacher, Kaohsiung · Reward system client',
    highlight: '在理想和現實之間找到平衡',
    highlightEn: 'A balance between the ideal and the realistic',
    quote:
      '一開始我的想法很天馬行空，Max 很有耐心地跟我討論，讓我知道一個動作、一個畫面都要由很多張畫面合成，幫我在理想和現實之間找到平衡。經過長時間的溝通，他盡可能做出我要的東西，學生也玩得很開心。用金幣換裝備的設計，讓學生從小學會存錢和花錢之間的平衡，這也是教育的一環。Max 是非常值得信任、也很好溝通的人。',
    quoteEn:
      'At first my ideas were all over the place. Max patiently talked them through with me and showed me that a single motion or screen takes many frames to put together, which helped me find a balance between what I imagined and what was realistic. After a lot of back-and-forth, he built as much of what I wanted as he could, and my students love playing it. Trading coins for gear teaches them early on how to balance saving and spending, which is part of their education too. Max is someone you can trust and talk to easily.',
    link: '/portfolio/reward-studio/',
  },
  {
    id: 'wang',
    avatar: wang,
    name: '王學長',
    nameEn: 'Mr. Wang',
    role: '台中成大校友會・從安裝 Claude Code 開始學',
    roleEn: 'NCKU Alumni Association, Taichung · Started from installing Claude Code',
    highlight: '50 家公司的報告，從好幾天縮短到 40 分鐘',
    highlightEn: 'A 50-company report, from several days to 40 minutes',
    quote:
      '以前做公司的財務報告，光一家公司就要在網頁之間來回、寫報告至少一個多小時，一次收集幾十家，就要花掉好幾天。現在一份涵蓋 50 家上市公司、附最近一週新聞和財報連結的十幾頁報告，40 分鐘就完成，功能強大到超乎想像。我也用 Claude Code 幫自己的運動服飾品牌官網寫關鍵字文案、調整 SEO，效率是人工完全比不上的。',
    quoteEn:
      "Putting together a financial report used to take me at least an hour per company, flipping between web pages and writing it up. Covering a few dozen companies took days. Now a report of more than ten pages covering 50 listed companies, with the past week's news and links to their financial statements, takes 40 minutes. It's more powerful than I imagined. I also use Claude Code to write keyword copy and improve the SEO of my sportswear brand's website, at a pace no person could match.",
  },
];
