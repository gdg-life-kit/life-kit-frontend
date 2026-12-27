import type { ReactNode } from 'react';

import { cn } from '@/lib/cn';

type Props = {
  children: ReactNode;
  /** 화면 아래에 고정되는 영역 (완료 버튼, 안내 문구) */
  footer?: ReactNode;
  className?: string;
  /** 스크롤 안쪽 내용 영역 */
  contentClassName?: string;
};

// 화면 틀: 스크롤되는 내용 + 아래 고정 footer (피그마에서 배경 원 장식은 모두 빠졌습니다)
export function Screen({ children, footer, className, contentClassName }: Props) {
  return (
    <div className={cn('flex-1 overflow-hidden bg-cream', className)}>
      <div className="flex-1 overflow-y-auto">
        <div className={cn('px-5 pb-6', contentClassName)}>{children}</div>
      </div>
      {footer && <div className="px-5 pt-2 pb-3">{footer}</div>}
    </div>
  );
}

