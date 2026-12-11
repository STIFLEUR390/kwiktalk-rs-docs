export const appName = 'KwikTalk';
export const docsRoute = '/docs';
export const docsImageRoute = '/og/docs';

export const gitConfig = {
  user: 'STIFLEUR390',
  repo: 'kwiktalk-rs-docs',
  branch: 'main',
};

export function getPageImageUrl(page: { slugs: string[] }) {
  const segments = [...page.slugs, 'image.webp'];

  // OG images are not localized: one route per page slug.
  return { segments, url: `${docsImageRoute}/${segments.join('/')}` };
}
