import { router } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/Button';
import { BackButton } from '@/components/Header';
import { Screen } from '@/components/Screen';
import { TaskSelector } from '@/components/TaskSelector';
import { TextField } from '@/components/TextField';
import { colors, fonts, textStyles } from '@/constants/theme';

// 피그마: 01-2 · 업무 및 담당자 등록
export default function TaskAssigneeScreen() {
  return (
    // TODO: 담당자 등록 API 연동
    <Screen footer={<Button title="담당자 등록하기" bold onPress={() => router.back()} />}>
      <BackButton />
      <Text style={[textStyles.pageTitle, styles.title]}>업무 및 담당자 등록</Text>
      <Text style={textStyles.pageSubtitle}>비상상황에서 대신 처리할 업무와 담당자를 지정해주세요</Text>

      <View style={styles.tasks}>
        <TaskSelector />
      </View>
      <View style={styles.divider} />

      <Text style={textStyles.sectionTitle}>담당자 정보</Text>
      <View style={styles.fields}>
        <TextField label="담당자 이름" labelColor={colors.deepGreen} placeholder="이름을 입력해주세요." />
        <TextField
          label="휴대폰 번호"
          labelColor={colors.deepGreen}
          placeholder="010-1004-8282"
          keyboardType="phone-pad"
        />
      </View>
      <View style={styles.hint}>
        <Text style={styles.hintText}>담당자는 비상연락처에 등록되어 있지 않아도 지정할 수 있어요.</Text>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: {
    marginTop: 29,
    marginBottom: 3,
  },
  tasks: {
    marginTop: 14,
  },
  divider: {
    height: 1,
    marginHorizontal: 5,
    marginTop: 16,
    marginBottom: 17,
    backgroundColor: colors.beige,
  },
  fields: {
    marginTop: 7,
    gap: 4,
  },
  hint: {
    height: 52,
    marginTop: 8,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 16,
    backgroundColor: colors.mintPale,
  },
  hintText: {
    fontFamily: fonts.regular,
    fontSize: 12,
    color: colors.deepGreen,
  },
});
