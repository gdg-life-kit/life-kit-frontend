import { focusManager, QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { AppState, Platform } from 'react-native';

import { colors, fonts } from '@/constants/theme';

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

// 폰트를 다 불러올 때까지 스플래시 화면을 유지합니다.
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [loaded, error] = useFonts({
    [fonts.regular]: require('@/assets/fonts/Pretendard-Regular.otf'),
    [fonts.medium]: require('@/assets/fonts/Pretendard-Medium.otf'),
    [fonts.semiBold]: require('@/assets/fonts/Pretendard-SemiBold.otf'),
    [fonts.bold]: require('@/assets/fonts/Pretendard-Bold.otf'),
  });

  useEffect(() => {
    if (loaded || error) SplashScreen.hideAsync();
  }, [loaded, error]);

  if (!loaded && !error) return null;

  return (
    <QueryClientProvider client={queryClient}>
      {/* 배경이 밝은 크림색이라 다크 모드에서도 상태 바 글자를 어둡게 둡니다. */}
      <StatusBar style="dark" />
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.cream } }} />
    </QueryClientProvider>
  );
}
