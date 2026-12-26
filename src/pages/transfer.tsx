import { useMutation, useQuery } from '@tanstack/react-query';
import { useState } from 'react';
import { Navigate, useNavigate, useSearchParams } from 'react-router';

import { retryAfter } from '@/api/client';
import { auth, delegations, handovers } from '@/api/lifekit';
import { Button } from '@/components/Button';
import { CheckBox } from '@/components/CheckBox';
import { BackButton } from '@/components/Header';
import { PersonCard } from '@/components/PersonCard';
import { Screen } from '@/components/Screen';
import { smartAnimate } from '@/components/smartAnimate';
import { text } from '@/constants/text';
import { cn } from '@/lib/cn';
import { josa } from '@/lib/josa';
import { useCooldown, waitText } from '@/lib/use-cooldown';

// 피그마: 04 · 허용 업무 선택 (하단 탭 '인계'). 문자를 여러 건 보낼 수 있어서 여러 개를 고를 수 있습니다.
// HAND-01 허용 업무 → HAND-02 업무 요청 보내기. ?delegationId= 없이 탭으로 오면 연결이 하나일 때만 바로 쓰고, 여럿이면 대상 선택으로 보냅니다.
export default function TransferScreen() {
  const navigate = useNavigate();
  const me = useQuery({ queryKey: ['me'], queryFn: auth.me }).data?.name ?? '';
  const connections = useQuery({ queryKey: ['delegations'], queryFn: delegations.list }).data;
  const targets = connections?.items.filter((d) => d.direction === 'RECEIVED' && d.status === 'ACTIVE') ?? [];
  const paramId = useSearchParams()[0].get('delegationId');
  const delegationId = paramId ?? (targets.length === 1 ? targets[0].delegationId : undefined);
  const allowed = useQuery({
    queryKey: ['allowed-tasks', delegationId],
    queryFn: () => handovers.allowedTasks(delegationId!),
    enabled: !!delegationId,
  }).data;
  const owner = allowed?.ownerName ?? '';
  const tasks = allowed?.items ?? [];

  const [picked, setPicked] = useState<string[] | null>(null);
  const selected = picked ?? tasks.slice(0, 1).map((t) => t.taskId);
  const toggle = (id: string) => setPicked(selected.includes(id) ? selected.filter((i) => i !== id) : [...selected, id]);

  const cooldown = useCooldown();
  const send = useMutation({
    mutationFn: () => handovers.start(delegationId!, { settingsVersion: allowed!.settingsVersion, taskIds: selected }),
    onSuccess: ({ handoverId }) => navigate(`/status?id=${handoverId}`),
    meta: { cooldown: true },
    onError: (e) => retryAfter(e) && cooldown.start(retryAfter(e)),
  });

  if (!paramId && targets.length > 1) return <Navigate to="/proxy-targets" replace />;
  const noTarget = !!connections && !delegationId;

  return (
    <Screen
      footer={
        !noTarget && (
          <>
            {cooldown.left > 0 && <p className="mb-2 font-medium text-[12px] text-reject-text text-center">{waitText(cooldown.left)}</p>}
            <p className="mb-[11px] font-normal text-[12px] text-gray-400">담당자가 수락하면 업무 정보가 열려요.</p>
            <Button
              title={`문자 ${selected.length}건 보내기`}
              disabled={selected.length === 0 || send.isPending || cooldown.left > 0}
              className={cn(selected.length === 0 && 'bg-gray-200')}
              onClick={() => send.mutate()}
            />
          </>
        )
      }
    >
      <BackButton />
      <p className={cn(text.pageTitle, 'mt-7')}>{owner ? `${owner}의 비상 인계` : '비상 인계'}</p>
      <p className={cn(text.pageSubtitle, 'mt-2')}>{me}님의 계정으로 업무를 요청합니다.</p>

      {noTarget && (
        <p className="mt-6 font-medium text-[14px] leading-[20px] text-gray-400">
          아직 대리할 사람이 없어요.{'\n'}누군가 나를 비상 대리인으로 지정하고 수락하면 여기서 인계를 시작할 수 있어요.
        </p>
      )}
      {owner && (
        <div className="mt-[47px]">
          <PersonCard name={owner} title={`대리 대상   ${owner}`} description={`${josa(owner, '과', '와')} 연결된 비상 대리인   ${me}`} />
        </div>
      )}

      {owner && (
        <>
          <p className="mt-8 font-bold text-[20px] leading-[23px] text-deep-green">{josa(owner, '이', '가')} 허용한 업무</p>
          <p className={cn(text.pageSubtitle, 'mt-[10px]')}>받는 사람과 맡길 업무를 확인하세요.</p>
        </>
      )}

      <div className="mt-[25px] gap-4">
        {tasks.map((task) => {
          const checked = selected.includes(task.taskId);
          return (
            <button
              key={task.taskId}
              type="button"
              role="checkbox"
              aria-checked={checked}
              onClick={() => toggle(task.taskId)}
              className={cn(
                'h-15 flex-row items-center gap-3 pl-[11px] pr-3 border border-gray-200 rounded-xl bg-white',
                smartAnimate,
                // 피그마 Component 선택 항목(로그인 ON)과 같은 선택 상태
                checked && 'border-deep-green bg-sage',
              )}
            >
              <CheckBox checked={checked} size={24} />
              <span className="flex-1 font-bold text-[16px] text-deep-green">{task.title}</span>
              <div className="h-6 justify-center px-[11px] rounded-full bg-peach">
                <p className="font-medium text-[12px] text-warning-text">담당자: {task.assigneeName}</p>
              </div>
            </button>
          );
        })}
      </div>
    </Screen>
  );
}
