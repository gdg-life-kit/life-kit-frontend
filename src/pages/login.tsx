import { useMutation } from '@tanstack/react-query';
import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router';

import { auth } from '@/api/lifekit';
import { Button } from '@/components/Button';
import { BackButton, LogoHero } from '@/components/Header';
import { digits, formatPhone } from '@/components/PhoneVerify';
import { Screen } from '@/components/Screen';
import { TextField } from '@/components/TextField';
import { tokenStorage } from '@/lib/token-storage';

// 피그마: 02 · 대리인 연결 (내용은 로그인 화면)
export default function LoginScreen() {
  const navigate = useNavigate();
  // 회원가입 직후에는 가입한 번호가 채워져 있습니다.
  const [phone, setPhone] = useState<string>(useLocation().state?.phone ?? '');
  const [password, setPassword] = useState('');

  // AUTH-04 → 회원 토큰 저장 후 홈
  const login = useMutation({
    mutationFn: () => auth.login({ phone: digits(phone), password }),
    onSuccess: ({ accessToken }) => {
      tokenStorage.save(accessToken);
      navigate('/home', { replace: true });
    },
  });

  return (
    <Screen
      footer={
        <Button
          title="로그인"
          bold
          disabled={digits(phone).length !== 11 || !password || login.isPending}
          onClick={() => login.mutate()}
        />
      }
    >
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
          value={phone}
          onChange={(e) => setPhone(formatPhone(e.target.value))}
        />
        <TextField
          label="비밀번호"
          labelClassName="font-semibold text-ink"
          placeholder="비밀번호 입력"
          type="password"
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>
      <button
        type="button"
        onClick={() => navigate('/password-reset')}
        className="mt-2 self-end font-medium text-[12px] text-deep-green underline"
      >
        비밀번호 찾기
      </button>
    </Screen>
  );
}
