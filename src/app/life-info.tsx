import { Image, ImageSource } from 'expo-image';
import { router, useLocalSearchParams } from 'expo-router';
import { StyleSheet, Text, TextInput, View } from 'react-native';

import { Button } from '@/components/Button';
import { BackButton } from '@/components/Header';
import { Screen } from '@/components/Screen';
import { TextField } from '@/components/TextField';
import { colors, fonts, textStyles } from '@/constants/theme';

const calendar = require('@/assets/icons/calendar.png');
const camera = require('@/assets/icons/camera.png');

// 피그마: 01-1 · 생활정보 등록 (주거 관리 정보 / 계약·납부 일정)
// 디자인의 "가스 차단 위치 입력를 입력해주세요" 같은 오타는 고쳐서 넣었습니다.
type FormType = 'home' | 'contract';
type Form = {
  title: string;
  fields: { label: string; placeholder: string; icon?: ImageSource }[];
  detailTitle: string;
  details: string[];
};

const FORMS: Record<FormType, Form> = {
  home: {
    title: '주거 관리 정보',
    fields: [
      { label: '공동현관 비밀번호', placeholder: '입력' },
      { label: '도어락 안내', placeholder: '예) 비밀번호, 지문, 카드' },
    ],
    detailTitle: '설비 점검 및 차단 위치',
    details: ['전기 차단기 위치를 입력해주세요', '가스 차단 위치를 입력해주세요', '추가 안내사항을 입력해주세요'],
  },
  contract: {
    title: '계약·납부 일정',
    fields: [
      { label: '월세 납부일', placeholder: '입력', icon: calendar },
      { label: '관리비 납부일', placeholder: '입력', icon: calendar },
    ],
    detailTitle: '계약 정보',
    details: ['계약 만료일', '집주인 연락처', '추가 안내사항 입력'],
  },
};

export default function LifeInfoScreen() {
  const { type } = useLocalSearchParams<{ type?: FormType }>();
  return type && type in FORMS ? <LifeInfoForm type={type} /> : <PetInfoScreen />;
}

// 마이페이지 → 주거 관리 정보 / 계약·납부 일정
function LifeInfoForm({ type }: { type: FormType }) {
  const form = FORMS[type];

  return (
    <Screen
      footer={
        <>
          {/* TODO: 생활 정보 저장 API 연동 */}
          <Button title="저장" onPress={() => router.back()} />
          <Text style={styles.formFooter}>정보는 이후에도 수정할 수 있어요.</Text>
        </>
      }
    >
      <BackButton />
      <Text style={[textStyles.pageTitle, styles.formTitle]}>생활 정보 관리</Text>
      <Text style={styles.formSubtitle}>비상상황에 필요한 생활 정보를 미리 등록해주세요</Text>

      <View style={styles.formCard}>
        <View style={styles.formCardHeader}>
          <Text style={styles.formCardTitle}>{form.title}</Text>
          <Image source={require('@/assets/icons/pencil-circle.png')} style={styles.pencilCircle} />
        </View>
        {form.fields.map((field, index) => (
          <View key={field.label} style={[styles.formField, index > 0 && styles.formFieldNext]}>
            <Text style={styles.formLabel}>{field.label}</Text>
            <IconInput placeholder={field.placeholder} label={field.label} icon={field.icon} />
          </View>
        ))}
      </View>

      <View style={styles.detailCard}>
        <Text style={styles.detailTitle}>{form.detailTitle}</Text>
        <View style={styles.details}>
          {form.details.map((placeholder) => (
            // TODO: 사진 첨부 연동
            <IconInput key={placeholder} placeholder={placeholder} label={placeholder} icon={camera} />
          ))}
        </View>
      </View>
    </Screen>
  );
}

function IconInput({ placeholder, label, icon }: { placeholder: string; label: string; icon?: ImageSource }) {
  return (
    <View style={styles.iconInput}>
      <TextInput
        style={styles.iconInputText}
        placeholder={placeholder}
        placeholderTextColor={colors.slate}
        accessibilityLabel={label}
      />
      {icon && <Image source={icon} style={styles.inputIcon} />}
    </View>
  );
}

// 피그마: 01-1 · 생활정보 등록 (반려동물 정보)
// 저장 버튼은 디자인에 없어서 다른 등록 화면(01-2, 01-3)과 같은 하단 버튼으로 추가했습니다.
function PetInfoScreen() {
  return (
    <Screen
      footer={
        <>
          <Text style={styles.footer}>정보는 이후에도 수정할 수 있어요.</Text>
          {/* TODO: 생활 정보 저장 API 연동 */}
          <Button title="저장" onPress={() => router.back()} />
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
  labelFont: fonts.semiBold,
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
    marginTop: 28,
  },
  subtitle: {
    marginTop: 15,
    fontFamily: fonts.regular,
    fontSize: 16,
    color: colors.slate,
  },
  petCard: {
    marginTop: 40,
    paddingHorizontal: 18,
    paddingTop: 12,
    paddingBottom: 23,
    borderWidth: 1,
    borderColor: colors.deepGreen,
    borderRadius: 18,
    backgroundColor: colors.mint,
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

  // 주거 관리 정보 / 계약·납부 일정
  formTitle: {
    marginTop: 28,
  },
  formSubtitle: {
    marginTop: 8,
    fontFamily: fonts.regular,
    fontSize: 15,
    lineHeight: 18,
    color: colors.slate,
  },
  formCard: {
    marginTop: 32,
    paddingHorizontal: 16,
    paddingTop: 18,
    paddingBottom: 20,
    borderWidth: 1,
    borderColor: colors.deepGreen,
    borderRadius: 18,
    backgroundColor: colors.mint,
  },
  formCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 11,
  },
  formCardTitle: {
    fontFamily: fonts.bold,
    fontSize: 20,
    lineHeight: 22,
    color: colors.ink,
  },
  pencilCircle: {
    width: 20,
    height: 20,
  },
  formField: {
    marginTop: 12,
    gap: 4,
  },
  formFieldNext: {
    marginTop: 20,
  },
  formLabel: {
    fontFamily: fonts.regular,
    fontSize: 16,
    lineHeight: 19,
    color: 'rgba(29, 36, 46, 0.57)',
  },
  detailCard: {
    marginTop: 20,
    paddingHorizontal: 16,
    paddingTop: 25,
    paddingBottom: 31,
    borderWidth: 1,
    borderColor: colors.deepGreen,
    borderRadius: 12,
    backgroundColor: colors.mint,
  },
  detailTitle: {
    fontFamily: fonts.bold,
    fontSize: 20,
    lineHeight: 24,
    color: colors.title,
  },
  details: {
    marginTop: 12,
    gap: 24,
  },
  iconInput: {
    height: 40,
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 11,
    paddingRight: 10,
    borderWidth: 1,
    borderColor: colors.gray200,
    borderRadius: 10,
    backgroundColor: colors.white,
  },
  iconInputText: {
    flex: 1,
    height: '100%',
    fontFamily: fonts.regular,
    fontSize: 12,
    color: colors.ink,
  },
  inputIcon: {
    width: 24,
    height: 24,
  },
  formFooter: {
    marginTop: 8,
    fontFamily: fonts.regular,
    fontSize: 13,
    color: colors.slate,
    textAlign: 'center',
  },
});
