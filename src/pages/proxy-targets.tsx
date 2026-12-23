import { useNavigate } from 'react-router';

import { BackButton } from '@/components/Header';
import { InfoCard } from '@/components/InfoCard';
import { Screen } from '@/components/Screen';
import { text } from '@/constants/text';
import { cn } from '@/lib/cn';

// TODO: API 연동 전 임시 데이터
const me = '수진';
const targets = [{ name: '민지', taskCount: 2 }];

// 피그마: 03 · 대리 대상 선택
export default function ProxyTargetsScreen() {
  const navigate = useNavigate();

  return (
    <Screen decor footer={<p className="mb-5 font-bold text-[16px] text-deep-green">{me} 계정으로 로그인 중</p>}>
      <BackButton />
      <p className={cn(text.pageTitle, 'mt-7')}>내가 대리하는 사람</p>
      <p className={cn(text.pageSubtitle, 'mt-2')}>비상시 연결된 사람을 선택해 인계를 시작하세요.</p>

      {targets.map((target) => (
        <InfoCard key={target.name}>
          <div className="flex-row items-center justify-between">
            <p className="font-bold text-[16px] leading-[19px] text-title">{target.name}</p>
            <div className="h-5 justify-center px-2 rounded-full bg-mint">
              <p className="font-semibold text-[12px] text-deep-green">연결됨</p>
            </div>
          </div>
          <p className="font-normal text-[14px] leading-[17px] text-slate">대리 인계가 허용된 업무 {target.taskCount}건</p>
          <button
            type="button"
            onClick={() => navigate('/transfer')}
            className="mt-1 self-start font-semibold text-[12px] text-deep-green underline"
          >
            인계 시작하기
          </button>
        </InfoCard>
      ))}
    </Screen>
  );
}
