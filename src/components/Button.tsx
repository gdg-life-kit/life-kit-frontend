import { Pressable, PressableProps, StyleProp, StyleSheet, Text, ViewStyle } from 'react-native';

import { colors, fonts } from '@/constants/theme';

type Variant = 'primary' | 'outline' | 'accent';
type Size = 'lg' | 'md' | 'sm';

type Props = Omit<PressableProps, 'style'> & {
  title: string;
  variant?: Variant;
  /** lg: 50px·20pt, md: 50px·16pt, sm: 32px·14pt (지정하기, 변경) */
  size?: Size;
  style?: StyleProp<ViewStyle>;
  /** 피그마에서 Bold로 바꾼 버튼만 (기본은 SemiBold) */
  bold?: boolean;
};

// 피그마 Component 프레임의 Button
export function Button({ title, variant = 'primary', size = 'lg', style, bold, ...rest }: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      style={({ pressed }) => [
        styles.base,
        sizeStyles[size],
        variantStyles[variant],
        // 피그마 Button 컴포넌트의 outline은 2px, 작은 버튼(인증요청·변경)은 1px
        variant === 'outline' && size === 'lg' && styles.thickBorder,
        pressed && styles.pressed,
        style,
      ]}
      {...rest}
    >
      <Text style={[textSizeStyles[size], textVariantStyles[variant], bold && styles.bold]}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: {
    opacity: 0.8,
  },
  bold: {
    fontFamily: fonts.bold,
  },
  thickBorder: {
    borderWidth: 2,
  },
});

const sizeStyles = StyleSheet.create({
  lg: { height: 50, borderRadius: 12 },
  md: { height: 50, borderRadius: 12 },
  sm: { height: 32, borderRadius: 8, paddingHorizontal: 13 },
});

const variantStyles = StyleSheet.create({
  primary: { backgroundColor: colors.deepGreen },
  outline: { borderWidth: 1, borderColor: colors.deepGreen },
  accent: { backgroundColor: colors.yellow },
});

const textSizeStyles = StyleSheet.create({
  lg: { fontFamily: fonts.semiBold, fontSize: 20 },
  md: { fontFamily: fonts.semiBold, fontSize: 16 },
  sm: { fontFamily: fonts.semiBold, fontSize: 14 },
});

const textVariantStyles = StyleSheet.create({
  primary: { color: colors.white },
  outline: { color: colors.deepGreen },
  accent: { color: colors.deepGreen },
});
