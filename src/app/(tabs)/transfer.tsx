import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/Button';
import { CheckBox } from '@/components/CheckBox';
import { BackButton } from '@/components/Header';
import { PersonCard } from '@/components/PersonCard';
import { Screen } from '@/components/Screen';
import { colors, fonts, textStyles } from '@/constants/theme';

// TODO: API 연동 전 임시 데이터
const owner = '민지';
const me = '수진';
const tasks = [
  { name: '고양이 돌봄', assignee: '나연' },
  { name: '집 관리', assignee: '령서' },
];

// 피그마: 04 · 허용 업무 선택 (하단 탭 '인계')
export default function TransferScreen() {
  const [selected, setSelected] = useState<string[]>([tasks[0].name]);

  const toggle = (name: string) =>
    setSelected((prev) => (prev.includes(name) ? prev.filter((n) => n !== name) : [...prev, name]));

  return (
    <Screen
      edges={['top']}
      footer={
        <>
          <Text style={styles.footerNote}>담당자가 수락하면 업무 정보가 열려요.</Text>
          {/* TODO: 문자 발송 API 연동 */}
          <Button
            title={`문자 ${selected.length}건 보내기`}
            disabled={selected.length === 0}
            style={selected.length === 0 && styles.disabled}
            onPress={() => router.navigate('/status')}
          />
        </>
      }
    >
      <BackButton />
      <Text style={[textStyles.pageTitle, styles.title]}>{owner}의 비상 인계</Text>
      <Text style={[textStyles.pageSubtitle, styles.subtitle]}>{me}님의 계정으로 업무를 요청합니다.</Text>

      <View style={styles.target}>
        <PersonCard
          name={owner}
          title={`대리 대상   ${owner}`}
          description={`${owner}와 연결된 비상 대리인   ${me}`}
        />
      </View>

      <Text style={styles.sectionTitle}>{owner}가 허용한 업무</Text>
      <Text style={[textStyles.pageSubtitle, styles.sectionSub]}>받는 사람과 맡길 업무를 확인하세요.</Text>

      <View style={styles.tasks}>
        {tasks.map((task) => {
          const checked = selected.includes(task.name);
          return (
            <Pressable
              key={task.name}
              accessibilityRole="checkbox"
              accessibilityState={{ checked }}
              onPress={() => toggle(task.name)}
              style={[styles.task, checked && styles.taskSelected]}
            >
              <CheckBox checked={checked} size={24} />
              <Text style={styles.taskName}>{task.name}</Text>
              <View style={styles.badge}>
                <Text style={styles.badgeText}>담당자: {task.assignee}</Text>
              </View>
            </Pressable>
          );
        })}
      </View>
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
  target: {
    marginTop: 47,
  },
  sectionTitle: {
    marginTop: 32,
    fontFamily: fonts.bold,
    fontSize: 20,
    lineHeight: 23,
    color: colors.deepGreen,
  },
  sectionSub: {
    marginTop: 10,
  },
  tasks: {
    marginTop: 25,
    gap: 16,
  },
  task: {
    height: 60,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingLeft: 11,
    paddingRight: 12,
    borderWidth: 1,
    borderColor: colors.gray200,
    borderRadius: 12,
    backgroundColor: colors.white,
  },
  // 피그마 Component 선택 항목(로그인 ON)과 같은 선택 상태
  taskSelected: {
    borderColor: colors.deepGreen,
    backgroundColor: colors.sage,
  },
  taskName: {
    flex: 1,
    fontFamily: fonts.bold,
    fontSize: 16,
    color: colors.deepGreen,
  },
  badge: {
    height: 24,
    justifyContent: 'center',
    paddingHorizontal: 11,
    borderRadius: 12,
    backgroundColor: colors.peach,
  },
  badgeText: {
    fontFamily: fonts.medium,
    fontSize: 12,
    color: colors.warningText,
  },
  footerNote: {
    marginBottom: 11,
    fontFamily: fonts.regular,
    fontSize: 12,
    color: colors.gray400,
  },
  disabled: {
    backgroundColor: colors.gray200,
  },
});
