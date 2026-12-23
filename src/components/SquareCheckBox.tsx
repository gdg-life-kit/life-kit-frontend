import { cn } from '@/lib/cn';

import { smartAnimate } from './smartAnimate';

type Props = {
  checked: boolean;
  onClick: () => void;
  label: string;
};

// 피그마 Component 프레임의 Checkbox (28×28 사각형, on = 초록 / off = 회색)
export function SquareCheckBox({ checked, onClick, label }: Props) {
  return (
    <button
      type="button"
      role="checkbox"
      aria-label={label}
      aria-checked={checked}
      onClick={onClick}
      className={cn('size-7 items-center justify-center rounded-lg bg-gray-300', smartAnimate, checked && 'bg-deep-green')}
    >
      <img src="/icons/check-white.png" alt="" className="size-[18px]" />
    </button>
  );
}
