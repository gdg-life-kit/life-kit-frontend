import { useNavigate } from 'react-router';

import { Button } from '@/components/Button';
import { BackButton } from '@/components/Header';
import { Screen } from '@/components/Screen';
import { TextField } from '@/components/TextField';
import { text } from '@/constants/text';
import { cn } from '@/lib/cn';

// 피그마: 0-2 · 대리인 신원확인화면
export default function ProxyVerifyScreen() {
  const navigate = useNavigate();

  return (
    // TODO: 본인 확인 API 연동
    <Screen decor footer={<Button title="본인 확인 완료" onClick={() => navigate('/proxy-connect')} />}>
      <BackButton />
      <p className={cn(text.pageTitle, 'mt-7')}>대리인 신원확인</p>
      <p className="mt-1 font-normal text-[12px] text-gray-500">비상상황 시 인계를 대신하는 대리인입니다.</p>

      <div className="mt-5 gap-5">
        <TextField label="이름" labelClassName="text-deep-green" placeholder="입력" autoComplete="name" />
        <div className="flex-row items-end gap-3">
          <div className="flex-1">
            <TextField
              label="휴대폰 번호"
              labelClassName="text-deep-green"
              placeholder="010-1004-8282"
              type="tel"
              autoComplete="tel"
              className="px-[10px] rounded-xl"
            />
          </div>
          {/* TODO: 인증번호 발송 API 연동 */}
          <Button title="인증요청" variant="outline" size="md" className="w-25" />
        </div>
        <TextField
          label="인증번호"
          labelClassName="text-deep-green"
          placeholder="입력"
          inputMode="numeric"
          autoComplete="one-time-code"
        />
      </div>
    </Screen>
  );
}
