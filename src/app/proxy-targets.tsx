import { router } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { BackButton } from '@/components/Header';
import { InfoCard } from '@/components/InfoCard';
import { Screen } from '@/components/Screen';
import { colors, fonts, textStyles } from '@/constants/theme';

// TODO: API 연동 전 임시 데이터
const me = '수진';
const targets = [{ name: '민지', taskCount: 2 }];

// 피그마: 03 · 대리 대상 선택
export default function ProxyTargetsScreen() {
  return (
    <Screen decor footer={<Text style={styles.footer}>{me} 계정으로 로그인 중</Text>}>
      <BackButton />
      <Text style={[textStyles.pageTitle, styles.title]}>내가 대리하는 사람</Text>
      <Text style={[textStyles.pageSubtitle, styles.subtitle]}>비상시 연결된 사람을 선택해 인계를 시작하세요.</Text>

      {targets.map((target) => (
        <InfoCard key={target.name}>
          <View style={styles.row}>
            <Text style={styles.name}>{target.name}</Text>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>연결됨</Text>
            </View>
          </View>
          <Text style={styles.body}>대리 인계가 허용된 업무 {target.taskCount}건</Text>
          <Text accessibilityRole="link" style={styles.link} onPress={() => router.navigate('/transfer')}>
            인계 시작하기
          </Text>
        </InfoCard>
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: {
    marginTop: 28,
  },
  subtitle: {
    marginTop: 8,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  name: {
    fontFamily: fonts.bold,
    fontSize: 16,
    lineHeight: 19,
    color: colors.title,
  },
  badge: {
    height: 20,
    justifyContent: 'center',
    paddingHorizontal: 8,
    borderRadius: 20,
    backgroundColor: colors.mint,
  },
  badgeText: {
    fontFamily: fonts.semiBold,
    fontSize: 12,
    color: colors.deepGreen,
  },
  body: {
    fontFamily: fonts.regular,
    fontSize: 14,
    lineHeight: 17,
    color: colors.slate,
  },
  link: {
    marginTop: 4,
    fontFamily: fonts.semiBold,
    fontSize: 12,
    color: colors.deepGreen,
    textDecorationLine: 'underline',
  },
  footer: {
    marginBottom: 20,
    fontFamily: fonts.bold,
    fontSize: 16,
    color: colors.deepGreen,
  },
});
