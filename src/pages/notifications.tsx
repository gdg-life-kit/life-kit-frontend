import { useMutation, useQuery } from '@tanstack/react-query';
import { useNavigate } from 'react-router';

import { notifications, type AppNotification } from '@/api/lifekit';
import { Button } from '@/components/Button';
import { BackButton } from '@/components/Header';
import { NoticeCard } from '@/components/NoticeCard';
import { Screen } from '@/components/Screen';
import { text } from '@/constants/text';
import { cn } from '@/lib/cn';

// 알림 종류별 아이콘과 이동할 화면 (NOTI-01 화면 처리)
const target = (n: AppNotification) => {
  if (n.type === 'TASK_REJECTED' || n.type === 'DELIVERY_FAILED') return `/status?id=${n.handoverId ?? ''}`;
  if (n.type === 'EXPIRING_SOON') return '/share-settings';
  // 받은 요청만 수락 화면으로. 내가 보낸 요청의 수락·거절 결과는 비상 인계 설정에서 대리인 상태를 봅니다.
  if (n.type === 'DELEGATION_INVITED') return `/proxy-request?id=${n.delegationId ?? ''}`;
  return '/emergency-transfer';
};
const ICON: Record<AppNotification['type'], { icon: string; iconSize?: number; iconClassName?: string }> = {
  DELEGATION_INVITED: { icon: '/icons/people-add.png' },
  DELEGATION_ACCEPTED: { icon: '/icons/people-add.png' },
  DELEGATION_REJECTED: { icon: '/icons/x-red.png', iconSize: 12, iconClassName: 'bg-reject-bg' },
  TASK_REJECTED: { icon: '/icons/x-red.png', iconSize: 12, iconClassName: 'bg-reject-bg' },
  DELIVERY_FAILED: { icon: '/icons/x-red.png', iconSize: 12, iconClassName: 'bg-reject-bg' },
  EXPIRING_SOON: { icon: '/icons/clock.png' },
};

// 피그마: 알림버튼 눌렀을 때 (홈 종 아이콘, 탭 바는 그대로) + 08 민지 앱 알림 카드
export default function NotificationsScreen() {
  const navigate = useNavigate();
  const items = useQuery({ queryKey: ['notifications'], queryFn: notifications.list }).data?.items;
  // NOTI-02는 읽음만 바꿉니다. 수락·거절은 이동한 화면에서 합니다.
  const read = useMutation({ mutationFn: notifications.markRead, meta: { silent: true } });

  const open = (n: AppNotification) => {
    if (!n.read) read.mutate(n.notificationId);
    navigate(target(n));
  };

  const invites = items?.filter((n) => n.type === 'DELEGATION_INVITED') ?? [];
  const others = items?.filter((n) => n.type !== 'DELEGATION_INVITED') ?? [];

  return (
    <Screen>
      <BackButton />
      <p className={cn(text.pageTitle, 'mt-7')}>알림</p>
      <p className="mt-[5px] font-normal text-[16px] leading-[19px] text-gray-500">확인이 필요한 요청을 알려드릴게요</p>
      {items?.length === 0 && <p className="mt-6 font-medium text-[14px] text-gray-400">새 알림이 없어요.</p>}

      {invites.map((n) => (
        <div key={n.notificationId} className="mt-6 px-4 pt-4 pb-[17px] border border-sage rounded-xl bg-white">
          <div className="flex-row items-center gap-3">
            <div className="size-9 items-center justify-center rounded-lg bg-home-bg">
              <img src="/icons/people-add.png" alt="" className="size-6" />
            </div>
            <p className="font-semibold text-[16px] leading-[19px] tracking-[0.8px] text-ink">{n.title}</p>
          </div>
          {/* 피그마: 요청한 사람 이름만 굵게 (이환이님이 …) */}
          <p className="mt-2 font-normal text-[12px] leading-[14px] tracking-[0.6px] text-ink">
            {n.message.split(/(?=님)/).map((part, i) => (i === 0 && n.message.includes('님') ? <b key={i}>{part}</b> : part))}
          </p>
          <Button
            title="요청 확인하기"
            size="md"
            className="h-10 mt-[29px] mx-[21px] rounded-[9.5px]"
            onClick={() => open(n)}
          />
        </div>
      ))}

      <div className="mt-3 gap-2">
        {others.map((n) => (
          <NoticeCard key={n.notificationId} {...ICON[n.type]} title={n.title} body={n.message} onClick={() => open(n)} />
        ))}
      </div>
    </Screen>
  );
}
