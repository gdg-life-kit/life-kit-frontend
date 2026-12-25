import { useEffect, useState } from 'react';

// 429를 받으면 Retry-After 초만큼 버튼을 잠그고 남은 시간을 셉니다. 끝나도 자동으로 다시 보내지 않습니다.
export const waitText = (left: number) => `요청이 많아요. ${left}초 후에 다시 시도해 주세요.`;

export function useCooldown(initialSeconds = 0) {
  const [{ until, now }, set] = useState(() => ({ until: Date.now() + initialSeconds * 1000, now: Date.now() }));
  useEffect(() => {
    if (until <= now) return;
    const timer = setTimeout(() => set((s) => ({ ...s, now: Date.now() })), 1000);
    return () => clearTimeout(timer);
  }, [until, now]);
  const start = (seconds: number) => {
    const at = Date.now();
    set({ until: at + seconds * 1000, now: at });
  };
  return { left: Math.max(0, Math.ceil((until - now) / 1000)), start };
}
