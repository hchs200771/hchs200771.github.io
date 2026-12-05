import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { getPosts, postPath } from '../blog';
import { SITE } from '../consts';
import { getPostAudio, podcastCoverPath, podcastTitle } from '../post-audio';

export const GET: APIRoute = async ({ site }) => rss({
  title: podcastTitle,
  description: SITE.description,
  site: new URL('/blog/', site),
  xmlns: { itunes: 'http://www.itunes.com/dtds/podcast-1.0.dtd' },
  customData: [
    '<language>zh-tw</language>',
    `<itunes:author>${SITE.author}</itunes:author>`,
    '<itunes:explicit>false</itunes:explicit>',
    '<itunes:category text="Technology" />',
    `<itunes:image href="${new URL(podcastCoverPath, site)}" />`,
  ].join(''),
  items: (await getPosts()).flatMap(({ id, data }) => {
    const audio = getPostAudio(id);
    if (!audio) return [];
    return [{
      title: data.title,
      description: data.description,
      pubDate: data.pubDate,
      link: new URL(postPath(id), site).href,
      enclosure: { url: audio.url, length: audio.bytes, type: 'audio/mpeg' },
      customData: `<itunes:duration>${audio.durationSec}</itunes:duration>`,
    }];
  }),
});
