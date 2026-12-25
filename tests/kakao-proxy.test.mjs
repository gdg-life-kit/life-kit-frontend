import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readFileSync } from 'node:fs';

process.env.VITE_API_BASE_URL = 'https://backend.example.org/api/v1';
const { default: start } = await import('../api/kakao-start.js');
const { default: exchange } = await import('../api/kakao-exchange.js');
const config = JSON.parse(readFileSync(new URL('../vercel.json', import.meta.url)));
const headers = { 'x-kakao-flow': '1', 'sec-fetch-site': 'same-origin' };
const cookie = 'lk_kakao=test; Path=/api/v1/auth/kakao; HttpOnly; Secure; SameSite=Lax; Max-Age=300';

async function send(handler, options = {}) {
  const res = {
    headers: {},
    setHeader(k, v) { this.headers[k] = v; },
    end(body) { this.json = JSON.parse(body); },
  };
  await handler({method: 'POST', headers, ...options}, res);
  return res;
}

test('Vercel routes precede SPA fallback', () => {
  for (const [i, action] of ['start','exchange'].entries()) {
    assert.deepEqual(config.rewrites[i], { source: '/api/v1/auth/kakao/'+action, destination: '/api/kakao-'+action });
  }
});
test('start forwards only the flow cookie', async t => {
  const f = t.mock.method(globalThis, 'fetch', async () =>
    Response.json({authorizationUrl: 'https://kauth.kakao.com'}, {headers: {'Set-Cookie': cookie}}));
  const result = await send(start);
  assert.equal(result.headers['Set-Cookie'],cookie);
  assert.equal(result.headers['Cache-Control'],'no-store');
  assert.equal(f.mock.calls[0].arguments[0],'https://backend.example.org/api/v1/auth/kakao/start');
});
for (const status of [200, 202]) {
  test('exchange preserves status and clears temporary cookie '+status, async t => {
    const cleared = cookie.replace('=test;', '=;').replace('300','0');
    const f = t.mock.method(globalThis,'fetch', async () =>
      Response.json(status === 200 ? {accessToken:'a'} : {signupToken:'b'}, {status,headers:{'Set-Cookie':cleared}}));
    const body = {code:'demo',state:'test'};
    const result = await send(exchange,{headers:{...headers,cookie:'other=secret; lk_kakao=test',authorization:'Bearer old'},body});
    assert.equal(result.statusCode,status);
    assert.equal(result.headers['Set-Cookie'],cleared);
    const [url, opts] = f.mock.calls[0].arguments;
    assert.equal(url,'https://backend.example.org/api/v1/auth/kakao/exchange');
    assert.equal(opts.headers.Cookie,'lk_kakao=test');
    assert.equal(opts.headers.Authorization,undefined);
    assert.deepEqual(JSON.parse(opts.body),body);
  });
}
test('reject missing cookie, wrong method, cross-site request before upstream call', async t => {
  const f = t.mock.method(globalThis,'fetch',async () => Response.json({}));
  assert.equal((await send(exchange)).json.code,'KAKAO_INVALID_FLOW');
  assert.equal((await send(start,{method:'GET'})).statusCode,405);
  assert.equal((await send(start,{headers:{...headers,'sec-fetch-site':'cross-site'}})).statusCode,403);
  assert.equal(f.mock.callCount(),0);
});
