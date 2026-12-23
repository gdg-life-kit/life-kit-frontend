import { Image } from 'expo-image';
import { Pressable, StyleSheet } from 'react-native';

import { colors } from '@/constants/theme';

type Props = {
  checked: boolean;
  onPress: () => void;
  label: string;
};

// 피그마 Component 프레임의 Checkbox (28×28 사각형, on = 초록 / off = 회색)
export function SquareCheckBox({ checked, onPress, label }: Props) {
  return (
    <Pressable
      accessibilityRole="checkbox"
      accessibilityLabel={label}
      accessibilityState={{ checked }}
      hitSlop={8}
      onPress={onPress}
      style={[styles.box, checked && styles.checked]}
    >
      <Image source={require('@/assets/icons/check-white.png')} style={styles.check} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  box: {
    width: 28,
    height: 28,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
    backgroundColor: colors.gray300,
  },
  checked: {
    backgroundColor: colors.deepGreen,
  },
  check: {
    width: 18,
    height: 18,
  },
});
