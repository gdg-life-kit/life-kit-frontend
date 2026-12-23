import { Image } from 'expo-image';
import { router } from 'expo-router';
import { Fragment } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/Button';
import { Screen } from '@/components/Screen';
import { colors, fonts, textStyles } from '@/constants/theme';

// TODO: API 연동 전 임시 데이터
const summary = [
  { label: '비상 대리인', value: '연결 완료' },
  { label: '등록된 업무', value: '4개' },
  { label: '공유 정보', value: '설정 완료' },
];

// 피그마: 02-2 · 설정완료 화면
export default function SetupCompleteScreen() {
  return (
    <Screen decor footer={<Button title="홈으로 이동" onPress={() => router.dismissTo('/home')} />}>
      <Image source={require('@/assets/icons/done-check.png')} style={styles.check} />
      <Text style={[textStyles.pageTitle, styles.center, styles.title]}>설정이 완료됐어요!</Text>
      <Text style={[styles.subtitle, styles.center]}>비상상황에 대비한 LIFE KIT 준비가 끝났어요.</Text>

      <View style={styles.card}>
        {summary.map((item, index) => (
          <Fragment key={item.label}>
            {index > 0 && <View style={styles.divider} />}
            <View style={styles.row}>
              <Text style={styles.label}>{item.label}</Text>
              <Text style={styles.value}>{item.value}</Text>
            </View>
          </Fragment>
        ))}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  check: {
    width: 60,
    height: 60,
    marginTop: 89,
    alignSelf: 'center',
  },
  center: {
    textAlign: 'center',
  },
  title: {
    marginTop: 15,
  },
  subtitle: {
    marginTop: 13,
    fontFamily: fonts.regular,
    fontSize: 16,
    lineHeight: 19,
    color: colors.muteGreen,
  },
  card: {
    marginTop: 32,
    paddingHorizontal: 6,
    paddingTop: 33,
    paddingBottom: 25,
    borderWidth: 1,
    borderColor: colors.gray200,
    borderRadius: 12,
    backgroundColor: colors.white,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 19,
  },
  divider: {
    height: 1,
    marginVertical: 23.5,
    backgroundColor: colors.gray200,
  },
  label: {
    fontFamily: fonts.bold,
    fontSize: 16,
    lineHeight: 19,
    color: colors.ink,
  },
  value: {
    fontFamily: fonts.semiBold,
    fontSize: 16,
    lineHeight: 19,
    color: colors.deepGreen,
  },
});
