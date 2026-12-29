import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://woodone.co.kr',
  image: {
    // 모든 <Image>/<Picture>에 화면 크기별 srcset을 자동 생성한다.
    layout: 'constrained',
    responsiveStyles: true,
  },
  integrations: [sitemap()],
  vite: { plugins: [tailwindcss()] },
});
