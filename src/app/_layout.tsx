import { focusManager, QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Stack } from 'expo-router';
import { AppState, Platform } from 'react-native';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1, // 실패하면 1번만 재시도
      staleTime: 60 * 1000, // 1분 동안은 캐시를 그대로 사용
    },
  },
});

// 앱이 백그라운드에서 돌아오면 데이터를 새로고침합니다. 웹은 TanStack Query가 알아서 처리합니다.
if (Platform.OS !== 'web') {
  AppState.addEventListener('change', (state) => focusManager.setFocused(state === 'active'));
}

export default function RootLayout() {
  return (
    <QueryClientProvider client={queryClient}>
      <Stack />
    </QueryClientProvider>
  );
}
