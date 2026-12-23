import { cn } from '@/lib/cn';

import { smartAnimate } from './smartAnimate';

type Props = {
  checked: boolean;
  size?: number;
};

// 피그마 Component 프레임의 CheckBox (Check1 = 선택, Check2 = 미선택). 두 상태를 겹쳐 두고 스마트 애니메이트로 전환합니다.
export function CheckBox({ checked, size = 32 }: Props) {
  return (
    <div style={{ width: size, height: size }}>
      <div className={cn('absolute inset-0 rounded-full border-[1.5px] border-mute-green', smartAnimate, checked && 'opacity-0')} />
      <img src="/icons/check-on.png" alt="" className={cn('absolute inset-0 size-full', smartAnimate, !checked && 'opacity-0')} />
    </div>
  );
}
