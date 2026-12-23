import { router } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/Button';
import { BackButton } from '@/components/Header';
import { Screen } from '@/components/Screen';
import { colors, fonts, textStyles } from '@/constants/theme';

// TODO: 문자 링크의 요청 정보로 교체 (API 연동 전 임시 데이터)
const owner = '민지';
const task = '고양이 돌봄';

// 피그마: 05 · 문자 요청과 응답 (담당자가 문자 링크로 여는 화면)
export default function TaskRequestScreen() {
  return (
    <Screen
      decor="top"
      footer={
        // TODO: 수락·거절 API 연동
        <View style={styles.buttons}>
          <Button title="수락하기" onPress={() => router.push({ pathname: '/task-info', params: { task } })} />
          <Button
            title="거절하기"
            variant="outline"
            onPress={() => router.replace({ pathname: '/task-rejected', params: { task } })}
          />
          <Text style={styles.footerNote}>거절하면 {owner}님 앱에 알림이 가요.</Text>
        </View>
      }
    >
      <BackButton />
      <Text style={[textStyles.pageTitle, styles.title]}>업무 요청에 응답</Text>
      <Text style={[textStyles.pageSubtitle, styles.subtitle]}>문자로 받은 링크에서 수락하거나 거절하세요.</Text>

      <View style={styles.message}>
        <Text style={styles.messageTitle}>받은 문자 · LIFE KIT</Text>
        <Text style={styles.messageBody}>
          [LIFE KIT] {owner}님의 {task} 요청{'\n'}아래 링크에서 수락하거나 거절해 주세요.
        </Text>
        <Text style={styles.messageLink}>업무 요청 열기 →</Text>
      </View>

      <Text style={styles.requestTitle}>{task} 요청</Text>
      <Text style={styles.requestBody}>
        {owner}님의 {task}을 맡으시겠어요?{'\n'}수락하면 업무에 필요한 정보가 열려요.
      </Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: {
    marginTop: 28,
  },
  subtitle: {
    marginTop: 8,
  },
  message: {
    height: 120,
    marginTop: 28,
    paddingHorizontal: 16,
    paddingTop: 13,
    borderWidth: 1,
    borderColor: colors.mintBorder,
    borderRadius: 12,
    backgroundColor: colors.mint,
  },
  messageTitle: {
    fontFamily: fonts.bold,
    fontSize: 16,
    lineHeight: 19,
    color: colors.ink,
  },
  messageBody: {
    marginTop: 8,
    fontFamily: fonts.regular,
    fontSize: 14,
    lineHeight: 21,
    color: colors.muteGreen,
  },
  messageLink: {
    marginTop: 12,
    fontFamily: fonts.semiBold,
    fontSize: 14,
    lineHeight: 17,
    color: colors.deepGreen,
  },
  requestTitle: {
    marginTop: 36,
    fontFamily: fonts.bold,
    fontSize: 24,
    lineHeight: 28,
    color: colors.deepGreen,
  },
  requestBody: {
    marginTop: 9,
    fontFamily: fonts.regular,
    fontSize: 15,
    lineHeight: 18,
    color: colors.muteGreen,
  },
  buttons: {
    gap: 8,
  },
  footerNote: {
    fontFamily: fonts.regular,
    fontSize: 14,
    lineHeight: 17,
    color: colors.slate,
    textAlign: 'center',
  },
});
