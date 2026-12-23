import { router } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/Button';
import { LogoHero } from '@/components/Header';
import { Screen } from '@/components/Screen';
import { colors } from '@/constants/theme';

// 피그마: 00 · 계정 시작 (시작하기)
export default function WelcomeScreen() {
  return (
    <Screen decor="top" footer={<Button title="시작하기" onPress={() => router.push('/start')} />}>
      <View style={styles.hero}>
        <LogoHero>
          <Text style={{ color: colors.yellow }}>비상상황</Text>에도,{' '}
          <Text style={{ color: colors.deepGreen }}>내 일상</Text>은 계속될 수 있도록
        </LogoHero>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: {
    marginTop: 51,
  },
});
