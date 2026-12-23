import { router } from 'expo-router';
import { StyleSheet, Text } from 'react-native';

import { Button } from '@/components/Button';
import { BackButton } from '@/components/Header';
import { InfoCard } from '@/components/InfoCard';
import { Screen } from '@/components/Screen';
import { colors, fonts, textStyles } from '@/constants/theme';

// ponytail: 임시값, 연결 요청 API 생기면 교체. null이면 대기 화면이 보입니다.
const request: { from: string; to: string } | null = { from: '민지', to: '수진' };
const owner = '민지';

// 피그마: 01-2 · 대기화면 / 01-3 · 연결 요청 수락화면
export default function ProxyConnectScreen() {
  if (!request) {
    return (
      <Screen decor>
        <BackButton />
        <Text style={[textStyles.pageTitle, styles.title]}>연결된 사람이 없어요</Text>
        <Text style={[textStyles.pageSubtitle, styles.subtitle]}>대리인 계정이 만들어졌어요.</Text>
        <InfoCard title="연결 요청 대기">
          <Text style={styles.waitingBody}>
            {owner}가 대리인으로 지정하면{'\n'}이곳에 연결 요청이 도착해요.
          </Text>
        </InfoCard>
      </Screen>
    );
  }

  return (
    // TODO: 연결 수락 API 연동
    <Screen decor footer={<Button title="연결 수락" onPress={() => router.push('/proxy-targets')} />}>
      <BackButton />
      <Text style={[textStyles.pageTitle, styles.title]}>{request.from}님의 연결 요청</Text>
      <Text style={[textStyles.pageSubtitle, styles.subtitle]}>
        {request.from}님이 {request.to}님을 비상 대리인으로 지정했어요.
      </Text>
      <InfoCard title="연결하면 할 수 있는 일">
        <Text style={styles.requestBody}>
          비상시 {request.from}가 허용한 업무를 요청하고{'\n'}진행 상황을 확인할 수 있어요.
        </Text>
      </InfoCard>
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: {
    marginTop: 28,
  },
  subtitle: {
    marginTop: 7,
  },
  waitingBody: {
    fontFamily: fonts.regular,
    fontSize: 14,
    lineHeight: 17,
    color: colors.gray500,
  },
  requestBody: {
    fontFamily: fonts.regular,
    fontSize: 15,
    lineHeight: 18,
    color: colors.muteGreen,
  },
});
