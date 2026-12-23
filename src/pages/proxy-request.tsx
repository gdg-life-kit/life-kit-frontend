import { useMutation, useQuery } from '@tanstack/react-query';
import { useNavigate, useSearchParams } from 'react-router';

import { delegations } from '@/api/lifekit';
import { Button } from '@/components/Button';
import { BackButton } from '@/components/Header';
import { PersonCard } from '@/components/PersonCard';
import { Popup } from '@/components/Popup';
import { Screen } from '@/components/Screen';
import { text } from '@/constants/text';
import { cn } from '@/lib/cn';

// 피그마: 요청확인하기 버튼 눌렀을때 + 거절하기 눌렀을때 뜨는 팝업창 (알림 → DEL-05 → DEL-03)
export default function ProxyRequestScreen() {
  const navigate = useNavigate();
  const id = useSearchParams()[0].get('id') ?? '';
  const request = useQuery({ queryKey: ['delegation', id], queryFn: () => delegations.get(id), enabled: !!id }).data;
  const requester = request?.ownerName ?? '';

  const decide = useMutation({
    mutationFn: (decision: 'ACCEPT' | 'REJECT') => delegations.decide(id, decision),
    onSuccess: (d) => {
      // 일반 회원은 수락 후 본인 인증(PENDING_VERIFICATION)을 거쳐야 연결됩니다.
      if (d.status === 'ACTIVE') navigate('/proxy-targets', { replace: true });
      if (d.status === 'PENDING_VERIFICATION') navigate(`/proxy-verify?delegationId=${id}`, { replace: true });
    },
  });
  const rejected = decide.data?.status === 'REJECTED';

  return (
    <Screen
      decor="top"
      footer={
        // 응답 버튼은 받은 요청이 PENDING일 때만, 인증 대기면 인증을 이어서 합니다.
        request?.direction === 'RECEIVED' &&
        (request.status === 'PENDING' ? (
          <div className="gap-2">
            <Button title="수락하기" disabled={decide.isPending} onClick={() => decide.mutate('ACCEPT')} />
            <Button title="거절하기" variant="outline" disabled={decide.isPending} onClick={() => decide.mutate('REJECT')} />
          </div>
        ) : (
          request.status === 'PENDING_VERIFICATION' && (
            <Button title="본인 인증 이어서 하기" onClick={() => navigate(`/proxy-verify?delegationId=${id}`)} />
          )
        ))
      }
    >
      <BackButton />
      <p className={cn(text.pageTitle, 'mt-7')}>대리인 지정 요청이{'\n'}도착했어요</p>
      <p className="mt-[7px] font-normal text-[14px] leading-[17px] text-slate">비상상황 대리인 지정 요청을 확인해주세요.</p>

      <div className="mt-6">
        {request && <PersonCard name={requester.replace(/\s/g, '')} title={requester} description="LiFE KiT 회원" />}
      </div>

      <div className="mt-[22px] gap-2 px-[13px] py-[15px] border border-gray-200 rounded-xl bg-white">
        <p className="font-bold text-[16px] leading-[19px] text-deep-green">대리인이 되면 어떤 일을 하나요?</p>
        <p className="font-normal text-[12px] leading-[14px] text-slate">허용된 업무와 공유 정보를 확인하고 대신 인계합니다.</p>
      </div>

      <Popup visible={rejected} onClose={() => navigate('/home', { replace: true })} className="px-[27px] pt-8 pb-7">
        <img src="/icons/done-check.png" alt="" className="size-10 self-center" />
        <p className="mt-3 font-bold text-[16px] leading-[19px] text-title text-center">요청을 거절했어요</p>
        <ResultRow label="요청자" value={requester} className="mt-[29px]" />
        <div className="h-px mt-2 bg-yellow" />
        <ResultRow label="처리 결과" value="거절 완료" className="mt-[42px]" />
        <div className="h-px mt-2 bg-gray-200" />
        <Button
          title="홈으로 이동"
          size="md"
          className="mt-[22px]"
          onClick={() => navigate('/home', { replace: true })}
        />
      </Popup>
    </Screen>
  );
}

function ResultRow({ label, value, className }: { label: string; value: string; className: string }) {
  return (
    <div className={cn('flex-row justify-between', className)}>
      <p className="font-normal text-[16px] leading-[19px] text-gray-500">{label}</p>
      <p className="font-semibold text-[16px] leading-[19px] text-deep-green">{value}</p>
    </div>
  );
}
