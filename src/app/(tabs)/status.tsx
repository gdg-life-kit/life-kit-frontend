import { router } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/Button';
import { BackButton } from '@/components/Header';
import { Screen } from '@/components/Screen';
import { colors, fonts, textStyles } from '@/constants/theme';

// TODO: API 연동 전 임시 데이터
const owner = '민지';
const me = '수진';
const tasks = [
  { title: '고양이 돌봄', detail: '지훈   오늘 저녁 급식 완료', done: true },
  { title: '집 관리', detail: '은영   내일 보일러 점검 예정', done: false },
  { title: '거절한 업무', detail: `거절한 담당자가 있으면 ${owner} 앱에 알림`, done: false },
];

// 피그마: 07 · 인계 현황과 종료 (하단 탭 '현황')
export default function StatusScreen() {
  return (
    // TODO: 인계 종료 API 연동
    <Screen
      edges={['top']}
      footer={<Button title="이번 인계 종료" variant="outline" onPress={() => router.push('/handover-done')} />}
    >
      <BackButton />
      <Text style={[textStyles.pageTitle, styles.title]}>{owner}님의 인계 현황</Text>
      <Text style={[textStyles.pageSubtitle, styles.subtitle]}>
        {me}은 담당자별 응답과 진행 상황을 확인할 수 있어요.
      </Text>

      <View style={styles.cards}>
        {tasks.map((task) => (
          <View key={task.title} style={[styles.card, task.done && styles.cardDone]}>
            <View style={styles.cardHeader}>
              <Text style={styles.cardTitle}>{task.title}</Text>
              {task.done && (
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>완료</Text>
                </View>
              )}
            </View>
            <Text style={styles.cardDetail}>{task.detail}</Text>
          </View>
        ))}
      </View>

      <Text style={styles.endTitle}>인계를 종료할까요?</Text>
      <Text style={styles.endBody}>
        남은 업무와 완료 기록을 확인해 주세요.{'\n'}종료 후 담당자는 업무 정보를 볼 수 없어요.
      </Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: {
    marginTop: 28,
  },
  subtitle: {
    marginTop: 4,
  },
  cards: {
    marginTop: 28,
    gap: 11,
  },
  card: {
    height: 80,
    justifyContent: 'center',
    gap: 6,
    paddingHorizontal: 18,
    borderWidth: 1,
    borderColor: colors.gray200,
    borderRadius: 12,
    backgroundColor: colors.white,
  },
  cardDone: {
    borderColor: colors.mintStroke,
    backgroundColor: colors.mint,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  cardTitle: {
    fontFamily: fonts.bold,
    fontSize: 16,
    lineHeight: 19,
    color: colors.deepGreen,
  },
  badge: {
    height: 24,
    justifyContent: 'center',
    paddingHorizontal: 11,
    borderRadius: 12,
    backgroundColor: colors.doneBadge,
  },
  badgeText: {
    fontFamily: fonts.bold,
    fontSize: 12,
    color: colors.deepGreen,
  },
  cardDetail: {
    fontFamily: fonts.regular,
    fontSize: 14,
    lineHeight: 17,
    color: colors.slate,
  },
  endTitle: {
    marginTop: 32,
    fontFamily: fonts.bold,
    fontSize: 24,
    lineHeight: 28,
    color: colors.deepGreen,
  },
  endBody: {
    marginTop: 9,
    fontFamily: fonts.regular,
    fontSize: 15,
    lineHeight: 17,
    color: colors.slate,
  },
});
