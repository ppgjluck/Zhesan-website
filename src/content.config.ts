import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// 每件作品一個資料夾：src/content/works/<網址代稱>/index.md ＋ 圖片
// 資料夾名稱就是網址代稱，例如 lin-residence → /work/lin-residence
const works = defineCollection({
  loader: glob({
    pattern: '*/index.md',
    base: './src/content/works',
    generateId: ({ entry }) => entry.split('/')[0],
  }),
  schema: ({ image }) =>
    z.object({
      title: z.string(), // 案名
      category: z.enum(['住宅', '老屋翻新', '商業空間']), // 類型
      location: z.string(), // 地點
      size: z.number(), // 坪數
      condition: z.enum(['新成屋', '預售屋', '中古屋', '老屋']), // 屋況
      completed: z.coerce.date(), // 完工日期（顯示年份，也用來排序）
      materials: z.array(z.string()).default([]), // 主要材質
      summary: z.string().max(120).optional(), // 一句話摘要（SEO description）
      cover: image(), // 封面照
      coverAlt: z.string().optional(),
      gallery: z
        .array(
          z.object({
            src: image(),
            alt: z.string().optional(),
            wide: z.boolean().default(false), // true＝整列大圖；false＝兩張並排
          }),
        )
        .default([]),
      beforeAfter: z.object({ before: image(), after: image(), caption: z.string().optional() }).optional(),
      carousel: z.boolean().default(false), // 是否放首頁輪播
      featured: z.boolean().default(false), // 是否放首頁精選作品
      draft: z.boolean().default(false), // true＝不發布
    }),
});

export const collections = { works };
