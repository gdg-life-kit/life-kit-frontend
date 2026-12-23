import { StyleSheet, Text, View } from 'react-native';

import { colors, fonts } from '@/constants/theme';

type Props = {
  name: string;
  title: string;
  description: string;
};

// 피그마 04 · 허용 업무 선택, 요청확인하기 화면의 연두 카드 (이름 첫 글자 원 + 제목 + 설명)
export function PersonCard({ name, title, description }: Props) {
  return (
    <View style={styles.card}>
      <View style={styles.avatar}>
        <Text style={styles.initial}>{name[0]}</Text>
      </View>
      <View style={styles.texts}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.description}>{description}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    height: 80,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: colors.mintBorder,
    borderRadius: 12,
    backgroundColor: colors.mint,
  },
  avatar: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 22,
    backgroundColor: colors.deepGreen,
  },
  initial: {
    fontFamily: fonts.bold,
    fontSize: 16,
    color: colors.cream,
  },
  texts: {
    flex: 1,
    gap: 8,
  },
  title: {
    fontFamily: fonts.bold,
    fontSize: 16,
    lineHeight: 19,
    color: colors.deepGreen,
  },
  description: {
    fontFamily: fonts.regular,
    fontSize: 14,
    lineHeight: 17,
    color: colors.slate,
  },
});
