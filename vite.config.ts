import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig, loadEnv } from 'vite';

import { kakaoPlugin } from './server/kakao.mjs';

export default defineConfig(({ mode }) => ({
  plugins: [react(), tailwindcss(), kakaoPlugin(loadEnv(mode, '.', 'VITE_').VITE_API_BASE_URL)],
  // tsconfig.json의 '@/*' 경로를 그대로 씁니다.
  resolve: { tsconfigPaths: true },
  // 백엔드 CORS가 localhost:5173만 허용해서, 포트가 사용 중이면 다른 포트로 넘어가지 않고 바로 멈춥니다.
  server: { port: 5173, strictPort: true },
}));
