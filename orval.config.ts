import { defineConfig } from 'orval';

// .env에 있는 EXPO_PUBLIC_API_URL을 읽어 옵니다.
try {
  process.loadEnvFile();
} catch {}

export default defineConfig({
  api: {
    // Spring Boot(springdoc)의 기본 Swagger 경로
    input: `${process.env.EXPO_PUBLIC_API_URL}/v3/api-docs`,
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
