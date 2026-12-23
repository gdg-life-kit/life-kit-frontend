type Props = {
  name: string;
  title: string;
  description: string;
};

// 피그마 04 · 허용 업무 선택, 요청확인하기 화면의 연두 카드 (이름 첫 글자 원 + 제목 + 설명)
export function PersonCard({ name, title, description }: Props) {
  return (
    <div className="h-20 flex-row items-center gap-3 px-[14px] border border-mint-border rounded-xl bg-mint">
      <div className="size-11 items-center justify-center rounded-full bg-deep-green">
        <p className="font-bold text-[16px] text-cream">{name[0]}</p>
      </div>
      <div className="flex-1 gap-2">
        <p className="font-bold text-[16px] leading-[19px] text-deep-green">{title}</p>
        <p className="font-normal text-[14px] leading-[17px] text-slate">{description}</p>
      </div>
    </div>
  );
}
