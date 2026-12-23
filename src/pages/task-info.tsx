import { useSearchParams } from 'react-router';

import { Button } from '@/components/Button';
import { BackButton } from '@/components/Header';
import { Screen } from '@/components/Screen';
import { text } from '@/constants/text';
import { cn } from '@/lib/cn';

// TODO: API 연동 전 임시 데이터
const owner = '민지';
const sharedInfo = [
  { label: '사료 위치', value: '주방 선반 아래' },
  { label: '급식 시간', value: '저녁 7시' },
];

// 피그마: 06 · 정보 열람과 업무 기록 (담당자가 수락 후 보는 화면)
export default function TaskInfoScreen() {
  const task = useSearchParams()[0].get('task') ?? '고양이 돌봄';

  return (
    <Screen
      footer={
        <>
          {/* TODO: 완료 처리 API 연동 */}
          <Button title="완료로 표시" />
          <p className="mt-3 font-normal text-[12px] leading-[14px] text-slate text-center">
            공유 기한이 지나거나 인계가 끝나면{'\n'}이 링크에서 업무 정보를 볼 수 없어요.
          </p>
        </>
      }
    >
      <BackButton />
      <p className="mt-7 font-bold text-[29px] leading-[34px] text-deep-green">{task}</p>
      <p className={cn(text.pageSubtitle, 'mt-[9px]')}>수락 완료 · {owner}님이 공유한 업무 정보</p>

      <div className="h-30 mt-[34px] px-4 pt-[19px] border border-mint-border rounded-xl bg-mint">
        <p className="font-bold text-[16px] leading-[19px] text-deep-green">돌봄 정보</p>
        <div className="mt-4 gap-3">
          {sharedInfo.map((info) => (
            <div key={info.label} className="flex-row">
              <p className="w-[77px] font-normal text-[14px] leading-[17px] text-slate">{info.label}</p>
              <p className="font-bold text-[14px] leading-[17px] text-ink">{info.value}</p>
            </div>
          ))}
        </div>
      </div>

      <p className="mt-8 font-bold text-[20px] leading-[23px] text-deep-green">진행 기록</p>
      <p className="mt-[5px] font-normal text-[15px] leading-[18px] text-slate">
        업무를 마치면 진행 상황과 완료 내역을{'\n'}이 페이지에서 남겨 주세요.
      </p>
      <div className="min-h-[86px] mt-4 gap-[6px] px-4 py-[14px] border border-gray-200 rounded-xl bg-white">
        <input
          className="font-bold text-[16px] leading-[19px] text-title placeholder:text-title"
          placeholder="오늘 저녁 사료를 줬어요."
          aria-label="진행 기록"
        />
        <p className="font-normal text-[14px] leading-[17px] text-slate">기록 예시   지훈</p>
      </div>
      {/* TODO: 진행 기록 저장 API 연동 */}
      <Button title="진행 저장" variant="outline" className="mt-2" />
    </Screen>
  );
}
