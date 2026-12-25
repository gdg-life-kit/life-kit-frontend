import { useMutation, useQuery } from '@tanstack/react-query';
import { useNavigate, useSearchParams } from 'react-router';

import { auth, handovers, type HandoverRequest, type RequestStatus } from '@/api/lifekit';
import { Button } from '@/components/Button';
import { BackButton } from '@/components/Header';
import { Screen } from '@/components/Screen';
import { text } from '@/constants/text';
import { cn } from '@/lib/cn';
import { josa } from '@/lib/josa';

// 명세 「상태별 표시 문구」
const STATUS: Record<RequestStatus, string> = {
  PENDING: '응답 대기',
  ACCEPTED: '수락',
  REJECTED: '거절',
  IN_PROGRESS: '진행 중',
  COMPLETED: '완료',
  EXPIRED: '만료',
  REVOKED: '회수',
};

// 담당자 이름 + 마지막 기록(없으면 상태). 발송 실패는 거절과 따로 보여줍니다.
const detail = (r: HandoverRequest) =>
  `${r.assigneeName}   ${r.deliveryStatus === 'FAILED' ? '문자 발송 실패' : (r.records?.at(-1)?.note ?? STATUS[r.status])}`;

// 피그마: 07 · 인계 현황과 종료 (하단 탭 '현황') · HAND-04 → HAND-05
// ?id= 없이 탭으로 오면 HAND-03의 진행 중인 인계를 엽니다.
export default function StatusScreen() {
  const navigate = useNavigate();
  const me = useQuery({ queryKey: ['me'], queryFn: auth.me }).data?.name ?? '';
  const list = useQuery({ queryKey: ['handovers'], queryFn: handovers.list }).data;
  const id = useSearchParams()[0].get('id') || list?.items.find((h) => h.status === 'ACTIVE')?.handoverId;
  const end = useMutation({ mutationFn: () => handovers.end(id!), onSuccess: () => navigate('/handover-done', { replace: true }) });
  // 종료한 뒤에는 상세를 다시 부르지 않습니다 (대리인은 403, 명세 HAND-05).
  const handover = useQuery({
    queryKey: ['handover', id],
    queryFn: () => handovers.get(id!),
    enabled: !!id && end.isIdle,
  }).data;
  const owner = handover?.ownerName ?? '';

  if (list && !id) {
    return (
      <Screen>
        <BackButton />
        <p className={cn(text.pageTitle, 'mt-7')}>인계 현황</p>
        <p className={cn(text.pageSubtitle, 'mt-1')}>진행 중인 인계가 없어요.</p>
        {/* ponytail: 이력 디자인이 없어 기존 카드 모양을 씁니다. HAND-03 종료된 인계 */}
        <div className="mt-7 gap-[11px]">
          {list.items.map((h) => (
            <button
              key={h.handoverId}
              type="button"
              onClick={() => navigate(`/status?id=${h.handoverId}`)}
              className="h-20 justify-center gap-[6px] px-[18px] border border-gray-200 rounded-xl bg-white text-left"
            >
              <p className="font-bold text-[16px] leading-[19px] text-deep-green">{h.ownerName}님의 인계 · 종료</p>
              <p className="font-normal text-[14px] leading-[17px] text-slate">{h.startedAt.slice(0, 10)} 시작</p>
            </button>
          ))}
        </div>
      </Screen>
    );
  }

  return (
    <Screen
      footer={
        handover?.status === 'ACTIVE' && (
          <Button title="이번 인계 종료" variant="outline" disabled={end.isPending} onClick={() => end.mutate()} />
        )
      }
    >
      <BackButton />
      <p className={cn(text.pageTitle, 'mt-7')}>{owner}님의 인계 현황</p>
      <p className={cn(text.pageSubtitle, 'mt-1')}>{me && josa(me, '은', '는')} 담당자별 응답과 진행 상황을 확인할 수 있어요.</p>

      <div className="mt-7 gap-[11px]">
        {handover?.requests.map((task) => (
          <div
            key={task.requestId}
            className={cn(
              'h-20 justify-center gap-[6px] px-[18px] border border-gray-200 rounded-xl bg-white',
              task.status === 'COMPLETED' && 'border-mint-stroke bg-mint',
            )}
          >
            <div className="flex-row items-center gap-2">
              <p className="font-bold text-[16px] leading-[19px] text-deep-green">{task.title}</p>
              {task.status === 'COMPLETED' && (
                <div className="h-6 justify-center px-[11px] rounded-full bg-done-badge">
                  <p className="font-bold text-[12px] text-deep-green">완료</p>
                </div>
              )}
            </div>
            <p className="font-normal text-[14px] leading-[17px] text-slate">{detail(task)}</p>
          </div>
        ))}
        <div className="h-20 justify-center gap-[6px] px-[18px] border border-gray-200 rounded-xl bg-white">
          <p className="font-bold text-[16px] leading-[19px] text-deep-green">거절한 업무</p>
          <p className="font-normal text-[14px] leading-[17px] text-slate">거절한 담당자가 있으면 {owner} 앱에 알림</p>
        </div>
      </div>

      {handover?.status === 'ACTIVE' && (
        <>
          <p className="mt-8 font-bold text-[24px] leading-[28px] text-deep-green">인계를 종료할까요?</p>
          <p className="mt-[9px] font-normal text-[15px] leading-[17px] text-slate">
            남은 업무와 완료 기록을 확인해 주세요.{'\n'}종료 후 담당자는 업무 정보를 볼 수 없어요.
          </p>
        </>
      )}
    </Screen>
  );
}
