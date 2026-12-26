import axios from 'axios';

import { tokenStorage } from '@/lib/token-storage';

// 백엔드를 직접 호출합니다(CORS). 주소는 환경변수 VITE_API_BASE_URL (.env, Vercel). 없으면 AWS 주소를 씁니다.
// 서버가 응답 없이 멈추면 버튼이 계속 잠겨 있지 않도록 15초에서 끊습니다.
export const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'https://life-kit-api.duckdns.org/api/v1',
  timeout: 15000,
});

// 회원 JWT를 붙입니다. 문자 링크 요청처럼 Authorization을 직접 넣은 요청은 그대로 둡니다.
api.interceptors.request.use((config) => {
  const token = tokenStorage.get();
  if (token && !config.headers.Authorization) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// 주소가 잘못돼 API 대신 HTML 페이지가 오면 성공으로 넘어가지 않게 막습니다.
api.interceptors.response.use((res) => {
  if (typeof res.data === 'string' && res.data.trimStart().startsWith('<')) throw new Error('API 서버에 연결되지 않았어요.');
  return res;
});

// 명세에 refresh API가 없어서 회원 토큰이 만료되면 다시 로그인합니다. 문자 링크(/guest)는 로그인과 무관합니다.
api.interceptors.response.use(undefined, (error) => {
  if (axios.isAxiosError(error) && error.response?.status === 401 && tokenStorage.get() && !error.config?.url?.startsWith('/guest')) {
    tokenStorage.clear();
    window.location.replace('/login');
  }
  throw error;
});

type ApiError = { code?: string; message?: string };

/** 공통 오류 형식의 code (화면 분기용) */
export const errorCode = (e: unknown) => (axios.isAxiosError<ApiError>(e) ? e.response?.data?.code : undefined);

/** 429면 기다릴 초(Retry-After), 아니면 0.
 * 백엔드가 CORS로 Retry-After를 노출합니다. 혹시 헤더가 없으면 30초로 둡니다. */
export const retryAfter = (e: unknown) =>
  axios.isAxiosError(e) && e.response?.status === 429 ? Number(e.response.headers['retry-after']) || 30 : 0;

/** 공통 오류 형식의 message (사용자 안내용) */
export const errorMessage = (e: unknown) =>
  (axios.isAxiosError<ApiError>(e)
    ? e.response
      ? e.response.data?.message
      : '서버가 응답하지 않아요. 잠시 후 다시 시도해 주세요.'
    : e instanceof Error && e.message) ||
  '요청을 처리하지 못했습니다.';
