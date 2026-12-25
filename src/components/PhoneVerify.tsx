import { useMutation } from '@tanstack/react-query';
import { useState } from 'react';

import { auth, type Purpose } from '@/api/lifekit';

import { Button } from './Button';
import { TextField } from './TextField';

export const digits = (phone: string) => phone.replace(/\D/g, '');
// 숫자만 남겨 11자리에서 자르고 010-1234-5678 모양으로 하이픈을 넣습니다.
export const formatPhone = (v: string) =>
  digits(v)
    .slice(0, 11)
    .replace(/^(\d{3})(\d{1,4})?(\d{1,4})?$/, (_, a, b, c) => [a, b, c].filter(Boolean).join('-'));

// 휴대폰 인증 (AUTH-01 인증번호 받기 → AUTH-02 확인). proof()가 일회용 proofToken을 돌려줍니다.
export function usePhoneVerify(purpose: Purpose, delegationId?: string) {
  const [phone, setPhone] = useState('');
  const [code, setCode] = useState('');
  const send = useMutation({ mutationFn: () => auth.sendCode({ phone: digits(phone), purpose, delegationId }) });

  const proof = async () => {
    if (!send.data) throw new Error('인증번호를 먼저 요청해 주세요.');
    return (await auth.verifyCode({ challengeId: send.data.challengeId, code })).proofToken;
  };

  return { phone, setPhone, code, setCode, send, proof };
}

type Props = { verify: ReturnType<typeof usePhoneVerify>; labelClassName?: string; inputClassName?: string };

// 휴대폰 번호 + 인증요청 버튼 + 인증번호 (피그마 0-2 대리인 신원확인과 같은 모양)
export function PhoneVerifyFields({ verify, labelClassName, inputClassName }: Props) {
  return (
    <>
      <div className="flex-row items-end gap-3">
        <div className="flex-1">
          <TextField
            label="휴대폰 번호"
            labelClassName={labelClassName}
            placeholder="010-1004-8282"
            type="tel"
            autoComplete="tel"
            className={inputClassName}
            value={verify.phone}
            onChange={(e) => verify.setPhone(formatPhone(e.target.value))}
          />
        </div>
        <Button
          title={verify.send.isSuccess ? '재요청' : '인증요청'}
          variant="outline"
          size="md"
          className="w-25"
          disabled={digits(verify.phone).length !== 11 || verify.send.isPending}
          onClick={() => verify.send.mutate()}
        />
      </div>
      <TextField
        label="인증번호"
        labelClassName={labelClassName}
        placeholder="입력"
        inputMode="numeric"
        autoComplete="one-time-code"
        maxLength={6}
        value={verify.code}
        onChange={(e) => verify.setCode(digits(e.target.value))}
      />
    </>
  );
}
