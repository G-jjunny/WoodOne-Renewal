import { expect, test } from '@playwright/test';

test('검색엔진이 읽는 HTML에 제목, 설명, canonical, 구조화 데이터가 있다', async ({ request }) => {
  const html = await (await request.get('/')).text();

  expect(html).toContain('<html lang="ko">');
  expect(html).toMatch(/<title>우드원 - 원목마루 전문 기업<\/title>/);
  expect(html).toMatch(/<meta name="description" content="[^"]+"/);
  expect(html).toContain('<link rel="canonical" href="https://woodone.co.kr/"');

  const jsonLd = html.match(/<script type="application\/ld\+json">(.+?)<\/script>/s)?.[1];
  expect(JSON.parse(jsonLd ?? '')).toMatchObject({ '@type': 'Organization', name: '우드원' });
});

test('제품 138개가 등록되고 이미지가 최신 포맷으로 표시된다', async ({ page }) => {
  await page.goto('/');

  await expect(page.getByText('등록된 제품 138개')).toBeVisible();

  const images = page.locator('ul img');
  await expect(images).toHaveCount(4);
  for (const image of await images.all()) {
    await image.scrollIntoViewIfNeeded();
    await expect
      .poll(() => image.evaluate((el: HTMLImageElement) => el.naturalWidth))
      .toBeGreaterThan(0);
    expect(await image.evaluate((el: HTMLImageElement) => el.currentSrc)).toContain('.avif');
  }
});

test('robots.txt가 안내하는 sitemap이 존재한다', async ({ request }) => {
  const robots = await (await request.get('/robots.txt')).text();
  expect(robots).toContain('Sitemap: https://woodone.co.kr/sitemap-index.xml');
  expect((await request.get('/sitemap-index.xml')).ok()).toBe(true);
  expect(await (await request.get('/sitemap-0.xml')).text()).toContain('https://woodone.co.kr/');
});
