import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router';

import { retryAfter } from '@/api/client';
import { account, auth } from '@/api/lifekit';
import { Button } from '@/components/Button';
import { BackButton } from '@/components/Header';
import { PhoneVerifyFields, usePhoneVerify } from '@/components/PhoneVerify';
import { Screen } from '@/components/Screen';
import { TextField } from '@/components/TextField';
import { text } from '@/constants/text';
import { cn } from '@/lib/cn';
import { josa } from '@/lib/josa';
import { useCooldown, waitText } from '@/lib/use-cooldown';
import { tokenStorage } from '@/lib/token-storage';

const MODES = { name: '이름', phone: '휴대폰 번호', password: '비밀번호' } as const;
type Mode = keyof typeof MODES | 'withdraw';

// 마이페이지 → 내 정보 관리(이름·휴대폰 번호·비밀번호 변경), 회원 탈퇴(?mode=withdraw)
// 모두 현재 비밀번호가 필요하고, 성공하면 서버가 모든 세션을 끊습니다.
// ponytail: 디자인이 없어 회원가입 화면 입력칸을 그대로 씁니다.
export default function AccountScreen() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [params, setParams] = useSearchParams();
  const mode = (params.get('mode') ?? 'name') as Mode;
  const me = useQuery({ queryKey: ['me'], queryFn: auth.me }).data;

  const verify = usePhoneVerify('PHONE_CHANGE');
  const [name, setName] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [passwordAgain, setPasswordAgain] = useState('');
  const [currentPassword, setCurrentPassword] = useState('');

  const cooldown = useCooldown();
  const save = useMutation({
    mutationFn: async () => {
      if (mode === 'name') await account.changeName({ currentPassword, name: name.trim() });
      if (mode === 'phone') await account.changePhone({ currentPassword, proofToken: await verify.proof() });
      if (mode === 'password') await account.changePassword({ currentPassword, newPassword });
      if (mode === 'withdraw') await account.withdraw(currentPassword);
    },
    // 429는 전역 알림창이 띄우지 않아서 여기서 남은 시간을 보여줍니다.
    meta: { cooldown: true },
    onError: (e) => retryAfter(e) && cooldown.start(retryAfter(e)),
    onSuccess: () => {
      tokenStorage.clear();
      queryClient.clear();
      if (mode === 'withdraw') {
        alert('탈퇴가 완료되었어요.');
        navigate('/', { replace: true });
      } else {
        alert(`${josa(MODES[mode], '을', '를')} 바꿨어요. 다시 로그인해 주세요.`);
        navigate('/login', { replace: true });
      }
    },
  });

  const missing = [
    [mode === 'name' && !name.trim(), '새 이름을 입력해주세요.'],
    [mode === 'phone' && !verify.send.isSuccess, '새 휴대폰 번호를 넣고 인증요청을 눌러주세요.'],
    [mode === 'phone' && verify.code.length !== 6, '인증번호 6자리를 입력해주세요.'],
    [mode === 'password' && newPassword.length < 10, '새 비밀번호는 10자 이상이에요.'],
    [mode === 'password' && newPassword !== passwordAgain, '새 비밀번호가 서로 달라요.'],
    [!currentPassword, '현재 비밀번호를 입력해주세요.'],
  ].find(([miss]) => miss)?.[1];

  const delegateOnly = me?.accountType === 'DELEGATE_ONLY';
  const withdraw = mode === 'withdraw';

  return (
    <Screen
      decor
      footer={
        !delegateOnly && (
          <>
            {missing && <p className="mb-2 font-medium text-[12px] text-slate text-center">{missing}</p>}
            {cooldown.left > 0 && <p className="mb-2 font-medium text-[12px] text-reject-text text-center">{waitText(cooldown.left)}</p>}
            <Button
              title={withdraw ? '탈퇴하기' : '변경하기'}
              disabled={!!missing || save.isPending || cooldown.left > 0}
              onClick={() => (!withdraw || confirm('정말 탈퇴할까요? 되돌릴 수 없어요.')) && save.mutate()}
            />
          </>
        )
      }
    >
      <BackButton />
      <p className={cn(text.pageTitle, 'mt-7')}>{withdraw ? '회원 탈퇴' : '내 정보 관리'}</p>
      {me && (
        <p className={cn(text.pageSubtitle, 'mt-2')}>
          {me.name} · {me.phoneMasked}
        </p>
      )}

      {delegateOnly ? (
        <p className="mt-6 font-medium text-[14px] text-gray-400">
          대리 전용 계정은 비밀번호가 없어서 여기서 바꾸거나 탈퇴할 수 없어요.
        </p>
      ) : (
        <>
          {withdraw ? (
            <div className="mt-6 gap-2 p-4 border border-danger rounded-xl bg-danger-bg">
              <p className="font-semibold text-[14px] text-danger">탈퇴하면 되돌릴 수 없어요.</p>
              <p className="font-medium text-[12px] leading-[18px] text-danger">
                생활 정보는 삭제되고, 대리인 연결과 공유 권한도 사라져요. 종료된 인계 기록만 남아요. 진행 중인 인계가
                있으면 먼저 종료해 주세요.
              </p>
            </div>
          ) : (
            <div className="mt-6 flex-row gap-2">
              {(Object.keys(MODES) as (keyof typeof MODES)[]).map((m) => (
                <Button
                  key={m}
                  title={MODES[m]}
                  size="sm"
                  variant={m === mode ? 'primary' : 'outline'}
                  className="flex-1 px-0"
                  onClick={() => setParams({ mode: m }, { replace: true })}
                />
              ))}
            </div>
          )}

          <div className="mt-6 gap-5">
            {mode === 'name' && (
              <TextField
                label="새 이름"
                placeholder="이름을 입력해주세요."
                autoComplete="name"
                maxLength={30}
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            )}
            {mode === 'phone' && <PhoneVerifyFields verify={verify} />}
            {mode === 'password' && (
              <>
                <TextField
                  label="새 비밀번호"
                  placeholder="10자 이상 입력해주세요."
                  type="password"
                  autoComplete="new-password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                />
                <TextField
                  label="새 비밀번호 재입력"
                  placeholder="비밀번호를 입력해주세요."
                  type="password"
                  autoComplete="new-password"
                  value={passwordAgain}
                  onChange={(e) => setPasswordAgain(e.target.value)}
                />
              </>
            )}
            <TextField
              label="현재 비밀번호"
              placeholder="지금 쓰는 비밀번호"
              type="password"
              autoComplete="current-password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
            />
          </div>
        </>
      )}
    </Screen>
  );
}
