# life-kit-frontend

React + TypeScript + Vite 웹앱 (Tailwind CSS, React Router, TanStack Query)

## 시작하기

```bash
npm install
cp .env.example .env   # 서버 주소 설정
npm run dev            # http://localhost:5173
```

## 폴더 구조

```
src/
  pages/          화면 (파일 하나 = 화면 하나, 경로는 router.tsx)
  components/     공통 컴포넌트 (피그마 Component 프레임)
  constants/      반복되는 글자 스타일
  api/client.ts   axios 인스턴스, 회원 토큰 첨부, 공통 오류 형식
  api/lifekit.ts  백엔드 API 명세 v0.4 호출 함수 (경로는 /api/v1 뒤 부분)
  lib/            공통 유틸 (cn, 토큰 저장)
  index.css       Tailwind 테마 (피그마 색상·폰트)
public/           아이콘, 이미지, 폰트
```

`@/` 경로는 `src/`를 가리킵니다. 예: `import { api } from '@/api/client'`

색상은 피그마 색상 이름 그대로 Tailwind 클래스로 씁니다. 예: `bg-deep-green`, `text-gray-500`

## API 연결

브라우저가 백엔드를 직접 호출합니다 (CORS 허용: `http://localhost:5173`, 배포 주소).
주소는 환경변수 `VITE_API_BASE_URL`로 정합니다. 로컬은 `.env.example`을 `.env`로 복사하고, Vercel은 프로젝트 환경변수에 같은 이름으로 넣은 뒤 다시 배포합니다.
지금 주소는 AWS 개발 서버 `https://life-kit-api.duckdns.org/api/v1`입니다 (Swagger: `/swagger-ui/index.html`).

화면 주소 중 문자 링크(`/guest/request#token=…`)와 카카오 콜백(`/auth/kakao/callback`)은 백엔드 명세에 맞춘 주소라 바꾸지 마세요.

백엔드 Swagger가 열리면 `npm run api`로 Orval 훅을 생성할 수 있습니다 (`https://life-kit-api.duckdns.org/v3/api-docs`).

## 배포

Vercel이 `npm run build` 결과(`dist/`)를 배포합니다. 설정은 `vercel.json`에 있습니다.

```bash
npx vercel --prod
```

## 확인

```bash
npm run lint
npm run build   # 타입 검사 + 빌드
```
