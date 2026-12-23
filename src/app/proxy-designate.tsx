import { Image } from 'expo-image';
import { router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text, View, ViewStyle } from 'react-native';

import { Button } from '@/components/Button';
import { Dropdown } from '@/components/Dropdown';
import { BackButton } from '@/components/Header';
import { Popup } from '@/components/Popup';
import { Screen } from '@/components/Screen';
import { TextField } from '@/components/TextField';
import { colors, fonts, textStyles } from '@/constants/theme';

const RELATIONS = ['가족', '친구', '이웃', '지인', '기타'];

// 피그마: 대리인 지정화면 + 요청 전송 후 화면 팝업창
export default function ProxyDesignateScreen() {
  const [name, setName] = useState('');
  const [relation, setRelation] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  return (
    // TODO: 대리인 지정 요청 API 연동
    <Screen footer={<Button title="대리인 지정 요청하기" bold onPress={() => setSent(true)} />}>
      <BackButton />
      <Text style={[textStyles.pageTitle, styles.title]}>비상상황 대리인을{'\n'}지정해주세요</Text>

      <View style={styles.roleCard}>
        <View style={styles.roleHeader}>
          <Image source={require('@/assets/icons/shield-check.png')} style={styles.roleIcon} />
          <Text style={styles.roleTitle}>대리인은 어떤 역할을 하나요?</Text>
        </View>
        <Text style={styles.roleBody}>
          갑작스러운 상황에 대비해 내 생활을 대신 인계할 사람을{'\n'}미리 지정할 수 있어요.
        </Text>
      </View>

      <Text style={[textStyles.sectionTitle, styles.sectionTitle]}>대리인 정보</Text>
      <View style={styles.fields}>
        <TextField label="이름" labelFont={fonts.medium} placeholder="입력" value={name} onChangeText={setName} textContentType="name" />
        <TextField label="휴대폰 번호" labelFont={fonts.medium} placeholder="입력" keyboardType="phone-pad" textContentType="telephoneNumber" />
        <Dropdown label="나와의 관계(선택)" options={RELATIONS} value={relation} onChange={setRelation} />
      </View>

      <View style={styles.guide}>
        <View style={styles.guideHeader}>
          <Image source={require('@/assets/icons/info-circle.png')} style={styles.guideIcon} />
          <Text style={styles.guideTitle}>연결 안내</Text>
        </View>
        <Text style={styles.guideBody}>
          요청을 받은 회원이 수락하고 본인 인증을 완료해야 대리인 연결이 확정됩니다.
        </Text>
      </View>

      <Popup visible={sent} onClose={() => setSent(false)} style={styles.popup}>
        <Image source={require('@/assets/icons/done-check.png')} style={styles.popupIcon} />
        <Badge text="연결 대기" style={styles.popupBadge} />
        <Text style={styles.popupTitle}>대리인 지정 요청을 보냈어요!</Text>
        <Text style={styles.popupBody}>상대방이 요청을 수락하고 본인 인증을 완료하면 연결됩니다.</Text>

        <View style={styles.summary}>
          <Text style={styles.summaryTitle}>요청한 대리인</Text>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>이름</Text>
            <Text style={styles.summaryValue}>{name}</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>연결 상태</Text>
            <Badge text="수락 대기" />
          </View>
        </View>

        <Button
          title="홈으로 이동"
          size="md"
          style={styles.popupButton}
          onPress={() => {
            setSent(false);
            router.dismissTo('/home');
          }}
        />
      </Popup>
    </Screen>
  );
}

// 피그마 값 그대로 아주 작은 뱃지 (40×16)
function Badge({ text, style }: { text: string; style?: ViewStyle }) {
  return (
    <View style={[styles.badge, style]}>
      <Text style={styles.badgeText}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  title: {
    marginTop: 28,
  },
  roleCard: {
    marginTop: 27,
    paddingHorizontal: 11,
    paddingTop: 16,
    paddingBottom: 22,
    borderWidth: 1,
    borderColor: colors.deepGreen,
    borderRadius: 10,
    backgroundColor: colors.mint,
  },
  roleHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  roleIcon: {
    width: 20,
    height: 20,
  },
  roleTitle: {
    fontFamily: fonts.bold,
    fontSize: 16,
    lineHeight: 19,
    color: colors.title,
  },
  roleBody: {
    marginTop: 9,
    fontFamily: fonts.regular,
    fontSize: 13,
    lineHeight: 15,
    color: 'rgba(0, 0, 0, 0.64)',
  },
  sectionTitle: {
    marginTop: 16,
    color: colors.title,
  },
  fields: {
    // 펼친 관계 목록이 아래 연결 안내 카드보다 위에 오도록 합니다.
    zIndex: 1,
    marginTop: 14,
    gap: 8,
  },
  guide: {
    marginTop: 26,
    gap: 4,
    paddingHorizontal: 16,
    paddingVertical: 13,
    borderWidth: 1,
    borderColor: colors.deepGreen,
    borderRadius: 12,
    backgroundColor: colors.mint,
  },
  guideHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  guideIcon: {
    width: 16,
    height: 16,
  },
  guideTitle: {
    fontFamily: fonts.semiBold,
    fontSize: 18,
    lineHeight: 21,
    color: colors.slate,
  },
  guideBody: {
    fontFamily: fonts.regular,
    fontSize: 12,
    lineHeight: 14,
    color: colors.slate,
  },
  popup: {
    alignItems: 'center',
    paddingHorizontal: 17,
    paddingTop: 23,
    paddingBottom: 21,
  },
  popupIcon: {
    width: 60,
    height: 60,
  },
  popupBadge: {
    marginTop: 11,
  },
  popupTitle: {
    marginTop: 4,
    fontFamily: fonts.bold,
    fontSize: 16,
    lineHeight: 19,
    color: colors.title,
  },
  popupBody: {
    marginTop: 11,
    fontFamily: fonts.regular,
    fontSize: 12,
    lineHeight: 14,
    color: colors.slate,
    textAlign: 'center',
  },
  summary: {
    alignSelf: 'stretch',
    marginTop: 24,
    marginHorizontal: 12,
    gap: 12,
    paddingHorizontal: 18,
    paddingTop: 12,
    paddingBottom: 16,
    borderRadius: 12,
    backgroundColor: colors.gray100,
  },
  summaryTitle: {
    marginBottom: 4,
    fontFamily: fonts.semiBold,
    fontSize: 16,
    lineHeight: 19,
    color: colors.slate,
  },
  summaryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  summaryLabel: {
    fontFamily: fonts.regular,
    fontSize: 12,
    lineHeight: 14,
    color: colors.slate,
  },
  summaryValue: {
    fontFamily: fonts.regular,
    fontSize: 12,
    lineHeight: 14,
    color: colors.black,
  },
  popupButton: {
    alignSelf: 'stretch',
    marginTop: 41,
    borderRadius: 8,
  },
  badge: {
    width: 40,
    height: 16,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 11,
    backgroundColor: colors.peach,
  },
  badgeText: {
    fontFamily: fonts.bold,
    fontSize: 7,
    color: colors.warningText,
  },
});
