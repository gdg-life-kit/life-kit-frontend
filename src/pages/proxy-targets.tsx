import { useQuery } from '@tanstack/react-query';
import { useNavigate } from 'react-router';

import { auth, delegations, handovers, type Delegation } from '@/api/lifekit';
import { BackButton } from '@/components/Header';
import { InfoCard } from '@/components/InfoCard';
import { Screen } from '@/components/Screen';
import { text } from '@/constants/text';
import { cn } from '@/lib/cn';

// 피그마: 03 · 대리 대상 선택 (DEL-02에서 받은 ACTIVE 연결만)
export default function ProxyTargetsScreen() {
  const me = useQuery({ queryKey: ['me'], queryFn: auth.me }).data;
  const { data } = useQuery({ queryKey: ['delegations'], queryFn: delegations.list });
  const targets = data?.items.filter((d) => d.direction === 'RECEIVED' && d.status === 'ACTIVE') ?? [];

  return (
    <Screen
      decor
      footer={me && <p className="mb-5 font-bold text-[16px] text-deep-green">{me.name} 계정으로 로그인 중</p>}
    >
      <BackButton />
      <p className={cn(text.pageTitle, 'mt-7')}>내가 대리하는 사람</p>
      <p className={cn(text.pageSubtitle, 'mt-2')}>비상시 연결된 사람을 선택해 인계를 시작하세요.</p>

      {targets.map((target) => (
        <TargetCard key={target.delegationId} target={target} />
      ))}
    </Screen>
  );
}

function TargetCard({ target }: { target: Delegation }) {
  const navigate = useNavigate();
  // HAND-01: 허용된 업무 수
  const allowed = useQuery({
    queryKey: ['allowed-tasks', target.delegationId],
    queryFn: () => handovers.allowedTasks(target.delegationId),
  }).data;

  return (
    <InfoCard>
      <div className="flex-row items-center justify-between">
        <p className="font-bold text-[16px] leading-[19px] text-title">{target.ownerName}</p>
        <div className="h-5 justify-center px-2 rounded-full bg-mint">
          <p className="font-semibold text-[12px] text-deep-green">연결됨</p>
        </div>
      </div>
      <p className="font-normal text-[14px] leading-[17px] text-slate">
        대리 인계가 허용된 업무 {allowed?.items.length ?? 0}건
      </p>
      <button
        type="button"
        onClick={() => navigate(`/transfer?delegationId=${target.delegationId}`)}
        className="mt-1 self-start font-semibold text-[12px] text-deep-green underline"
      >
        인계 시작하기
      </button>
    </InfoCard>
  );
}
