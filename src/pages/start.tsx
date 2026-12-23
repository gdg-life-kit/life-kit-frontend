import { useNavigate } from 'react-router';

import { Button } from '@/components/Button';
import { LogoHero } from '@/components/Header';
import { Screen } from '@/components/Screen';
import { smartAnimate } from '@/components/smartAnimate';
import { cn } from '@/lib/cn';

// 피그마: 00 · 계정 시작
export default function AccountStartScreen() {
  const navigate = useNavigate();

  return (
    <Screen
      decor
      footer={
        <p className="font-medium text-[12px] text-slate text-center">
          이미 일반 회원이면 쓰던 계정으로 대리인을 맡을 수 있어요.
        </p>
      }
    >
      <div className="mt-[51px]">
        <LogoHero>
          <span className="text-yellow">비상상황</span>에도, <span className="text-deep-green">내 일상</span>은
          계속될 수 있도록
        </LogoHero>
      </div>

      <p className="mt-[50px] font-bold text-[24px] leading-[29px] text-title">회원가입</p>
      <div className="mt-[10px] gap-4">
        <RoleCard
          icon="/icons/role-member.png"
          title="일반 회원으로 가입"
          description="내 비상 대리인과 맡길 업무를 미리 정해요"
          onClick={() => navigate('/signup')}
        />
        <RoleCard
          icon="/icons/role-proxy.png"
          title="대리인 가입"
          description="연결된 사람의 비상 인계를 맡아요"
          onClick={() => navigate('/proxy-verify')}
        />
      </div>

      <Button title="로그인" variant="outline" className="mt-5" onClick={() => navigate('/login')} />
    </Screen>
  );
}

type RoleCardProps = {
  icon: string;
  title: string;
  description: string;
  onClick: () => void;
};

function RoleCard({ icon, title, description, onClick }: RoleCardProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'h-20 flex-row items-center gap-3 pl-[19px] pr-[21px] border rounded-xl border-gray-200 bg-white',
        // 피그마 126:268: 누른 카드는 민트 배경 + 초록 테두리
        'active:border-deep-green active:bg-mint',
        smartAnimate,
      )}
    >
      <img src={icon} alt="" className="size-10" />
      <div className="flex-1 gap-2">
        <p className="font-semibold text-[16px] text-ink">{title}</p>
        <p className="font-medium text-[12px] text-gray-400">{description}</p>
      </div>
      <img src="/icons/chevron-right.png" alt="" className="w-[8.667px] h-[14px]" />
    </button>
  );
}
