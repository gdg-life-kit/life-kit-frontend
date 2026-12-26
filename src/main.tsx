import { MutationCache, QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { RouterProvider } from 'react-router';

import { errorMessage, retryAfter } from './api/client';
import { waitText } from './lib/use-cooldown';
import { router } from './router';

import './index.css';

const queryClient: QueryClient = new QueryClient({
  mutationCache: new MutationCache({
    // 저장·요청이 끝나면(실패 포함: 설정 변경 409 등) 화면 데이터를 모두 새로 받아 옵니다.
    onSettled: () => queryClient.invalidateQueries(),
    // ponytail: 오류 안내 디자인이 없어 서버 message를 alert로 보여줍니다. 화면에서 직접 처리하면 meta.silent.
    onError: (error, _vars, _ctx, mutation) => {
      if (mutation.meta?.silent) return;
      // 429: 남은 시간을 직접 세는 화면(meta.cooldown)은 그 화면에 맡기고, 나머지(로그인·인증요청 등)는 알림창으로 알려줍니다.
      const wait = retryAfter(error);
      if (wait && mutation.meta?.cooldown) return;
      alert(wait ? waitText(wait) : errorMessage(error));
    },
  }),
  defaultOptions: {
    queries: {
      retry: 1, // 실패하면 1번만 재시도
      staleTime: 60 * 1000, // 1분 동안은 캐시를 그대로 사용
    },
  },
});

// 대리인 연결·업무 권한은 다른 기기(대리인)에서도 바뀌어서, 화면 진입·앱 복귀 때마다 다시 받습니다.
queryClient.setQueryDefaults(['tasks'], { staleTime: 0 });
queryClient.setQueryDefaults(['home'], { staleTime: 0 });

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>
  </StrictMode>,
);
