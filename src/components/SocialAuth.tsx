// TODO: 간편 인증(SDK) 연동 전이라 버튼만 둡니다.
const SOCIALS = [
  { label: '카카오로 인증', icon: '/icons/social-kakao.png' },
  { label: '구글로 인증', icon: '/icons/social-google.png' },
  { label: '네이버로 인증', icon: '/icons/social-naver.png' },
];

// 피그마 회원가입의 "간편 인증" 버튼 3개
export function SocialAuth({ className }: { className?: string }) {
  return (
    <div className={className}>
      <p className="font-medium text-[16px] leading-[16px] tracking-[-0.75px] text-gray-500 text-center">간편 인증</p>
      <div className="mt-4 flex-row justify-center gap-4">
        {SOCIALS.map((social) => (
          <button key={social.label} type="button" aria-label={social.label}>
            <img src={social.icon} alt="" className="size-12" />
          </button>
        ))}
      </div>
    </div>
  );
}
