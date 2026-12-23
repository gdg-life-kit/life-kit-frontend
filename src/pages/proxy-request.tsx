import { useState } from 'react';
import { useNavigate } from 'react-router';

import { Button } from '@/components/Button';
import { BackButton } from '@/components/Header';
import { PersonCard } from '@/components/PersonCard';
import { Popup } from '@/components/Popup';
import { Screen } from '@/components/Screen';
import { text } from '@/constants/text';
import { cn } from '@/lib/cn';

// TODO: API 연동 전 임시 데이터
const requester = '이환이';

// 피그마: 요청확인하기 버튼 눌렀을때 + 거절하기 눌렀을때 뜨는 팝업창
export default function ProxyRequestScreen() {
  const navigate = useNavigate();
  const [rejected, setRejected] = useState(false);

  return (
    <Screen
      decor="top"
      footer={
        // TODO: 수락·거절 API 연동. 수락 후 본인 인증 단계가 정해지면 추가
        <div className="gap-2">
          <Button title="수락하기" onClick={() => navigate('/proxy-targets')} />
          <Button title="거절하기" variant="outline" onClick={() => setRejected(true)} />
        </div>
      }
    >
      <BackButton />
      <p className={cn(text.pageTitle, 'mt-7')}>대리인 지정 요청이{'\n'}도착했어요</p>
      <p className="mt-[7px] font-normal text-[14px] leading-[17px] text-slate">비상상황 대리인 지정 요청을 확인해주세요.</p>

      <div className="mt-6">
        <PersonCard name={requester} title={requester} description="LiFE KiT 회원" />
      </div>

      <div className="mt-[22px] gap-2 px-[13px] py-[15px] border border-gray-200 rounded-xl bg-white">
        <p className="font-bold text-[16px] leading-[19px] text-deep-green">대리인이 되면 어떤 일을 하나요?</p>
        <p className="font-normal text-[12px] leading-[14px] text-slate">허용된 업무와 공유 정보를 확인하고 대신 인계합니다.</p>
      </div>

      <Popup visible={rejected} onClose={() => setRejected(false)} className="px-[27px] pt-8 pb-7">
        <img src="/icons/done-check.png" alt="" className="size-10 self-center" />
        <p className="mt-3 font-bold text-[16px] leading-[19px] text-title text-center">요청을 거절했어요</p>
        <ResultRow label="요청자" value={requester} className="mt-[29px]" />
        <div className="h-px mt-2 bg-yellow" />
        <ResultRow label="처리 결과" value="거절 완료" className="mt-[42px]" />
        <div className="h-px mt-2 bg-gray-200" />
        <Button
          title="홈으로 이동"
          size="md"
          className="mt-[22px]"
          onClick={() => {
            setRejected(false);
            navigate('/home', { replace: true });
          }}
        />
      </Popup>
    </Screen>
  );
}

function ResultRow({ label, value, className }: { label: string; value: string; className: string }) {
  return (
    <div className={cn('flex-row justify-between', className)}>
      <p className="font-normal text-[16px] leading-[19px] text-gray-500">{label}</p>
      <p className="font-semibold text-[16px] leading-[19px] text-deep-green">{value}</p>
    </div>
  );
}
