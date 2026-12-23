import { twMerge } from 'tailwind-merge';

// 클래스를 합칩니다. 겹치는 Tailwind 클래스는 뒤에 온 것이 이깁니다. 예: cn('mt-2', active && 'mt-4')
export const cn = twMerge;
