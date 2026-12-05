import manifest from './data/post-audio.json';

export interface PostAudio {
  url: string;
  durationSec: number;
  bytes: number;
  hash: string;
  voice: string;
  generatedAt: string;
}

export const podcastTitle = 'Max 的部落格｜語音版';
export const podcastPath = '/podcast.xml';
export const podcastCoverPath = '/podcast-cover.png';

const entries: Record<string, PostAudio> = manifest;

export function getPostAudio(slug: string): PostAudio | undefined {
  return Object.hasOwn(entries, slug) ? entries[slug] : undefined;
}
