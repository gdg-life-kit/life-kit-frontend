import { router } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/Button';
import { BackButton } from '@/components/Header';
import { Screen } from '@/components/Screen';
import { TextField } from '@/components/TextField';
import { colors, fonts } from '@/constants/theme';

// 피그마: 01 · 일반인 회원가입
export default function SignupScreen() {
  return (
    // TODO: 회원가입 API 연동 후 입력값 검증과 함께 연결
    <Screen footer={<Button title="일반 회원가입 완료" onPress={() => router.replace('/home')} />}>
      <BackButton />
      <Text style={styles.title}>회원가입</Text>
      <View style={styles.fields}>
        <TextField label="이름" placeholder="이름을 입력해주세요." textContentType="name" />
        <TextField label="휴대폰 번호" placeholder="010-1004-8282" keyboardType="phone-pad" textContentType="telephoneNumber" />
        <TextField label="비밀번호" placeholder="비밀번호를 입력해주세요." secureTextEntry textContentType="newPassword" />
        <TextField label="비밀번호 재입력" placeholder="비밀번호를 입력해주세요." secureTextEntry textContentType="newPassword" />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: {
    marginTop: 60,
    fontFamily: fonts.bold,
    fontSize: 24,
    lineHeight: 29,
    color: colors.deepGreen,
  },
  fields: {
    marginTop: 28,
    gap: 24,
  },
});
