import { Image } from 'expo-image';
import { router } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/Button';
import { BackButton } from '@/components/Header';
import { NoticeCard } from '@/components/NoticeCard';
import { Screen } from '@/components/Screen';
import { colors, fonts, textStyles } from '@/constants/theme';

// TODO: 알림 API 연동 전 임시 데이터
const requester = '이환이';

// 피그마: 알림버튼 눌렀을 때 (홈 종 아이콘, 탭 바는 그대로) + 08 민지 앱 알림 카드
export default function NotificationsScreen() {
  return (
    <Screen edges={['top']} decor>
      <BackButton />
      <Text style={[textStyles.pageTitle, styles.title]}>알림</Text>
      <Text style={styles.subtitle}>확인이 필요한 요청을 알려드릴게요</Text>

      <View style={styles.card}>
        <View style={styles.header}>
          <View style={styles.iconBox}>
            <Image source={require('@/assets/icons/people-add.png')} style={styles.icon} />
          </View>
          <Text style={styles.cardTitle}>새로운 대리인 지정 요청</Text>
        </View>
        <Text style={styles.cardBody}>
          <Text style={styles.name}>{requester}</Text>님이 회원님을 비상상황 대리인으로 지정하고자 합니다
        </Text>
        <Button
          title="요청 확인하기"
          size="md"
          style={styles.button}
          onPress={() => router.push('/proxy-request')}
        />
      </View>

      <View style={styles.cards}>
        <NoticeCard
          icon={require('@/assets/icons/clock.png')}
          title="정보 공유 기간이 7일 남았어요"
          body="기간이 지나면 담당자는 정보를 볼 수 없어요. 비상 설정에서 공유 기한을 확인해 주세요"
          onPress={() => router.push('/share-settings')}
        />
        <NoticeCard
          icon={require('@/assets/icons/x-red.png')}
          iconSize={12}
          iconBg={colors.rejectBg}
          title="령서님이 집 관리 요청을 거절했어요"
          body="인계 현황에서 집 관리 업무의 응답을 확인해요"
          onPress={() => router.navigate('/status')}
        />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: {
    marginTop: 28,
  },
  subtitle: {
    marginTop: 5,
    fontFamily: fonts.regular,
    fontSize: 16,
    lineHeight: 19,
    color: colors.gray500,
  },
  card: {
    marginTop: 24,
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 17,
    borderWidth: 1,
    borderColor: colors.sage,
    borderRadius: 12,
    backgroundColor: colors.white,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  iconBox: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
    backgroundColor: colors.homeBg,
  },
  icon: {
    width: 24,
    height: 24,
  },
  cardTitle: {
    fontFamily: fonts.semiBold,
    fontSize: 16,
    lineHeight: 19,
    letterSpacing: 0.8,
    color: colors.ink,
  },
  cardBody: {
    marginTop: 8,
    fontFamily: fonts.semiBold,
    fontSize: 12,
    lineHeight: 14,
    letterSpacing: 0.6,
    color: colors.ink,
  },
  name: {
    fontFamily: fonts.bold,
  },
  cards: {
    marginTop: 12,
    gap: 8,
  },
  button: {
    height: 40,
    marginTop: 29,
    marginHorizontal: 21,
    borderRadius: 9.5,
  },
});
