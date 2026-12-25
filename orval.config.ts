import { defineConfig } from 'orval';

export default defineConfig({
  api: {
    // Spring Boot(springdoc)의 기본 Swagger 경로
    input: 'https://life-kit-api.duckdns.org/v3/api-docs',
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
