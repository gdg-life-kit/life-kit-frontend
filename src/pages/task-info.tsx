import { useMutation, useQuery } from '@tanstack/react-query';
import { useState } from 'react';
import { Navigate } from 'react-router';

import { errorMessage, retryAfter } from '@/api/client';
import { guest, hasGuestToken } from '@/api/lifekit';
import { Button } from '@/components/Button';
import { BackButton } from '@/components/Header';
import { Screen } from '@/components/Screen';
import { text } from '@/constants/text';
import { cn } from '@/lib/cn';
import { useCooldown, waitText } from '@/lib/use-cooldown';

import { isAccessEnded, useGuestRequest } from './guest';

// 피그마: 06 · 정보 열람과 업무 기록 (담당자가 수락 후 보는 화면) · LINK-03 → LINK-04
export default function TaskInfoScreen() {
  const owner = useGuestRequest().data?.ownerName ?? '';
  const work = useQuery({ queryKey: ['guest-work'], queryFn: guest.work, retry: false, enabled: hasGuestToken() });
  const [note, setNote] = useState('');
  const [ended, setEnded] = useState(false);
  const cooldown = useCooldown();

  const record = useMutation({
    mutationFn: guest.record,
    meta: { silent: true },
    onSuccess: () => setNote(''),
    onError: (e) => {
      if (isAccessEnded(e)) return setEnded(true);
      if (retryAfter(e)) return cooldown.start(retryAfter(e));
      alert(errorMessage(e));
    },
  });

  // 410이면 화면의 업무 정보를 지우고 열람 종료로 바꿉니다. 링크 없이 들어오면 처음 화면에서 안내합니다.
  if (ended || isAccessEnded(work.error)) return <Navigate to="/guest/request/expired" replace />;
  if (!hasGuestToken() || work.isError) return <Navigate to="/guest/request" replace />;
  const data = work.data;
  const completed = data?.status === 'COMPLETED';

  return (
    <Screen
      footer={
        <>
          {cooldown.left > 0 && <p className="mb-2 font-medium text-[12px] text-reject-text text-center">{waitText(cooldown.left)}</p>}
          {!completed && (
            <Button
              title="완료로 표시"
              disabled={!data || record.isPending || cooldown.left > 0}
              onClick={() => record.mutate({ type: 'COMPLETE', ...(note.trim() && { note: note.trim() }) })}
            />
          )}
          <p className="mt-3 font-normal text-[12px] leading-[14px] text-slate text-center">
            공유 기한이 지나거나 인계가 끝나면{'\n'}이 링크에서 업무 정보를 볼 수 없어요.
          </p>
        </>
      }
    >
      <BackButton />
      <p className="mt-7 font-bold text-[29px] leading-[34px] text-deep-green">{data?.title}</p>
      <p className={cn(text.pageSubtitle, 'mt-[9px]')}>
        {completed ? '업무 완료' : '수락 완료'} · {owner}님이 공유한 업무 정보
      </p>

      <div className="min-h-30 mt-[34px] px-4 pt-[19px] pb-4 border border-mint-border rounded-xl bg-mint">
        <p className="font-bold text-[16px] leading-[19px] text-deep-green">돌봄 정보</p>
        <div className="mt-4 gap-3">
          {data?.sharedInfo.map((info) => (
            <div key={info.label} className="flex-row">
              <p className="w-[77px] shrink-0 font-normal text-[14px] leading-[17px] text-slate">{info.label}</p>
              <p className="font-bold text-[14px] leading-[17px] text-ink">{info.value}</p>
            </div>
          ))}
        </div>
      </div>

      <p className="mt-8 font-bold text-[20px] leading-[23px] text-deep-green">진행 기록</p>
      <p className="mt-[5px] font-normal text-[15px] leading-[18px] text-slate">
        업무를 마치면 진행 상황과 완료 내역을{'\n'}이 페이지에서 남겨 주세요.
      </p>
      {data?.records.map((r) => (
        <div key={r.createdAt} className="mt-2 gap-1 px-4 py-3 border border-gray-200 rounded-xl bg-white">
          <p className="font-bold text-[16px] leading-[19px] text-title">{r.note ?? '업무 완료'}</p>
          <p className="font-normal text-[14px] leading-[17px] text-slate">
            {new Date(r.createdAt).toLocaleString('ko-KR', { dateStyle: 'short', timeStyle: 'short' })}
          </p>
        </div>
      ))}
      {!completed && (
        <>
          <div className="min-h-[86px] mt-4 gap-[6px] px-4 py-[14px] border border-gray-200 rounded-xl bg-white">
            <input
              className="font-bold text-[16px] leading-[19px] text-title placeholder:text-gray-300"
              placeholder="오늘 저녁 사료를 줬어요."
              aria-label="진행 기록"
              maxLength={500}
              value={note}
              onChange={(e) => setNote(e.target.value)}
            />
          </div>
          <Button
            title="진행 저장"
            variant="outline"
            className="mt-2"
            disabled={!note.trim() || record.isPending || cooldown.left > 0}
            onClick={() => record.mutate({ type: 'NOTE', note: note.trim() })}
          />
        </>
      )}
    </Screen>
  );
}
