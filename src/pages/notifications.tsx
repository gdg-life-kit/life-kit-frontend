import { useNavigate } from 'react-router';

import { Button } from '@/components/Button';
import { BackButton } from '@/components/Header';
import { NoticeCard } from '@/components/NoticeCard';
import { Screen } from '@/components/Screen';
import { text } from '@/constants/text';
import { cn } from '@/lib/cn';

// TODO: 알림 API 연동 전 임시 데이터
const requester = '이환이';

// 피그마: 알림버튼 눌렀을 때 (홈 종 아이콘, 탭 바는 그대로) + 08 민지 앱 알림 카드
export default function NotificationsScreen() {
  const navigate = useNavigate();

  return (
    <Screen decor>
      <BackButton />
      <p className={cn(text.pageTitle, 'mt-7')}>알림</p>
      <p className="mt-[5px] font-normal text-[16px] leading-[19px] text-gray-500">확인이 필요한 요청을 알려드릴게요</p>

      <div className="mt-6 px-4 pt-4 pb-[17px] border border-sage rounded-xl bg-white">
        <div className="flex-row items-center gap-3">
          <div className="size-9 items-center justify-center rounded-lg bg-home-bg">
            <img src="/icons/people-add.png" alt="" className="size-6" />
          </div>
          <p className="font-semibold text-[16px] leading-[19px] tracking-[0.8px] text-ink">새로운 대리인 지정 요청</p>
        </div>
        <p className="mt-2 font-semibold text-[12px] leading-[14px] tracking-[0.6px] text-ink">
          <span className="font-bold">{requester}</span>님이 회원님을 비상상황 대리인으로 지정하고자 합니다
        </p>
        <Button
          title="요청 확인하기"
          size="md"
          className="h-10 mt-[29px] mx-[21px] rounded-[9.5px]"
          onClick={() => navigate('/proxy-request')}
        />
      </div>

      <div className="mt-3 gap-2">
        <NoticeCard
          icon="/icons/clock.png"
          title="정보 공유 기간이 7일 남았어요"
          body="기간이 지나면 담당자는 정보를 볼 수 없어요. 비상 설정에서 공유 기한을 확인해 주세요"
          onClick={() => navigate('/share-settings')}
        />
        <NoticeCard
          icon="/icons/x-red.png"
          iconSize={12}
          iconClassName="bg-reject-bg"
          title="령서님이 집 관리 요청을 거절했어요"
          body="인계 현황에서 집 관리 업무의 응답을 확인해요"
          onClick={() => navigate('/status')}
        />
      </div>
    </Screen>
  );
}
