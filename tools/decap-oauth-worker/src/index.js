const GITHUB_AUTHORIZE_URL = 'https://github.com/login/oauth/authorize';
const GITHUB_TOKEN_URL = 'https://github.com/login/oauth/access_token';

function json(data, status = 200, headers = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', ...headers },
  });
}

function html(body, status = 200) {
  return new Response(body, { status, headers: { 'content-type': 'text/html; charset=utf-8' } });
}

function getAllowedOrigins(env) {
  return (env.ALLOWED_ORIGINS || '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
}

function isAllowedOrigin(origin, env) {
  if (!origin) return false;
  return getAllowedOrigins(env).includes(origin);
}

function oauthScript(type, payload) {
  const msg = JSON.stringify({ type, ...payload });
  return `<!doctype html><html><body><script>
  (function() {
    function receiveMessage(e) {
      window.opener.postMessage(${JSON.stringify('authorization:github:' )} + ${JSON.stringify('success')} + ":" + JSON.stringify(${JSON.stringify('')}).slice(1,-1), e.origin);
    }
    window.opener.postMessage(${msg}, "*");
    window.close();
  })();
  </script></body></html>`;
}

function postMessageHTML(status, payload) {
  // Decap expects: authorization:github:success:{"token":"...","provider":"github"}
  // or authorization:github:error:{"message":"..."}
  const content = status === 'success'
    ? { token: payload.token, provider: 'github' }
    : { message: payload.message || 'OAuth error' };
  const message = `authorization:github:${status}:${JSON.stringify(content)}`;
  return html(`<!doctype html><html><body><script>
    (function() {
      var msg = ${JSON.stringify(message)};
      function send() {
        if (window.opener) {
          window.opener.postMessage(msg, "*");
          window.close();
        }
      }
      send();
      setTimeout(send, 300);
    })();
  </script></body></html>`);
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === '/' ) {
      return json({ ok: true, service: 'aest-decap-oauth' });
    }

    if (url.pathname === '/auth') {
      const origin = url.searchParams.get('origin') || '';
      if (!isAllowedOrigin(origin, env)) {
        return json({ error: 'Origin not allowed', origin, allowed: getAllowedOrigins(env) }, 403);
      }
      if (!env.GITHUB_CLIENT_ID || !env.GITHUB_CLIENT_SECRET) {
        return json({ error: 'Missing GITHUB_CLIENT_ID/GITHUB_CLIENT_SECRET secrets' }, 500);
      }

      const state = crypto.randomUUID();
      const redirectUri = `${url.origin}/callback`;
      const authorize = new URL(GITHUB_AUTHORIZE_URL);
      authorize.searchParams.set('client_id', env.GITHUB_CLIENT_ID);
      authorize.searchParams.set('redirect_uri', redirectUri);
      authorize.searchParams.set('scope', 'repo,user');
      authorize.searchParams.set('state', `${state}|${encodeURIComponent(origin)}`);

      return Response.redirect(authorize.toString(), 302);
    }

    if (url.pathname === '/callback') {
      const code = url.searchParams.get('code');
      const stateRaw = url.searchParams.get('state') || '';
      const [, originEncoded] = stateRaw.split('|');
      const origin = decodeURIComponent(originEncoded || '');
      if (!code) return postMessageHTML('error', { message: 'Missing OAuth code' });
      if (!isAllowedOrigin(origin, env)) return postMessageHTML('error', { message: 'Origin not allowed' });

      const tokenRes = await fetch(GITHUB_TOKEN_URL, {
        method: 'POST',
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json',
          'User-Agent': 'aest-decap-oauth-worker',
        },
        body: JSON.stringify({
          client_id: env.GITHUB_CLIENT_ID,
          client_secret: env.GITHUB_CLIENT_SECRET,
          code,
        }),
      });

      const tokenData = await tokenRes.json();
      if (!tokenRes.ok || tokenData.error || !tokenData.access_token) {
        return postMessageHTML('error', { message: tokenData.error_description || tokenData.error || 'Token exchange failed' });
      }

      return postMessageHTML('success', { token: tokenData.access_token });
    }

    return json({ error: 'Not found' }, 404);
  },
};
