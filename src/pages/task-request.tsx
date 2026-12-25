import { useMutation } from '@tanstack/react-query';
import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router';

import { errorMessage, retryAfter } from '@/api/client';
import { guest, hasGuestToken, setGuestToken } from '@/api/lifekit';
import { Button } from '@/components/Button';
import { BackButton } from '@/components/Header';
import { Screen } from '@/components/Screen';
import { text } from '@/constants/text';
import { cn } from '@/lib/cn';
import { josa } from '@/lib/josa';
import { useCooldown, waitText } from '@/lib/use-cooldown';

import { isAccessEnded, useGuestRequest } from './guest';

// 문자 주소 https://…/guest/request#token=… 의 토큰을 읽어 메모리에만 두고 주소창에서 지웁니다 (명세 LINK-01).
function takeTokenFromHash() {
  const token = new URLSearchParams(window.location.hash.slice(1)).get('token');
  if (token) {
    setGuestToken(token);
    history.replaceState(null, '', window.location.pathname);
  }
}

// 피그마: 05 · 문자 요청과 응답 (담당자가 문자 링크로 여는 화면) · LINK-01 → LINK-02
export default function TaskRequestScreen() {
  useState(takeTokenFromHash); // 첫 렌더 전에 한 번만
  const navigate = useNavigate();
  const request = useGuestRequest();
  const cooldown = useCooldown();
  const decide = useMutation({
    mutationFn: guest.decide,
    meta: { silent: true },
    onSuccess: ({ status }) =>
      navigate(status === 'ACCEPTED' ? '/guest/request/work' : '/guest/request/rejected', { replace: true }),
    onError: (e) => {
      if (isAccessEnded(e)) return navigate('/guest/request/expired', { replace: true });
      if (retryAfter(e)) return cooldown.start(retryAfter(e));
      alert(errorMessage(e));
    },
  });

  // 429는 링크 오류가 아니라 잠깐 막힌 것이라 남은 시간을 보여주고 다시 조회하게 합니다.
  if (request.isError && retryAfter(request.error)) {
    return <RetryWait key={request.errorUpdatedAt} seconds={retryAfter(request.error)} onRetry={() => request.refetch()} />;
  }
  // 링크 없이 들어왔거나(새로고침 포함) 링크가 잘못됐으면 회원 로그인으로 보내지 않고 문자 링크를 다시 열도록 안내합니다.
  if (!hasGuestToken() || (request.isError && !isAccessEnded(request.error))) {
    return (
      <Screen decor contentClassName="items-center">
        <p className={cn(text.pageTitle, 'mt-[169px] text-center')}>링크를 다시 열어주세요</p>
        <p className={cn(text.pageSubtitle, 'mt-2 text-center')}>문자로 받은 링크를 눌러 다시 들어와 주세요.</p>
      </Screen>
    );
  }
  if (request.isError) return <Navigate to="/guest/request/expired" replace />;
  const data = request.data;
  if (!data) return <Screen decor="top">{null}</Screen>;
  if (data.status === 'REJECTED') return <Navigate to="/guest/request/rejected" replace />;
  if (data.status !== 'PENDING') return <Navigate to="/guest/request/work" replace />;

  const { ownerName: owner, title: task } = data;
  return (
    <Screen
      decor="top"
      footer={
        <div className="gap-2">
          {cooldown.left > 0 && <p className="mb-2 font-medium text-[12px] text-reject-text text-center">{waitText(cooldown.left)}</p>}
          <Button title="수락하기" disabled={decide.isPending || cooldown.left > 0} onClick={() => decide.mutate('ACCEPT')} />
          <Button title="거절하기" variant="outline" disabled={decide.isPending || cooldown.left > 0} onClick={() => decide.mutate('REJECT')} />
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
        {owner}님의 {josa(task, '을', '를')} 맡으시겠어요?{'\n'}수락하면 업무에 필요한 정보가 열려요.
      </p>
    </Screen>
  );
}

function RetryWait({ seconds, onRetry }: { seconds: number; onRetry: () => void }) {
  const { left } = useCooldown(seconds);
  return (
    <Screen decor contentClassName="items-center" footer={<Button title="다시 시도" disabled={left > 0} onClick={onRetry} />}>
      <p className={cn(text.pageTitle, 'mt-[169px] text-center')}>잠시 후 다시 열어주세요</p>
      <p className={cn(text.pageSubtitle, 'mt-2 text-center')}>{left > 0 ? waitText(left) : '이제 다시 시도할 수 있어요.'}</p>
    </Screen>
  );
}
