import { useQuery } from '@tanstack/react-query';
import { useNavigate } from 'react-router';

import { auth, tasks } from '@/api/lifekit';
import { Button } from '@/components/Button';
import { CheckBox } from '@/components/CheckBox';
import { AppHeader } from '@/components/Header';
import { Screen } from '@/components/Screen';
import { TextField } from '@/components/TextField';
import { cn } from '@/lib/cn';

// 피그마: 03. 일반사용자 홈화면 ver1 (139:502) · AUTH-07 + HOME-01 + TASK-01
export default function HomeScreen() {
  const navigate = useNavigate();
  const me = useQuery({ queryKey: ['me'], queryFn: auth.me }).data;
  const home = useQuery({ queryKey: ['home'], queryFn: auth.home }).data;
  const taskCount = useQuery({ queryKey: ['tasks'], queryFn: tasks.list }).data?.items.length ?? 0;
  const lifeDone = !!home?.lifeInfoReady;
  const taskDone = taskCount > 0;
  const doneCount = +lifeDone + +taskDone;
  // 인계 가능 여부는 서버의 emergencyReady로만 판단합니다 (생활 정보 + 승인된 대리인 + 허용된 업무).
  const ready = !!home?.emergencyReady;
  const active = home?.activeHandoverIds ?? [];

  return (
    <Screen>
      <AppHeader />

      <p className="mt-4 font-bold text-[32px] leading-[38px] text-deep-green">{me ? `${me.name}님, 안녕하세요!` : ''}</p>
      <p className="mt-2 font-semibold text-[16px] text-gray-400">오늘도 일상을 안전하게 지켜드릴게요.</p>

      <div className="mt-18 pl-[17px] pr-4 py-[15px] rounded-xl bg-home-bg">
        <div className="flex-row items-center justify-between">
          <div>
            <p className="font-bold text-[20px] leading-[23px] text-gray-600">집을 비우시나요?</p>
            <p className="mt-1 font-semibold text-[12px] leading-[14px] text-gray-500">담당자에게 돌봄과 관리를 안전하게 넘겨요.</p>
          </div>
          <img src="/images/home-hero.png" alt="" className="w-17 h-14" />
        </div>
        <Button title="인계 시작하기" size="md" className="mt-6 border-leaf bg-leaf" onClick={() => navigate('/emergency-transfer')} />
      </div>

      <div className="mt-6 pl-[18px] pr-[15px] pt-[19px] pb-5 rounded-xl bg-white">
        <div className="flex-row items-center justify-between">
          <p className="font-bold text-[20px] text-ink">준비 상태</p>
          <p className="font-semibold text-[16px] text-deep-green">{ready ? '인계 준비 완료' : `${doneCount} / 2 완료`}</p>
        </div>
        <div className="h-2 mt-2 rounded-full bg-leaf-track overflow-hidden">
          <div className="h-full rounded-full bg-leaf" style={{ width: `${ready ? 100 : (doneCount / 2) * 100}%` }} />
        </div>

        <ReadyRow
          className="mt-4"
          done={lifeDone}
          title="생활 정보 등록"
          action="등록하기"
          onClick={() => navigate('/life-info')}
        />
        <div className="h-px mt-3 bg-beige" />
        <ReadyRow
          className="mt-2"
          done={taskDone}
          title="담당자 지정"
          description="비상 시 연락할 사람을 정해요"
          action="지정하기"
          onClick={() => navigate('/task-assignee')}
        />
        {home && !ready && doneCount === 2 && (
          <button
            type="button"
            onClick={() => navigate('/emergency-transfer')}
            className="mt-3 self-start font-medium text-[12px] text-slate underline"
          >
            대리인 연결과 업무별 요청 허용을 확인해 주세요
          </button>
        )}
      </div>

      <div className="mt-6">
        <TextField
          label="진행 중인 인계"
          placeholder="진행 중인 인계가 없습니다."
          readOnly
          value={active.length ? `진행 중인 인계 ${active.length}건 · 현황 보기` : ''}
          className={active.length ? 'cursor-pointer' : undefined}
          onClick={() => active.length && navigate(`/status?id=${active[0]}`)}
        />
      </div>
    </Screen>
  );
}

type ReadyRowProps = {
  done: boolean;
  title: string;
  description?: string;
  action: string;
  onClick: () => void;
  className: string;
};

// 준비 상태 한 줄: 끝났으면 "완료", 아니면 바로가기 버튼
function ReadyRow({ done, title, description, action, onClick, className }: ReadyRowProps) {
  return (
    <div className={cn('flex-row items-center gap-2', className)}>
      <CheckBox checked={done} />
      <div className="flex-1">
        <p className="font-semibold text-[16px] text-ink">{title}</p>
        {description && <p className="font-semibold text-[12px] text-gray-400">{description}</p>}
      </div>
      {done ? (
        <p className="mr-[15px] font-semibold text-[16px] text-gray-400">완료</p>
      ) : (
        <Button title={action} size="sm" className="w-20" onClick={onClick} />
      )}
    </div>
  );
}
