import { useMutation } from '@tanstack/react-query';
import { useState } from 'react';
import { useNavigate } from 'react-router';

import { delegations, type Relationship } from '@/api/lifekit';
import { Button } from '@/components/Button';
import { Dropdown } from '@/components/Dropdown';
import { BackButton } from '@/components/Header';
import { digits, formatPhone } from '@/components/PhoneVerify';
import { Popup } from '@/components/Popup';
import { Screen } from '@/components/Screen';
import { TextField } from '@/components/TextField';
import { text } from '@/constants/text';
import { cn } from '@/lib/cn';

const RELATIONS: Record<string, Relationship> = {
  가족: 'FAMILY',
  친구: 'FRIEND',
  이웃: 'NEIGHBOR',
  지인: 'ACQUAINTANCE',
  기타: 'OTHER',
};

// 피그마: 대리인 지정화면 + 요청 전송 후 화면 팝업창
export default function ProxyDesignateScreen() {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [relation, setRelation] = useState<string | null>(null);

  // DEL-01: 관계는 선택이라 고르지 않으면 보내지 않습니다.
  const invite = useMutation({
    mutationFn: () =>
      delegations.invite({ name, phone: digits(phone), relationship: relation ? RELATIONS[relation] : undefined }),
  });
  const sent = invite.isSuccess;

  return (
    <Screen
      footer={
        <Button
          title="대리인 지정 요청하기"
          bold
          disabled={!name.trim() || digits(phone).length !== 11 || invite.isPending}
          onClick={() => invite.mutate()}
        />
      }
    >
      <BackButton />
      <p className={cn(text.pageTitle, 'mt-7')}>비상상황 대리인을{'\n'}지정해주세요</p>

      <div className="mt-[27px] px-[11px] pt-4 pb-[22px] border border-deep-green rounded-[10px] bg-mint">
        <div className="flex-row items-center gap-[5px]">
          <img src="/icons/shield-check.png" alt="" className="size-5" />
          <p className="font-bold text-[16px] leading-[19px] text-title">대리인은 어떤 역할을 하나요?</p>
        </div>
        <p className="mt-[9px] font-normal text-[13px] leading-[15px] text-[rgba(0,0,0,0.64)]">
          갑작스러운 상황에 대비해 내 생활을 대신 인계할 사람을{'\n'}미리 지정할 수 있어요.
        </p>
      </div>

      <p className={cn(text.sectionTitle, 'mt-4 text-title')}>대리인 정보</p>
      {/* 펼친 관계 목록이 아래 연결 안내 카드보다 위에 오도록 합니다. */}
      <div className="z-1 mt-[14px] gap-2">
        <TextField
          label="이름"
          labelClassName="font-medium"
          placeholder="입력"
          value={name}
          onChange={(e) => setName(e.target.value)}
          autoComplete="name"
        />
        <TextField
          label="휴대폰 번호"
          labelClassName="font-medium"
          placeholder="입력"
          type="tel"
          autoComplete="tel"
          value={phone}
          onChange={(e) => setPhone(formatPhone(e.target.value))}
        />
        <Dropdown label="나와의 관계(선택)" options={Object.keys(RELATIONS)} value={relation} onChange={setRelation} />
      </div>

      <div className="mt-[26px] gap-1 px-4 py-[13px] border border-deep-green rounded-xl bg-mint">
        <div className="flex-row items-center gap-2">
          <img src="/icons/info-circle.png" alt="" className="size-4" />
          <p className="font-semibold text-[18px] leading-[21px] text-slate">연결 안내</p>
        </div>
        <p className="font-normal text-[12px] leading-[14px] text-slate">
          요청을 받은 회원이 수락하고 본인 인증을 완료해야 대리인 연결이 확정됩니다.
        </p>
      </div>

      <Popup visible={sent} onClose={() => navigate('/home', { replace: true })} className="items-center px-[17px] pt-[23px] pb-[21px]">
        <img src="/icons/done-check.png" alt="" className="size-15" />
        <Badge label="연결 대기" className="mt-[11px]" />
        <p className="mt-1 font-bold text-[16px] leading-[19px] text-title">대리인 지정 요청을 보냈어요!</p>
        <p className="mt-[11px] font-normal text-[12px] leading-[14px] text-slate text-center">
          상대방이 요청을 수락하고 본인 인증을 완료하면 연결됩니다.
        </p>

        <div className="self-stretch mt-6 mx-3 gap-3 px-[18px] pt-3 pb-4 rounded-xl bg-gray-100">
          <p className="mb-1 font-semibold text-[16px] leading-[19px] text-slate">요청한 대리인</p>
          <div className="flex-row items-center justify-between">
            <p className="font-normal text-[12px] leading-[14px] text-slate">이름</p>
            <p className="font-normal text-[12px] leading-[14px] text-black">{invite.data?.delegateName}</p>
          </div>
          <div className="flex-row items-center justify-between">
            <p className="font-normal text-[12px] leading-[14px] text-slate">연결 상태</p>
            <Badge label="수락 대기" />
          </div>
        </div>

        <Button
          title="홈으로 이동"
          size="md"
          className="self-stretch mt-[41px] rounded-lg"
          onClick={() => navigate('/home', { replace: true })}
        />
      </Popup>
    </Screen>
  );
}

// 피그마 값 그대로 아주 작은 뱃지 (40×16)
function Badge({ label, className }: { label: string; className?: string }) {
  return (
    <div className={cn('w-10 h-4 items-center justify-center rounded-[11px] bg-peach', className)}>
      <p className="font-bold text-[7px] text-warning-text">{label}</p>
    </div>
  );
}
