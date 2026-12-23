import { useNavigate } from 'react-router';

import { Button } from '@/components/Button';
import { NoticeCard } from '@/components/NoticeCard';
import { Screen } from '@/components/Screen';
import { text } from '@/constants/text';
import { cn } from '@/lib/cn';

// 피그마: 07-1 · 인계 종료 완료
export default function HandoverDoneScreen() {
  const navigate = useNavigate();

  return (
    <Screen decor footer={<Button title="홈으로" onClick={() => navigate('/home', { replace: true })} />}>
      <img src="/icons/check-lg.png" alt="" className="size-15 mt-[22px]" />
      <p className={cn(text.pageTitle, 'mt-[22px]')}>인계가 끝났어요</p>
      <p className={cn(text.pageSubtitle, 'mt-2')}>업무 처리 내역과 열람 기록을 보관했어요.</p>

      <div className="mt-[25px] gap-[13px]">
        <NoticeCard
          icon="/icons/key.png"
          iconSize={20}
          title="이번 인계 권한 종료"
          body="대리 실행 권한 · 담당자 정보 열람 권한"
        />
        <NoticeCard icon="/icons/reload.png" title="공유 기한 초기화" body="다음 인계 전에 기한을 다시 설정해 주세요." />
      </div>
    </Screen>
  );
}
