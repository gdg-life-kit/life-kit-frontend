import { useNavigate } from 'react-router';

import { Button } from '@/components/Button';
import { BackButton } from '@/components/Header';
import { InfoCard } from '@/components/InfoCard';
import { Screen } from '@/components/Screen';
import { text } from '@/constants/text';
import { cn } from '@/lib/cn';

// ponytail: 임시값, 연결 요청 API 생기면 교체. null이면 대기 화면이 보입니다.
const request: { from: string; to: string } | null = { from: '민지', to: '수진' };
const owner = '민지';

// 피그마: 01-2 · 대기화면 / 01-3 · 연결 요청 수락화면
export default function ProxyConnectScreen() {
  const navigate = useNavigate();

  if (!request) {
    return (
      <Screen decor>
        <BackButton />
        <p className={cn(text.pageTitle, 'mt-7')}>연결된 사람이 없어요</p>
        <p className={cn(text.pageSubtitle, 'mt-[7px]')}>대리인 계정이 만들어졌어요.</p>
        <InfoCard title="연결 요청 대기">
          <p className="font-normal text-[14px] leading-[17px] text-gray-500">
            {owner}가 대리인으로 지정하면{'\n'}이곳에 연결 요청이 도착해요.
          </p>
        </InfoCard>
      </Screen>
    );
  }

  return (
    // TODO: 연결 수락 API 연동
    <Screen decor footer={<Button title="연결 수락" onClick={() => navigate('/proxy-targets')} />}>
      <BackButton />
      <p className={cn(text.pageTitle, 'mt-7')}>{request.from}님의 연결 요청</p>
      <p className={cn(text.pageSubtitle, 'mt-[7px]')}>
        {request.from}님이 {request.to}님을 비상 대리인으로 지정했어요.
      </p>
      <InfoCard title="연결하면 할 수 있는 일">
        <p className="font-normal text-[15px] leading-[18px] text-mute-green">
          비상시 {request.from}가 허용한 업무를 요청하고{'\n'}진행 상황을 확인할 수 있어요.
        </p>
      </InfoCard>
    </Screen>
  );
}
