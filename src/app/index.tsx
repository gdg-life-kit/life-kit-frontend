import { router } from 'expo-router';
import { StyleSheet, Text } from 'react-native';

import { Button } from '@/components/Button';
import { LogoHero } from '@/components/Header';
import { Screen } from '@/components/Screen';
import { colors } from '@/constants/theme';

// 피그마: 00 · 계정 시작 (시작하기)
export default function WelcomeScreen() {
  return (
    <Screen
      decor="top"
      contentStyle={styles.center}
      footer={<Button title="시작하기" bold onPress={() => router.push('/start')} />}
    >
      <LogoHero>
        <Text style={{ color: colors.yellow }}>비상상황</Text>에도,{' '}
        <Text style={{ color: colors.deepGreen }}>내 일상</Text>은 계속될 수 있도록
      </LogoHero>
    </Screen>
  );
}

const styles = StyleSheet.create({
  // 피그마 205:470: 로고가 화면 세로 가운데
  center: {
    flexGrow: 1,
    justifyContent: 'center',
  },
});
