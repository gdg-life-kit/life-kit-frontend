import { StyleSheet, Text, TextInput, TextInputProps, View } from 'react-native';

import { colors, fonts } from '@/constants/theme';

type Props = TextInputProps & {
  label: string;
  labelColor?: string;
  /** 피그마에서 화면마다 라벨 굵기가 다릅니다 (기본 Bold) */
  labelFont?: string;
};

// 피그마 Component 프레임의 Input_button (라벨 + 입력창)
export function TextField({ label, labelColor = colors.black, labelFont = fonts.bold, style, ...rest }: Props) {
  return (
    <View style={styles.container}>
      <Text style={[styles.label, { color: labelColor, fontFamily: labelFont }]}>{label}</Text>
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
    gap: 8,
  },
  label: {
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
