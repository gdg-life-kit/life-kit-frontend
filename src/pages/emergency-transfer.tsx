import { useMutation, useQuery } from '@tanstack/react-query';
import { useNavigate } from 'react-router';

import { delegations, tasks } from '@/api/lifekit';
import { Button } from '@/components/Button';
import { BackButton } from '@/components/Header';
import { Screen } from '@/components/Screen';
import { Switch } from '@/components/Switch';
import { text } from '@/constants/text';
import { cn } from '@/lib/cn';

const STATUS = { PENDING: '수락 대기', PENDING_VERIFICATION: '인증 대기', ACTIVE: '연결 완료' } as const;

// 피그마: 02 · 비상 인계 설정
export default function EmergencyTransferScreen() {
  const navigate = useNavigate();
  const openShareSettings = () => navigate('/share-settings');
  // DEL-02 내가 보낸 연결 중 살아 있는 것 (본인당 한 개) + TASK-01
  const proxy = useQuery({ queryKey: ['delegations'], queryFn: delegations.list }).data?.items.find(
    (d) => d.direction === 'SENT' && d.status in STATUS,
  );
  const taskList = useQuery({ queryKey: ['tasks'], queryFn: tasks.list });
  const requests = taskList.data?.items ?? [];
  const connected = taskList.data?.activeDelegation;
  // 업무별 대리 허용. 버전을 연결 전체가 같이 쓰므로 저장 중·재조회 중에는 모든 스위치를 잠급니다.
  // 409(설정 변경 등)는 전역 알림창이 서버 안내를 보여주고, 전역 onSettled가 목록·홈을 다시 불러옵니다. 자동 재시도는 하지 않습니다.
  const permission = useMutation({
    mutationFn: ({ taskId, allowDelegate }: { taskId: string; allowDelegate: boolean }) =>
      tasks.setPermission(taskId, { delegationId: connected!.delegationId, settingsVersion: connected!.settingsVersion, allowDelegate }),
  });
  // DEL-04 · TASK-04: 되돌릴 수 없어서 한 번 묻습니다. 목록은 전역 onSettled가 다시 불러옵니다.
  const revoke = useMutation({ mutationFn: delegations.revoke });
  const removeTask = useMutation({ mutationFn: tasks.remove });
  const ask = (message: string, run: () => void) => window.confirm(message) && run();

  return (
    <Screen
      footer={
        <>
          <p className="mb-2 font-normal text-[12px] text-gray-600 text-center">담당자는 휴대폰 비상연락처에 없어도 돼요.</p>
          <Button title="편집하기" variant="outline" size="md" bold onClick={openShareSettings} />
        </>
      }
    >
      <BackButton />
      <p className={cn(text.pageTitle, 'mt-7')}>비상 인계 설정</p>
      <p className={text.pageSubtitle}>누가 어떤 업무를 맡을지 미리 등록해주세요.</p>

      <div className="h-22 mt-[30px] flex-row items-center justify-between px-[15px] rounded-xl bg-mint-light">
        <div>
          <p className="font-medium text-[12px] text-deep-green">인계 대리인</p>
          <p className="mt-[6px] font-bold text-[20px] leading-[24px] text-black">{proxy?.delegateName ?? '미지정'}</p>
          {/* 명세 응답에 대리인 번호가 없어서 연결 상태를 보여줍니다. */}
          <p className="font-normal text-[12px] text-mute-green">
            {proxy ? STATUS[proxy.status as keyof typeof STATUS] : '대리인을 지정해주세요'}
          </p>
        </div>
        <Button
          title={proxy ? '변경' : '지정'}
          variant="outline"
          size="sm"
          className="h-7 bg-white"
          onClick={() => navigate('/proxy-designate')}
        />
      </div>
      {proxy && (
        <div className="mt-1 flex-row justify-between">
          <p className="font-normal text-[12px] text-slate">휴대폰 비상연락처에도 {proxy.delegateName}님을 등록하세요.</p>
          <button
            type="button"
            disabled={revoke.isPending}
            onClick={() => ask(`${proxy.delegateName}님과의 연결을 끊을까요?`, () => revoke.mutate(proxy.delegationId))}
            className="font-medium text-[12px] text-slate underline"
          >
            {proxy.status === 'ACTIVE' ? '연결 해제' : '요청 취소'}
          </button>
        </div>
      )}

      <p className="mt-12 font-bold text-[19px] text-title">대리 요청 업무</p>
      {/* 기존 업무는 대리인 연결 후에도 자동으로 허용되지 않습니다. */}
      {!!connected?.unallowedTaskCount && (
        <p className="mt-2 font-medium text-[12px] text-warning-text">
          대리인이 요청할 수 없는 업무가 {connected.unallowedTaskCount}개 있어요. 업무별 권한을 확인해 주세요.
        </p>
      )}
      <div className="mt-2 gap-5">
        {requests.map((request) => (
          <div key={request.taskId} className="border border-gray-200 rounded-xl bg-white">
            <div className="h-20 flex-row justify-between pl-4 pr-2 pt-[14px]">
              <div className="gap-2">
                <p className="font-bold text-[16px] text-title">{request.title}</p>
                <div className="flex-row gap-3 font-medium text-[12px] text-gray-500">
                  <button type="button" onClick={() => navigate(`/task-assignee?taskId=${request.taskId}`)}>
                    수정
                  </button>
                  <button
                    type="button"
                    disabled={removeTask.isPending}
                    onClick={() => ask(`'${request.title}' 업무를 삭제할까요?`, () => removeTask.mutate(request.taskId))}
                  >
                    삭제
                  </button>
                </div>
              </div>
              <div className="items-end gap-2">
                <div className="h-6 justify-center px-[11px] rounded-full bg-mint-light">
                  <p className="font-medium text-[12px] text-mute-green">담당자: {request.assigneeName}</p>
                </div>
                <button
                  type="button"
                  onClick={() => navigate(`/task-share?taskId=${request.taskId}`)}
                  className="font-bold text-[14px] text-slate"
                >
                  공유할 정보 설정 →
                </button>
              </div>
            </div>
            {connected && (
              <div className="flex-row items-center justify-between px-4 py-[10px] border-t border-gray-200">
                <p className="font-medium text-[12px] text-gray-600">{connected.delegateName}님에게 요청 허용</p>
                <Switch
                  label={`${request.title} 대리인에게 요청 허용`}
                  value={request.allowDelegate}
                  disabled={permission.isPending || taskList.isFetching}
                  onChange={(allowDelegate) => permission.mutate({ taskId: request.taskId, allowDelegate })}
                />
              </div>
            )}
          </div>
        ))}

        <button
          type="button"
          onClick={openShareSettings}
          className="h-18 flex-row items-center pl-4 pr-[15px] border border-yellow rounded-xl bg-white"
        >
          <div className="flex-1 gap-[6px]">
            <p className="font-bold text-[16px] text-title">업무 정보 공유 설정</p>
            <p className="font-normal text-[14px] text-gray-500">공개 정보와 종료일을 정하세요.</p>
          </div>
          <img src="/icons/chevron-right-lg.png" alt="" className="size-8" />
        </button>
      </div>
    </Screen>
  );
}
