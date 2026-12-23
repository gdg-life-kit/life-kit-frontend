import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig, loadEnv } from 'vite';

export default defineConfig(({ mode }) => ({
  plugins: [react(), tailwindcss()],
  // tsconfig.json의 '@/*' 경로를 그대로 씁니다.
  resolve: { tsconfigPaths: true },
  // 배포(Vercel rewrite)와 같게 /api는 같은 도메인으로 부르고 백엔드로 넘깁니다. 카카오 쿠키도 그대로 전달됩니다.
  server: { proxy: { '/api': loadEnv(mode, '.', '').API_PROXY_TARGET || 'http://localhost:8080' } },
}));
