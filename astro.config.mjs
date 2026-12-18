// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// GitHub Pages 預覽：網址是 https://ppgjluck.github.io/Zhesan-website/，需要子路徑
const isGitHubPages = process.env.DEPLOY_TARGET === 'github-pages';

// TODO: 換成正式網域（sitemap、Open Graph、canonical 會用到）
const SITE = isGitHubPages ? 'https://ppgjluck.github.io' : 'https://oo-design.pages.dev';

export default defineConfig({
  site: SITE,
  base: isGitHubPages ? '/Zhesan-website' : undefined,
  trailingSlash: 'ignore',
  integrations: [sitemap({ filter: (page) => !page.includes('/404') })],
  image: { responsiveStyles: true },
});
