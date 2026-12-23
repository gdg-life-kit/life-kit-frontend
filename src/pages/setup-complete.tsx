import { useQuery } from '@tanstack/react-query';
import { Fragment } from 'react';
import { useNavigate } from 'react-router';

import { auth, tasks } from '@/api/lifekit';
import { Button } from '@/components/Button';
import { Screen } from '@/components/Screen';
import { text } from '@/constants/text';
import { cn } from '@/lib/cn';

// 피그마: 02-2 · 설정완료 화면
export default function SetupCompleteScreen() {
  const navigate = useNavigate();
  const home = useQuery({ queryKey: ['home'], queryFn: auth.home }).data;
  const taskCount = useQuery({ queryKey: ['tasks'], queryFn: tasks.list }).data?.items.length ?? 0;
  const summary = [
    { label: '비상 대리인', value: home?.delegateConnected ? '연결 완료' : '연결 전' },
    { label: '등록된 업무', value: `${taskCount}개` },
    { label: '공유 정보', value: '설정 완료' },
  ];

  return (
    <Screen decor footer={<Button title="홈으로 이동" onClick={() => navigate('/home', { replace: true })} />}>
      <img src="/icons/done-check.png" alt="" className="size-15 mt-[89px] self-center" />
      <p className={cn(text.pageTitle, 'mt-[15px] text-center')}>설정이 완료됐어요!</p>
      <p className="mt-[13px] font-normal text-[16px] leading-[19px] text-mute-green text-center">
        비상상황에 대비한 LIFE KIT 준비가 끝났어요.
      </p>

      <div className="mt-8 px-[6px] pt-[33px] pb-[25px] border border-gray-200 rounded-xl bg-white">
        {summary.map((item, index) => (
          <Fragment key={item.label}>
            {index > 0 && <div className="h-px my-[23.5px] bg-gray-200" />}
            <div className="flex-row justify-between px-[19px]">
              <p className="font-bold text-[16px] leading-[19px] text-ink">{item.label}</p>
              <p className="font-semibold text-[16px] leading-[19px] text-deep-green">{item.value}</p>
            </div>
          </Fragment>
        ))}
      </div>
    </Screen>
  );
}
