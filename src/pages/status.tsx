import { useNavigate } from 'react-router';

import { Button } from '@/components/Button';
import { BackButton } from '@/components/Header';
import { Screen } from '@/components/Screen';
import { text } from '@/constants/text';
import { cn } from '@/lib/cn';

// TODO: API 연동 전 임시 데이터
const owner = '민지';
const me = '수진';
const tasks = [
  { title: '고양이 돌봄', detail: '지훈   오늘 저녁 급식 완료', done: true },
  { title: '집 관리', detail: '은영   내일 보일러 점검 예정', done: false },
  { title: '거절한 업무', detail: `거절한 담당자가 있으면 ${owner} 앱에 알림`, done: false },
];

// 피그마: 07 · 인계 현황과 종료 (하단 탭 '현황')
export default function StatusScreen() {
  const navigate = useNavigate();

  return (
    // TODO: 인계 종료 API 연동
    <Screen footer={<Button title="이번 인계 종료" variant="outline" onClick={() => navigate('/handover-done')} />}>
      <BackButton />
      <p className={cn(text.pageTitle, 'mt-7')}>{owner}님의 인계 현황</p>
      <p className={cn(text.pageSubtitle, 'mt-1')}>{me}은 담당자별 응답과 진행 상황을 확인할 수 있어요.</p>

      <div className="mt-7 gap-[11px]">
        {tasks.map((task) => (
          <div
            key={task.title}
            className={cn(
              'h-20 justify-center gap-[6px] px-[18px] border border-gray-200 rounded-xl bg-white',
              task.done && 'border-mint-stroke bg-mint',
            )}
          >
            <div className="flex-row items-center gap-2">
              <p className="font-bold text-[16px] leading-[19px] text-deep-green">{task.title}</p>
              {task.done && (
                <div className="h-6 justify-center px-[11px] rounded-full bg-done-badge">
                  <p className="font-bold text-[12px] text-deep-green">완료</p>
                </div>
              )}
            </div>
            <p className="font-normal text-[14px] leading-[17px] text-slate">{task.detail}</p>
          </div>
        ))}
      </div>

      <p className="mt-8 font-bold text-[24px] leading-[28px] text-deep-green">인계를 종료할까요?</p>
      <p className="mt-[9px] font-normal text-[15px] leading-[17px] text-slate">
        남은 업무와 완료 기록을 확인해 주세요.{'\n'}종료 후 담당자는 업무 정보를 볼 수 없어요.
      </p>
    </Screen>
  );
}
