import axios, { type AxiosError, type AxiosRequestConfig } from 'axios';
import { router } from 'expo-router';

import { tokenStorage } from '@/lib/token-storage';

const baseURL = process.env.EXPO_PUBLIC_API_URL;

// ponytail: 백엔드가 아직 없어서 refresh 경로와 응답 형태는 가정값입니다. 백엔드 API가 정해지면 맞춰 주세요.
const REFRESH_PATH = '/auth/refresh';
type RefreshResponse = { accessToken: string; refreshToken: string };

export const api = axios.create({ baseURL });

// 모든 요청에 저장된 access token을 붙입니다.
api.interceptors.request.use(async (config) => {
  const token = await tokenStorage.getAccess();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// 동시에 401이 여러 번 와도 refresh 요청은 한 번만 보내도록 진행 중인 요청을 공유합니다.
let refreshing: Promise<void> | null = null;

async function refreshTokens() {
  const refreshToken = await tokenStorage.getRefresh();
  if (!refreshToken) throw new Error('refresh token 없음');
  // api 인스턴스가 아닌 axios로 보내서 이 요청이 401이어도 interceptor가 다시 돌지 않게 합니다.
  const { data } = await axios.post<RefreshResponse>(`${baseURL}${REFRESH_PATH}`, { refreshToken });
  await tokenStorage.save(data.accessToken, data.refreshToken);
}

api.interceptors.response.use(undefined, async (error: AxiosError) => {
  const original = error.config as (AxiosRequestConfig & { _retried?: boolean }) | undefined;
  if (error.response?.status !== 401 || !original || original._retried) throw error;

  original._retried = true;
  try {
    refreshing ??= refreshTokens().finally(() => {
      refreshing = null;
    });
    await refreshing;
  } catch {
    await tokenStorage.clear();
    // ponytail: 로그인 화면이 생기면 '/login'으로 바꿔 주세요.
    router.replace('/');
    throw error;
  }
  // 다시 보낼 때 request interceptor가 새 토큰을 붙입니다.
  return api(original);
});

// Orval이 생성한 함수가 이 함수를 통해 요청을 보냅니다. (orval.config.ts의 mutator)
export const customInstance = <T>(config: AxiosRequestConfig, options?: AxiosRequestConfig) =>
  api<T>({ ...config, ...options }).then((res) => res.data);
