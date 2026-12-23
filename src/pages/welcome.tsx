import { useNavigate } from 'react-router';

import { Button } from '@/components/Button';
import { LogoHero } from '@/components/Header';
import { Screen } from '@/components/Screen';

// 피그마: 00 · 계정 시작 (시작하기)
export default function WelcomeScreen() {
  const navigate = useNavigate();

  return (
    <Screen
      decor="top"
      // 피그마 205:470: 로고가 화면 세로 가운데
      contentClassName="grow justify-center"
      footer={<Button title="시작하기" bold onClick={() => navigate('/start')} />}
    >
      <LogoHero>
        <span className="text-yellow">비상상황</span>에도, <span className="text-deep-green">내 일상</span>은 계속될
        수 있도록
      </LogoHero>
    </Screen>
  );
}
