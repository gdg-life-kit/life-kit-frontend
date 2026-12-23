import { useState, type ButtonHTMLAttributes, type MouseEvent } from 'react';

import { cn } from '@/lib/cn';

import { smartAnimate } from './smartAnimate';

type Variant = 'primary' | 'outline' | 'accent';
type Size = 'lg' | 'md' | 'sm';

type Props = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> & {
  title: string;
  variant?: Variant;
  /** lg: 50px·20pt, md: 50px·16pt, sm: 32px·14pt (지정하기, 변경) */
  size?: Size;
  /** 피그마에서 Bold로 바꾼 버튼만 (기본은 SemiBold) */
  bold?: boolean;
};

const SIZE: Record<Size, string> = {
  lg: 'h-[50px] rounded-xl text-[20px]',
  md: 'h-[50px] rounded-xl text-[16px]',
  sm: 'h-8 rounded-lg px-[13px] text-[14px]',
};

// 피그마 Component 13 (on: 채움 ↔ off: 테두리). 누르는 동안(active)과 탭 직후(data-pressed) 반대 모양으로 바뀝니다.
const VARIANT: Record<Variant, string> = {
  primary:
    'border-2 border-deep-green bg-deep-green text-white active:bg-transparent active:text-deep-green data-pressed:bg-transparent data-pressed:text-deep-green',
  outline:
    'border border-deep-green text-deep-green active:bg-deep-green active:text-white data-pressed:bg-deep-green data-pressed:text-white',
  accent: 'bg-yellow text-deep-green active:opacity-80 data-pressed:opacity-80',
};

/** 스마트 애니메이트(300ms)가 끝난 뒤 onClick을 실행합니다. */
const PRESS_MS = 300;

// 피그마 Component 프레임의 Button
export function Button({ title, variant = 'primary', size = 'lg', bold, className, onClick, ...rest }: Props) {
  const [pressed, setPressed] = useState(false);

  const handleClick = (e: MouseEvent<HTMLButtonElement>) => {
    if (pressed) return; // 애니메이션 중 연타 무시
    setPressed(true);
    setTimeout(() => {
      setPressed(false);
      onClick?.(e);
    }, PRESS_MS);
  };

  return (
    <button
      type="button"
      data-pressed={pressed || undefined}
      className={cn(
        'items-center justify-center font-semibold disabled:opacity-40',
        smartAnimate,
        SIZE[size],
        VARIANT[variant],
        // 피그마 Button 컴포넌트의 outline은 2px, 작은 버튼(인증요청·변경)은 1px
        variant === 'outline' && size === 'lg' && 'border-2',
        bold && 'font-bold',
        className,
      )}
      onClick={handleClick}
      {...rest}
    >
      {title}
    </button>
  );
}
