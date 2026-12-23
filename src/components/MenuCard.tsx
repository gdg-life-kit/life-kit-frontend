import { Fragment, type ReactNode } from 'react';

export type MenuItem = {
  icon: string;
  title: string;
  description: string;
  onClick?: () => void;
  /** 오른쪽 요소. 없으면 화살표를 보여줍니다. */
  right?: ReactNode;
};

const ROW = 'h-11 flex-row items-center gap-3';

// 피그마 Component 프레임의 3Banner_1 ~ 3 (아이콘 + 제목 + 설명 목록 카드)
export function MenuCard({ items }: { items: MenuItem[] }) {
  return (
    <div className="pl-[17px] pr-5 py-[6px] border border-sand rounded-xl bg-white">
      {items.map((item, index) => {
        const content = (
          <>
            <img src={item.icon} alt="" className="size-6" />
            <div className="flex-1">
              <p className="font-medium text-[14px] leading-[22px] text-black">{item.title}</p>
              <p className="font-normal text-[12px] leading-[22px] text-black">{item.description}</p>
            </div>
            {item.right ?? <img src="/icons/chevron-right.png" alt="" className="w-[8.667px] h-[14px]" />}
          </>
        );
        return (
          <Fragment key={item.title}>
            {index > 0 && <div className="h-px my-[3.5px] bg-sand" />}
            {/* 누를 수 없는 줄(디자인이 없는 메뉴, 스위치가 있는 줄)은 버튼이 아닌 div로 둡니다. */}
            {item.onClick ? (
              <button type="button" onClick={item.onClick} className={ROW}>
                {content}
              </button>
            ) : (
              <div className={ROW}>{content}</div>
            )}
          </Fragment>
        );
      })}
    </div>
  );
}
