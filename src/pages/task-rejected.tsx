import { Screen } from '@/components/Screen';
import { text } from '@/constants/text';
import { cn } from '@/lib/cn';

import { useGuestRequest } from './guest';

// 피그마: 05-1 · 업무 요청 거절 완료
export default function TaskRejectedScreen() {
  const request = useGuestRequest().data;
  const owner = request?.ownerName ?? '';
  const task = request?.title ?? '';

  return (
    <Screen decor>
      <div className="size-15 mt-[22px] items-center justify-center rounded-full bg-reject-deep">
        <img src="/icons/x-white.png" alt="" className="size-6" />
      </div>
      <p className={cn(text.pageTitle, 'mt-[22px]')}>요청을 거절했어요</p>
      <p className={cn(text.pageSubtitle, 'mt-2')}>{owner}님 앱에 거절 알림을 보냈어요.</p>

      <div className="h-20 mt-7 flex-row items-center gap-2 px-5 rounded-xl bg-reject-bg">
        <div className="size-8 items-center justify-center rounded-full bg-white">
          <img src="/icons/x-red.png" alt="" className="size-[13px]" />
        </div>
        <div className="gap-1">
          <p className="font-bold text-[16px] leading-[19px] text-reject-text">{task} 요청</p>
          <p className="font-normal text-[12px] leading-[14px] text-slate">응답 상태   거절</p>
        </div>
      </div>
      <p className="mt-2 font-normal text-[12px] text-slate">이 페이지를 닫아도 돼요.</p>
    </Screen>
  );
}
