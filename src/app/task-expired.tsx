import { Image } from 'expo-image';
import { StyleSheet, Text } from 'react-native';

import { Screen } from '@/components/Screen';
import { textStyles } from '@/constants/theme';

// 피그마: 06-1 · 문자 링크 열람 종료 (공유 기한이 지나거나 인계가 끝난 링크)
export default function TaskExpiredScreen() {
  return (
    <Screen decor contentStyle={styles.content}>
      <Image source={require('@/assets/images/lock-circle.png')} style={styles.lock} />
      <Text style={[textStyles.pageTitle, styles.title]}>업무 정보를 볼 수 없어요</Text>
      <Text style={[textStyles.pageSubtitle, styles.subtitle]}>공유 기한이 지났거나 인계가 끝났어요.</Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    alignItems: 'center',
  },
  lock: {
    width: 140,
    height: 140,
    marginTop: 169,
  },
  title: {
    marginTop: 20,
    textAlign: 'center',
  },
  subtitle: {
    marginTop: 8,
    textAlign: 'center',
  },
});
