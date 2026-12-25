// 이름 받침에 맞는 조사를 붙입니다. josa('이여름', '이', '가') → '이여름이', josa('민지', '이', '가') → '민지가'
// 한글이 아닌 글자로 끝나면 받침 없는 쪽을 씁니다.
export function josa(word: string, withBatchim: string, withoutBatchim: string) {
  const code = word.charCodeAt(word.length - 1) - 0xac00;
  const hasBatchim = code >= 0 && code <= 11171 && code % 28 !== 0;
  return word + (hasBatchim ? withBatchim : withoutBatchim);
}
