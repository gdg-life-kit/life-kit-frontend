import { cn } from '@/lib/cn';

import { CheckBox } from './CheckBox';
import { smartAnimate } from './smartAnimate';

type Props = {
  label: string;
  selected: boolean;
  onClick: () => void;
};

// 피그마 Component 프레임의 선택 항목 (Property 1 = ON / OFF). 목록에서 하나만 고르는 라디오 버튼입니다.
export function SelectOption({ label, selected, onClick }: Props) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      onClick={onClick}
      className={cn(
        'h-[50px] flex-row items-center justify-between pl-[15px] pr-4 border rounded-xl',
        smartAnimate,
        selected ? 'bg-sage border-deep-green' : 'bg-white border-gray-200',
      )}
    >
      <span className="font-bold text-[16px] text-black">{label}</span>
      <CheckBox checked={selected} size={24} />
    </button>
  );
}
