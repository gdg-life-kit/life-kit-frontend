import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // tsconfig.json의 '@/*' 경로를 그대로 씁니다.
  resolve: { tsconfigPaths: true },
});
