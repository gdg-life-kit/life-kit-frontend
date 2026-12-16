import { Pressable, StyleSheet, View } from 'react-native';

import { colors } from '@/constants/theme';

type Props = {
  value: boolean;
  onValueChange: (value: boolean) => void;
  accessibilityLabel?: string;
};

// 피그마 Component 프레임의 Switch (60×24). 기본 Switch는 플랫폼마다 모양이 달라서 직접 그립니다.
export function Switch({ value, onValueChange, accessibilityLabel }: Props) {
  return (
    <Pressable
      accessibilityRole="switch"
      accessibilityState={{ checked: value }}
      accessibilityLabel={accessibilityLabel}
      onPress={() => onValueChange(!value)}
      hitSlop={8}
      style={[styles.track, value ? styles.trackOn : styles.trackOff]}
    >
      <View style={styles.thumb} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  track: {
    width: 60,
    height: 24,
    padding: 1,
    borderRadius: 40,
  },
  trackOn: {
    backgroundColor: colors.switchOn,
    alignItems: 'flex-end',
  },
  trackOff: {
    backgroundColor: colors.switchOff,
    alignItems: 'flex-start',
  },
  thumb: {
    width: 32,
    height: 22,
    borderRadius: 40,
    backgroundColor: colors.white,
  },
});
