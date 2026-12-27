import { useMutation, useQuery } from '@tanstack/react-query';
import { Navigate, useNavigate } from 'react-router';

import { delegations } from '@/api/lifekit';
import { Button } from '@/components/Button';
import { BackButton } from '@/components/Header';
import { InfoCard } from '@/components/InfoCard';
import { Screen } from '@/components/Screen';
import { text } from '@/constants/text';
import { cn } from '@/lib/cn';
import { josa } from '@/lib/josa';

const STEPS = [
  ['비상 인계 요청 받기', '나를 대리인으로 지정한 회원에게 비상 상황이 생기면 요청이 와요.'],
  ['등록된 정보 확인하기', '반려동물•물품 등 미리 등록해 둔 정보를 확인해요.'],
  ['인계 업무 진행하기', '맡은 업무를 진행하고 진행 상황을 남겨요.'],
  ['인계 완료 확인하기', '맡은 업무가 잘 마무리됐는지 확인해요.'],
];

// 피그마: 01-2 · 대기화면 / 01-3 · 연결 요청 수락화면 (DEL-02 받은 요청)
export default function ProxyConnectScreen() {
  const navigate = useNavigate();
  const { data } = useQuery({ queryKey: ['delegations'], queryFn: delegations.list });
  const received = data?.items.filter((d) => d.direction === 'RECEIVED') ?? [];
  const request = received.find((d) => d.status === 'PENDING');

  // DEL-03: 선인증한 대리인은 바로 ACTIVE, 인증이 더 필요하면 PENDING_VERIFICATION
  const accept = useMutation({
    mutationFn: (id: string) => delegations.decide(id, 'ACCEPT'),
    onSuccess: (d) =>
      navigate(d.status === 'ACTIVE' ? '/proxy-targets' : `/proxy-verify?delegationId=${d.delegationId}`, { replace: true }),
  });

  if (!data) return <Screen><BackButton /></Screen>;
  if (!request) {
    const verifying = received.find((d) => d.status === 'PENDING_VERIFICATION');
    if (verifying) return <Navigate to={`/proxy-verify?delegationId=${verifying.delegationId}`} replace />;
    if (received.some((d) => d.status === 'ACTIVE')) return <Navigate to="/proxy-targets" replace />;

    return (
      <Screen>
        <BackButton />
        <p className={cn(text.pageTitle, 'mt-7')}>연결된 사람이 없어요</p>
        <p className={cn(text.pageSubtitle, 'mt-[7px]')}>대리인 계정이 만들어졌어요.</p>
        {/* 피그마 156:941: 초록 대기 카드 + 대리인 안내 4단계 */}
        <div className="mt-12 gap-2 px-3 pt-[19px] pb-5 rounded-xl bg-deep-green">
          <div className="flex-row items-center gap-2">
            <div className="size-2 rounded-full bg-yellow" />
            <p className="font-bold text-[16px] leading-[19px] text-cream">연결 요청 대기</p>
          </div>
          <p className="font-normal text-[14px] leading-[17px] text-cream">
            상대방이 대리인으로 지정하면{'\n'}이곳에 연결 요청이 도착해요.
          </p>
        </div>

        <div className="mt-[38px] px-[21px] pt-[22px] pb-6 rounded-xl bg-white">
          <div className="flex-row items-center gap-2">
            <img src="/icons/info-green.png" alt="" className="size-6" />
            <p className="font-bold text-[16px] leading-[19px] text-deep-green">대리인은 어떤 일을 하나요?</p>
          </div>
          <p className="mt-1 font-medium text-[12px] leading-[14px] text-gray-500">
            비상 상황이 생기면 지정한 사람을 대신해 아래 순서로 도와요.
          </p>
          <ol className="mt-[22px] ml-0.5 flex flex-col gap-8">
            {STEPS.map(([title, body], i) => (
              <li key={title} className="relative flex flex-col gap-px pl-7 pr-[2px] max-w-[286px]">
                <span className="absolute left-0 top-0 size-5 flex items-center justify-center rounded-full bg-deep-green font-bold text-[12px] text-cream">
                  {i + 1}
                </span>
                {i < STEPS.length - 1 && (
                  <span className="absolute left-[10px] top-[23px] -bottom-[30px] border-l border-dashed border-gray-300" />
                )}
                <p className="mt-[3px] font-bold text-[12px] leading-[14px] text-ink">{title}</p>
                <p className="font-medium text-[12px] leading-[14px] text-gray-500">{body}</p>
              </li>
            ))}
          </ol>
        </div>
      </Screen>
    );
  }

  return (
    <Screen
      footer={
        <Button title="연결 수락" disabled={accept.isPending} onClick={() => accept.mutate(request.delegationId)} />
      }
    >
      <BackButton />
      <p className={cn(text.pageTitle, 'mt-7')}>{request.ownerName}님의 연결 요청</p>
      <p className={cn(text.pageSubtitle, 'mt-[7px]')}>
        {request.ownerName}님이 {request.delegateName}님을 비상 대리인으로 지정했어요.
      </p>
      <InfoCard title="연결하면 할 수 있는 일">
        <p className="font-normal text-[15px] leading-[18px] text-mute-green">
          비상시 {josa(request.ownerName, '이', '가')} 허용한 업무를 요청하고{'\n'}진행 상황을 확인할 수 있어요.
        </p>
      </InfoCard>
    </Screen>
  );
}
