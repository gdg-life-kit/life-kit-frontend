import { useMutation, useQuery } from '@tanstack/react-query';
import { useState, type ChangeEvent, type InputHTMLAttributes } from 'react';
import { useNavigate, useSearchParams } from 'react-router';

import { lifeEntries, type Category } from '@/api/lifekit';
import { Button } from '@/components/Button';
import { BackButton } from '@/components/Header';
import { Screen } from '@/components/Screen';
import { TextField } from '@/components/TextField';
import { text } from '@/constants/text';
import { cn } from '@/lib/cn';
import { getPetTaskName, PET_SPECIES, savePetSpecies, savePetTaskName, SPECIES_LABEL } from '@/lib/pet-task-name';

const CALENDAR = '/icons/calendar.png';
const CAMERA = '/icons/camera.png';

// 피그마: 01-1 · 생활정보 등록 (주거 관리 정보 / 계약·납부 일정)
// 디자인의 "가스 차단 위치 입력를 입력해주세요" 같은 오타는 고쳐서 넣었습니다.
type FormType = 'home' | 'contract';
type Form = {
  category: Category;
  title: string;
  fields: { label: string; placeholder: string; icon?: string }[];
  detailTitle: string;
  details: { label: string; placeholder: string }[];
};

const FORMS: Record<FormType, Form> = {
  home: {
    category: 'HOME',
    title: '주거 관리 정보',
    fields: [
      { label: '공동현관 비밀번호', placeholder: '입력' },
      { label: '도어락 안내', placeholder: '예) 비밀번호, 지문, 카드' },
    ],
    detailTitle: '설비 점검 및 차단 위치',
    details: [
      { label: '전기 차단기 위치', placeholder: '전기 차단기 위치를 입력해주세요' },
      { label: '가스 차단 위치', placeholder: '가스 차단 위치를 입력해주세요' },
      { label: '추가 안내사항', placeholder: '추가 안내사항을 입력해주세요' },
    ],
  },
  contract: {
    category: 'BILL',
    title: '계약·납부 일정',
    fields: [
      { label: '월세 납부일', placeholder: '입력', icon: CALENDAR },
      { label: '관리비 납부일', placeholder: '입력', icon: CALENDAR },
    ],
    detailTitle: '계약 정보',
    details: [
      { label: '계약 만료일', placeholder: '계약 만료일' },
      { label: '집주인 연락처', placeholder: '집주인 연락처' },
      { label: '추가 안내사항', placeholder: '추가 안내사항 입력' },
    ],
  },
};

const isFormType = (type: string | null): type is FormType => !!type && type in FORMS;

// 입력칸 하나 = 생활 정보 한 항목(label). LIFE-01로 채우고, 바뀐 칸만 LIFE-02 등록 / LIFE-03 수정 / LIFE-04 삭제합니다.
function useLifeForm(category: Category) {
  const navigate = useNavigate();
  const entries = useQuery({ queryKey: ['life-entries'], queryFn: lifeEntries.list }).data?.items;
  const [edits, setEdits] = useState<Record<string, string>>({});
  const saved = (label: string) => entries?.find((e) => e.category === category && e.label === label);

  const set = (label: string, value: string) => setEdits((prev) => ({ ...prev, [label]: value }));
  const bind = (label: string) => ({
    value: edits[label] ?? saved(label)?.value ?? '',
    onChange: (e: ChangeEvent<HTMLInputElement>) => set(label, e.target.value),
  });

  const save = useMutation({
    mutationFn: () =>
      Promise.all(
        Object.entries(edits).map(([label, raw]) => {
          const old = saved(label);
          const value = raw.trim();
          if (old?.value === value) return;
          if (old) return value ? lifeEntries.edit({ ...old, value }) : lifeEntries.remove(old.entryId);
          if (value) return lifeEntries.add({ category, label, value });
        }),
      ),
    onSuccess: () => navigate(-1),
  });

  return { bind, set, save, ready: !!entries };
}

export default function LifeInfoScreen() {
  const type = useSearchParams()[0].get('type');
  return isFormType(type) ? <LifeInfoForm type={type} /> : <PetInfoScreen />;
}

// 마이페이지 → 주거 관리 정보 / 계약·납부 일정
function LifeInfoForm({ type }: { type: FormType }) {
  const form = FORMS[type];
  const { bind, save, ready } = useLifeForm(form.category);
  // 피그마(283:1253)에서 계약·납부 화면만 제목·첫 카드 간격, 모서리(12), 입력칸(42px, 테두리 없음), 글자(14px)가 다릅니다.
  const contract = type === 'contract';

  return (
    <Screen
      footer={
        <>
          <Button title="저장" disabled={!ready || save.isPending} onClick={() => save.mutate()} />
          <p className="mt-2 font-normal text-[13px] text-slate text-center">정보는 이후에도 수정할 수 있어요.</p>
        </>
      }
    >
      <BackButton />
      <p className={cn(text.pageTitle, contract ? 'mt-[15px]' : 'mt-7')}>생활 정보 관리</p>
      <p className={cn('font-normal text-[15px] leading-[18px] text-slate', contract ? 'mt-[13px]' : 'mt-2')}>
        비상상황에 필요한 생활 정보를 미리 등록해주세요
      </p>

      <div
        className={cn(
          'border border-deep-green bg-mint',
          contract ? 'mt-3 mx-0.5 px-[18px] pt-3 pb-4 rounded-xl' : 'mt-8 px-4 pt-[18px] pb-5 rounded-[18px]',
        )}
      >
        <div className="flex-row items-center gap-[11px]">
          <p className="font-bold text-[20px] leading-[22px] text-ink">{form.title}</p>
          <img src="/icons/pencil-circle.png" alt="" className="size-5" />
        </div>
        {form.fields.map((field, index) => (
          <label
            key={field.label}
            className={cn(contract ? 'gap-2' : 'gap-1', index === 0 ? (contract ? 'mt-[18px]' : 'mt-3') : contract ? 'mt-4' : 'mt-5')}
          >
            <span
              className={cn(
                'font-normal text-[rgba(29,36,46,0.57)]',
                contract ? 'text-[14px] leading-[17px]' : 'text-[16px] leading-[19px]',
              )}
            >
              {field.label}
            </span>
            <IconInput
              placeholder={field.placeholder}
              icon={field.icon}
              className={contract ? 'h-[42px] border-transparent' : undefined}
              {...bind(field.label)}
            />
          </label>
        ))}
      </div>

      <div className={cn('px-4 pt-[25px] pb-[31px] border border-deep-green rounded-xl bg-mint', contract ? 'mt-12' : 'mt-5')}>
        <p className="font-bold text-[20px] leading-[24px] text-title">{form.detailTitle}</p>
        <div className="mt-3 gap-6">
          {form.details.map((detail) => (
            // ponytail: 명세 v0.4는 텍스트만 저장합니다. 사진 첨부는 API가 생기면 연결
            <IconInput
              key={detail.label}
              placeholder={detail.placeholder}
              aria-label={detail.label}
              icon={CAMERA}
              {...bind(detail.label)}
            />
          ))}
        </div>
      </div>
    </Screen>
  );
}

function IconInput({ icon, className, ...rest }: InputHTMLAttributes<HTMLInputElement> & { icon?: string }) {
  return (
    <div className={cn('h-10 flex-row items-center pl-[11px] pr-[10px] border border-gray-200 rounded-[10px] bg-white', className)}>
      <input className="flex-1 min-w-0 h-full font-normal text-[12px] text-ink placeholder:text-slate" {...rest} />
      {icon && <img src={icon} alt="" className="size-6" />}
    </div>
  );
}

// 피그마: 01-1 · 생활정보 등록 (반려동물 정보, 144:2402). 돌봄 및 관리 정보 카드는 피그마에서도 흰색입니다.
function PetInfoScreen() {
  const { bind, set, save, ready } = useLifeForm('PET');
  // 고른 종류로 업무 이름이 정해지고(고양이 → 고양이 돌봄), 연필로 직접 바꿀 수도 있습니다.
  const species = bind(SPECIES_LABEL).value;
  const [renamed, setPetTask] = useState<string>();
  const petTask = renamed ?? getPetTaskName(species);
  const [renaming, setRenaming] = useState(false);

  return (
    <Screen
      footer={
        <>
          <Button title="저장" disabled={!ready || save.isPending} onClick={() => save.mutate()} />
          <p className="mt-1 font-normal text-[12px] text-slate text-center">정보는 이후에도 수정할 수 있어요.</p>
        </>
      }
    >
      <BackButton />
      <p className={cn(text.pageTitle, 'mt-[18px]')}>생활 정보 관리</p>
      <p className="mt-2 font-normal text-[16px] text-slate">비상상황에 필요한 생활 정보를 미리 등록해주세요</p>

      <div className="mt-3 px-[18px] pt-3 pb-[23px] border border-deep-green rounded-[18px] bg-mint">
        <div className="flex-row items-center gap-[5px]">
          <p className={text.sectionTitle}>반려동물 정보</p>
          <button type="button" aria-label="업무 이름 바꾸기" onClick={() => setRenaming(true)}>
            <img src="/icons/pencil.png" alt="" className="size-6" />
          </button>
        </div>
        {renaming ? (
          <input
            autoFocus
            aria-label="업무 이름"
            maxLength={50}
            defaultValue={petTask}
            className="mt-1 h-7 px-2 rounded-lg bg-white font-medium text-[12px] text-ink"
            onBlur={(e) => {
              setPetTask(savePetTaskName(e.target.value));
              setRenaming(false);
            }}
            onKeyDown={(e) => e.key === 'Enter' && e.currentTarget.blur()}
          />
        ) : (
          <p className="mt-1 font-medium text-[12px] leading-[14px] text-mute-green">업무 이름 · {petTask}</p>
        )}
        {/* 나연님 피그마 댓글: 종류 버튼 */}
        <div role="radiogroup" aria-label="반려동물 종류" className="mt-4 flex-row gap-2">
          {PET_SPECIES.map((s) => (
            <button
              key={s}
              type="button"
              role="radio"
              aria-checked={species === s}
              className={cn(
                'h-8 px-4 justify-center rounded-full border font-medium text-[13px]',
                species === s ? 'border-deep-green bg-deep-green text-white' : 'border-gray-200 bg-white text-ink',
              )}
              onClick={() => {
                set(SPECIES_LABEL, s);
                setPetTask(savePetSpecies(s));
              }}
            >
              {s}
            </button>
          ))}
        </div>
        <PetField label="반려동물 이름" placeholder="예 ) 보리" {...bind('반려동물 이름')} />
        <PetField label="종 및 특이사항" placeholder="예 ) 말티즈 • 심장이 약해요" {...bind('종 및 특이사항')} />
      </div>

      <div className="mt-2 mr-1 px-[10px] pt-[13px] pb-[22px] rounded-[18px] bg-white">
        <p className={text.sectionTitle}>돌봄 및 관리 정보</p>
        <div className="mt-[14px] gap-3">
          <TextField
            label="사료 위치 및 사료 정보"
            placeholder="보관 장소, 급여량과 횟수"
            {...smallInput}
            {...bind('사료 위치 및 사료 정보')}
          />
          <TextField
            label="반려동물 질병관리"
            placeholder="병력, 단골 병원, 주의사항"
            {...smallInput}
            {...bind('반려동물 질병관리')}
          />
          <TextField label="복용 약" placeholder="약 이름, 복용 시간과 용량" {...smallInput} {...bind('복용 약')} />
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
function PetField({ label, ...rest }: InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  return (
    <label className="mt-4 gap-2">
      <span className="font-medium text-[14px] text-deep-green">{label}</span>
      <input
        className="h-[42px] px-[7px] rounded-[10px] bg-white font-normal text-[12px] text-ink placeholder:text-gray-300"
        {...rest}
      />
    </label>
  );
}
