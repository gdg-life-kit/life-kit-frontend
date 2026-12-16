import { StyleSheet, Text, TextInput, TextInputProps, View } from 'react-native';

import { colors, fonts } from '@/constants/theme';

type Props = TextInputProps & {
  label: string;
  labelColor?: string;
};

// 피그마 Component 프레임의 Input_button (라벨 + 입력창)
export function TextField({ label, labelColor = colors.black, style, ...rest }: Props) {
  return (
    <View style={styles.container}>
      <Text style={[styles.label, { color: labelColor }]}>{label}</Text>
      <TextInput
        style={[styles.input, style]}
        placeholderTextColor={colors.gray400}
        accessibilityLabel={label}
        {...rest}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 7,
  },
  label: {
    fontFamily: fonts.bold,
    fontSize: 16,
  },
  input: {
    height: 50,
    paddingHorizontal: 13,
    borderWidth: 1,
    borderColor: colors.gray200,
    borderRadius: 8,
    backgroundColor: colors.white,
    fontFamily: fonts.regular,
    fontSize: 16,
    color: colors.ink,
  },
});
