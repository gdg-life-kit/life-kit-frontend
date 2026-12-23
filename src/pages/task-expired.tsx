import { useQueryClient } from '@tanstack/react-query';
import { useEffect } from 'react';

import { setGuestToken } from '@/api/lifekit';
import { Screen } from '@/components/Screen';
import { text } from '@/constants/text';
import { cn } from '@/lib/cn';

// 피그마: 06-1 · 문자 링크 열람 종료 (공유 기한이 지나거나 인계가 끝난 링크)
export default function TaskExpiredScreen() {
  const queryClient = useQueryClient();

  // 410: 화면과 캐시에 남은 업무 정보와 링크 토큰을 지웁니다 (명세 LINK-01~04).
  useEffect(() => {
    queryClient.removeQueries({ queryKey: ['guest-request'] });
    queryClient.removeQueries({ queryKey: ['guest-work'] });
    setGuestToken('');
  }, [queryClient]);

  return (
    <Screen decor contentClassName="items-center">
      <img src="/images/lock-circle.png" alt="" className="size-35 mt-[169px]" />
      <p className={cn(text.pageTitle, 'mt-5 text-center')}>업무 정보를 볼 수 없어요</p>
      <p className={cn(text.pageSubtitle, 'mt-2 text-center')}>공유 기한이 지났거나 인계가 끝났어요.</p>
    </Screen>
  );
}
