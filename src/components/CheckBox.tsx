import { Image } from 'expo-image';
import { StyleSheet, View } from 'react-native';

import { colors } from '@/constants/theme';

type Props = {
  checked: boolean;
  size?: number;
};

// 피그마 Component 프레임의 CheckBox (Check1 = 선택, Check2 = 미선택)
export function CheckBox({ checked, size = 32 }: Props) {
  const box = { width: size, height: size, borderRadius: size / 2 };

  if (checked) {
    return <Image source={require('@/assets/icons/check-on.png')} style={box} />;
  }
  return <View style={[styles.off, box]} />;
}

const styles = StyleSheet.create({
  off: {
    borderWidth: 1.5,
    borderColor: colors.muteGreen,
  },
});
