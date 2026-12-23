import { focusManager, QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { AppState, Platform, StyleSheet, View } from 'react-native';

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

// 웹은 한글을 글자 단위로 줄바꿈해서 앱처럼 단어 단위로 끊습니다.
if (Platform.OS === 'web') {
  document.head.insertAdjacentHTML('beforeend', '<style>* { word-break: keep-all; }</style>');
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
      {/* 웹앱: PC에서도 모바일 디자인 그대로 보이도록 가운데 휴대폰 폭으로 둡니다. */}
      <View style={styles.page}>
        <View style={styles.app}>
          <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.cream } }} />
        </View>
      </View>
    </QueryClientProvider>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: colors.gray100,
  },
  app: {
    flex: 1,
    width: '100%',
    maxWidth: 430,
    alignSelf: 'center',
    overflow: 'hidden',
  },
});
