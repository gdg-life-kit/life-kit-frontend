import { defineConfig } from 'orval';

// .env에 있는 API_PROXY_TARGET(백엔드 주소)을 읽어 옵니다.
try {
  process.loadEnvFile();
} catch {
  // .env가 없으면 셸 환경변수를 그대로 씁니다.
}

export default defineConfig({
  api: {
    // Spring Boot(springdoc)의 기본 Swagger 경로
    input: `${process.env.API_PROXY_TARGET}/v3/api-docs`,
    output: {
      mode: 'tags-split',
      target: 'src/api/generated',
      client: 'react-query',
      httpClient: 'axios',
      clean: true,
      override: {
        mutator: { path: 'src/api/client.ts', name: 'customInstance' },
      },
    },
  },
});
