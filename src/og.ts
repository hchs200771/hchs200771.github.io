import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import type { ImageMetadata } from 'astro';
import { getImage } from 'astro:assets';
import sharp from 'sharp';

export interface ShareImage {
  src: string;
  width: number;
  height: number;
}

export const ogSize = { width: 1200, height: 630 };

export async function getShareImage(cover: ImageMetadata | string, site: URL): Promise<ShareImage> {
  if (typeof cover !== 'string') {
    const format = cover.format === 'svg' || cover.format === 'jpg' || cover.format === 'jpeg' ? cover.format : 'png';
    const image = await getImage({ src: cover, format });
    return { src: image.src, width: cover.width, height: cover.height };
  }

  const url = new URL(cover, site);
  const pathname = decodeURIComponent(url.pathname);
  if (pathname.split('/').includes('..')) throw new Error(`無效的分享圖路徑：${cover}`);
  const source = url.origin === site.origin
    ? await readFile(join('public', pathname))
    : await fetch(url).then(async (response) => {
        if (!response.ok) throw new Error(`無法讀取分享圖 ${url}（${response.status}）`);
        return Buffer.from(await response.arrayBuffer());
      });
  const { autoOrient } = await sharp(source).metadata();
  return { src: cover, width: autoOrient.width, height: autoOrient.height };
}
