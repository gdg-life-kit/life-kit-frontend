import { cn } from '@/lib/cn';

import { smartAnimate } from './smartAnimate';

type Props = {
  value: boolean;
  onChange: (value: boolean) => void;
  label: string;
  disabled?: boolean;
};

// 피그마 Component 프레임의 Switch (60×24)
export function Switch({ value, onChange, label, disabled }: Props) {
  return (
    <button
      type="button"
      role="switch"
      disabled={disabled}
      aria-checked={value}
      aria-label={label}
      onClick={() => onChange(!value)}
      className={cn('w-15 h-6 p-px rounded-full', smartAnimate, value ? 'bg-switch-on' : 'bg-switch-off')}
    >
      {/* 트랙 60 - 여백 2 - 손잡이 32 = 26만큼 이동 */}
      <div className={cn('w-8 h-[22px] rounded-full bg-white', smartAnimate, value && 'translate-x-[26px]')} />
    </button>
  );
}
