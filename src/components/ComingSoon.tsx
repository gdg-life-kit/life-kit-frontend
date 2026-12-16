import { StyleSheet, Text } from 'react-native';

import { AppHeader } from '@/components/Header';
import { Screen } from '@/components/Screen';
import { colors, fonts, textStyles } from '@/constants/theme';

// 디자인이 나오기 전까지 탭 자리를 채우는 화면
export function ComingSoon({ title }: { title: string }) {
  return (
    <Screen edges={['top']}>
      <AppHeader />
      <Text style={[textStyles.pageTitle, styles.title]}>{title}</Text>
      <Text style={styles.body}>준비 중인 화면이에요.</Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: {
    marginTop: 20,
  },
  body: {
    marginTop: 8,
    fontFamily: fonts.semiBold,
    fontSize: 16,
    color: colors.gray400,
  },
});
