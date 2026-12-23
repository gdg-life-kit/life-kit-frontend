import { useNavigate, useSearchParams } from 'react-router';

import { Button } from '@/components/Button';
import { BackButton } from '@/components/Header';
import { Screen } from '@/components/Screen';
import { TextField } from '@/components/TextField';
import { text } from '@/constants/text';
import { cn } from '@/lib/cn';

const CALENDAR = '/icons/calendar.png';
const CAMERA = '/icons/camera.png';

// 피그마: 01-1 · 생활정보 등록 (주거 관리 정보 / 계약·납부 일정)
// 디자인의 "가스 차단 위치 입력를 입력해주세요" 같은 오타는 고쳐서 넣었습니다.
type FormType = 'home' | 'contract';
type Form = {
  title: string;
  fields: { label: string; placeholder: string; icon?: string }[];
  detailTitle: string;
  details: string[];
};

const FORMS: Record<FormType, Form> = {
  home: {
    title: '주거 관리 정보',
    fields: [
      { label: '공동현관 비밀번호', placeholder: '입력' },
      { label: '도어락 안내', placeholder: '예) 비밀번호, 지문, 카드' },
    ],
    detailTitle: '설비 점검 및 차단 위치',
    details: ['전기 차단기 위치를 입력해주세요', '가스 차단 위치를 입력해주세요', '추가 안내사항을 입력해주세요'],
  },
  contract: {
    title: '계약·납부 일정',
    fields: [
      { label: '월세 납부일', placeholder: '입력', icon: CALENDAR },
      { label: '관리비 납부일', placeholder: '입력', icon: CALENDAR },
    ],
    detailTitle: '계약 정보',
    details: ['계약 만료일', '집주인 연락처', '추가 안내사항 입력'],
  },
};

const isFormType = (type: string | null): type is FormType => !!type && type in FORMS;

export default function LifeInfoScreen() {
  const type = useSearchParams()[0].get('type');
  return isFormType(type) ? <LifeInfoForm type={type} /> : <PetInfoScreen />;
}

// 마이페이지 → 주거 관리 정보 / 계약·납부 일정
function LifeInfoForm({ type }: { type: FormType }) {
  const navigate = useNavigate();
  const form = FORMS[type];

  return (
    <Screen
      footer={
        <>
          {/* TODO: 생활 정보 저장 API 연동 */}
          <Button title="저장" onClick={() => navigate(-1)} />
          <p className="mt-2 font-normal text-[13px] text-slate text-center">정보는 이후에도 수정할 수 있어요.</p>
        </>
      }
    >
      <BackButton />
      <p className={cn(text.pageTitle, 'mt-7')}>생활 정보 관리</p>
      <p className="mt-2 font-normal text-[15px] leading-[18px] text-slate">비상상황에 필요한 생활 정보를 미리 등록해주세요</p>

      <div className="mt-8 px-4 pt-[18px] pb-5 border border-deep-green rounded-[18px] bg-mint">
        <div className="flex-row items-center gap-[11px]">
          <p className="font-bold text-[20px] leading-[22px] text-ink">{form.title}</p>
          <img src="/icons/pencil-circle.png" alt="" className="size-5" />
        </div>
        {form.fields.map((field, index) => (
          <label key={field.label} className={cn('mt-3 gap-1', index > 0 && 'mt-5')}>
            <span className="font-normal text-[16px] leading-[19px] text-[rgba(29,36,46,0.57)]">{field.label}</span>
            <IconInput placeholder={field.placeholder} icon={field.icon} />
          </label>
        ))}
      </div>

      <div className="mt-5 px-4 pt-[25px] pb-[31px] border border-deep-green rounded-xl bg-mint">
        <p className="font-bold text-[20px] leading-[24px] text-title">{form.detailTitle}</p>
        <div className="mt-3 gap-6">
          {form.details.map((placeholder) => (
            // TODO: 사진 첨부 연동
            <IconInput key={placeholder} placeholder={placeholder} label={placeholder} icon={CAMERA} />
          ))}
        </div>
      </div>
    </Screen>
  );
}

function IconInput({ placeholder, label, icon }: { placeholder: string; label?: string; icon?: string }) {
  return (
    <div className="h-10 flex-row items-center pl-[11px] pr-[10px] border border-gray-200 rounded-[10px] bg-white">
      <input
        className="flex-1 min-w-0 h-full font-normal text-[12px] text-ink placeholder:text-slate"
        placeholder={placeholder}
        aria-label={label}
      />
      {icon && <img src={icon} alt="" className="size-6" />}
    </div>
  );
}

// 피그마: 01-1 · 생활정보 등록 (반려동물 정보)
// 저장 버튼은 디자인에 없어서 다른 등록 화면(01-2, 01-3)과 같은 하단 버튼으로 추가했습니다.
function PetInfoScreen() {
  const navigate = useNavigate();

  return (
    <Screen
      footer={
        <>
          <p className="mb-2 font-normal text-[12px] text-slate text-center">정보는 이후에도 수정할 수 있어요.</p>
          {/* TODO: 생활 정보 저장 API 연동 */}
          <Button title="저장" onClick={() => navigate(-1)} />
        </>
      }
    >
      <BackButton />
      <p className={cn(text.pageTitle, 'mt-7')}>생활 정보 등록</p>
      <p className="mt-[15px] font-normal text-[16px] text-slate">비상상황에 필요한 생활 정보를 미리 등록해주세요</p>

      <div className="mt-10 px-[18px] pt-3 pb-[23px] border border-deep-green rounded-[18px] bg-mint">
        <div className="flex-row items-center gap-[5px]">
          <p className={text.sectionTitle}>반려동물 정보</p>
          <img src="/icons/pencil.png" alt="" className="size-6" />
        </div>
        <PetField label="반려동물 이름" placeholder="예 ) 보리" />
        <PetField label="종 및 특이사항" placeholder="예 ) 말티즈 • 심장이 약해요" />
      </div>

      <div className="mt-[15px] px-[10px] pt-[13px] pb-6 rounded-[18px] bg-white">
        <p className={text.sectionTitle}>돌봄 및 관리 정보</p>
        <div className="mt-[14px] gap-3">
          <TextField label="사료 위치 및 사료 정보" placeholder="보관 장소, 급여량과 횟수" {...smallInput} />
          <TextField label="반려동물 질병관리" placeholder="병력, 단골 병원, 주의사항" {...smallInput} />
          <TextField label="복용 약" placeholder="약 이름, 복용 시간과 용량" {...smallInput} />
        </div>
      </div>
    </Screen>
  );
}

// 이 화면의 입력창은 안내 문구가 12pt로 작습니다.
const smallInput = {
  labelClassName: 'font-semibold',
  className: 'text-[12px] placeholder:text-gray-300',
};

// 초록 카드 안의 테두리 없는 입력창 (피그마에서도 Input_button이 아닌 별도 모양)
function PetField({ label, placeholder }: { label: string; placeholder: string }) {
  return (
    <label className="mt-4 gap-2">
      <span className="font-medium text-[14px] text-deep-green">{label}</span>
      <input
        className="h-[42px] px-[7px] rounded-[10px] bg-white font-normal text-[12px] text-ink placeholder:text-gray-300"
        placeholder={placeholder}
      />
    </label>
  );
}
