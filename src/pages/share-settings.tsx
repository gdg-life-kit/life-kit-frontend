import { useMutation, useQuery } from '@tanstack/react-query';
import { useState } from 'react';
import { useNavigate } from 'react-router';

import { tasks } from '@/api/lifekit';
import { Button } from '@/components/Button';
import { BackButton } from '@/components/Header';
import { Screen } from '@/components/Screen';
import { TaskSelector } from '@/components/TaskSelector';
import { text } from '@/constants/text';
import { cn } from '@/lib/cn';
import { toApiDate, toInputDate } from '@/lib/date';

// 피그마: 01-3 · 업무 정보 공유 설정 (정보 공유 기간 관리 · TASK-01 → TASK-03)
// 인계가 끝나면 shareEndDate가 null이 되어 다시 정해야 합니다.
export default function ShareSettingsScreen() {
  const navigate = useNavigate();
  const items = useQuery({ queryKey: ['tasks'], queryFn: tasks.list }).data?.items ?? [];
  const [title, setTitle] = useState<string | null>(null);
  const task = items.find((t) => t.title === title) ?? items[0];
  const [endDates, setEndDates] = useState<Record<string, string>>({});
  const endDate = task ? (endDates[task.taskId] ?? toInputDate(task.shareEndDate)) : '';

  const save = useMutation({
    mutationFn: () => tasks.update({ ...task!, shareEndDate: toApiDate(endDate) }),
    onSuccess: () => navigate(-1),
  });

  return (
    <Screen
      footer={<Button title="공유 설정 완료" bold disabled={!task || save.isPending} onClick={() => save.mutate()} />}
    >
      <BackButton />
      <p className={cn(text.pageTitle, 'mt-[29px] mb-[3px]')}>업무 정보 공유 설정</p>
      <p className={text.pageSubtitle}>비상상황에서 대신 처리할 업무와 담당자를 지정해주세요</p>

      <div className="mt-[18px]">
        <TaskSelector options={items.map((t) => t.title)} value={task?.title ?? null} onChange={setTitle} />
        {items.length === 0 && <p className="mt-3 text-[14px] text-gray-400">등록된 업무가 없어요.</p>}
      </div>

      <p className={cn(text.sectionTitle, 'mt-8 text-black')}>공유 종료일</p>
      {/* ponytail: 날짜 피커 없이 직접 입력. 달력 선택이 필요해지면 <input type="date">로 교체 */}
      <div className="h-[50px] mt-3 flex-row items-center pl-4 pr-3 border border-gray-200 rounded-xl bg-white">
        <input
          className="flex-1 h-full font-normal text-[16px] text-gray-500"
          placeholder="YYYY.MM.DD"
          inputMode="numeric"
          aria-label="공유 종료일"
          value={endDate}
          onChange={(e) => task && setEndDates((prev) => ({ ...prev, [task.taskId]: e.target.value }))}
        />
        <img src="/icons/calendar.png" alt="" className="size-6" />
      </div>
      <p className="mt-2 font-normal text-[12px] text-gray-400">공유 기간이 7일 남으면 앱에서 알려드려요.</p>

      <div className="h-13 mt-4 items-center justify-center rounded-2xl bg-warning-bg">
        <p className="font-normal text-[12px] text-warning-text">담당자는 비상연락처에 등록되어 있지 않아도 지정할 수 있어요.</p>
      </div>
    </Screen>
  );
}
