import { Image } from 'expo-image';
import { router } from 'expo-router';
import { ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors, fonts } from '@/constants/theme';

// 계정 시작·로그인 화면 상단: 세로 로고 + 한 줄 소개
export function LogoHero({ children }: { children: ReactNode }) {
  return (
    <View style={styles.hero}>
      <Image source={require('@/assets/images/logo.png')} style={styles.heroLogo} accessibilityLabel="LiFE KiT" />
      <Text style={styles.heroText}>{children}</Text>
    </View>
  );
}

// 로그인 후 화면(홈, 마이페이지) 상단: 가로 로고 + 알림
export function AppHeader() {
  return (
    <View style={styles.appHeader}>
      <Image
        source={require('@/assets/images/logo-horizontal.png')}
        style={styles.logo}
        accessibilityLabel="LiFE KiT"
      />
      <Pressable accessibilityRole="button" accessibilityLabel="알림" hitSlop={8} onPress={() => router.push('/notifications')}>
        <Image source={require('@/assets/icons/bell.png')} style={styles.bell} />
      </Pressable>
    </View>
  );
}

// 하위 화면 상단의 뒤로 가기 버튼
export function BackButton() {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="뒤로 가기"
      hitSlop={8}
      onPress={() => router.back()}
      style={styles.back}
    >
      <Image source={require('@/assets/icons/back.png')} style={styles.backIcon} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  hero: {
    alignItems: 'center',
    gap: 4,
  },
  // 내보낸 PNG가 3배율이라 픽셀 크기 / 3 = 화면 크기입니다.
  heroLogo: {
    width: 513 / 3,
    height: 359 / 3,
  },
  heroText: {
    fontFamily: fonts.medium,
    fontSize: 14,
    lineHeight: 17,
    color: colors.gray500,
  },
  appHeader: {
    marginTop: 5,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  logo: {
    width: 430 / 3,
    height: 90 / 3,
  },
  bell: {
    width: 28,
    height: 28,
  },
  back: {
    alignSelf: 'flex-start',
  },
  backIcon: {
    width: 32,
    height: 32,
  },
});
