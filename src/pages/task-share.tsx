import { useMutation, useQuery } from '@tanstack/react-query';
import { useState } from 'react';
import { useLocation, useNavigate, useSearchParams } from 'react-router';

import { lifeEntries, tasks, type TaskInput } from '@/api/lifekit';
import { Button } from '@/components/Button';
import { CheckBox } from '@/components/CheckBox';
import { BackButton } from '@/components/Header';
import { Screen } from '@/components/Screen';
import { Switch } from '@/components/Switch';
import { toApiDate, toInputDate } from '@/lib/date';

type Draft = Omit<TaskInput, 'sharedEntryIds' | 'allowDelegate' | 'shareEndDate'>;

// 피그마: 02-1 · 업무 정보 공유 설정
// - 새 업무: 업무 및 담당자 등록에서 넘어온 입력값과 함께 TASK-02로 저장
// - ?taskId=: 등록된 업무의 공개 항목과 종료일을 TASK-03으로 수정 (업무 수정 화면에서 오면 업무·담당자도 함께)
export default function TaskShareScreen() {
  const navigate = useNavigate();
  const taskId = useSearchParams()[0].get('taskId');
  const draft: Draft | undefined = useLocation().state?.draft;
  const taskList = useQuery({ queryKey: ['tasks'], queryFn: tasks.list }).data;
  const saved = taskList?.items.find((t) => t.taskId === taskId);
  const connected = taskList?.activeDelegation;
  // 새 업무의 대리 허용은 꺼진 채로 시작해 사용자가 직접 켭니다 (기존 업무는 비상 인계 설정의 스위치로 바꿉니다).
  const [allowDelegate, setAllowDelegate] = useState(false);
  const entries = useQuery({ queryKey: ['life-entries'], queryFn: lifeEntries.list }).data?.items ?? [];
  const task = draft ?? saved;

  // 업무와 같은 분류의 생활 정보만 보여줍니다. 없으면 전체를 보여주되 개인정보라서 미리 고르지 않습니다.
  const sameCategory = entries.filter((e) => e.category === task?.category);
  const options = sameCategory.length ? sameCategory : entries;

  const [checked, setChecked] = useState<string[] | null>(null);
  const [endDate, setEndDate] = useState<string | null>(null);
  const checkedIds = checked ?? saved?.sharedEntryIds ?? sameCategory.map((e) => e.entryId);
  const endDateText = endDate ?? toInputDate(saved?.shareEndDate);

  const toggle = (id: string) =>
    setChecked(checkedIds.includes(id) ? checkedIds.filter((i) => i !== id) : [...checkedIds, id]);

  const save = useMutation({
    mutationFn: () => {
      const setting = { sharedEntryIds: checkedIds, shareEndDate: toApiDate(endDateText) };
      // 수정은 최신 목록의 대리 허용 값을 그대로 둡니다. 새 업무는 연결된 대리인이 있고 사용자가 켰을 때만 허용합니다.
      return saved
        ? tasks.update({ ...saved, ...draft, ...setting })
        : tasks.create({ ...draft!, ...setting, allowDelegate: !!connected && allowDelegate });
    },
    onSuccess: () => navigate('/setup-complete', { replace: true }),
  });

  return (
    <Screen
      footer={
        <Button
          title="공유 설정 저장"
          disabled={!task || checkedIds.length === 0 || save.isPending}
          onClick={() => save.mutate()}
        />
      }
    >
      <BackButton />
      <p className="mt-7 font-bold text-[28px] leading-[33px] text-deep-green">업무 정보 공유 설정</p>
      {task && (
        <div className="h-9 mt-[21px] self-start justify-center px-[13px] rounded-full bg-peach">
          <p className="font-normal text-[12px] text-warning-text">{task.title}</p>
        </div>
      )}

      <div className="min-h-40 mt-[14px] pt-[14px] pb-4 px-4 border border-gray-200 rounded-xl bg-white">
        <p className="font-semibold text-[16px] leading-[19px] text-deep-green">담당자에게 보여줄 정보</p>
        {options.length === 0 && (
          <button type="button" onClick={() => navigate('/life-info')} className="mt-4 self-start text-[14px] text-slate underline">
            먼저 생활 정보를 등록해주세요
          </button>
        )}
        <div className="mt-4 gap-4">
          {options.map((entry) => (
            <button
              key={entry.entryId}
              type="button"
              role="checkbox"
              aria-checked={checkedIds.includes(entry.entryId)}
              onClick={() => toggle(entry.entryId)}
              className="flex-row items-center gap-3"
            >
              <CheckBox checked={checkedIds.includes(entry.entryId)} size={20} />
              <span className="font-normal text-[14px] leading-[20px] text-mute-green">{entry.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="h-30 mt-9 pt-7 px-[18px] border border-sand rounded-xl bg-white">
        <p className="font-bold text-[16px] leading-[19px] text-deep-green">공유 종료일</p>
        {/* 직접 입력(2027.01.31)하거나 달력 아이콘으로 기기 기본 날짜 선택창을 엽니다. */}
        <div className="h-10 mt-1 flex-row items-center px-3 border border-sand rounded-xl">
          <input
            className="flex-1 min-w-0 h-full font-normal text-[14px] text-ink placeholder:text-mute-green"
            placeholder="날짜 선택"
            inputMode="numeric"
            aria-label="공유 종료일"
            value={endDateText}
            onChange={(e) => setEndDate(e.target.value)}
          />
          <label className="relative size-6">
            <img src="/icons/calendar.png" alt="" className="size-6" />
            <input
              type="date"
              aria-label="달력에서 공유 종료일 선택"
              className="absolute inset-0 opacity-0"
              value={toApiDate(endDateText) ?? ''}
              onClick={(e) => e.currentTarget.showPicker?.()}
              onChange={(e) => setEndDate(toInputDate(e.target.value))}
            />
          </label>
        </div>
      </div>
      {!saved && connected && (
        <div className="mt-4 flex-row items-center justify-between px-[18px] py-3 border border-sand rounded-xl bg-white">
          <p className="font-bold text-[16px] text-deep-green">{connected.delegateName}님에게 요청 허용</p>
          <Switch label="대리인에게 요청 허용" value={allowDelegate} onChange={setAllowDelegate} />
        </div>
      )}
      <p className="mt-4 font-normal text-[12px] text-mute-green">공유 기한이 7일 남으면 앱으로 알려드려요.</p>
    </Screen>
  );
}
