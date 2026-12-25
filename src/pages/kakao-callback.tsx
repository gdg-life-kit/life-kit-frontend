import { useQuery } from '@tanstack/react-query';
import { useEffect } from 'react';
import { Navigate, useNavigate, useSearchParams } from 'react-router';

import { auth } from '@/api/lifekit';
import { Screen } from '@/components/Screen';
import { tokenStorage } from '@/lib/token-storage';

// 카카오 동의 후 돌아오는 주소 (/auth/kakao/callback). AUTH-09로 가입 여부를 확인합니다.
export default function KakaoCallbackScreen() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const code = params.get('code') ?? '';
  const state = params.get('state') ?? '';

  // 인가 코드는 한 번만 쓸 수 있어서 useQuery로 중복 호출을 막습니다 (StrictMode 두 번 실행 포함).
  const exchange = useQuery({
    queryKey: ['kakao-exchange', code, state],
    queryFn: () => auth.kakaoExchange({ code, state }),
    enabled: !!code && !!state,
    retry: false,
    staleTime: Infinity,
  });

  useEffect(() => {
    const data = exchange.data;
    if (!data) return;
    // 주소창의 code·state는 replace 이동으로 지워집니다.
    if ('accessToken' in data) {
      tokenStorage.save(data.accessToken);
      navigate('/home', { replace: true });
    } else {
      navigate('/signup', { replace: true, state: { signupToken: data.signupToken } });
    }
  }, [exchange.data, navigate]);

  // 취소했거나 실패하면 처음부터 다시 인증합니다.
  if (!code || !state || exchange.isError) return <Navigate to="/signup" replace />;
  return (
    <Screen contentClassName="grow items-center justify-center">
      <p className="font-medium text-[14px] text-gray-500">카카오 로그인 중...</p>
    </Screen>
  );
}
