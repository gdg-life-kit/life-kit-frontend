import { useLocalSearchParams } from 'expo-router';
import { StyleSheet, Text, TextInput, View } from 'react-native';

import { Button } from '@/components/Button';
import { BackButton } from '@/components/Header';
import { Screen } from '@/components/Screen';
import { colors, fonts, textStyles } from '@/constants/theme';

// TODO: API 연동 전 임시 데이터
const owner = '민지';
const sharedInfo = [
  { label: '사료 위치', value: '주방 선반 아래' },
  { label: '급식 시간', value: '저녁 7시' },
];

// 피그마: 06 · 정보 열람과 업무 기록 (담당자가 수락 후 보는 화면)
export default function TaskInfoScreen() {
  const { task = '고양이 돌봄' } = useLocalSearchParams<{ task?: string }>();

  return (
    <Screen
      footer={
        <>
          {/* TODO: 완료 처리 API 연동 */}
          <Button title="완료로 표시" />
          <Text style={styles.footerNote}>
            공유 기한이 지나거나 인계가 끝나면{'\n'}이 링크에서 업무 정보를 볼 수 없어요.
          </Text>
        </>
      }
    >
      <BackButton />
      <Text style={styles.title}>{task}</Text>
      <Text style={[textStyles.pageSubtitle, styles.subtitle]}>수락 완료 · {owner}님이 공유한 업무 정보</Text>

      <View style={styles.infoCard}>
        <Text style={styles.infoTitle}>돌봄 정보</Text>
        <View style={styles.infoRows}>
          {sharedInfo.map((info) => (
            <View key={info.label} style={styles.infoRow}>
              <Text style={styles.infoLabel}>{info.label}</Text>
              <Text style={styles.infoValue}>{info.value}</Text>
            </View>
          ))}
        </View>
      </View>

      <Text style={styles.recordTitle}>진행 기록</Text>
      <Text style={styles.recordGuide}>
        업무를 마치면 진행 상황과 완료 내역을{'\n'}이 페이지에서 남겨 주세요.
      </Text>
      <View style={styles.recordCard}>
        <TextInput
          style={styles.recordInput}
          placeholder="오늘 저녁 사료를 줬어요."
          placeholderTextColor={colors.title}
          accessibilityLabel="진행 기록"
        />
        <Text style={styles.recordExample}>기록 예시   지훈</Text>
      </View>
      {/* TODO: 진행 기록 저장 API 연동 */}
      <Button title="진행 저장" variant="outline" style={styles.saveButton} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: {
    marginTop: 28,
    fontFamily: fonts.bold,
    fontSize: 29,
    lineHeight: 34,
    color: colors.deepGreen,
  },
  subtitle: {
    marginTop: 9,
  },
  infoCard: {
    height: 120,
    marginTop: 34,
    paddingHorizontal: 16,
    paddingTop: 19,
    borderWidth: 1,
    borderColor: colors.mintBorder,
    borderRadius: 12,
    backgroundColor: colors.mint,
  },
  infoTitle: {
    fontFamily: fonts.bold,
    fontSize: 16,
    lineHeight: 19,
    color: colors.deepGreen,
  },
  infoRows: {
    marginTop: 16,
    gap: 12,
  },
  infoRow: {
    flexDirection: 'row',
  },
  infoLabel: {
    width: 77,
    fontFamily: fonts.regular,
    fontSize: 14,
    lineHeight: 17,
    color: colors.slate,
  },
  infoValue: {
    fontFamily: fonts.bold,
    fontSize: 14,
    lineHeight: 17,
    color: colors.ink,
  },
  recordTitle: {
    marginTop: 32,
    fontFamily: fonts.bold,
    fontSize: 20,
    lineHeight: 23,
    color: colors.deepGreen,
  },
  recordGuide: {
    marginTop: 5,
    fontFamily: fonts.regular,
    fontSize: 15,
    lineHeight: 18,
    color: colors.slate,
  },
  recordCard: {
    minHeight: 86,
    marginTop: 16,
    gap: 6,
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderWidth: 1,
    borderColor: colors.gray200,
    borderRadius: 12,
    backgroundColor: colors.white,
  },
  recordInput: {
    padding: 0,
    fontFamily: fonts.bold,
    fontSize: 16,
    lineHeight: 19,
    color: colors.title,
  },
  recordExample: {
    fontFamily: fonts.regular,
    fontSize: 14,
    lineHeight: 17,
    color: colors.slate,
  },
  saveButton: {
    marginTop: 8,
  },
  footerNote: {
    marginTop: 12,
    fontFamily: fonts.regular,
    fontSize: 12,
    lineHeight: 14,
    color: colors.slate,
    textAlign: 'center',
  },
});
