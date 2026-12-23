import { Image } from 'expo-image';
import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/Button';
import { BackButton } from '@/components/Header';
import { Screen } from '@/components/Screen';
import { colors, fonts, textStyles } from '@/constants/theme';

// TODO: API 연동 전 임시 데이터
const proxy = { name: '수진', phone: '010-••••-8282' };
const requests = [
  { task: '고양이 돌봄', assignee: '나연' },
  { task: '집 관리', assignee: '령서' },
];

// 피그마: 02 · 비상 인계 설정
export default function EmergencyTransferScreen() {
  const openShareSettings = () => router.push('/share-settings');

  return (
    <Screen
      footer={
        <>
          <Text style={styles.footerNote}>담당자는 휴대폰 비상연락처에 없어도 돼요.</Text>
          <Button title="편집하기" variant="outline" size="md" bold onPress={openShareSettings} />
        </>
      }
    >
      <BackButton />
      <Text style={[textStyles.pageTitle, styles.title]}>비상 인계 설정</Text>
      <Text style={textStyles.pageSubtitle}>누가 어떤 업무를 맡을지 미리 등록해주세요.</Text>

      <View style={styles.proxyCard}>
        <View>
          <Text style={styles.proxyLabel}>인계 대리인</Text>
          <Text style={styles.proxyName}>{proxy.name}</Text>
          <Text style={styles.proxyPhone}>{proxy.phone}</Text>
        </View>
        <Button
          title="변경"
          variant="outline"
          size="sm"
          style={styles.changeButton}
          onPress={() => router.push('/proxy-designate')}
        />
      </View>
      <Text style={styles.proxyNote}>휴대폰 비상연락처에도 {proxy.name}님을 등록하세요.</Text>

      <Text style={styles.sectionTitle}>대리 요청 업무</Text>
      <View style={styles.cards}>
        {requests.map((request) => (
          <View key={request.task} style={styles.taskCard}>
            <Text style={styles.taskTitle}>{request.task}</Text>
            <View style={styles.taskRight}>
              <View style={styles.badge}>
                <Text style={styles.badgeText}>담당자: {request.assignee}</Text>
              </View>
              <Pressable
                accessibilityRole="button"
                hitSlop={8}
                onPress={() => router.push({ pathname: '/task-share', params: { task: request.task } })}
              >
                <Text style={styles.taskLink}>공유할 정보 설정 →</Text>
              </Pressable>
            </View>
          </View>
        ))}

        <Pressable accessibilityRole="button" onPress={openShareSettings} style={styles.shareCard}>
          <View style={styles.shareTexts}>
            <Text style={styles.taskTitle}>업무 정보 공유 설정</Text>
            <Text style={styles.shareDescription}>공개 정보와 종료일을 정하세요.</Text>
          </View>
          <Image source={require('@/assets/icons/chevron-right-lg.png')} style={styles.chevron} />
        </Pressable>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: {
    marginTop: 28,
  },
  proxyCard: {
    height: 88,
    marginTop: 30,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    borderRadius: 12,
    backgroundColor: colors.mintLight,
  },
  proxyLabel: {
    fontFamily: fonts.medium,
    fontSize: 12,
    color: colors.deepGreen,
  },
  proxyName: {
    marginTop: 6,
    fontFamily: fonts.bold,
    fontSize: 20,
    lineHeight: 24,
    color: colors.black,
  },
  proxyPhone: {
    fontFamily: fonts.regular,
    fontSize: 12,
    color: colors.muteGreen,
  },
  changeButton: {
    height: 28,
    backgroundColor: colors.white,
  },
  proxyNote: {
    marginTop: 4,
    fontFamily: fonts.regular,
    fontSize: 12,
    color: colors.slate,
  },
  sectionTitle: {
    marginTop: 48,
    fontFamily: fonts.bold,
    fontSize: 19,
    color: colors.title,
  },
  cards: {
    marginTop: 8,
    gap: 20,
  },
  taskCard: {
    height: 80,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingLeft: 16,
    paddingRight: 8,
    paddingTop: 14,
    borderWidth: 1,
    borderColor: colors.gray200,
    borderRadius: 12,
    backgroundColor: colors.white,
  },
  taskTitle: {
    fontFamily: fonts.bold,
    fontSize: 16,
    color: colors.title,
  },
  taskRight: {
    alignItems: 'flex-end',
    gap: 8,
  },
  badge: {
    height: 24,
    justifyContent: 'center',
    paddingHorizontal: 11,
    borderRadius: 12,
    backgroundColor: colors.mintLight,
  },
  badgeText: {
    fontFamily: fonts.medium,
    fontSize: 12,
    color: colors.muteGreen,
  },
  taskLink: {
    fontFamily: fonts.bold,
    fontSize: 14,
    color: colors.slate,
  },
  shareCard: {
    height: 72,
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 16,
    paddingRight: 15,
    borderWidth: 1,
    borderColor: colors.yellow,
    borderRadius: 12,
    backgroundColor: colors.white,
  },
  shareTexts: {
    flex: 1,
    gap: 6,
  },
  shareDescription: {
    fontFamily: fonts.regular,
    fontSize: 14,
    color: colors.gray500,
  },
  chevron: {
    width: 32,
    height: 32,
  },
  footerNote: {
    marginBottom: 8,
    fontFamily: fonts.regular,
    fontSize: 12,
    color: colors.gray600,
    textAlign: 'center',
  },
});
