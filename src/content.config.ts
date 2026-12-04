import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// 以 ./ 或 ../ 開頭才交給 Astro 匯入內容資產，其他路徑保留為分享圖網址。
const shareImageUrl = z.string().refine((src) => !/^\.{1,2}\//.test(src));

const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: ({ image }) => z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    // 內容有實質更新時填寫，會成為結構化資料的 dateModified 與頁面上的「更新於」
    updatedDate: z.coerce.date().optional(),
    // 分享預覽圖可使用內容資產、public 路徑或完整網址。省略就自動產生。
    cover: z.union([shareImageUrl, image()]).optional(),
    image: z.union([shareImageUrl, image()]).optional(),
    tags: z.array(z.string().trim().min(1)).default([]),
    draft: z.boolean().default(false),
  }),
});

const portfolio = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/portfolio' }),
  schema: ({ image }) => z.object({
    title: z.string(),
    description: z.string(),
    // 已上線的作品填網址;還沒部署的留空,只放截圖
    url: z.string().url().optional(),
    // GitHub repo 連結
    repo: z.string().url().optional(),
    // 私人接案:不放 Demo 與 repo,顯示「私人接案」標示
    client: z.boolean().default(false),
    // 從作品檔案指向 src/assets/portfolio/ 的相對路徑
    cover: image(),
    tags: z.array(z.string()).default([]),
    // 數字越小排越前面
    order: z.number().default(99),
  }),
});

export const collections = { blog, portfolio };
