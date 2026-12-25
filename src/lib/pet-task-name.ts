// 반려동물 돌봄 업무 이름. 생활 정보의 연필로 바꾸고, 업무 등록 화면의 첫 번째 업무 이름으로 씁니다.
// ponytail: 이 브라우저에만 저장합니다. 다른 기기에서도 같아야 하면 백엔드에 저장할 곳을 요청하세요.
const KEY = 'petTaskName';
export const DEFAULT_PET_TASK = '반려동물 돌봄';

export function getPetTaskName() {
  try {
    return localStorage.getItem(KEY) || DEFAULT_PET_TASK;
  } catch {
    return DEFAULT_PET_TASK;
  }
}

/** 저장하고 실제로 쓰일 이름을 돌려줍니다. 비우면 기본값으로 돌아갑니다. */
export function savePetTaskName(input: string) {
  const name = input.trim().slice(0, 50) || DEFAULT_PET_TASK;
  try {
    if (name === DEFAULT_PET_TASK) localStorage.removeItem(KEY);
    else localStorage.setItem(KEY, name);
  } catch {
    // 저장소를 못 쓰면 이번 화면에서만 바뀝니다.
  }
  return name;
}
