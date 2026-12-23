import type { ReactNode } from 'react';

import { cn } from '@/lib/cn';

type Props = {
  children: ReactNode;
  /** 화면 아래에 고정되는 영역 (완료 버튼, 안내 문구) */
  footer?: ReactNode;
  /** 노란 원 장식: true = 오른쪽 위 + 왼쪽 아래, 'top' = 오른쪽 위만 */
  decor?: boolean | 'top';
  className?: string;
  /** 스크롤 안쪽 내용 영역 */
  contentClassName?: string;
};

// 화면 틀: 스크롤되는 내용 + 아래 고정 footer
export function Screen({ children, footer, decor, className, contentClassName }: Props) {
  return (
    <div className={cn('flex-1 overflow-hidden bg-cream', className)}>
      {decor && (
        <>
          {/* 피그마 393×852 프레임 기준 위치 */}
          <Circle className="-top-[82px] -right-25" />
          {decor !== 'top' && <Circle className="-bottom-[21px] -left-[99px]" />}
        </>
      )}
      <div className="flex-1 overflow-y-auto">
        <div className={cn('px-5 pb-6', contentClassName)}>{children}</div>
      </div>
      {footer && <div className="px-5 pt-2 pb-3">{footer}</div>}
    </div>
  );
}

function Circle({ className }: { className: string }) {
  return (
    <div
      className={cn(
        'absolute pointer-events-none w-65 h-65 items-center justify-center rounded-full bg-decor-outer',
        className,
      )}
    >
      <div className="size-40 rounded-full bg-decor-inner" />
    </div>
  );
}
