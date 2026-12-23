import { Image } from 'expo-image';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors, fonts } from '@/constants/theme';

type Props = {
  label: string;
  options: string[];
  value: string | null;
  onChange: (value: string) => void;
  placeholder?: string;
};

// 피그마 Component 프레임의 Component 15 (라벨 + 선택창 + 펼침 목록)
export function Dropdown({ label, options, value, onChange, placeholder = '입력' }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <View style={[styles.container, open && styles.raised]}>
      <Text style={styles.label}>{label}</Text>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={label}
        accessibilityState={{ expanded: open }}
        onPress={() => setOpen(!open)}
        style={styles.field}
      >
        <Text style={[styles.value, !value && styles.placeholder]}>{value ?? placeholder}</Text>
        <Image source={require('@/assets/icons/chevron-down.png')} style={styles.chevron} />
      </Pressable>

      {open && (
        <View style={styles.menu}>
          {options.map((option) => {
            const selected = option === value;
            return (
              <Pressable
                key={option}
                accessibilityRole="menuitem"
                accessibilityState={{ selected }}
                onPress={() => {
                  onChange(option);
                  setOpen(false);
                }}
                style={[styles.option, selected && styles.optionSelected]}
              >
                <Text style={styles.check}>{selected ? '✓' : ''}</Text>
                <Text style={styles.optionText}>{option}</Text>
              </Pressable>
            );
          })}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 8,
  },
  // 펼친 목록이 아래 카드 위로 올라오게 합니다.
  raised: {
    zIndex: 10,
  },
  // TextField(Input_button)와 같은 라벨
  label: {
    fontFamily: fonts.bold,
    fontSize: 16,
    lineHeight: 19,
    color: colors.black,
  },
  field: {
    height: 50,
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 13,
    paddingRight: 6,
    borderWidth: 1,
    borderColor: colors.gray200,
    borderRadius: 8,
    backgroundColor: colors.white,
  },
  value: {
    flex: 1,
    fontFamily: fonts.medium,
    fontSize: 16,
    color: colors.gray600,
  },
  placeholder: {
    color: colors.gray400,
  },
  chevron: {
    width: 24,
    height: 24,
  },
  menu: {
    position: 'absolute',
    top: 77,
    left: 0,
    right: 0,
    overflow: 'hidden',
    borderRadius: 8,
    backgroundColor: colors.white,
    boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.12)',
  },
  option: {
    height: 40,
    flexDirection: 'row',
    alignItems: 'center',
  },
  optionSelected: {
    backgroundColor: colors.mint,
  },
  check: {
    width: 35,
    paddingLeft: 14,
    fontSize: 14,
    color: colors.ink,
  },
  optionText: {
    fontFamily: fonts.medium,
    fontSize: 16,
    color: colors.black,
  },
});
