import { useState } from 'react';
import { useNavigate } from 'react-router';

import { Button } from '@/components/Button';
import { BackButton } from '@/components/Header';
import { Screen } from '@/components/Screen';
import { SocialAuth } from '@/components/SocialAuth';
import { SquareCheckBox } from '@/components/SquareCheckBox';
import { TextField } from '@/components/TextField';

const TERMS = ['[필수] 서비스 이용약관', '[필수] 개인정보 수집•이용'];

// 피그마: 01 · 일반인 회원가입
export default function SignupScreen() {
  const navigate = useNavigate();
  const [agreed, setAgreed] = useState<string[]>([]);
  const allAgreed = agreed.length === TERMS.length;

  const toggle = (term: string) =>
    setAgreed((prev) => (prev.includes(term) ? prev.filter((t) => t !== term) : [...prev, term]));

  return (
    // TODO: 회원가입 API 연동 후 입력값 검증과 함께 연결
    <Screen footer={<Button title="일반 회원가입 완료" bold onClick={() => navigate('/home', { replace: true })} />}>
      <BackButton />
      <p className="mt-15 font-bold text-[24px] leading-[29px] text-deep-green">회원가입</p>
      <div className="mt-7 gap-6">
        <TextField label="이름" placeholder="이름을 입력해주세요." autoComplete="name" />
        <TextField label="휴대폰 번호" placeholder="010-1004-8282" type="tel" autoComplete="tel" />
        <TextField label="비밀번호" placeholder="비밀번호를 입력해주세요." type="password" autoComplete="new-password" />
        <TextField
          label="비밀번호 재입력"
          placeholder="비밀번호를 입력해주세요."
          type="password"
          autoComplete="new-password"
        />
      </div>

      <SocialAuth className="mt-6" />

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
