import { useNavigate } from 'react-router';

import { Button } from '@/components/Button';
import { BackButton } from '@/components/Header';
import { Screen } from '@/components/Screen';
import { text } from '@/constants/text';
import { cn } from '@/lib/cn';

// TODO: 문자 링크의 요청 정보로 교체 (API 연동 전 임시 데이터)
const owner = '민지';
const task = '고양이 돌봄';

// 피그마: 05 · 문자 요청과 응답 (담당자가 문자 링크로 여는 화면)
export default function TaskRequestScreen() {
  const navigate = useNavigate();
  const query = new URLSearchParams({ task });

  return (
    <Screen
      decor="top"
      footer={
        // TODO: 수락·거절 API 연동
        <div className="gap-2">
          <Button title="수락하기" onClick={() => navigate(`/task-info?${query}`)} />
          <Button
            title="거절하기"
            variant="outline"
            onClick={() => navigate(`/task-rejected?${query}`, { replace: true })}
          />
          <p className="font-normal text-[14px] leading-[17px] text-slate text-center">거절하면 {owner}님 앱에 알림이 가요.</p>
        </div>
      }
    >
      <BackButton />
      <p className={cn(text.pageTitle, 'mt-7')}>업무 요청에 응답</p>
      <p className={cn(text.pageSubtitle, 'mt-2')}>문자로 받은 링크에서 수락하거나 거절하세요.</p>

      <div className="h-30 mt-7 px-4 pt-[13px] border border-mint-border rounded-xl bg-mint">
        <p className="font-bold text-[16px] leading-[19px] text-ink">받은 문자 · LIFE KIT</p>
        <p className="mt-2 font-normal text-[14px] leading-[21px] text-mute-green">
          [LIFE KIT] {owner}님의 {task} 요청{'\n'}아래 링크에서 수락하거나 거절해 주세요.
        </p>
        <p className="mt-3 font-semibold text-[14px] leading-[17px] text-deep-green">업무 요청 열기 →</p>
      </div>

      <p className="mt-9 font-bold text-[24px] leading-[28px] text-deep-green">{task} 요청</p>
      <p className="mt-[9px] font-normal text-[15px] leading-[18px] text-mute-green">
        {owner}님의 {task}을 맡으시겠어요?{'\n'}수락하면 업무에 필요한 정보가 열려요.
      </p>
    </Screen>
  );
}
