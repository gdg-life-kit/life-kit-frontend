// 문자 링크 화면(담당자)이 함께 쓰는 것들
import { useQuery } from '@tanstack/react-query';

import { errorCode } from '@/api/client';
import { guest, hasGuestToken } from '@/api/lifekit';

/** LINK-01 요청 요약. 여러 화면이 같은 캐시를 씁니다. */
export const useGuestRequest = () =>
  useQuery({ queryKey: ['guest-request'], queryFn: guest.request, retry: false, enabled: hasGuestToken() });

/** 410이면 열람 종료 화면, 401(링크 오류)·403도 더 진행할 수 없습니다. */
export const isAccessEnded = (e: unknown) => errorCode(e) === 'ACCESS_ENDED';
