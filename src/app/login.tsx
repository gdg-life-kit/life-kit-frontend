import { router } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/Button';
import { BackButton, LogoHero } from '@/components/Header';
import { Screen } from '@/components/Screen';
import { TextField } from '@/components/TextField';
import { colors, fonts } from '@/constants/theme';

// 피그마: 02 · 대리인 연결 (내용은 로그인 화면)
export default function LoginScreen() {
  return (
    // TODO: 로그인 API 연동 후 토큰 저장과 함께 연결
    <Screen footer={<Button title="로그인" bold onPress={() => router.replace('/home')} />}>
      <BackButton />
      <View style={styles.hero}>
        <LogoHero>다시 만나서 반가워요!</LogoHero>
      </View>

      <Text style={styles.title}>로그인</Text>
      <View style={styles.fields}>
        <TextField
          label="휴대폰 번호"
          labelColor={colors.ink}
          labelFont={fonts.semiBold}
          placeholder="010-1004-8282"
          keyboardType="phone-pad"
          textContentType="telephoneNumber"
        />
        <TextField
          label="비밀번호"
          labelColor={colors.ink}
          labelFont={fonts.semiBold}
          placeholder="비밀번호 입력"
          secureTextEntry
          textContentType="password"
        />
      </View>
      {/* TODO: 비밀번호 찾기 화면이 디자인에 나오면 연결 */}
      <Text style={styles.findPassword}>비밀번호 찾기</Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: {
    marginTop: 19,
  },
  title: {
    marginTop: 51,
    fontFamily: fonts.bold,
    fontSize: 24,
    lineHeight: 29,
    color: colors.title,
  },
  fields: {
    marginTop: 24,
    gap: 12,
  },
  findPassword: {
    marginTop: 8,
    alignSelf: 'flex-end',
    fontFamily: fonts.medium,
    fontSize: 12,
    color: colors.deepGreen,
    textDecorationLine: 'underline',
  },
});
