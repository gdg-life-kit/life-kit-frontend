import { Image } from 'expo-image';
import { useLocalSearchParams } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { Screen } from '@/components/Screen';
import { colors, fonts, textStyles } from '@/constants/theme';

// TODO: API 연동 전 임시 데이터
const owner = '민지';

// 피그마: 05-1 · 업무 요청 거절 완료
export default function TaskRejectedScreen() {
  const { task = '집 관리' } = useLocalSearchParams<{ task?: string }>();

  return (
    <Screen decor>
      <View style={styles.mark}>
        <Image source={require('@/assets/icons/x-white.png')} style={styles.markIcon} />
      </View>
      <Text style={[textStyles.pageTitle, styles.title]}>요청을 거절했어요</Text>
      <Text style={[textStyles.pageSubtitle, styles.subtitle]}>{owner}님 앱에 거절 알림을 보냈어요.</Text>

      <View style={styles.card}>
        <View style={styles.cardIcon}>
          <Image source={require('@/assets/icons/x-red.png')} style={styles.cardIconImage} />
        </View>
        <View style={styles.cardTexts}>
          <Text style={styles.cardTitle}>{task} 요청</Text>
          <Text style={styles.cardBody}>응답 상태   거절</Text>
        </View>
      </View>
      <Text style={styles.note}>이 페이지를 닫아도 돼요.</Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  mark: {
    width: 60,
    height: 60,
    marginTop: 22,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 30,
    backgroundColor: colors.rejectDeep,
  },
  markIcon: {
    width: 24,
    height: 24,
  },
  title: {
    marginTop: 22,
  },
  subtitle: {
    marginTop: 8,
  },
  card: {
    height: 80,
    marginTop: 28,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 20,
    borderRadius: 12,
    backgroundColor: colors.rejectBg,
  },
  cardIcon: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 16,
    backgroundColor: colors.white,
  },
  cardIconImage: {
    width: 13,
    height: 13,
  },
  cardTexts: {
    gap: 4,
  },
  cardTitle: {
    fontFamily: fonts.bold,
    fontSize: 16,
    lineHeight: 19,
    color: colors.rejectText,
  },
  cardBody: {
    fontFamily: fonts.regular,
    fontSize: 12,
    lineHeight: 14,
    color: colors.slate,
  },
  note: {
    marginTop: 8,
    fontFamily: fonts.regular,
    fontSize: 12,
    color: colors.slate,
  },
});
