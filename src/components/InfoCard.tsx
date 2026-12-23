import type { ReactNode } from 'react';

// 대리인 화면들의 노란 테두리 안내 카드
export function InfoCard({ title, children }: { title?: string; children?: ReactNode }) {
  return (
    <div className="min-h-25 mt-[47px] gap-2 p-4 border border-yellow rounded-xl bg-white">
      {title && <p className="font-bold text-[16px] leading-[19px] text-deep-green">{title}</p>}
      {children}
    </div>
  );
}
