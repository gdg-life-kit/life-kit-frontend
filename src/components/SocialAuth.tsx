import { useMutation } from '@tanstack/react-query';

import { auth } from '@/api/lifekit';

// 피그마 회원가입의 "간편 인증" 버튼 3개.
// 명세 v0.4: 카카오만 연동하고 구글·네이버는 이번 범위에서 제외 (버튼만 둡니다).
export function SocialAuth({ className }: { className?: string }) {
  // AUTH-08: 서버가 만든 카카오 인증 주소로 이동합니다. 동의 후 /auth/kakao/callback으로 돌아옵니다.
  const kakao = useMutation({
    mutationFn: auth.kakaoStart,
    onSuccess: ({ authorizationUrl }) => window.location.assign(authorizationUrl),
  });

  const socials = [
    { label: '카카오로 인증', icon: '/icons/social-kakao.png', onClick: () => kakao.mutate() },
    { label: '구글로 인증', icon: '/icons/social-google.png' },
    { label: '네이버로 인증', icon: '/icons/social-naver.png' },
  ];

  return (
    <div className={className}>
      <p className="font-medium text-[16px] leading-[16px] tracking-[-0.75px] text-gray-500 text-center">간편 인증</p>
      <div className="mt-4 flex-row justify-center gap-4">
        {socials.map((social) => (
          <button key={social.label} type="button" aria-label={social.label} disabled={!!social.onClick && (kakao.isPending || kakao.isSuccess)} onClick={social.onClick}>
            <img src={social.icon} alt="" className="size-12" />
          </button>
        ))}
      </div>
    </div>
  );
}
