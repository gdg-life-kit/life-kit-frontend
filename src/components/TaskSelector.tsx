import { useState } from 'react';

import { text } from '@/constants/text';

import { SelectOption } from './SelectOption';

// TODO: API 연동 전 임시 데이터
const TASKS = ['고양이 돌봄', '집 관리', '납부 일정 확인', '기타 업무'];

// "업무 선택" 제목 + 업무 목록 (01-2, 01-3에서 공통). 업무는 하나만 고를 수 있습니다.
export function TaskSelector() {
  const [selected, setSelected] = useState(TASKS[0]);

  return (
    <div>
      <p className={text.sectionTitle}>업무 선택</p>
      <div role="radiogroup" aria-label="업무 선택" className="mt-3 gap-2">
        {TASKS.map((task) => (
          <SelectOption key={task} label={task} selected={task === selected} onClick={() => setSelected(task)} />
        ))}
      </div>
    </div>
  );
}
