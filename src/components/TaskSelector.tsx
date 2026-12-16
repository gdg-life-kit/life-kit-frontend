import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { SelectOption } from '@/components/SelectOption';
import { textStyles } from '@/constants/theme';

// TODO: API 연동 전 임시 데이터
const TASKS = ['고양이 돌봄', '집 관리', '납부 일정 확인', '기타 업무'];

// "업무 선택" 제목 + 업무 목록 (01-2, 01-3에서 공통). 여러 개를 고를 수 있습니다.
export function TaskSelector() {
  const [selected, setSelected] = useState<string[]>([TASKS[0]]);

  const toggle = (task: string) =>
    setSelected((prev) => (prev.includes(task) ? prev.filter((t) => t !== task) : [...prev, task]));

  return (
    <View>
      <Text style={textStyles.sectionTitle}>업무 선택</Text>
      <View style={styles.options}>
        {TASKS.map((task) => (
          <SelectOption key={task} label={task} selected={selected.includes(task)} onPress={() => toggle(task)} />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  options: {
    marginTop: 12,
    gap: 8,
  },
});
