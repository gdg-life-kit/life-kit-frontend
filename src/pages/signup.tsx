import { useMutation } from '@tanstack/react-query';
import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router';

import { auth } from '@/api/lifekit';
import { Button } from '@/components/Button';
import { BackButton } from '@/components/Header';
import { PhoneVerifyFields, usePhoneVerify } from '@/components/PhoneVerify';
import { Screen } from '@/components/Screen';
import { SocialAuth } from '@/components/SocialAuth';
import { SquareCheckBox } from '@/components/SquareCheckBox';
import { TextField } from '@/components/TextField';
import { tokenStorage } from '@/lib/token-storage';

const TERMS = ['[필수] 서비스 이용약관', '[필수] 개인정보 수집•이용'];

// 피그마: 01 · 일반인 회원가입
// 카카오 최초 가입(AUTH-09 → 202)도 이 화면을 씁니다. 그때는 비밀번호 없이 AUTH-10으로 가입합니다.
export default function SignupScreen() {
  const navigate = useNavigate();
  const signupToken: string | undefined = useLocation().state?.signupToken;
  const verify = usePhoneVerify('SIGNUP');
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [passwordAgain, setPasswordAgain] = useState('');
  const [agreed, setAgreed] = useState<string[]>([]);
  const allAgreed = agreed.length === TERMS.length;

  const toggle = (term: string) =>
    setAgreed((prev) => (prev.includes(term) ? prev.filter((t) => t !== term) : [...prev, term]));

  const signup = useMutation({
    mutationFn: async () => {
      const consent = { name, proofToken: await verify.proof(), termsAccepted: true, privacyAccepted: true } as const;
      if (signupToken) {
        tokenStorage.save((await auth.kakaoSignup({ ...consent, signupToken })).accessToken);
        navigate('/home', { replace: true });
      } else {
        await auth.signup({ ...consent, password });
        // 가입 응답에는 토큰이 없어서, 가입한 번호로 로그인 화면을 채웁니다.
        navigate('/login', { replace: true, state: { phone: verify.phone } });
      }
    },
  });

  // 버튼이 왜 안 눌리는지 첫 번째로 빠진 것을 알려줍니다.
  const missing = [
    [!name.trim(), '이름을 입력해주세요.'],
    [!verify.send.isSuccess, '휴대폰 번호 11자리를 넣고 인증요청을 눌러주세요.'],
    [verify.code.length !== 6, '인증번호 6자리를 입력해주세요.'],
    [!signupToken && password.length < 10, '비밀번호는 10자 이상이에요.'],
    [!signupToken && password !== passwordAgain, '비밀번호가 서로 달라요.'],
    [!allAgreed, '필수 약관에 동의해주세요.'],
  ].find(([miss]) => miss)?.[1];

  return (
    <Screen
      footer={
        <>
          {missing && <p className="mb-2 font-medium text-[12px] text-slate text-center">{missing}</p>}
          {/* TODO: 임시 · 백엔드 문자 인증(AUTH-01)이 500이라 인증 없이 다음 화면(로그인)으로 넘깁니다. 문자 인증이 열리면 disabled={!!missing || signup.isPending}로 되돌리세요. */}
          <Button
            title="일반 회원가입 완료"
            bold
            disabled={signup.isPending}
            onClick={() => (missing ? navigate('/login', { replace: true, state: { phone: verify.phone } }) : signup.mutate())}
          />
        </>
      }
    >
      <BackButton />
      <p className="mt-15 font-bold text-[24px] leading-[29px] text-deep-green">회원가입</p>
      <div className="mt-7 gap-6">
        <TextField
          label="이름"
          placeholder="이름을 입력해주세요."
          autoComplete="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <PhoneVerifyFields verify={verify} />
        {!signupToken && (
          <>
            <TextField
              label="비밀번호"
              placeholder="10자 이상 입력해주세요."
              type="password"
              autoComplete="new-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <TextField
              label="비밀번호 재입력"
              placeholder="비밀번호를 입력해주세요."
              type="password"
              autoComplete="new-password"
              value={passwordAgain}
              onChange={(e) => setPasswordAgain(e.target.value)}
            />
          </>
        )}
      </div>

      {signupToken ? (
        <button
          type="button"
          className="mt-6 self-start font-medium text-[14px] text-deep-green underline"
          onClick={() => navigate('/kakao-link', { state: { signupToken } })}
        >
          이미 일반 회원이에요 · 기존 계정에 연결하기
        </button>
      ) : (
        <SocialAuth className="mt-6" />
      )}

      <div className="mt-11 flex-row items-center gap-[13px]">
        <SquareCheckBox label="전체 동의" checked={allAgreed} onClick={() => setAgreed(allAgreed ? [] : TERMS)} />
        <p className="font-bold text-[24px] leading-[28px] text-black">전체 동의</p>
      </div>
      <div className="h-px mt-4 bg-gray-200" />
      <div className="mt-4 gap-8">
        {TERMS.map((term) => (
          <div key={term} className="flex-row items-center gap-3">
            <SquareCheckBox label={term} checked={agreed.includes(term)} onClick={() => toggle(term)} />
            <p className="flex-1 font-medium text-[20px] leading-[24px] text-ink">{term}</p>
            {/* TODO: 약관 내용 화면이 디자인에 나오면 연결 */}
            <p className="mr-[6px] font-bold text-[20px] leading-[24px] text-deep-green">보기</p>
          </div>
        ))}
      </div>
    </Screen>
  );
}
