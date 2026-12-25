import assert from 'node:assert/strict';
import { test } from 'node:test';

import { josa } from '../src/lib/josa.ts';

test('받침에 따라 조사를 고른다', () => {
  assert.equal(josa('이여름', '이', '가'), '이여름이');
  assert.equal(josa('민지', '이', '가'), '민지가');
  assert.equal(josa('한봄', '과', '와'), '한봄과');
  assert.equal(josa('김가을', '은', '는'), '김가을은');
  assert.equal(josa('고양이 밥 주기', '을', '를'), '고양이 밥 주기를');
  assert.equal(josa('Kim', '이', '가'), 'Kim가');
});
