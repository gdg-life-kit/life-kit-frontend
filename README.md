# life-kit-frontend

React Native(Expo) + TypeScript

## 시작하기

```bash
npm install
cp .env.example .env   # 서버 주소 설정
npm start              # i: iOS, a: Android, w: 웹
```

## 폴더 구조

```
src/
  app/            화면 (expo-router, 파일 하나 = 화면 하나)
  api/client.ts   axios 인스턴스, 토큰 첨부·갱신
  api/generated/  Orval이 생성한 API 훅 (직접 수정 금지)
  lib/            공통 유틸
```

`@/` 경로는 `src/`를 가리킵니다. 예: `import { api } from '@/api/client'`

## API 코드 생성

```bash
npm run api
```

`.env`의 `EXPO_PUBLIC_API_URL` 서버에서 Swagger(`/v3/api-docs`)를 읽어 `src/api/generated/`에 훅을 만듭니다.
백엔드 API가 바뀌면 다시 실행하고, 생성된 파일도 같이 커밋해 주세요.

```tsx
const { data, isLoading } = useGetUser(id);
```

## 환경 변수

| 위치 | 서버 |
| --- | --- |
| `.env` (로컬 개발) | 각자 설정 |
| `eas.json` preview 빌드 | dev 서버 |
| `eas.json` production 빌드 | 운영 서버 |

## 확인

```bash
npx tsc --noEmit
npm run lint
```
