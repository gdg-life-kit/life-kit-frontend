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

  if (!data) return <Screen decor><BackButton /></Screen>;
  if (!request) {
    const verifying = received.find((d) => d.status === 'PENDING_VERIFICATION');
    if (verifying) return <Navigate to={`/proxy-verify?delegationId=${verifying.delegationId}`} replace />;
    if (received.some((d) => d.status === 'ACTIVE')) return <Navigate to="/proxy-targets" replace />;

    return (
      <Screen decor>
        <BackButton />
        <p className={cn(text.pageTitle, 'mt-7')}>연결된 사람이 없어요</p>
        <p className={cn(text.pageSubtitle, 'mt-[7px]')}>대리인 계정이 만들어졌어요.</p>
        <InfoCard title="연결 요청 대기">
          <p className="font-normal text-[14px] leading-[17px] text-gray-500">
            상대방이 대리인으로 지정하면{'\n'}이곳에 연결 요청이 도착해요.
          </p>
        </InfoCard>
      </Screen>
    );
  }

  return (
    <Screen
      decor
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
