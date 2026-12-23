// 공유 종료일: 화면은 2027.01.31, API는 2027-01-31 (한국 시간 기준 날짜)
export const toApiDate = (input: string) => {
  const date = input.trim().replace(/[./]/g, '-');
  return /^\d{4}-\d{2}-\d{2}$/.test(date) ? date : null;
};
export const toInputDate = (date: string | null | undefined) => date?.replaceAll('-', '.') ?? '';
