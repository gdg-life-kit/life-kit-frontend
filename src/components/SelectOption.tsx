import { Pressable, StyleSheet, Text } from 'react-native';

import { CheckBox } from '@/components/CheckBox';
import { colors, fonts } from '@/constants/theme';

type Props = {
  label: string;
  selected: boolean;
  onPress: () => void;
};

// 피그마 Component 프레임의 선택 항목 (Property 1 = ON / OFF)
export function SelectOption({ label, selected, onPress }: Props) {
  return (
    <Pressable
      accessibilityRole="checkbox"
      accessibilityState={{ checked: selected }}
      onPress={onPress}
      style={[styles.base, selected ? styles.on : styles.off]}
    >
      <Text style={styles.label}>{label}</Text>
      <CheckBox checked={selected} size={24} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    height: 50,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingLeft: 15,
    paddingRight: 16,
    borderWidth: 1,
    borderRadius: 12,
  },
  on: {
    backgroundColor: colors.sage,
    borderColor: colors.deepGreen,
  },
  off: {
    backgroundColor: colors.white,
    borderColor: colors.gray200,
  },
  label: {
    fontFamily: fonts.bold,
    fontSize: 16,
    color: colors.black,
  },
});
