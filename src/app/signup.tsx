import { router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/Button';
import { BackButton } from '@/components/Header';
import { Screen } from '@/components/Screen';
import { SocialAuth } from '@/components/SocialAuth';
import { SquareCheckBox } from '@/components/SquareCheckBox';
import { TextField } from '@/components/TextField';
import { colors, fonts } from '@/constants/theme';

const TERMS = ['[필수] 서비스 이용약관', '[필수] 개인정보 수집•이용'];

// 피그마: 01 · 일반인 회원가입
export default function SignupScreen() {
  const [agreed, setAgreed] = useState<string[]>([]);
  const allAgreed = agreed.length === TERMS.length;

  const toggle = (term: string) =>
    setAgreed((prev) => (prev.includes(term) ? prev.filter((t) => t !== term) : [...prev, term]));

  return (
    // TODO: 회원가입 API 연동 후 입력값 검증과 함께 연결
    <Screen footer={<Button title="일반 회원가입 완료" bold onPress={() => router.replace('/home')} />}>
      <BackButton />
      <Text style={styles.title}>회원가입</Text>
      <View style={styles.fields}>
        <TextField label="이름" placeholder="이름을 입력해주세요." textContentType="name" />
        <TextField label="휴대폰 번호" placeholder="010-1004-8282" keyboardType="phone-pad" textContentType="telephoneNumber" />
        <TextField label="비밀번호" placeholder="비밀번호를 입력해주세요." secureTextEntry textContentType="newPassword" />
        <TextField label="비밀번호 재입력" placeholder="비밀번호를 입력해주세요." secureTextEntry textContentType="newPassword" />
      </View>

      <SocialAuth style={styles.social} />

      <View style={styles.allRow}>
        <SquareCheckBox
          label="전체 동의"
          checked={allAgreed}
          onPress={() => setAgreed(allAgreed ? [] : TERMS)}
        />
        <Text style={styles.allText}>전체 동의</Text>
      </View>
      <View style={styles.divider} />
      <View style={styles.terms}>
        {TERMS.map((term) => (
          <View key={term} style={styles.termRow}>
            <SquareCheckBox label={term} checked={agreed.includes(term)} onPress={() => toggle(term)} />
            <Text style={styles.termText}>{term}</Text>
            {/* TODO: 약관 내용 화면이 디자인에 나오면 연결 */}
            <Text accessibilityRole="link" style={styles.view}>
              보기
            </Text>
          </View>
        ))}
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
  social: {
    marginTop: 24,
  },
  allRow: {
    marginTop: 44,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 13,
  },
  allText: {
    fontFamily: fonts.bold,
    fontSize: 24,
    lineHeight: 28,
    color: colors.black,
  },
  divider: {
    height: 1,
    marginTop: 16,
    backgroundColor: colors.gray200,
  },
  terms: {
    marginTop: 16,
    gap: 32,
  },
  termRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  termText: {
    flex: 1,
    fontFamily: fonts.medium,
    fontSize: 20,
    lineHeight: 24,
    color: colors.ink,
  },
  view: {
    marginRight: 6,
    fontFamily: fonts.bold,
    fontSize: 20,
    lineHeight: 24,
    color: colors.deepGreen,
  },
});
