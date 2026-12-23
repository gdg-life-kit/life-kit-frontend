import { useState } from 'react';

import { cn } from '@/lib/cn';

import { smartAnimate } from './smartAnimate';

type Props = {
  label: string;
  options: string[];
  value: string | null;
  onChange: (value: string) => void;
  placeholder?: string;
};

// 피그마 Component 프레임의 Component 15 (라벨 + 선택창 + 펼침 목록)
export function Dropdown({ label, options, value, onChange, placeholder = '입력' }: Props) {
  const [open, setOpen] = useState(false);

  return (
    // 펼친 목록이 아래 카드 위로 올라오게 합니다.
    <div className={cn('gap-2', open && 'z-10')}>
      {/* 피그마 대리인 지정화면의 라벨 (Medium 16) */}
      <p className="font-medium text-[16px] leading-[19px] text-black">{label}</p>
      <button
        type="button"
        aria-label={label}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className="h-[50px] flex-row items-center pl-[13px] pr-[6px] border border-gray-200 rounded-lg bg-white"
      >
        <span className={cn('flex-1 font-medium text-[16px] text-gray-600', !value && 'text-gray-400')}>
          {value ?? placeholder}
        </span>
        {/* 피그마 Component 15: 펼치면 화살표가 위를 봅니다 */}
        <img src="/icons/chevron-down.png" alt="" className={cn('size-6', smartAnimate, open && 'rotate-180')} />
      </button>

      <div
        role="menu"
        className={cn(
          'absolute top-[77px] inset-x-0 overflow-hidden rounded-lg bg-white shadow-[0px_4px_12px_rgba(0,0,0,0.12)]',
          smartAnimate,
          !open && 'invisible opacity-0',
        )}
      >
        {options.map((option) => {
          const selected = option === value;
          return (
            <button
              key={option}
              type="button"
              role="menuitemradio"
              aria-checked={selected}
              onClick={() => {
                onChange(option);
                setOpen(false);
              }}
              className={cn('h-10 flex-row items-center', selected && 'bg-mint')}
            >
              <span className="w-[35px] pl-[14px] text-[14px] text-ink">{selected ? '✓' : ''}</span>
              <span className="font-medium text-[16px] text-black">{option}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
