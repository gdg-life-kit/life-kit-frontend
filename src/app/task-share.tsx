import { Image } from 'expo-image';
import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { Button } from '@/components/Button';
import { CheckBox } from '@/components/CheckBox';
import { BackButton } from '@/components/Header';
import { Screen } from '@/components/Screen';
import { colors, fonts } from '@/constants/theme';

// TODO: API 연동 전 임시 데이터 (업무별 공유 항목)
const ITEMS = ['사료 위치', '급식 시간', '동물병원 연락처'];

// 피그마: 02-1 · 업무 정보 공유 설정
export default function TaskShareScreen() {
  const { task } = useLocalSearchParams<{ task?: string }>();
  const [checked, setChecked] = useState(ITEMS);

  const toggle = (item: string) =>
    setChecked((prev) => (prev.includes(item) ? prev.filter((i) => i !== item) : [...prev, item]));

  return (
    // TODO: 공유 설정 저장 API 연동
    <Screen decor footer={<Button title="공유 설정 저장" onPress={() => router.push('/setup-complete')} />}>
      <BackButton />
      <Text style={styles.title}>업무 정보 공유 설정</Text>
      {task && (
        <View style={styles.chip}>
          <Text style={styles.chipText}>{task}</Text>
        </View>
      )}

      <View style={styles.itemsCard}>
        <Text style={styles.itemsTitle}>담당자에게 보여줄 정보</Text>
        <View style={styles.items}>
          {ITEMS.map((item) => (
            <Pressable
              key={item}
              accessibilityRole="checkbox"
              accessibilityState={{ checked: checked.includes(item) }}
              onPress={() => toggle(item)}
              style={styles.item}
            >
              <CheckBox checked={checked.includes(item)} size={20} />
              <Text style={styles.itemText}>{item}</Text>
            </Pressable>
          ))}
        </View>
      </View>

      <View style={styles.dateCard}>
        <Text style={styles.dateTitle}>공유 종료일</Text>
        {/* ponytail: 날짜 피커 없이 직접 입력. 달력 선택이 필요해지면 @expo/ui DateTimePicker로 교체 */}
        <View style={styles.dateBox}>
          <TextInput
            style={styles.dateInput}
            placeholder="날짜 선택"
            placeholderTextColor={colors.muteGreen}
            keyboardType="numbers-and-punctuation"
            accessibilityLabel="공유 종료일"
          />
          <Image source={require('@/assets/icons/calendar.png')} style={styles.calendar} />
        </View>
      </View>
      <Text style={styles.note}>공유 기한이 7일 남으면 앱으로 알려드려요.</Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: {
    marginTop: 28,
    fontFamily: fonts.bold,
    fontSize: 28,
    lineHeight: 33,
    color: colors.deepGreen,
  },
  chip: {
    height: 36,
    marginTop: 21,
    alignSelf: 'flex-start',
    justifyContent: 'center',
    paddingHorizontal: 13,
    borderRadius: 20,
    backgroundColor: '#ffd99f',
  },
  chipText: {
    fontFamily: fonts.regular,
    fontSize: 12,
    color: colors.warningText,
  },
  itemsCard: {
    height: 160,
    marginTop: 14,
    paddingTop: 14,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: colors.gray200,
    borderRadius: 12,
    backgroundColor: colors.white,
  },
  itemsTitle: {
    fontFamily: fonts.semiBold,
    fontSize: 16,
    lineHeight: 19,
    color: colors.deepGreen,
  },
  items: {
    marginTop: 16,
    gap: 16,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  itemText: {
    fontFamily: fonts.regular,
    fontSize: 14,
    lineHeight: 20,
    color: colors.muteGreen,
  },
  dateCard: {
    height: 120,
    marginTop: 36,
    paddingTop: 28,
    paddingHorizontal: 18,
    borderWidth: 1,
    borderColor: colors.sand,
    borderRadius: 12,
    backgroundColor: colors.white,
  },
  dateTitle: {
    fontFamily: fonts.bold,
    fontSize: 16,
    lineHeight: 19,
    color: colors.deepGreen,
  },
  dateBox: {
    height: 40,
    marginTop: 4,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: colors.sand,
    borderRadius: 12,
  },
  dateInput: {
    flex: 1,
    height: '100%',
    fontFamily: fonts.regular,
    fontSize: 14,
    color: colors.ink,
  },
  calendar: {
    width: 24,
    height: 24,
  },
  note: {
    marginTop: 16,
    fontFamily: fonts.regular,
    fontSize: 12,
    color: colors.muteGreen,
  },
});
