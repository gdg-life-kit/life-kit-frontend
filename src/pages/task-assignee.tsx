import { useQuery } from '@tanstack/react-query';
import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router';

import { lifeEntries, tasks, type Category } from '@/api/lifekit';
import { Button } from '@/components/Button';
import { BackButton } from '@/components/Header';
import { digits, formatPhone } from '@/components/PhoneVerify';
import { Screen } from '@/components/Screen';
import { TaskSelector } from '@/components/TaskSelector';
import { TextField } from '@/components/TextField';
import { text } from '@/constants/text';
import { cn } from '@/lib/cn';
import { getPetTaskName, SPECIES_LABEL } from '@/lib/pet-task-name';

// 피그마 업무 목록 → 명세 category. 첫 번째 이름은 생활 정보의 반려동물 종류·연필로 정해져요 (기본 '반려동물 돌봄').
const OTHER_TASKS: Record<string, Category> = { '집 관리': 'HOME', '납부 일정 확인': 'BILL', '기타 업무': 'OTHER' };

// 피그마: 01-2 · 업무 및 담당자 등록
// TASK-02는 이 화면과 공유 설정(02-1)을 한 번에 저장해서, 입력값을 들고 /task-share로 넘어갑니다.
// ?taskId=: 등록된 업무를 고칩니다. 공유 설정 화면에서 TASK-03으로 함께 저장합니다.
export default function TaskAssigneeScreen() {
  const navigate = useNavigate();
  const taskId = useSearchParams()[0].get('taskId');
  const registered = useQuery({ queryKey: ['tasks'], queryFn: tasks.list }).data?.items ?? [];
  const saved = registered.find((t) => t.taskId === taskId);
  // 생활 정보에서 고른 반려동물 종류로 이름이 바뀝니다 (고양이 → 고양이 돌봄)
  const species = useQuery({ queryKey: ['life-entries'], queryFn: lifeEntries.list }).data?.items.find(
    (e) => e.category === 'PET' && e.label === SPECIES_LABEL,
  )?.value;
  // 이미 등록한 반려동물 업무가 있으면 저장된 이름을 그대로 보여줍니다.
  const petTask = registered.find((t) => t.category === 'PET')?.title ?? getPetTaskName(species);
  const TASK_CATEGORY: Record<string, Category> = { [petTask]: 'PET', ...OTHER_TASKS };
  const [titleInput, setTitle] = useState<string | null>(null);
  const [nameInput, setAssigneeName] = useState<string | null>(null);
  const [phoneInput, setPhone] = useState<string | null>(null);
  const title = titleInput ?? saved?.title ?? petTask;
  // 고른 업무가 이미 등록돼 있으면 그 담당자를 보여주고 그 업무를 고칩니다. 없으면 빈칸에서 새로 등록합니다.
  const current = registered.find((t) => t.title === title) ?? (titleInput === null ? saved : undefined);
  const assigneeName = nameInput ?? current?.assigneeName ?? '';
  const phone = phoneInput ?? formatPhone(current?.assigneePhone ?? '');
  const selectTask = (next: string) => {
    setTitle(next);
    setAssigneeName(null);
    setPhone(null);
  };

  const next = () =>
    navigate(current ? `/task-share?taskId=${current.taskId}` : '/task-share', {
      state: {
        draft: { category: TASK_CATEGORY[title] ?? current?.category, title, assigneeName, assigneePhone: digits(phone) },
      },
    });

  return (
    <Screen
      footer={
        <Button
          title="담당자 등록하기"
          bold
          disabled={!assigneeName.trim() || digits(phone).length !== 11}
          onClick={next}
        />
      }
    >
      <BackButton />
      <p className={cn(text.pageTitle, 'mt-[29px] mb-[3px]')}>업무 및 담당자 등록</p>
      <p className={text.pageSubtitle}>비상상황에서 대신 처리할 업무와 담당자를 지정해주세요</p>

      <div className="mt-[14px]">
        <TaskSelector options={Object.keys(TASK_CATEGORY)} value={title} onChange={selectTask} />
      </div>
      <div className="h-px mx-[5px] mt-4 mb-[17px] bg-beige" />

      <p className={text.sectionTitle}>담당자 정보</p>
      <div className="mt-[7px] gap-1">
        <TextField
          label="담당자 이름"
          labelClassName="text-deep-green"
          placeholder="이름을 입력해주세요."
          value={assigneeName}
          onChange={(e) => setAssigneeName(e.target.value)}
        />
        <TextField
          label="휴대폰 번호"
          labelClassName="text-deep-green"
          placeholder="010-1004-8282"
          type="tel"
          value={phone}
          onChange={(e) => setPhone(formatPhone(e.target.value))}
        />
      </div>
      <div className="h-13 mt-2 items-center justify-center rounded-2xl bg-mint-pale">
        <p className="font-normal text-[12px] text-deep-green">담당자는 비상연락처에 등록되어 있지 않아도 지정할 수 있어요.</p>
      </div>
    </Screen>
  );
}
