import { useNavigate } from 'react-router';

import { Button } from '@/components/Button';
import { BackButton } from '@/components/Header';
import { Screen } from '@/components/Screen';
import { TaskSelector } from '@/components/TaskSelector';
import { TextField } from '@/components/TextField';
import { text } from '@/constants/text';
import { cn } from '@/lib/cn';

// 피그마: 01-2 · 업무 및 담당자 등록
export default function TaskAssigneeScreen() {
  const navigate = useNavigate();

  return (
    // TODO: 담당자 등록 API 연동
    <Screen footer={<Button title="담당자 등록하기" bold onClick={() => navigate(-1)} />}>
      <BackButton />
      <p className={cn(text.pageTitle, 'mt-[29px] mb-[3px]')}>업무 및 담당자 등록</p>
      <p className={text.pageSubtitle}>비상상황에서 대신 처리할 업무와 담당자를 지정해주세요</p>

      <div className="mt-[14px]">
        <TaskSelector />
      </div>
      <div className="h-px mx-[5px] mt-4 mb-[17px] bg-beige" />

      <p className={text.sectionTitle}>담당자 정보</p>
      <div className="mt-[7px] gap-1">
        <TextField label="담당자 이름" labelClassName="text-deep-green" placeholder="이름을 입력해주세요." />
        <TextField label="휴대폰 번호" labelClassName="text-deep-green" placeholder="010-1004-8282" type="tel" />
      </div>
      <div className="h-13 mt-2 items-center justify-center rounded-2xl bg-mint-pale">
        <p className="font-normal text-[12px] text-deep-green">담당자는 비상연락처에 등록되어 있지 않아도 지정할 수 있어요.</p>
      </div>
    </Screen>
  );
}
