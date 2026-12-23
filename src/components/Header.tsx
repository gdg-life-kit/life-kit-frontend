import type { ReactNode } from 'react';
import { useNavigate } from 'react-router';

// 계정 시작·로그인 화면 상단: 세로 로고 + 한 줄 소개
export function LogoHero({ children }: { children: ReactNode }) {
  return (
    <div className="items-center gap-1">
      {/* 내보낸 PNG가 3배율이라 픽셀 크기 / 3 = 화면 크기입니다. */}
      <img src="/images/logo.png" alt="LiFE KiT" className="w-[171px] h-[119.667px]" />
      <p className="font-medium text-[14px] leading-[17px] text-gray-500">{children}</p>
    </div>
  );
}

// 로그인 후 화면(홈, 마이페이지) 상단: 가로 로고 + 알림
export function AppHeader() {
  const navigate = useNavigate();

  return (
    <div className="mt-[5px] flex-row items-center justify-between">
      <img src="/images/logo-horizontal.png" alt="LiFE KiT" className="w-[143.333px] h-[30px]" />
      <button type="button" aria-label="알림" onClick={() => navigate('/notifications')}>
        <img src="/icons/bell.png" alt="" className="size-7" />
      </button>
    </div>
  );
}

// 하위 화면 상단의 뒤로 가기 버튼
export function BackButton() {
  const navigate = useNavigate();

  return (
    <button type="button" aria-label="뒤로 가기" onClick={() => navigate(-1)} className="self-start">
      <img src="/icons/back.png" alt="" className="size-8" />
    </button>
  );
}
