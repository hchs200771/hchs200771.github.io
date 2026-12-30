import type { IconName } from './icons';

export interface Guarantee {
  icon: IconName;
  title: string;
  titleEn: string;
  text: string;
  textEn: string;
}

// 合作保障：接案頁與 llms.txt 共用，內容由站主承諾，不要自行增加
export const guarantees: Guarantee[] = [
  {
    icon: 'browser',
    title: '電商案先看草稿，再簽約', titleEn: 'E-commerce: see a draft before you sign',
    text: '簽約前先做一版首頁草稿，看過方向再決定要不要合作。只限電商網站。',
    textEn: 'I design a homepage draft before you sign, so you can judge the direction first. E-commerce projects only.',
  },
  {
    icon: 'check',
    title: '分階段驗收', titleEn: 'Accepted stage by stage',
    text: '每一階段都有能實際操作的版本，你試用過、確認沒問題，再往下做。',
    textEn: 'Every stage gives you a working version to try. We move on once you are happy with it.',
  },
  {
    icon: 'lock',
    title: '網站完全歸你', titleEn: 'The website is yours',
    text: '網域、主機和原始碼都在你自己的帳號下，之後想換人維護也可以。',
    textEn: 'The domain, hosting and source code sit under your own accounts, so you can switch developers at any time.',
  },
  {
    icon: 'shield',
    title: '保固 2 年', titleEn: '2-year warranty',
    text: '網站上線後 2 年內，約定範圍內的功能出錯，免費修好。新增或修改功能另外報價。',
    textEn: 'For 2 years after launch, defects in the agreed scope are fixed free of charge. New or changed features are quoted separately.',
  },
];
