import { createGetUrl } from 'fumadocs-core/source';
import { i18n } from './i18n';

export const appName = 'KwikTalk';
export const docsRoute = '/docs';
export const docsImageRoute = '/og/docs';

export const gitConfig = {
  user: 'STIFLEUR390',
  repo: 'kwiktalk-rs-docs',
  branch: 'main',
};

const getImageUrl = createGetUrl(docsImageRoute, i18n);

export function getPageImageUrl(page: { slugs: string[]; locale?: string }) {
  const segments = [...page.slugs, 'image.webp'];

  return { segments, url: getImageUrl(segments, page.locale) };
}
