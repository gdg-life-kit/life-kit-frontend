import { createBrowserRouter, Navigate, Outlet } from 'react-router';

import { TabBar } from '@/components/TabBar';
import EmergencyTransfer from '@/pages/emergency-transfer';
import AccessLogs from '@/pages/access-logs';
import Account from '@/pages/account';
import HandoverDone from '@/pages/handover-done';
import KakaoCallback from '@/pages/kakao-callback';
import KakaoLink from '@/pages/kakao-link';
import Home from '@/pages/home';
import LifeInfo from '@/pages/life-info';
import Login from '@/pages/login';
import MyPage from '@/pages/mypage';
import PasswordReset from '@/pages/password-reset';
import Notifications from '@/pages/notifications';
import ProxyConnect from '@/pages/proxy-connect';
import ProxyDesignate from '@/pages/proxy-designate';
import ProxyRequest from '@/pages/proxy-request';
import ProxyTargets from '@/pages/proxy-targets';
import ProxyVerify from '@/pages/proxy-verify';
import SetupComplete from '@/pages/setup-complete';
import ShareSettings from '@/pages/share-settings';
import Signup from '@/pages/signup';
import Start from '@/pages/start';
import Status from '@/pages/status';
import TaskAssignee from '@/pages/task-assignee';
import TaskExpired from '@/pages/task-expired';
import TaskInfo from '@/pages/task-info';
import TaskRejected from '@/pages/task-rejected';
import TaskRequest from '@/pages/task-request';
import TaskShare from '@/pages/task-share';
import Transfer from '@/pages/transfer';
import Welcome from '@/pages/welcome';

// 웹앱: PC에서도 모바일 디자인 그대로 보이도록 가운데 휴대폰 폭으로 둡니다.
function AppLayout() {
  return (
    <div className="mx-auto h-dvh w-full max-w-[430px] overflow-hidden bg-cream">
      <Outlet />
    </div>
  );
}

// 하단 탭 바가 있는 화면
function TabsLayout() {
  return (
    <>
      <Outlet />
      <TabBar />
    </>
  );
}

export const router = createBrowserRouter([
  {
    element: <AppLayout />,
    children: [
      { path: '/', element: <Welcome /> },
      { path: '/start', element: <Start /> },
      { path: '/login', element: <Login /> },
      { path: '/signup', element: <Signup /> },
      { path: '/password-reset', element: <PasswordReset /> },
      // 카카오 동의 후 돌아오는 주소 (백엔드 명세 v0.4 제안)
      { path: '/auth/kakao/callback', element: <KakaoCallback /> },
      { path: '/kakao-link', element: <KakaoLink /> },

      // 일반 회원
      { path: '/life-info', element: <LifeInfo /> },
      { path: '/task-assignee', element: <TaskAssignee /> },
      { path: '/share-settings', element: <ShareSettings /> },
      { path: '/emergency-transfer', element: <EmergencyTransfer /> },
      { path: '/task-share', element: <TaskShare /> },
      { path: '/setup-complete', element: <SetupComplete /> },
      { path: '/proxy-designate', element: <ProxyDesignate /> },
      { path: '/handover-done', element: <HandoverDone /> },
      { path: '/account', element: <Account /> },

      // 대리인
      { path: '/proxy-verify', element: <ProxyVerify /> },
      { path: '/proxy-connect', element: <ProxyConnect /> },
      { path: '/proxy-targets', element: <ProxyTargets /> },
      { path: '/proxy-request', element: <ProxyRequest /> },

      // 담당자 (문자 링크: /guest/request#token=…, 백엔드 명세 v0.4 주소)
      { path: '/guest/request', element: <TaskRequest /> },
      { path: '/guest/request/work', element: <TaskInfo /> },
      { path: '/guest/request/rejected', element: <TaskRejected /> },
      { path: '/guest/request/expired', element: <TaskExpired /> },

      {
        element: <TabsLayout />,
        children: [
          { path: '/home', element: <Home /> },
          { path: '/status', element: <Status /> },
          { path: '/transfer', element: <Transfer /> },
          { path: '/mypage', element: <MyPage /> },
          // 알림은 탭 바를 보여주되 탭 버튼은 두지 않습니다 (홈 종 아이콘으로 진입)
          { path: '/notifications', element: <Notifications /> },
          { path: '/access-logs', element: <AccessLogs /> },
        ],
      },
      { path: '*', element: <Navigate to="/" replace /> },
    ],
  },
]);
