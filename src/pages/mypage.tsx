import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router';

import { auth, notifications, type NotificationSettings } from '@/api/lifekit';
import { AppHeader } from '@/components/Header';
import { MenuCard } from '@/components/MenuCard';
import { Screen } from '@/components/Screen';
import { Switch } from '@/components/Switch';
import { text } from '@/constants/text';
import { cn } from '@/lib/cn';
import { tokenStorage } from '@/lib/token-storage';

// 피그마: 04. 마이 페이지
// 디자인이 아직 없는 메뉴는 onClick 없이 둡니다.
export default function MyPageScreen() {
  const navigate = useNavigate();
  const settings = useQuery({
    queryKey: ['notification-settings'],
    queryFn: notifications.settings,
    staleTime: 0,
  });
  // PUT은 두 값을 함께 교체한다. 저장과 재조회가 끝날 때까지 두 스위치를 잠근다.
  const save = useMutation({ mutationFn: notifications.saveSettings });
  function settingSwitch(key: keyof NotificationSettings, label: string) {
    const current = settings.data;
    if (settings.isError) {
      return (
        <button type="button" onClick={() => settings.refetch()} disabled={settings.isFetching}
          className="text-[12px] text-deep-green" aria-label={label + ' 다시 조회'}>
          다시 조회
        </button>
      );
    }
    if (!current) return <span role="status" className="text-[12px]">불러오는 중…</span>;
    return (
      <Switch
        label={label}
        value={current[key]}
        disabled={save.isPending || settings.isFetching}
        onChange={(value) => save.mutate({ ...current, [key]: value })}
      />
    );
  }
  const queryClient = useQueryClient();

  // AUTH-06: 서버 응답과 상관없이 이 기기의 토큰과 캐시는 지웁니다.
  const logout = useMutation({
    mutationFn: auth.logout,
    meta: { silent: true },
    onSettled: () => {
      tokenStorage.clear();
      queryClient.clear();
      navigate('/', { replace: true });
    },
  });

  return (
    <Screen>
      <AppHeader />
      <p className={cn(text.pageTitle, 'mt-5 mb-2')}>마이페이지</p>

      <SectionTitle title="생활 정보 관리" />
      <MenuCard
        items={[
          {
            icon: '/icons/pet.png',
            title: '반려동물 정보',
            description: '이름, 종류, 사료 위치, 질병 및 복용 약',
            onClick: () => navigate('/life-info'),
          },
          {
            icon: '/icons/house.png',
            title: '주거 관리 정보',
            description: '출입 방법, 쓰레기 배출, 공과금 확인',
            onClick: () => navigate('/life-info?type=home'),
          },
          {
            icon: '/icons/payment.png',
            title: '계약•납부 일정',
            description: '월세, 관리비, 공과금 납부일 관리',
            onClick: () => navigate('/life-info?type=contract'),
          },
        ]}
      />

      <SectionTitle title="계정 및 연결 관리" />
      <MenuCard
        items={[
          {
            icon: '/icons/user-profile.png',
            title: '내 정보 관리',
            description: '이름, 휴대폰 번호, 비밀번호 변경',
            onClick: () => navigate('/account'),
          },
          {
            icon: '/icons/siren.png',
            title: '비상 대리인 관리',
            description: '대리인 확인 및 연결 상태 관리',
            onClick: () => navigate('/proxy-designate'),
          },
          {
            icon: '/icons/assignee.png',
            title: '업무 및 담당자 관리',
            description: '등록된 업무와 담당자 정보 수정',
            onClick: () => navigate('/task-assignee'),
          },
        ]}
      />

      <SectionTitle title="서비스 설정" />
      <MenuCard
        items={[
          {
            icon: '/icons/schedule.png',
            title: '정보 공유 기간 관리',
            // 피그마 문구 그대로 (반려동물 정보 설명이 복사된 것으로 보여 디자이너 확인 필요)
            description: '이름, 종류, 사료 위치, 질병 및 복용 약',
            onClick: () => navigate('/share-settings'),
          },
          {
            icon: '/icons/alarm.png',
            title: '비상 인계 알림',
            description: '업무 거절 및 문자 발송 실패',
            right: settingSwitch('handoverEnabled', '비상 인계 알림'),
          },
          {
            icon: '/icons/alarm.png',
            title: '공유 기한 알림',
            description: '공유 기한 만료 예정',
            right: settingSwitch('expiryEnabled', '공유 기한 알림'),
          },
          {
            icon: '/icons/security.png',
            title: '개인 정보 및 보안',
            description: '정보 열람 기록 및 권한 관련 안내',
            onClick: () => navigate('/access-logs'),
          },
        ]}
      />

      <SectionTitle title="기타" />
      <div className="gap-2">
        <ActionRow icon="/icons/terms.png" title="이용약관 및 개인정보 처리방침" />
        <ActionRow icon="/icons/logout.png" title="로그아웃" onClick={() => logout.mutate()} />
        <ActionRow icon="/icons/person-delete.png" title="회원 탈퇴" danger onClick={() => navigate('/account?mode=withdraw')} />
      </div>
    </Screen>
  );
}

function SectionTitle({ title }: { title: string }) {
  return <p className="mt-[10px] mb-[9px] leading-[24px] font-semibold text-[16px] text-deep-green">{title}</p>;
}

type ActionRowProps = {
  icon: string;
  title: string;
  danger?: boolean;
  onClick?: () => void;
};

function ActionRow({ icon, title, danger, onClick }: ActionRowProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'h-10 flex-row items-center gap-3 px-[13px] border border-sand rounded-xl bg-white',
        danger && 'border-danger bg-danger-bg',
      )}
    >
      <img src={icon} alt="" className="size-6" />
      <span className={cn('font-semibold text-[12px] text-black', danger && 'text-danger')}>{title}</span>
    </button>
  );
}
