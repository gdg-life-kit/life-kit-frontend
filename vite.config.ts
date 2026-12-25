import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig, loadEnv } from 'vite';

import { kakaoPlugin } from './server/kakao.mjs';

export default defineConfig(({ mode }) => ({
  plugins: [react(), tailwindcss(), kakaoPlugin(loadEnv(mode, '.', 'VITE_').VITE_API_BASE_URL)],
  // tsconfig.json의 '@/*' 경로를 그대로 씁니다.
  resolve: { tsconfigPaths: true },
}));
