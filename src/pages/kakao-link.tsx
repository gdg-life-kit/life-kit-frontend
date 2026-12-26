import { useMutation } from '@tanstack/react-query';
import { useState } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router';

import { errorCode, retryAfter } from '@/api/client';
import { auth } from '@/api/lifekit';
import { Button } from '@/components/Button';
import { BackButton } from '@/components/Header';
import { PhoneVerifyFields, usePhoneVerify } from '@/components/PhoneVerify';
import { Screen } from '@/components/Screen';
import { SquareCheckBox } from '@/components/SquareCheckBox';
import { TextField } from '@/components/TextField';
import { text } from '@/constants/text';
import { cn } from '@/lib/cn';
import { useCooldown, waitText } from '@/lib/use-cooldown';
import { tokenStorage } from '@/lib/token-storage';

const CONSENT = '카카오 계정을 이 계정에 연결하는 데 동의해요.';

// 카카오 첫 로그인(AUTH-09 → 202) → 회원가입 화면 → "기존 계정에 연결하기"
// AUTH-01(KAKAO_LINK) → AUTH-02 → POST /auth/kakao/link. 카카오 증표는 10분, 휴대폰 증표는 5분 유효합니다.
// ponytail: 디자인이 없어 회원가입 화면 입력칸을 그대로 씁니다.
export default function KakaoLinkScreen() {
  const navigate = useNavigate();
  const signupToken: string | undefined = useLocation().state?.signupToken;
  const verify = usePhoneVerify('KAKAO_LINK');
  const [password, setPassword] = useState('');
  const [agreed, setAgreed] = useState(false);

  const cooldown = useCooldown();
  const link = useMutation({
    mutationFn: async () =>
      auth.kakaoLink({ signupToken: signupToken!, proofToken: await verify.proof(), password, consent: true }),
    meta: { cooldown: true },
    onError: (e) => {
      if (retryAfter(e)) cooldown.start(retryAfter(e));
      // 카카오 증표가 만료되면 카카오 인증부터 다시 합니다. (서버 메시지는 전역 알림창이 띄웁니다)
      if (errorCode(e) === 'KAKAO_SIGNUP_EXPIRED') navigate('/signup', { replace: true });
    },
    onSuccess: (session) => {
      tokenStorage.save(session.accessToken);
      alert('카카오 계정을 연결했어요. 이제 카카오로도 로그인할 수 있어요.');
      navigate('/home', { replace: true });
    },
  });

  // 새로고침 등으로 카카오 증표가 없으면 처음부터 다시 합니다.
  if (!signupToken) return <Navigate to="/signup" replace />;

  const missing = [
    [!verify.send.isSuccess, '가입한 휴대폰 번호를 넣고 인증요청을 눌러주세요.'],
    [verify.code.length !== 6, '인증번호 6자리를 입력해주세요.'],
    [!password, '기존 비밀번호를 입력해주세요.'],
    [!agreed, '연결에 동의해주세요.'],
  ].find(([miss]) => miss)?.[1];

  return (
    <Screen
      decor
      footer={
        <>
          {missing && <p className="mb-2 font-medium text-[12px] text-slate text-center">{missing}</p>}
          {cooldown.left > 0 && <p className="mb-2 font-medium text-[12px] text-reject-text text-center">{waitText(cooldown.left)}</p>}
          <Button title="카카오 계정 연결" disabled={!!missing || link.isPending || cooldown.left > 0} onClick={() => link.mutate()} />
        </>
      }
    >
      <BackButton />
      <p className={cn(text.pageTitle, 'mt-7')}>기존 계정에 연결</p>
      <p className={cn(text.pageSubtitle, 'mt-2')}>
        일반 회원으로 가입한 계정이 있으면 카카오를 연결해요. 기존 정보는 그대로 남아요.
      </p>

      <div className="mt-6 gap-5">
        <PhoneVerifyFields verify={verify} />
        <TextField
          label="기존 비밀번호"
          placeholder="지금 쓰는 비밀번호"
          type="password"
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>

      <div className="mt-8 flex-row items-center gap-3">
        <SquareCheckBox label={CONSENT} checked={agreed} onClick={() => setAgreed(!agreed)} />
        <p className="flex-1 font-medium text-[14px] leading-[20px] text-ink">{CONSENT}</p>
      </div>
    </Screen>
  );
}
