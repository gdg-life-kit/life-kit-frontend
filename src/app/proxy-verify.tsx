import { router } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/Button';
import { BackButton } from '@/components/Header';
import { Screen } from '@/components/Screen';
import { SocialAuth } from '@/components/SocialAuth';
import { TextField } from '@/components/TextField';
import { colors, fonts, textStyles } from '@/constants/theme';

// 피그마: 0-2 · 대리인 신원확인화면
export default function ProxyVerifyScreen() {
  return (
    // TODO: 본인 확인 API 연동
    <Screen decor footer={<Button title="본인 확인 완료" onPress={() => router.push('/proxy-connect')} />}>
      <BackButton />
      <Text style={[textStyles.pageTitle, styles.title]}>대리인 신원확인</Text>
      <Text style={styles.subtitle}>비상상황 시 인계를 대신하는 대리인입니다.</Text>

      <View style={styles.fields}>
        <TextField label="이름" labelColor={colors.deepGreen} placeholder="입력" />
        <View style={styles.phoneRow}>
          <View style={styles.phoneField}>
            <TextField
              label="휴대폰 번호"
              labelColor={colors.deepGreen}
              placeholder="010-1004-8282"
              keyboardType="phone-pad"
              style={styles.phoneInput}
            />
          </View>
          {/* TODO: 인증번호 발송 API 연동 */}
          <Button title="인증요청" variant="outline" size="md" style={styles.requestButton} />
        </View>
        <TextField label="인증번호" labelColor={colors.deepGreen} placeholder="입력" keyboardType="number-pad" />
      </View>

      <SocialAuth style={styles.social} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: {
    marginTop: 28,
  },
  subtitle: {
    marginTop: 4,
    fontFamily: fonts.regular,
    fontSize: 12,
    color: colors.gray500,
  },
  fields: {
    marginTop: 20,
    gap: 20,
  },
  phoneRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 12,
  },
  phoneField: {
    flex: 1,
  },
  phoneInput: {
    paddingHorizontal: 10,
    borderRadius: 12,
  },
  requestButton: {
    width: 100,
  },
  social: {
    marginTop: 40,
  },
});
