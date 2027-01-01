import { defineCollection, z, type SchemaContext } from 'astro:content';
import { glob } from 'astro/loaders';

// 以 ./ 或 ../ 開頭才交給 Astro 匯入內容資產，其他路徑保留為分享圖網址。
const shareImageUrl = z.string().refine((src) => !/^\.{1,2}\//.test(src));

const blogSchema = ({ image }: SchemaContext) => z.object({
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
  });

const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: blogSchema,
});

// 英文版文章：slug 與中文版相同，網址在 /en/blog/<slug>/
const blogEn = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog-en' }),
  schema: blogSchema,
});

const portfolioSchema = ({ image }: SchemaContext) => z.object({
  title: z.string(),
  description: z.string(),
  // 已上線的作品填網址;還沒部署的留空,只放截圖
  url: z.string().url().optional(),
  // 私人接案:不放 Demo,顯示「私人接案」標示
  client: z.boolean().default(false),
  // 從作品檔案指向 src/assets/portfolio/ 的相對路徑
  // 沒有可公開的截圖就省略，卡片與作品頁不顯示圖片
  cover: image().optional(),
  // YouTube 影片：id 是網址最後一段，poster 是播放前的封面
  video: z.object({ id: z.string().regex(/^[\w-]{11}$/), poster: image() }).optional(),
  // 每個案例固定用同一組摘要：難題、做法、成果、現況
  summary: z.object({ problem: z.string(), solution: z.string(), result: z.string(), status: z.string() }),
  tags: z.array(z.string()).default([]),
  // 數字越小排越前面
  order: z.number().default(99),
  });

const portfolio = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/portfolio' }),
  schema: portfolioSchema,
});

const portfolioEn = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/portfolio-en' }),
  schema: portfolioSchema,
});

export const collections = { blog, blogEn, portfolio, portfolioEn };
