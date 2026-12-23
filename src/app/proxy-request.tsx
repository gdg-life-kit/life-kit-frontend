import { Image } from 'expo-image';
import { router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/Button';
import { BackButton } from '@/components/Header';
import { PersonCard } from '@/components/PersonCard';
import { Popup } from '@/components/Popup';
import { Screen } from '@/components/Screen';
import { colors, fonts, textStyles } from '@/constants/theme';

// TODO: API 연동 전 임시 데이터
const requester = '이환이';

// 피그마: 요청확인하기 버튼 눌렀을때 + 거절하기 눌렀을때 뜨는 팝업창
export default function ProxyRequestScreen() {
  const [rejected, setRejected] = useState(false);

  return (
    <Screen
      decor="top"
      footer={
        // TODO: 수락·거절 API 연동. 수락 후 본인 인증 단계가 정해지면 추가
        <View style={styles.buttons}>
          <Button title="수락하기" onPress={() => router.push('/proxy-targets')} />
          <Button title="거절하기" variant="outline" onPress={() => setRejected(true)} />
        </View>
      }
    >
      <BackButton />
      <Text style={[textStyles.pageTitle, styles.title]}>대리인 지정 요청이{'\n'}도착했어요</Text>
      <Text style={styles.subtitle}>비상상황 대리인 지정 요청을 확인해주세요.</Text>

      <View style={styles.requester}>
        <PersonCard name={requester} title={requester} description="LiFE KiT 회원" />
      </View>

      <View style={styles.roleCard}>
        <Text style={styles.roleTitle}>대리인이 되면 어떤 일을 하나요?</Text>
        <Text style={styles.roleBody}>허용된 업무와 공유 정보를 확인하고 대신 인계합니다.</Text>
      </View>

      <Popup visible={rejected} onClose={() => setRejected(false)} style={styles.popup}>
        <Image source={require('@/assets/icons/done-check.png')} style={styles.popupIcon} />
        <Text style={styles.popupTitle}>요청을 거절했어요</Text>
        <View style={[styles.resultRow, styles.resultFirst]}>
          <Text style={styles.resultLabel}>요청자</Text>
          <Text style={styles.resultValue}>{requester}</Text>
        </View>
        <View style={[styles.line, styles.lineYellow]} />
        <View style={[styles.resultRow, styles.resultSecond]}>
          <Text style={styles.resultLabel}>처리 결과</Text>
          <Text style={styles.resultValue}>거절 완료</Text>
        </View>
        <View style={styles.line} />
        <Button
          title="홈으로 이동"
          size="md"
          style={styles.popupButton}
          onPress={() => {
            setRejected(false);
            router.dismissTo('/home');
          }}
        />
      </Popup>
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: {
    marginTop: 28,
  },
  subtitle: {
    marginTop: 7,
    fontFamily: fonts.regular,
    fontSize: 14,
    lineHeight: 17,
    color: colors.slate,
  },
  requester: {
    marginTop: 24,
  },
  roleCard: {
    marginTop: 22,
    gap: 8,
    paddingHorizontal: 13,
    paddingVertical: 15,
    borderWidth: 1,
    borderColor: colors.gray200,
    borderRadius: 12,
    backgroundColor: colors.white,
  },
  roleTitle: {
    fontFamily: fonts.bold,
    fontSize: 16,
    lineHeight: 19,
    color: colors.deepGreen,
  },
  roleBody: {
    fontFamily: fonts.regular,
    fontSize: 12,
    lineHeight: 14,
    color: colors.slate,
  },
  buttons: {
    gap: 8,
  },
  popup: {
    paddingHorizontal: 27,
    paddingTop: 32,
    paddingBottom: 28,
  },
  popupIcon: {
    width: 40,
    height: 40,
    alignSelf: 'center',
  },
  popupTitle: {
    marginTop: 12,
    fontFamily: fonts.bold,
    fontSize: 16,
    lineHeight: 19,
    color: colors.title,
    textAlign: 'center',
  },
  resultRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  resultFirst: {
    marginTop: 29,
  },
  resultSecond: {
    marginTop: 42,
  },
  resultLabel: {
    fontFamily: fonts.regular,
    fontSize: 16,
    lineHeight: 19,
    color: colors.gray500,
  },
  resultValue: {
    fontFamily: fonts.semiBold,
    fontSize: 16,
    lineHeight: 19,
    color: colors.deepGreen,
  },
  line: {
    height: 1,
    marginTop: 8,
    backgroundColor: colors.gray200,
  },
  lineYellow: {
    backgroundColor: colors.yellow,
  },
  popupButton: {
    marginTop: 22,
  },
});
