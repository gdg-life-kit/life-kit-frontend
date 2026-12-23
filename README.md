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

브라우저는 항상 같은 도메인의 `/api/v1`(`VITE_API_BASE_URL`)을 호출합니다.

- 로컬: Vite 개발 서버가 `/api`를 `.env`의 `API_PROXY_TARGET`(백엔드 주소)으로 넘깁니다.
- 배포: `vercel.json`의 rewrite가 `/api/v1/*`를 백엔드로 넘깁니다. 카카오 로그인 쿠키 때문에 같은 도메인으로 맞춥니다.

화면 주소 중 문자 링크(`/guest/request#token=…`)와 카카오 콜백(`/auth/kakao/callback`)은 백엔드 명세에 맞춘 주소라 바꾸지 마세요.

백엔드 Swagger가 열리면 `npm run api`로 Orval 훅을 생성할 수 있습니다 (`API_PROXY_TARGET/v3/api-docs`).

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
