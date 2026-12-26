import { useMutation } from '@tanstack/react-query';
import { useState } from 'react';
import { useNavigate } from 'react-router';

import { retryAfter } from '@/api/client';
import { account } from '@/api/lifekit';
import { Button } from '@/components/Button';
import { BackButton } from '@/components/Header';
import { PhoneVerifyFields, usePhoneVerify } from '@/components/PhoneVerify';
import { Screen } from '@/components/Screen';
import { TextField } from '@/components/TextField';
import { text } from '@/constants/text';
import { cn } from '@/lib/cn';
import { useCooldown, waitText } from '@/lib/use-cooldown';

// 로그인 → 비밀번호 찾기. AUTH-01(PASSWORD_RESET) → AUTH-02 → 비밀번호 재설정
// 서버는 가입 여부를 숨기려고 미가입 번호에도 인증요청을 성공으로 답합니다.
// ponytail: 디자인이 없어 회원가입 화면 입력칸을 그대로 씁니다.
export default function PasswordResetScreen() {
  const navigate = useNavigate();
  const verify = usePhoneVerify('PASSWORD_RESET');
  const [password, setPassword] = useState('');
  const [passwordAgain, setPasswordAgain] = useState('');

  const cooldown = useCooldown();
  const reset = useMutation({
    mutationFn: async () => account.resetPassword({ proofToken: await verify.proof(), newPassword: password }),
    // 429는 전역 알림창이 띄우지 않아서 여기서 남은 시간을 보여줍니다.
    meta: { cooldown: true },
    onError: (e) => retryAfter(e) && cooldown.start(retryAfter(e)),
    onSuccess: () => {
      alert('비밀번호를 바꿨어요. 새 비밀번호로 로그인해 주세요.');
      navigate('/login', { replace: true, state: { phone: verify.phone } });
    },
  });

  const missing = [
    [!verify.send.isSuccess, '휴대폰 번호 11자리를 넣고 인증요청을 눌러주세요.'],
    [verify.code.length !== 6, '인증번호 6자리를 입력해주세요.'],
    [password.length < 10, '새 비밀번호는 10자 이상이에요.'],
    [password !== passwordAgain, '새 비밀번호가 서로 달라요.'],
  ].find(([miss]) => miss)?.[1];

  return (
    <Screen
      decor
      footer={
        <>
          {missing && <p className="mb-2 font-medium text-[12px] text-slate text-center">{missing}</p>}
          {cooldown.left > 0 && <p className="mb-2 font-medium text-[12px] text-reject-text text-center">{waitText(cooldown.left)}</p>}
          <Button title="비밀번호 재설정" disabled={!!missing || reset.isPending || cooldown.left > 0} onClick={() => reset.mutate()} />
        </>
      }
    >
      <BackButton />
      <p className={cn(text.pageTitle, 'mt-7')}>비밀번호 찾기</p>
      <p className={cn(text.pageSubtitle, 'mt-2')}>가입한 휴대폰 번호로 인증하고 새 비밀번호를 정해요.</p>

      <div className="mt-6 gap-5">
        <PhoneVerifyFields verify={verify} />
        <TextField
          label="새 비밀번호"
          placeholder="10자 이상 입력해주세요."
          type="password"
          autoComplete="new-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <TextField
          label="새 비밀번호 재입력"
          placeholder="비밀번호를 입력해주세요."
          type="password"
          autoComplete="new-password"
          value={passwordAgain}
          onChange={(e) => setPasswordAgain(e.target.value)}
        />
      </div>
    </Screen>
  );
}
