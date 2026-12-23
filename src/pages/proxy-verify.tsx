import { useMutation } from '@tanstack/react-query';
import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router';

import { auth, delegations } from '@/api/lifekit';
import { Button } from '@/components/Button';
import { BackButton } from '@/components/Header';
import { PhoneVerifyFields, usePhoneVerify } from '@/components/PhoneVerify';
import { Screen } from '@/components/Screen';
import { SquareCheckBox } from '@/components/SquareCheckBox';
import { TextField } from '@/components/TextField';
import { text } from '@/constants/text';
import { cn } from '@/lib/cn';
import { tokenStorage } from '@/lib/token-storage';

// 피그마: 0-2 · 대리인 신원확인화면
// - 대리인 가입: AUTH-01(DELEGATE_AUTH) → AUTH-02 → AUTH-05
// - ?delegationId=: 일반 회원이 수락한 뒤 인증 대기(PENDING_VERIFICATION)면 AUTH-01(DELEGATION_CONFIRM) → AUTH-02 → DEL-06
export default function ProxyVerifyScreen() {
  const navigate = useNavigate();
  const delegationId = useSearchParams()[0].get('delegationId') ?? undefined;
  const verify = usePhoneVerify(delegationId ? 'DELEGATION_CONFIRM' : 'DELEGATE_AUTH', delegationId);
  const [name, setName] = useState('');
  // ponytail: AUTH-05가 약관 동의를 받아야 해서 동의 한 줄을 넣었습니다. 디자인이 나오면 교체.
  const [agreed, setAgreed] = useState(false);

  const confirm = useMutation({
    mutationFn: async () => {
      const proofToken = await verify.proof();
      if (delegationId) {
        await delegations.verify(delegationId, proofToken);
        navigate('/proxy-targets', { replace: true });
      } else {
        const session = await auth.delegateSession({ name, proofToken, termsAccepted: true, privacyAccepted: true });
        tokenStorage.save(session.accessToken);
        navigate('/proxy-connect', { replace: true });
      }
    },
  });

  const missing = [
    [!delegationId && !name.trim(), '이름을 입력해주세요.'],
    [!verify.send.isSuccess, '휴대폰 번호 11자리를 넣고 인증요청을 눌러주세요.'],
    [verify.code.length !== 6, '인증번호 6자리를 입력해주세요.'],
    [!delegationId && !agreed, '필수 약관에 동의해주세요.'],
  ].find(([miss]) => miss)?.[1];

  return (
    <Screen
      decor
      footer={
        <>
          {missing && <p className="mb-2 font-medium text-[12px] text-slate text-center">{missing}</p>}
          <Button title="본인 확인 완료" disabled={!!missing || confirm.isPending} onClick={() => confirm.mutate()} />
        </>
      }
    >
      <BackButton />
      <p className={cn(text.pageTitle, 'mt-7')}>대리인 신원확인</p>
      <p className="mt-1 font-normal text-[12px] text-gray-500">비상상황 시 인계를 대신하는 대리인입니다.</p>

      <div className="mt-5 gap-5">
        {!delegationId && (
          <TextField
            label="이름"
            labelClassName="text-deep-green"
            placeholder="입력"
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        )}
        <PhoneVerifyFields verify={verify} labelClassName="text-deep-green" inputClassName="px-[10px] rounded-xl" />
      </div>

      {!delegationId && (
        <div className="mt-6 flex-row items-center gap-3">
          <SquareCheckBox label="약관 동의" checked={agreed} onClick={() => setAgreed(!agreed)} />
          <p className="font-medium text-[14px] text-ink">[필수] 서비스 이용약관 · 개인정보 수집•이용 동의</p>
        </div>
      )}
    </Screen>
  );
}
