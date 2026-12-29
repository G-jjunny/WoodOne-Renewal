# CLAUDE.md

우드원 홈페이지 리뉴얼. 목적은 검색(네이버·구글) 노출, 제품 소개, 상담 연결이다.

## 스택
Astro 7(정적 출력), TypeScript, Tailwind CSS 4, Content Collections, Pretendard, Playwright, Lighthouse CI, Netlify.
pnpm 10과 Node 24는 `package.json`에 고정되어 있다. 명령어는 README.md 참고.

## 구조
```
src/
├── assets/          이미지 원본 (빌드 때 최적화됨)
├── components/      .astro 컴포넌트
├── config/          회사 정보 등 상수
├── content/         제품 데이터 (products.json)
├── content.config.ts  데이터 스키마
├── layouts/         BaseLayout: head, SEO 메타
├── pages/           URL과 1:1 대응
└── styles/          global.css: 디자인 토큰
public/              그대로 배포되는 파일 (robots.txt, 소유확인 파일, 파비콘)
tests/               Playwright 테스트
```

## 규칙
- **이미지**: 콘텐츠 이미지는 `src/assets/`에 두고 `astro:assets`의 `<Picture formats={['avif','webp']}>`로 출력한다. `public/`에 두면 최적화되지 않는다. `sizes`와 `alt`를 반드시 지정하고, 첫 화면의 주요 이미지에만 `priority`를 준다.
- **제품 사진**: 폭 750~1800px의 세로형이 대부분이다. 전체 화면 배경으로 확대하지 않는다.
- **제품 데이터**: `line`은 분류용 폭이고 실제 치수는 `spec`이다(14개 제품에서 서로 다름). 컬렉션은 id 순으로 나오므로 목록은 `line`으로 정렬한다.
- **페이지**: 모두 `BaseLayout`을 쓰고 고유한 `title`과 `description`을 넣는다.
- **JS**: 기본은 `.astro`와 CSS로 만든다. 동작이 필요하면 `<script>`를 먼저 쓰고, React는 필요가 확인될 때만 추가한다.
- **회사 정보**: `src/config/company.ts`만 수정한다. 화면에 직접 적지 않는다.
- **사실 확인**: 우드원은 수입·유통사다. 확인되지 않은 문구(예: "국내산 원목")를 쓰지 않는다.

## 필요할 때 추가하기로 한 것
제목용 명조체와 GSAP(디자인 단계), Netlify Forms 문의 폼(페이지 구현 단계).

## 제품 상세 URL을 정하기 전에 확인
- `line`과 `spec`의 폭이 크게 다른 제품(125↔190, 240↔190 등)은 우드원에 확인
- 원본 표기 정리: `WC Brich Natural`(Birch 오타 추정, id에도 포함), `헤링본가능`/`헤링본시공 가능`

## 출시 전 확인
- 구 URL 301 연결: `/collection`, `/collection/Green%20Forest`, `/consult`
- 구 사이트맵 `/sitemap.xml`이 `/sitemap-index.xml`로 바뀜: 네이버·구글에 다시 제출
- 공유용 이미지 `public/og-default.jpg` 교체 (현재 레거시 로고, 1051x420)
