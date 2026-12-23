import { cn } from '@/lib/cn';

type Props = {
  icon: string;
  /** 아이콘 크기 (원은 32 고정) */
  iconSize?: number;
  /** 아이콘 원 배경 (기본 흰색, 거절 알림은 분홍) */
  iconClassName?: string;
  title: string;
  body: string;
  onClick?: () => void;
};

const CARD = 'min-h-20 flex-row items-center gap-[9px] px-[11px] py-[21px] border border-mint-stroke rounded-xl bg-mint';

// 피그마 07-1 · 08의 연두 카드 (흰 원 아이콘 + 제목 + 설명)
export function NoticeCard({ icon, iconSize = 16, iconClassName, title, body, onClick }: Props) {
  const content = (
    <>
      <div className={cn('size-8 items-center justify-center rounded-full bg-white', iconClassName)}>
        <img src={icon} alt="" style={{ width: iconSize, height: iconSize }} />
      </div>
      <div className="flex-1 gap-1">
        <p className="font-bold text-[16px] leading-[19px] text-deep-green">{title}</p>
        <p className="font-normal text-[15px] leading-[17px] text-slate">{body}</p>
      </div>
    </>
  );

  return onClick ? (
    <button type="button" onClick={onClick} className={CARD}>
      {content}
    </button>
  ) : (
    <div className={CARD}>{content}</div>
  );
}
