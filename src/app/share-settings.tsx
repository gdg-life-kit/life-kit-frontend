import { Image } from 'expo-image';
import { router } from 'expo-router';
import { StyleSheet, Text, TextInput, View } from 'react-native';

import { Button } from '@/components/Button';
import { BackButton } from '@/components/Header';
import { Screen } from '@/components/Screen';
import { TaskSelector } from '@/components/TaskSelector';
import { colors, fonts, textStyles } from '@/constants/theme';

// 피그마: 01-3 · 업무 정보 공유 설정
export default function ShareSettingsScreen() {
  return (
    // TODO: 공유 설정 API 연동
    <Screen footer={<Button title="공유 설정 완료" bold onPress={() => router.back()} />}>
      <BackButton />
      <Text style={[textStyles.pageTitle, styles.title]}>업무 정보 공유 설정</Text>
      <Text style={textStyles.pageSubtitle}>비상상황에서 대신 처리할 업무와 담당자를 지정해주세요</Text>

      <View style={styles.tasks}>
        <TaskSelector />
      </View>

      <Text style={[textStyles.sectionTitle, styles.endDateTitle]}>공유 종료일</Text>
      {/* ponytail: 날짜 피커 없이 직접 입력. 달력 선택이 필요해지면 @expo/ui DateTimePicker로 교체 */}
      <View style={styles.dateBox}>
        <TextInput
          style={styles.dateInput}
          defaultValue="2027.01.31"
          placeholder="YYYY.MM.DD"
          placeholderTextColor={colors.gray400}
          keyboardType="numbers-and-punctuation"
          accessibilityLabel="공유 종료일"
        />
        <Image source={require('@/assets/icons/calendar.png')} style={styles.calendar} />
      </View>
      <Text style={styles.dateHint}>공유 기간이 7일 남으면 앱에서 알려드려요.</Text>

      <View style={styles.warning}>
        <Text style={styles.warningText}>담당자는 비상연락처에 등록되어 있지 않아도 지정할 수 있어요.</Text>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: {
    marginTop: 29,
    marginBottom: 3,
  },
  tasks: {
    marginTop: 18,
  },
  endDateTitle: {
    marginTop: 32,
    color: colors.black,
  },
  dateBox: {
    height: 50,
    marginTop: 12,
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 16,
    paddingRight: 12,
    borderWidth: 1,
    borderColor: colors.gray200,
    borderRadius: 12,
    backgroundColor: colors.white,
  },
  dateInput: {
    flex: 1,
    height: '100%',
    fontFamily: fonts.regular,
    fontSize: 16,
    color: colors.gray500,
  },
  calendar: {
    width: 24,
    height: 24,
  },
  dateHint: {
    marginTop: 8,
    fontFamily: fonts.regular,
    fontSize: 12,
    color: colors.gray400,
  },
  warning: {
    height: 52,
    marginTop: 16,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 16,
    backgroundColor: colors.warningBg,
  },
  warningText: {
    fontFamily: fonts.regular,
    fontSize: 12,
    color: colors.warningText,
  },
});
