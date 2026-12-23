import { Image, ImageSource } from 'expo-image';
import { Fragment, ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors, fonts } from '@/constants/theme';

export type MenuItem = {
  icon: ImageSource;
  title: string;
  description: string;
  onPress?: () => void;
  /** 오른쪽 요소. 없으면 화살표를 보여줍니다. */
  right?: ReactNode;
};

// 피그마 Component 프레임의 3Banner_1 ~ 3 (아이콘 + 제목 + 설명 목록 카드)
export function MenuCard({ items }: { items: MenuItem[] }) {
  return (
    <View style={styles.card}>
      {items.map((item, index) => (
        <Fragment key={item.title}>
          {index > 0 && <View style={styles.divider} />}
          <Pressable
            accessibilityRole={item.onPress ? 'button' : undefined}
            disabled={!item.onPress}
            onPress={item.onPress}
            style={styles.row}
          >
            <Image source={item.icon} style={styles.icon} />
            <View style={styles.texts}>
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.description}>{item.description}</Text>
            </View>
            {item.right ?? (
              <Image source={require('@/assets/icons/chevron-right.png')} style={styles.chevron} />
            )}
          </Pressable>
        </Fragment>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    paddingLeft: 17,
    paddingRight: 20,
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: colors.sand,
    borderRadius: 12,
    backgroundColor: colors.white,
  },
  row: {
    height: 44,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  icon: {
    width: 24,
    height: 24,
  },
  texts: {
    flex: 1,
  },
  title: {
    fontFamily: fonts.medium,
    fontSize: 14,
    lineHeight: 22,
    color: colors.black,
  },
  description: {
    fontFamily: fonts.regular,
    fontSize: 12,
    lineHeight: 22,
    color: colors.black,
  },
  chevron: {
    width: 26 / 3,
    height: 14,
  },
  divider: {
    height: 1,
    marginVertical: 3.5,
    backgroundColor: colors.sand,
  },
});
