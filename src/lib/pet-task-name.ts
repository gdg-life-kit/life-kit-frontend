// 반려동물 돌봄 업무 이름. 생활 정보에서 고른 종류로 정해지고(고양이 → 고양이 돌봄) 연필로도 바꿀 수 있습니다.
// 업무 등록 화면의 첫 번째 업무 이름으로 씁니다.
// ponytail: 이 브라우저에만 저장합니다. 다른 기기에서도 같아야 하면 백엔드에 저장할 곳을 요청하세요.
const KEY = 'petTaskName';
export const DEFAULT_PET_TASK = '반려동물 돌봄';

// 생활 정보 '종류' 항목에 "강아지, 고양이"처럼 쉼표로 저장합니다.
export const SPECIES_LABEL = '종류';
export const splitSpecies = (species?: string) =>
  (species ?? '').split(',').map((s) => s.trim()).filter(Boolean);
const fromSpecies = (species?: string) => {
  const list = splitSpecies(species);
  return list.length ? `${list.join('·')} 돌봄` : DEFAULT_PET_TASK;
};

/** 이 브라우저에서 정한 이름 → 저장된 종류로 만든 이름 → 기본값 */
export function getPetTaskName(species?: string) {
  try {
    return localStorage.getItem(KEY) || fromSpecies(species);
  } catch {
    return fromSpecies(species);
  }
}

/** 종류를 바꾸면 업무 이름도 그 종류로 바꿉니다. (강아지 → 강아지 돌봄, 강아지·고양이 → 강아지·고양이 돌봄) */
export const savePetSpecies = (species: string) => savePetTaskName(fromSpecies(species));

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
