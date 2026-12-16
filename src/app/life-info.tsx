import { Image } from 'expo-image';
import { router } from 'expo-router';
import { StyleSheet, Text, TextInput, View } from 'react-native';

import { Button } from '@/components/Button';
import { BackButton } from '@/components/Header';
import { Screen } from '@/components/Screen';
import { TextField } from '@/components/TextField';
import { colors, fonts, textStyles } from '@/constants/theme';

// 피그마: 01-1 · 생활정보 등록
// 저장 버튼은 디자인에 없어서 다른 등록 화면(01-2, 01-3)과 같은 하단 버튼으로 추가했습니다.
export default function LifeInfoScreen() {
  return (
    <Screen
      footer={
        <>
          <Text style={styles.footer}>정보는 이후에도 수정할 수 있어요.</Text>
          {/* TODO: 생활 정보 저장 API 연동 */}
          <Button title="저장하기" onPress={() => router.back()} />
        </>
      }
    >
      <BackButton />
      <Text style={[textStyles.pageTitle, styles.title]}>생활 정보 등록</Text>
      <Text style={styles.subtitle}>비상상황에 필요한 생활 정보를 미리 등록해주세요</Text>

      <View style={styles.petCard}>
        <View style={styles.petHeader}>
          <Text style={textStyles.sectionTitle}>반려동물 정보</Text>
          <Image source={require('@/assets/icons/pencil.png')} style={styles.pencil} />
        </View>
        <PetField label="반려동물 이름" placeholder="예 ) 보리" />
        <PetField label="종 및 특이사항" placeholder="예 ) 말티즈 • 심장이 약해요" />
      </View>

      <View style={styles.careCard}>
        <Text style={textStyles.sectionTitle}>돌봄 및 관리 정보</Text>
        <View style={styles.careFields}>
          <TextField label="사료 위치 및 사료 정보" placeholder="보관 장소, 급여량과 횟수" {...smallInput} />
          <TextField label="반려동물 질병관리" placeholder="병력, 단골 병원, 주의사항" {...smallInput} />
          <TextField label="복용 약" placeholder="약 이름, 복용 시간과 용량" {...smallInput} />
        </View>
      </View>
    </Screen>
  );
}

// 이 화면의 입력창은 안내 문구가 12pt로 작습니다.
const smallInput = {
  style: { fontSize: 12 },
  placeholderTextColor: colors.gray300,
};

// 초록 카드 안의 테두리 없는 입력창 (피그마에서도 Input_button이 아닌 별도 모양)
function PetField({ label, placeholder }: { label: string; placeholder: string }) {
  return (
    <View style={styles.petField}>
      <Text style={styles.petLabel}>{label}</Text>
      <TextInput
        style={styles.petInput}
        placeholder={placeholder}
        placeholderTextColor={colors.gray300}
        accessibilityLabel={label}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  title: {
    marginTop: 57,
  },
  subtitle: {
    marginTop: 15,
    fontFamily: fonts.regular,
    fontSize: 16,
    color: colors.slate,
  },
  petCard: {
    marginTop: 11,
    paddingHorizontal: 18,
    paddingTop: 12,
    paddingBottom: 23,
    borderRadius: 18,
    backgroundColor: colors.sage,
  },
  petHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  pencil: {
    width: 24,
    height: 24,
  },
  petField: {
    marginTop: 16,
    gap: 8,
  },
  petLabel: {
    fontFamily: fonts.medium,
    fontSize: 14,
    color: colors.deepGreen,
  },
  petInput: {
    height: 42,
    paddingHorizontal: 7,
    borderRadius: 10,
    backgroundColor: colors.white,
    fontFamily: fonts.regular,
    fontSize: 12,
    color: colors.ink,
  },
  careCard: {
    marginTop: 15,
    paddingHorizontal: 10,
    paddingTop: 13,
    paddingBottom: 24,
    borderRadius: 18,
    backgroundColor: colors.white,
  },
  careFields: {
    marginTop: 14,
    gap: 12,
  },
  footer: {
    marginBottom: 8,
    fontFamily: fonts.regular,
    fontSize: 12,
    color: colors.slate,
    textAlign: 'center',
  },
});
