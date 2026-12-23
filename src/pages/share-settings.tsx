import { useNavigate } from 'react-router';

import { Button } from '@/components/Button';
import { BackButton } from '@/components/Header';
import { Screen } from '@/components/Screen';
import { TaskSelector } from '@/components/TaskSelector';
import { text } from '@/constants/text';
import { cn } from '@/lib/cn';

// 피그마: 01-3 · 업무 정보 공유 설정
export default function ShareSettingsScreen() {
  const navigate = useNavigate();

  return (
    // TODO: 공유 설정 API 연동
    <Screen footer={<Button title="공유 설정 완료" bold onClick={() => navigate(-1)} />}>
      <BackButton />
      <p className={cn(text.pageTitle, 'mt-[29px] mb-[3px]')}>업무 정보 공유 설정</p>
      <p className={text.pageSubtitle}>비상상황에서 대신 처리할 업무와 담당자를 지정해주세요</p>

      <div className="mt-[18px]">
        <TaskSelector />
      </div>

      <p className={cn(text.sectionTitle, 'mt-8 text-black')}>공유 종료일</p>
      {/* ponytail: 날짜 피커 없이 직접 입력. 달력 선택이 필요해지면 <input type="date">로 교체 */}
      <div className="h-[50px] mt-3 flex-row items-center pl-4 pr-3 border border-gray-200 rounded-xl bg-white">
        <input
          className="flex-1 h-full font-normal text-[16px] text-gray-500"
          defaultValue="2027.01.31"
          placeholder="YYYY.MM.DD"
          inputMode="numeric"
          aria-label="공유 종료일"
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
