interface Env {
  ASSETS: Fetcher;
  ADMIN_EMAIL?: string;
  ADMIN_ORIGIN?: string;
  CF_ACCESS_TEAM_DOMAIN?: string;
  CF_ACCESS_AUD?: string;
  CONTENT_BRANCH?: string;
  GITHUB_API_URL?: string;
  GITHUB_REPOSITORY?: string;
  GITHUB_APP_ID?: string;
  GITHUB_APP_PRIVATE_KEY?: string;
  GITHUB_INSTALLATION_ID?: string;
}

type JsonObject = Record<string, any>;

const contentPaths = {
  site: 'content/site.json',
  calculator: 'content/calculators.json',
  guide: 'content/guides.json',
  blog: 'content/blog.json',
  drafts: 'content/drafts.json',
} as const;

const json = (value: unknown, init: ResponseInit = {}) => new Response(JSON.stringify(value), { ...init, headers: { 'content-type': 'application/json; charset=utf-8', ...(init.headers || {}) } });
const text = (value: string, status: number, headers: HeadersInit = {}) => new Response(value, { status, headers });
const base64 = (value: string | ArrayBuffer) => {
  const bytes = typeof value === 'string' ? new TextEncoder().encode(value) : new Uint8Array(value);
  let binary = '';
  for (let index = 0; index < bytes.length; index += 0x8000) binary += String.fromCharCode(...bytes.subarray(index, index + 0x8000));
  return btoa(binary);
};
const base64Url = (value: string | ArrayBuffer) => base64(value).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const decodeBase64 = (value: string) => {
  const binary = atob(value.replace(/\s/g, ''));
  const bytes = Uint8Array.from(binary, (character) => character.charCodeAt(0));
  return new TextDecoder().decode(bytes);
};
const decodeBase64Url = (value: string) => {
  const normalized = value.replace(/-/g, '+').replace(/_/g, '/');
  return decodeBase64(normalized + '='.repeat((4 - normalized.length % 4) % 4));
};
const decodeBase64UrlBytes = (value: string) => {
  const normalized = value.replace(/-/g, '+').replace(/_/g, '/');
  const binary = atob(normalized + '='.repeat((4 - normalized.length % 4) % 4));
  return Uint8Array.from(binary, (character) => character.charCodeAt(0));
};
const parseJson = (value: string) => JSON.parse(value) as JsonObject;
const normalizeOrigin = (value: string) => value.replace(/\/+$/, '');
const isProtectedPath = (pathname: string) => pathname === '/admin' || pathname.startsWith('/admin/') || pathname === '/api/admin' || pathname.startsWith('/api/admin/');
const branchFor = (env: Env) => {
  const branch = env.CONTENT_BRANCH?.trim();
  if (!branch || branch.toLowerCase() === 'main') throw new Error('CONTENT_BRANCH must be a configured non-production branch.');
  return branch;
};

const containsUnsafeContent = (value: unknown): boolean => {
  if (typeof value === 'string') return /<\s*script\b|javascript:|on[a-z]+\s*=/i.test(value);
  if (Array.isArray(value)) return value.some(containsUnsafeContent);
  if (value && typeof value === 'object') return Object.entries(value).some(([key, item]) => /^(constructor|__proto__|prototype)$/i.test(key) || containsUnsafeContent(item));
  return false;
};

const accessConfigReady = (env: Env) => Boolean(env.ADMIN_EMAIL && env.ADMIN_ORIGIN && env.CF_ACCESS_TEAM_DOMAIN && env.CF_ACCESS_AUD);

async function verifyAccess(request: Request, env: Env) {
  if (!accessConfigReady(env)) return { ok: false, response: text('Admin access is fail-closed. Configure Cloudflare Access and ADMIN_ORIGIN first.', 503) };
  const requestOrigin = request.headers.get('Origin');
  if ((request.method !== 'GET' && !requestOrigin) || (requestOrigin && normalizeOrigin(requestOrigin) !== normalizeOrigin(env.ADMIN_ORIGIN!))) return { ok: false, response: text('Request origin is not allowed.', 403) };
  const token = request.headers.get('Cf-Access-Jwt-Assertion');
  if (!token) return { ok: false, response: text('Cloudflare Access identity required.', 401) };
  try {
    const parts = token.split('.');
    if (parts.length !== 3) throw new Error('Malformed token');
    const header = parseJson(decodeBase64Url(parts[0]));
    const payload = parseJson(decodeBase64Url(parts[1]));
    const team = normalizeOrigin(env.CF_ACCESS_TEAM_DOMAIN!);
    if (header.alg !== 'RS256' || payload.exp <= Math.floor(Date.now() / 1000) || normalizeOrigin(String(payload.iss || '')) !== team || String(payload.email || '').toLowerCase() !== env.ADMIN_EMAIL!.toLowerCase()) throw new Error('Access claims rejected');
    const audiences = Array.isArray(payload.aud) ? payload.aud : [payload.aud];
    if (!audiences.includes(env.CF_ACCESS_AUD)) throw new Error('Access audience rejected');
    const keyResponse = await fetch(team + '/cdn-cgi/access/certs');
    if (!keyResponse.ok) throw new Error('Could not load Access certificates');
    const keySet = await keyResponse.json() as { keys: JsonObject[] };
    const jwk = keySet.keys.find((key) => !header.kid || key.kid === header.kid);
    if (!jwk) throw new Error('Access signing key not found');
    const key = await crypto.subtle.importKey('jwk', jwk, { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['verify']);
    const valid = await crypto.subtle.verify({ name: 'RSASSA-PKCS1-v1_5' }, key, decodeBase64UrlBytes(parts[2]), new TextEncoder().encode(parts[0] + '.' + parts[1]));
    if (!valid) throw new Error('Access signature rejected');
    return { ok: true, email: payload.email as string };
  } catch {
    return { ok: false, response: text('Cloudflare Access identity could not be verified.', 401) };
  }
}

const pemToBuffer = (pem: string) => {
  const body = pem.replace(/-----BEGIN PRIVATE KEY-----|-----END PRIVATE KEY-----|\s/g, '');
  const binary = atob(body);
  return Uint8Array.from(binary, (character) => character.charCodeAt(0));
};

let githubToken: { value: string; expiresAt: number } | undefined;
async function githubAppToken(env: Env) {
  if (githubToken && githubToken.expiresAt > Date.now() + 60_000) return githubToken.value;
  if (!env.GITHUB_APP_ID || !env.GITHUB_APP_PRIVATE_KEY || !env.GITHUB_INSTALLATION_ID) throw new Error('GitHub App credentials are not configured.');
  const header = base64Url(JSON.stringify({ alg: 'RS256', typ: 'JWT' }));
  const now = Math.floor(Date.now() / 1000);
  const claims = base64Url(JSON.stringify({ iat: now - 30, exp: now + 540, iss: env.GITHUB_APP_ID }));
  const key = await crypto.subtle.importKey('pkcs8', pemToBuffer(env.GITHUB_APP_PRIVATE_KEY.replace(/\\n/g, '\n')), { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['sign']);
  const signature = await crypto.subtle.sign({ name: 'RSASSA-PKCS1-v1_5' }, key, new TextEncoder().encode(header + '.' + claims));
  const appJwt = header + '.' + claims + '.' + base64Url(signature);
  const response = await fetch((env.GITHUB_API_URL || 'https://api.github.com') + '/app/installations/' + env.GITHUB_INSTALLATION_ID + '/access_tokens', { method: 'POST', headers: { Authorization: 'Bearer ' + appJwt, Accept: 'application/vnd.github+json', 'User-Agent': 'ToolTally-admin' } });
  if (!response.ok) throw new Error('GitHub App installation token could not be created.');
  const body = await response.json() as { token: string; expires_at?: string };
  githubToken = { value: body.token, expiresAt: body.expires_at ? Date.parse(body.expires_at) : Date.now() + 3_000_000 };
  return body.token;
}

const repository = (env: Env) => {
  const value = env.GITHUB_REPOSITORY?.trim();
  if (!value || !/^[^/]+\/[^/]+$/.test(value)) throw new Error('GITHUB_REPOSITORY must be configured as owner/repository.');
  return value;
};

async function githubJson(env: Env, path: string, init: RequestInit = {}) {
  const response = await fetch((env.GITHUB_API_URL || 'https://api.github.com') + path, { ...init, headers: { Accept: 'application/vnd.github+json', Authorization: 'Bearer ' + await githubAppToken(env), 'User-Agent': 'ToolTally-admin', ...(init.headers || {}) } });
  if (!response.ok) throw new Error('GitHub API request failed with status ' + response.status + '.');
  return response.json() as Promise<any>;
}

async function readFile(env: Env, path: string) {
  const ref = encodeURIComponent(branchFor(env));
  try {
    const record = await githubJson(env, '/repos/' + repository(env) + '/contents/' + path + '?ref=' + ref);
    return { value: parseJson(decodeBase64(record.content)), sha: record.sha as string };
  } catch (error) {
    if (String(error).includes('404')) return { value: {}, sha: undefined };
    throw error;
  }
}

async function writeFile(env: Env, path: string, value: JsonObject, message: string) {
  const current = await readFile(env, path);
  const body = JSON.stringify(value, null, 2) + '\n';
  await githubJson(env, '/repos/' + repository(env) + '/contents/' + path, { method: 'PUT', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ message, content: base64(body), branch: branchFor(env), ...(current.sha ? { sha: current.sha } : {}) }) });
}

async function readAdminContent(env: Env) {
  const [site, calculators, guides, blog, drafts] = await Promise.all(Object.values(contentPaths).map((path) => readFile(env, path)));
  return { site: site.value, calculators: calculators.value.items || {}, guides: guides.value.items || {}, blog: blog.value.items || [], drafts: drafts.value.items || [] };
}

const validSlug = (slug: unknown) => typeof slug === 'string' && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug);

async function writeAdminContent(env: Env, body: JsonObject) {
  const type = body.type as keyof typeof contentPaths;
  const record = body.content as JsonObject;
  if (!['site', 'calculator', 'guide', 'blog'].includes(type) || !record || containsUnsafeContent(record)) throw new Error('Content type or content is invalid.');
  if (type !== 'site' && !validSlug(record.slug)) throw new Error('A lowercase hyphenated slug is required.');
  if (JSON.stringify(record).length > 120_000) throw new Error('Content record is too large.');
  const status = body.status === 'published' ? 'published' : 'draft';
  if (type !== 'site' && !record.title && status === 'published') throw new Error('Published content requires a title.');
  if (type === 'site') {
    await writeFile(env, contentPaths.site, record, 'Update ToolTally site copy');
    return;
  }
  if (status === 'draft') {
    const draftFile = await readFile(env, contentPaths.drafts);
    const drafts = Array.isArray(draftFile.value.items) ? draftFile.value.items : [];
    const key = type + ':' + record.slug;
    const next = drafts.filter((item: JsonObject) => item.key !== key);
    next.push({ key, type, slug: record.slug, title: record.title || record.slug, content: record, updatedAt: new Date().toISOString() });
    await writeFile(env, contentPaths.drafts, { version: 1, items: next }, 'Save ToolTally content draft');
    return;
  }
  const target = type === 'calculator' ? contentPaths.calculator : type === 'guide' ? contentPaths.guide : contentPaths.blog;
  const file = await readFile(env, target);
  const items = Array.isArray(file.value.items) ? file.value.items : file.value.items || {};
  if (type === 'blog') {
    const next = [...items.filter((item: JsonObject) => item.slug !== record.slug), { ...record, status: 'published' }];
    await writeFile(env, target, { version: 1, items: next }, 'Publish ToolTally blog article to preview branch');
  } else {
    await writeFile(env, target, { version: 1, items: { ...items, [record.slug]: { ...(items[record.slug] || {}), ...record, status: 'published' } } }, 'Publish ToolTally ' + type + ' content to preview branch');
  }
}

async function handleApi(request: Request, env: Env) {
  const url = new URL(request.url);
  if (request.method === 'GET' && url.pathname === '/api/admin/content') return json(await readAdminContent(env));
  if (request.method === 'PUT' && url.pathname === '/api/admin/content') {
    const body = await request.json() as JsonObject;
    await writeAdminContent(env, body);
    return json(await readAdminContent(env));
  }
  return text('Not found', 404);
}

export default {
  async fetch(request: Request, env: Env) {
    const url = new URL(request.url);
    if (!isProtectedPath(url.pathname)) return env.ASSETS.fetch(request);
    const auth = await verifyAccess(request, env);
    if (!auth.ok) return auth.response;
    if (url.pathname === '/admin' || url.pathname === '/admin/') return env.ASSETS.fetch(request);
    try {
      return await handleApi(request, env);
    } catch (error) {
      return json({ error: error instanceof Error ? error.message : 'Admin request failed.' }, { status: 400 });
    }
  },
};
