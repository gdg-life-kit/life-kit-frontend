import { text } from '@/constants/text';

import { SelectOption } from './SelectOption';

type Props = { options: string[]; value: string | null; onChange: (value: string) => void };

// "업무 선택" 제목 + 업무 목록 (01-2, 01-3에서 공통). 업무는 하나만 고를 수 있습니다.
export function TaskSelector({ options, value, onChange }: Props) {
  return (
    <div>
      <p className={text.sectionTitle}>업무 선택</p>
      <div role="radiogroup" aria-label="업무 선택" className="mt-3 gap-2">
        {options.map((option) => (
          <SelectOption key={option} label={option} selected={option === value} onClick={() => onChange(option)} />
        ))}
      </div>
    </div>
  );
}
