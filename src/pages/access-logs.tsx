import { useInfiniteQuery } from '@tanstack/react-query';

import { accessLogs } from '@/api/lifekit';
import { Button } from '@/components/Button';
import { BackButton } from '@/components/Header';
import { Screen } from '@/components/Screen';
import { text } from '@/constants/text';
import { cn } from '@/lib/cn';

// 2026-12-25T17:29:19+09:00 → 2026.12.25 17:29 (서버가 한국 시간으로 줘서 자르기만 합니다)
const formatTime = (at: string) => at.slice(0, 16).replace('T', ' ').replaceAll('-', '.');

// 마이페이지 → 개인 정보 및 보안. 담당자가 내 공유 정보를 본 기록 (GET /me/access-logs)
// ponytail: 디자인이 없어 현황 이력 카드 모양을 씁니다. 같은 업무를 여러 번 보면 그대로 여러 줄입니다.
export default function AccessLogsScreen() {
  const logs = useInfiniteQuery({
    queryKey: ['access-logs'],
    queryFn: ({ pageParam }) => accessLogs(pageParam),
    initialPageParam: 0,
    getNextPageParam: (last, pages) => (last.hasNext ? pages.length : undefined),
  });
  const items = logs.data?.pages.flatMap((p) => p.items) ?? [];

  return (
    <Screen decor>
      <BackButton />
      <p className={cn(text.pageTitle, 'mt-7')}>정보 열람 기록</p>
      <p className={cn(text.pageSubtitle, 'mt-2')}>담당자가 내 공유 정보를 본 기록이에요.</p>

      {logs.isSuccess && items.length === 0 && (
        <p className="mt-6 font-medium text-[14px] text-gray-400">아직 열람 기록이 없어요.</p>
      )}
      {logs.isError && <p className="mt-6 font-medium text-[14px] text-gray-400">기록을 불러오지 못했어요.</p>}

      <div className="mt-7 gap-[11px]">
        {items.map((log, i) => (
          <div
            key={`${log.requestId}-${log.accessedAt}-${i}`}
            className="justify-center gap-[6px] px-[18px] py-4 border border-gray-200 rounded-xl bg-white"
          >
            <div className="flex-row items-center justify-between gap-2">
              <p className="font-bold text-[16px] leading-[19px] text-deep-green">{log.title}</p>
              <div className={cn('h-6 justify-center px-[11px] rounded-full', log.success ? 'bg-mint' : 'bg-reject-bg')}>
                <p className={cn('font-semibold text-[12px]', log.success ? 'text-deep-green' : 'text-reject-text')}>
                  {log.success ? '조회 성공' : '조회 실패'}
                </p>
              </div>
            </div>
            <p className="font-normal text-[14px] leading-[17px] text-slate">
              담당자 {log.assigneeName} · {formatTime(log.accessedAt)}
            </p>
          </div>
        ))}
      </div>

      {logs.hasNextPage && (
        <Button
          title="더 보기"
          variant="outline"
          className="mt-4"
          disabled={logs.isFetchingNextPage}
          onClick={() => logs.fetchNextPage()}
        />
      )}
    </Screen>
  );
}
