import { useNavigate } from 'react-router';

import { Button } from '@/components/Button';
import { BackButton, LogoHero } from '@/components/Header';
import { Screen } from '@/components/Screen';
import { TextField } from '@/components/TextField';

// 피그마: 02 · 대리인 연결 (내용은 로그인 화면)
export default function LoginScreen() {
  const navigate = useNavigate();

  return (
    // TODO: 로그인 API 연동 후 토큰 저장과 함께 연결
    <Screen footer={<Button title="로그인" bold onClick={() => navigate('/home', { replace: true })} />}>
      <BackButton />
      <div className="mt-[19px]">
        <LogoHero>다시 만나서 반가워요!</LogoHero>
      </div>

      <p className="mt-[51px] font-bold text-[24px] leading-[29px] text-title">로그인</p>
      <div className="mt-6 gap-3">
        <TextField
          label="휴대폰 번호"
          labelClassName="font-semibold text-ink"
          placeholder="010-1004-8282"
          type="tel"
          autoComplete="tel"
        />
        <TextField
          label="비밀번호"
          labelClassName="font-semibold text-ink"
          placeholder="비밀번호 입력"
          type="password"
          autoComplete="current-password"
        />
      </div>
      {/* TODO: 비밀번호 찾기 화면이 디자인에 나오면 연결 */}
      <p className="mt-2 self-end font-medium text-[12px] text-deep-green underline">비밀번호 찾기</p>
    </Screen>
  );
}
