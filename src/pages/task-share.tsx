import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router';

import { Button } from '@/components/Button';
import { CheckBox } from '@/components/CheckBox';
import { BackButton } from '@/components/Header';
import { Screen } from '@/components/Screen';

// TODO: API 연동 전 임시 데이터 (업무별 공유 항목)
const ITEMS = ['사료 위치', '급식 시간', '동물병원 연락처'];

// 피그마: 02-1 · 업무 정보 공유 설정
export default function TaskShareScreen() {
  const navigate = useNavigate();
  const task = useSearchParams()[0].get('task');
  const [checked, setChecked] = useState(ITEMS);

  const toggle = (item: string) =>
    setChecked((prev) => (prev.includes(item) ? prev.filter((i) => i !== item) : [...prev, item]));

  return (
    // TODO: 공유 설정 저장 API 연동
    <Screen decor footer={<Button title="공유 설정 저장" onClick={() => navigate('/setup-complete')} />}>
      <BackButton />
      <p className="mt-7 font-bold text-[28px] leading-[33px] text-deep-green">업무 정보 공유 설정</p>
      {task && (
        <div className="h-9 mt-[21px] self-start justify-center px-[13px] rounded-full bg-peach">
          <p className="font-normal text-[12px] text-warning-text">{task}</p>
        </div>
      )}

      <div className="h-40 mt-[14px] pt-[14px] px-4 border border-gray-200 rounded-xl bg-white">
        <p className="font-semibold text-[16px] leading-[19px] text-deep-green">담당자에게 보여줄 정보</p>
        <div className="mt-4 gap-4">
          {ITEMS.map((item) => (
            <button
              key={item}
              type="button"
              role="checkbox"
              aria-checked={checked.includes(item)}
              onClick={() => toggle(item)}
              className="flex-row items-center gap-3"
            >
              <CheckBox checked={checked.includes(item)} size={20} />
              <span className="font-normal text-[14px] leading-[20px] text-mute-green">{item}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="h-30 mt-9 pt-7 px-[18px] border border-sand rounded-xl bg-white">
        <p className="font-bold text-[16px] leading-[19px] text-deep-green">공유 종료일</p>
        {/* ponytail: 날짜 피커 없이 직접 입력. 달력 선택이 필요해지면 <input type="date">로 교체 */}
        <div className="h-10 mt-1 flex-row items-center px-3 border border-sand rounded-xl">
          <input
            className="flex-1 min-w-0 h-full font-normal text-[14px] text-ink placeholder:text-mute-green"
            placeholder="날짜 선택"
            inputMode="numeric"
            aria-label="공유 종료일"
          />
          <img src="/icons/calendar.png" alt="" className="size-6" />
        </div>
      </div>
      <p className="mt-4 font-normal text-[12px] text-mute-green">공유 기한이 7일 남으면 앱으로 알려드려요.</p>
    </Screen>
  );
}
