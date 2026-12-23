import { Image, ImageSource } from 'expo-image';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors, fonts } from '@/constants/theme';

type Props = {
  icon: ImageSource;
  /** 아이콘 크기 (원은 32 고정) */
  iconSize?: number;
  /** 아이콘 원 배경 (기본 흰색, 거절 알림은 분홍) */
  iconBg?: string;
  title: string;
  body: string;
  onPress?: () => void;
};

// 피그마 07-1 · 08의 연두 카드 (흰 원 아이콘 + 제목 + 설명)
export function NoticeCard({ icon, iconSize = 16, iconBg = colors.white, title, body, onPress }: Props) {
  return (
    <Pressable
      accessibilityRole={onPress ? 'button' : undefined}
      disabled={!onPress}
      onPress={onPress}
      style={styles.card}
    >
      <View style={[styles.iconCircle, { backgroundColor: iconBg }]}>
        <Image source={icon} style={{ width: iconSize, height: iconSize }} />
      </View>
      <View style={styles.texts}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.body}>{body}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    minHeight: 80,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
    paddingHorizontal: 11,
    paddingVertical: 21,
    borderWidth: 1,
    borderColor: colors.mintStroke,
    borderRadius: 12,
    backgroundColor: colors.mint,
  },
  iconCircle: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 16,
  },
  texts: {
    flex: 1,
    gap: 4,
  },
  title: {
    fontFamily: fonts.bold,
    fontSize: 16,
    lineHeight: 19,
    color: colors.deepGreen,
  },
  body: {
    fontFamily: fonts.regular,
    fontSize: 15,
    lineHeight: 17,
    color: colors.slate,
  },
});
