const prefix = '/api/v1/auth/kakao/';
const actions = ['start', 'exchange'];

async function readBody(req) {
  // Vercel may already have parsed the JSON. Vite supplies a Node stream.
  if (req.body != null) {
    return typeof req.body === 'string' ? req.body : JSON.stringify(req.body);
  }
  const chunks = [];
  let size = 0;
  for await (const chunk of req) {
    size += chunk.length;
    if (size > 16384) throw new Error('Payload too large');
    chunks.push(chunk);
  }
  return Buffer.concat(chunks).toString('utf8');
}

export function kakaoHandler(action, baseURL = process.env.VITE_API_BASE_URL) {
  if (!actions.includes(action)) throw new Error('Unsupported Kakao route');
  return async (req, res) => {
    res.setHeader('Cache-Control', 'no-store');
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    const fail = (status, code) => {
      res.statusCode = status;
      res.end(JSON.stringify({ code }));
    };
    if (req.method !== 'POST') return fail(405, 'METHOD_NOT_ALLOWED');
    if (req.headers['x-kakao-flow'] !== '1' ||
        (req.headers['sec-fetch-site'] && req.headers['sec-fetch-site'] !== 'same-origin')) {
      return fail(403, 'FORBIDDEN');
    }
    const headers = { Accept: 'application/json' };
    let body;
    if (action === 'exchange') {
      const cookie = req.headers.cookie?.split(';').map(s => s.trim()).find(s => s.startsWith('lk_kakao='));
      if (!cookie) return fail(400, 'KAKAO_INVALID_FLOW');
      headers.Cookie = cookie;
      headers['Content-Type'] = 'application/json';
      try {
        body = await readBody(req);
      } catch {
        return fail(400, 'KAKAO_INVALID_FLOW');
      }
    }
    try {
      const target = new URL(baseURL || 'https://life-kit-api.duckdns.org/api/v1');
      const local = target.protocol === 'http:' && ['localhost', '127.0.0.1'].includes(target.hostname);
      if ((!local && target.protocol !== 'https:') || target.username || target.password ||
          !/^\/api\/v1\/?$/.test(target.pathname) || target.search || target.hash) {
        return fail(500, 'KAKAO_PROXY_CONFIG');
      }
      const upstream = await fetch(target.origin + prefix + action, {
        method: 'POST', headers, body, redirect: 'error', signal: AbortSignal.timeout(25000),
      });
      if (!upstream.headers.get('content-type')?.includes('application/json')) {
        return fail(502, 'KAKAO_PROXY_ERROR');
      }
      const json = await upstream.text();
      const cookie = upstream.headers.getSetCookie().find(s => s.startsWith('lk_kakao='));
      if (upstream.ok && action === 'start' && !cookie) return fail(502, 'KAKAO_COOKIE_MISSING');
      if (cookie) res.setHeader('Set-Cookie', cookie);
      const retry = upstream.headers.get('retry-after');
      if (retry) res.setHeader('Retry-After', retry);
      res.statusCode = upstream.status;
      res.end(json);
    } catch {
      return fail(502, 'KAKAO_PROXY_ERROR');
    }
  };
}

export function kakaoPlugin(baseURL) {
  function install(server) {
    for (const action of actions) {
      const handler = kakaoHandler(action, baseURL);
      server.middlewares.use((req, res, next) => {
        if (req.url === prefix + action) return handler(req, res);
        next();
      });
    }
  }
  return { name: 'kakao-flow', configureServer: install, configurePreviewServer: install };
}
