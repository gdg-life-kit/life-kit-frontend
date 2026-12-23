import { Image } from 'expo-image';
import { router } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/Button';
import { NoticeCard } from '@/components/NoticeCard';
import { Screen } from '@/components/Screen';
import { textStyles } from '@/constants/theme';

// 피그마: 07-1 · 인계 종료 완료
export default function HandoverDoneScreen() {
  return (
    <Screen decor footer={<Button title="홈으로" onPress={() => router.dismissTo('/home')} />}>
      <Image source={require('@/assets/icons/check-lg.png')} style={styles.check} />
      <Text style={[textStyles.pageTitle, styles.title]}>인계가 끝났어요</Text>
      <Text style={[textStyles.pageSubtitle, styles.subtitle]}>업무 처리 내역과 열람 기록을 보관했어요.</Text>

      <View style={styles.cards}>
        <NoticeCard
          icon={require('@/assets/icons/key.png')}
          iconSize={20}
          title="이번 인계 권한 종료"
          body="대리 실행 권한 · 담당자 정보 열람 권한"
        />
        <NoticeCard
          icon={require('@/assets/icons/reload.png')}
          title="공유 기한 초기화"
          body="다음 인계 전에 기한을 다시 설정해 주세요."
        />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  check: {
    width: 60,
    height: 60,
    marginTop: 22,
  },
  title: {
    marginTop: 22,
  },
  subtitle: {
    marginTop: 8,
  },
  cards: {
    marginTop: 25,
    gap: 13,
  },
});
