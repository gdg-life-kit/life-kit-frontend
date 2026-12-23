import { useNavigate } from 'react-router';

import { Button } from '@/components/Button';
import { CheckBox } from '@/components/CheckBox';
import { AppHeader } from '@/components/Header';
import { Screen } from '@/components/Screen';
import { TextField } from '@/components/TextField';

// TODO: API 연동 전 임시 데이터
const userName = '민지';
const progress = { done: 1, total: 2 };

// 피그마: 03. 일반사용자 홈화면 ver1 (139:502)
export default function HomeScreen() {
  const navigate = useNavigate();

  return (
    <Screen>
      <AppHeader />

      <p className="mt-4 font-bold text-[32px] leading-[38px] text-deep-green">{userName}, 안녕하세요!</p>
      <p className="mt-2 font-semibold text-[16px] text-gray-400">오늘도 일상을 안전하게 지켜드릴게요.</p>

      <div className="mt-18 pl-[17px] pr-4 py-[15px] rounded-xl bg-home-bg">
        <div className="flex-row items-center justify-between">
          <div>
            <p className="font-bold text-[20px] leading-[23px] text-gray-600">집을 비우시나요?</p>
            <p className="mt-1 font-semibold text-[12px] leading-[14px] text-gray-500">담당자에게 돌봄과 관리를 안전하게 넘겨요.</p>
          </div>
          <img src="/images/home-hero.png" alt="" className="w-17 h-14" />
        </div>
        <Button title="인계 시작하기" size="md" className="mt-6 border-leaf bg-leaf" onClick={() => navigate('/emergency-transfer')} />
      </div>

      <div className="mt-6 pl-[18px] pr-[15px] pt-[19px] pb-5 rounded-xl bg-white">
        <div className="flex-row items-center justify-between">
          <p className="font-bold text-[20px] text-ink">준비 상태</p>
          <p className="font-semibold text-[16px] text-deep-green">
            {progress.done} / {progress.total} 완료
          </p>
        </div>
        <div className="h-2 mt-2 rounded-full bg-leaf-track overflow-hidden">
          <div className="h-full rounded-full bg-leaf" style={{ width: `${(progress.done / progress.total) * 100}%` }} />
        </div>

        <div className="mt-4 flex-row items-center gap-2">
          <CheckBox checked />
          <p className="flex-1 font-semibold text-[16px] text-ink">생활 정보 등록</p>
          <p className="mr-[15px] font-semibold text-[16px] text-gray-400">완료</p>
        </div>
        <div className="h-px mt-3 bg-beige" />
        <div className="mt-2 flex-row items-center gap-2">
          <CheckBox checked={false} />
          <div className="flex-1">
            <p className="font-semibold text-[16px] text-ink">담당자 지정</p>
            <p className="font-semibold text-[12px] text-gray-400">비상 시 연락할 사람을 정해요</p>
          </div>
          <Button title="지정하기" size="sm" className="w-20" onClick={() => navigate('/task-assignee')} />
        </div>
      </div>

      <div className="mt-6">
        <TextField label="진행 중인 인계" placeholder="진행 중인 인계가 없습니다." readOnly />
      </div>
    </Screen>
  );
}
