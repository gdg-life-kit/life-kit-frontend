import type { InputHTMLAttributes } from 'react';

import { cn } from '@/lib/cn';

type Props = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  /** 피그마에서 화면마다 라벨 굵기·색이 다릅니다 (기본 Bold 검정) */
  labelClassName?: string;
};

// 피그마 Component 프레임의 Input_button (라벨 + 입력창)
export function TextField({ label, labelClassName, className, ...rest }: Props) {
  return (
    <label className="gap-2">
      <span className={cn('font-bold text-[16px] text-black', labelClassName)}>{label}</span>
      <input
        className={cn('h-[50px] px-[13px] border border-gray-200 rounded-lg bg-white text-[16px] text-ink', className)}
        {...rest}
      />
    </label>
  );
}
