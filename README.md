# 우드원 홈페이지 리뉴얼

원목마루 수입·유통사 우드원(woodone.co.kr)의 새 홈페이지입니다. Astro로 만든 정적 사이트이며 Netlify에 배포합니다.

## 시작하기

```bash
corepack enable      # 최초 1회. package.json에 고정된 pnpm 버전을 사용한다
pnpm install         # 프로젝트 전용 Node 24도 함께 내려받는다
pnpm dev             # http://localhost:4321
```

`npx pnpm`은 Node 버전 검사에 걸려 실패하므로 `pnpm`을 직접 실행합니다.

## 명령어

| 명령 | 설명 |
|---|---|
| `pnpm dev` | 개발 서버 |
| `pnpm build` | 타입 검사 후 `dist/`에 빌드 |
| `pnpm preview` | 빌드 결과 확인 |
| `pnpm test` | Playwright 테스트 (최초 1회 `pnpm exec playwright install chromium`) |
| `pnpm lighthouse` | 성능·접근성·SEO 점수 검사 (빌드 후 실행) |

구조와 작업 규칙은 [CLAUDE.md](./CLAUDE.md)에 있습니다.
