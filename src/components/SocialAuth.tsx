import { Image, ImageSource } from 'expo-image';
import { Pressable, StyleProp, StyleSheet, Text, View, ViewStyle } from 'react-native';

import { colors, fonts } from '@/constants/theme';

// TODO: 간편 인증(SDK) 연동 전이라 버튼만 둡니다.
const SOCIALS: { label: string; icon: ImageSource }[] = [
  { label: '카카오로 인증', icon: require('@/assets/icons/social-kakao.png') },
  { label: '구글로 인증', icon: require('@/assets/icons/social-google.png') },
  { label: '네이버로 인증', icon: require('@/assets/icons/social-naver.png') },
];

// 피그마 회원가입·대리인 신원확인의 "간편 인증" 버튼 3개
export function SocialAuth({ style }: { style?: StyleProp<ViewStyle> }) {
  return (
    <View style={style}>
      <Text style={styles.title}>간편 인증</Text>
      <View style={styles.buttons}>
        {SOCIALS.map((social) => (
          <Pressable key={social.label} accessibilityRole="button" accessibilityLabel={social.label}>
            <Image source={social.icon} style={styles.icon} />
          </Pressable>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  title: {
    fontFamily: fonts.medium,
    fontSize: 16,
    lineHeight: 16,
    letterSpacing: -0.75,
    color: colors.gray500,
    textAlign: 'center',
  },
  buttons: {
    marginTop: 16,
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 16,
  },
  icon: {
    width: 48,
    height: 48,
  },
});
