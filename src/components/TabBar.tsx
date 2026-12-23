import { NavLink } from 'react-router';

import { cn } from '@/lib/cn';

import { smartAnimate } from './smartAnimate';

const TABS = [
  { to: '/home', label: '홈', icon: '/icons/tab-home.png' },
  { to: '/status', label: '현황', icon: '/icons/tab-status.png' },
  { to: '/transfer', label: '인계', icon: '/icons/tab-transfer.png' },
  { to: '/mypage', label: '마이페이지', icon: '/icons/tab-mypage.png' },
];

// 피그마 Component 프레임의 Navigation_Bar (홈 / 현황 / 인계 / 마이페이지). on/off 색은 스마트 애니메이트로 바뀝니다.
export function TabBar() {
  return (
    <nav className="h-15 flex-row pt-[6px] border-t border-gray-200 bg-white">
      {TABS.map((tab) => (
        <NavLink
          key={tab.to}
          to={tab.to}
          className={({ isActive }) => cn('flex-1 items-center text-ink', smartAnimate, isActive && 'text-deep-green')}
        >
          {/* 아이콘 PNG를 글자색으로 칠하려고 마스크로 씁니다. */}
          <span className="size-6 bg-current mask-contain mask-center mask-no-repeat" style={{ maskImage: `url(${tab.icon})` }} />
          <span className="mt-[3px] font-medium text-[12px] leading-4">{tab.label}</span>
        </NavLink>
      ))}
    </nav>
  );
}
