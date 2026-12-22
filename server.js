'use strict';
/* 防502：任何未捕获的异步异常只记录不退出，进程保持存活（单请求已有 try/catch 隔离） */
process.on('uncaughtException', (e) => { console.error('[server] uncaughtException:', e && e.stack || e); });
process.on('unhandledRejection', (e) => { console.error('[server] unhandledRejection:', e && (e.stack || e.message) || e); });

const http = require('http');
const fs = require('fs');
const path = require('path');
const mind = require('./src/mind');
const auth = require('./src/auth');
const store = require('./src/store');
const dictlib = require('./src/dict');
const sentlib = require('./src/sent');

/* 防 502：词典 36 万条+例句在 listen 之前同步预载完，
   避免懒加载把 2-5 秒的阻塞落在服务上线后的第一笔用户请求/健康检查上 */
try { dictlib.size(); sentlib.size(); } catch (e) { console.error('[server] 预载词典失败:', e && e.message); }

/* ============ 游客身份（第58阶段）============
   每个游客浏览器每次打开页面生成随机 key（x-guest-key），
   服务端把它映射到一个临时 uid（>= 2000000000）。
   - 不同游客 uid 不同 → 记忆/聊天记录完全隔离，互不可见
   - 每次刷新/重新打开 = 新 key = 新 uid = 全新开始
   - 服务器启动时清空所有游客数据；每 30 分钟清理闲置超 2 小时的游客
   - 绝不信任客户端传来的数字 uid，只接受 16~64 位十六进制 key */
const GUEST_MIN = 2000000000;
const GUEST_TTL = 2 * 60 * 60 * 1000;
const guests = new Map();
let guestSeq = 0;
function guestUid(key) {
  const now = Date.now();
  let g = guests.get(key);
  if (!g) {
    if (guests.size > 20000) purgeStaleGuests();
    g = { uid: GUEST_MIN + (++guestSeq), last: now };
    guests.set(key, g);
  } else {
    g.last = now;
  }
  return g.uid;
}
const GUEST_TABLES = ['brain_memories', 'brain_qa', 'brain_facts', 'brain_assoc', 'brain_lex'];
function purgeGuestUids(uids) {
  for (const t of GUEST_TABLES) {
    for (const u of uids) {
      try { store.run('DELETE FROM ' + t + ' WHERE user_id = ?', u); } catch (e) { console.error('[server] 访客数据清理失败(' + t + '):', e && e.message); }
    }
  }
}
function purgeStaleGuests() {
  const cutoff = Date.now() - GUEST_TTL;
  const dead = [];
  for (const [k, g] of guests) {
    if (g.last < cutoff) { dead.push(g.uid); guests.delete(k); }
  }
  if (dead.length) purgeGuestUids(dead);
}
function purgeAllGuestData() {
  for (const t of GUEST_TABLES) {
    try { store.run('DELETE FROM ' + t + ' WHERE user_id >= ?', GUEST_MIN); } catch (e) { console.error('[server] 访客批量清理失败(' + t + '):', e && e.message); }
  }
}
function resolveUid(req) {
  const u = auth.authUid(req);
  if (u) return u;
  const gk = String(req.headers['x-guest-key'] || '');
  if (/^[0-9a-f]{16,64}$/.test(gk)) return guestUid(gk);
  return 0;
}

const PORT = Number(process.env.PORT || 3000);
const PUBLIC_DIR = path.join(__dirname, 'public');
const MAX_INFLIGHT = (() => { try { return require('./src/store').persist === 'turso' ? 20 : 100; } catch (e) { return 100; } })();
let inFlight = 0;
const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
};

const rateBuckets = new Map();
const authBuckets = new Map();
function rateLimited(ip) {
  const now = Date.now();
  const bucket = rateBuckets.get(ip) || [];
  const recent = bucket.filter(t => now - t < 60000);
  recent.push(now);
  rateBuckets.set(ip, recent);
  if (rateBuckets.size > 10000) { /* 加固: 洪水假IP不再全清(全清=攻击者自己的限流也被重置), 改为过期清扫 */
    const cutoff = now - 60000;
    for (const [k, arr] of rateBuckets) { if (arr.every(t => t < cutoff)) rateBuckets.delete(k); }
  }
  return recent.length > 30;
}
function authRateLimited(ip) {
  const now = Date.now();
  const bucket = authBuckets.get(ip) || [];
  const recent = bucket.filter(t => now - t < 60000);
  recent.push(now);
  authBuckets.set(ip, recent);
  if (authBuckets.size > 10000) { const cutoff = now - 60000; for (const [k, arr] of authBuckets) { if (arr.every(t => t < cutoff)) authBuckets.delete(k); } }
  return recent.length > 10;
}

function readBody(req, res, limit = 64 * 1024) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on('data', c => {
      size += c.length;
      if (size > limit) {
        try { res.writeHead(413, { 'Content-Type': 'application/json; charset=utf-8' }); res.end(JSON.stringify({ error: '内容太长，最多 64KB / body too large' })); } catch (e) {}
        req.destroy();
        reject(new Error('body too large'));
        return;
      }
      chunks.push(c);
    });
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
    req.on('error', reject);
  });
}

function json(res, code, obj, extra) {
  const body = JSON.stringify(obj);
  const headers = { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' };
  if (extra) Object.assign(headers, extra);
  res.writeHead(code, headers);
  res.end(body);
}

const STATIC_EXT = new Set(['.html', '.js', '.css', '.json', '.svg', '.png', '.ico']);
const staticCache = new Map();
function serveStatic(req, res, urlPath) {
  let file = urlPath === '/' ? '/index.html' : urlPath;
  if (file.includes('\0')) { res.writeHead(404); res.end(); return; }
  file = path.normalize(file).replace(/^(\.\.[\/\\])+/, '');
  if (file.includes('/') ? path.basename(file).startsWith('.') : file.startsWith('.')) { res.writeHead(404); res.end(); return; }
  const ext = path.extname(file).toLowerCase();
  if (file !== '/index.html' && !STATIC_EXT.has(ext)) { res.writeHead(404); res.end(); return; }
  const full = path.join(PUBLIC_DIR, file);
  if (!full.startsWith(PUBLIC_DIR)) { res.writeHead(403); res.end(); return; }
  let entry = null;
  try {
    const st = fs.statSync(full);
    entry = staticCache.get(full);
    if (!entry || entry.mtimeMs !== st.mtimeMs) {
      entry = { data: fs.readFileSync(full), mtimeMs: st.mtimeMs };
      if (staticCache.size > 64) staticCache.clear();
      staticCache.set(full, entry);
    }
    /* no-cache + 304 协商缓存：保证部署后用户立刻拿到最新 JS/CSS，同时命中 304 免传输 */
    const ims = req.headers['if-modified-since'];
    const mtimeStr = new Date(entry.mtimeMs).toUTCString();
    if (ims && new Date(ims).getTime() >= Math.floor(entry.mtimeMs / 1000) * 1000) {
      res.writeHead(304, { 'Cache-Control': 'no-cache', 'ETag': '"' + entry.mtimeMs + '"' });
      res.end();
      return;
    }
    res.writeHead(200, {
      'Content-Type': MIME[ext] || 'application/octet-stream',
      'Cache-Control': 'no-cache',
      'ETag': '"' + entry.mtimeMs + '"',
      'Last-Modified': mtimeStr,
      'X-Content-Type-Options': 'nosniff'
    });
    res.end(entry.data);
    return;
  } catch (e) {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Not Found');
    return;
  }
}

async function handleApi(req, res, urlPath, uid, ip, qs) {
  let body = {};
  if (req.method === 'POST') {
    try { body = JSON.parse(await readBody(req, res) || '{}'); }
    catch { if (!res.headersSent) return json(res, 400, { error: 'bad json' }); return; }
  }

  if (urlPath === '/api/register' && req.method === 'POST') {
    const out = auth.register(String(body.username || '').trim(), String(body.password || ''), ip, String(body.email || '').trim());
    return json(res, out.error ? 400 : 200, out);
  }

  if (urlPath === '/api/login' && req.method === 'POST') {
    const out = auth.login(String(body.username || '').trim(), String(body.password || ''), ip);
    return json(res, out.error ? 400 : 200, out);
  }

  if (urlPath === '/api/password-code' && req.method === 'POST') {
    auth.requestPasswordCode(req, String(body.email || '').trim(), ip)
      .then(out => json(res, out.error ? 400 : 200, out))
      .catch(() => json(res, 500, { error: '邮件服务出错，请稍后再试' }));
    return;
  }
  if (urlPath === '/api/password' && req.method === 'POST') {
    const out = auth.changePassword(req, String(body.code || ''), String(body.newPassword || ''));
    return json(res, out.error ? 400 : 200, out);
  }
  if (urlPath === '/api/email' && req.method === 'POST') {
    const out = auth.bindEmail(req, String(body.currentPassword || ''), String(body.email || '').trim());
    return json(res, out.error ? 400 : 200, out);
  }

  if (urlPath === '/api/logout' && req.method === 'POST') {
    /* 只清会话 cookie，账号、聊天记录、学习数据全部保留，重新登录即可找回 */
    return json(res, 200, { ok: auth.logout(req) });
  }

  if (urlPath === '/api/account' && req.method === 'DELETE') {
    /* 删除账号：仅限已登录的真实账号，彻底删除该 uid 全部数据（不可恢复） */
    if (!uid || uid >= GUEST_MIN) return json(res, 401, { error: 'login required' });
    if (!auth.deleteAccount(uid)) return json(res, 500, { error: '删除没有完成——存储出了点问题，账号数据可能还在，请重试 / the delete did not finish, data may still exist, please retry' });
    auth.logout(req);
    return json(res, 200, { ok: true });
  }

  if (urlPath === '/api/me' && req.method === 'GET') {
    const user = uid ? store.get('SELECT username, email FROM users WHERE id = ?', uid) : null;
    return json(res, 200, { uid, guest: uid === 0 || uid >= 2000000000, username: user ? user.username : null, hasEmail: !!(user && user.email) });
  }

  if (urlPath === '/api/chat' && req.method === 'POST') {
    const text = String(body.text || '').trim().slice(0, 3000);
    if (!text) return json(res, 400, { error: 'empty' });
    let sid = String(body.sessionId || '').slice(0, 64);
    const roomId = Number(body.roomId || 0);
    if (roomId) {
      const room = store.get('SELECT session_id FROM chat_rooms WHERE id = ? AND user_id = ?', roomId, uid);
      if (!room) return json(res, 400, { error: 'room not found' });
      sid = room.session_id;
      store.run("UPDATE chat_rooms SET updated_at = datetime('now') WHERE id = ?", roomId);
    }
    const t0 = Date.now();
    /* 全语言同化：后台常开自动运行，不再依赖前端开关 */
    const out = mind.respond(text, sid, uid, { mode: String(body.mode || ''), syncLang: true });
    if (out.reply) out.reply = String(out.reply).slice(0, 3000);
    if (out.thought) out.thought = String(out.thought).slice(0, 3000);
    out.took_ms = Date.now() - t0;
    return json(res, 200, out);
  }

  if (urlPath === '/api/teach' && req.method === 'POST') {
    const pattern = typeof body.pattern === 'string' ? body.pattern.trim().slice(0, 200) : '';
    const answer = typeof body.answer === 'string' ? body.answer.trim().slice(0, 2000) : '';
    if (!pattern || !answer) return json(res, 400, { ok: false, error: 'pattern and answer required' });
    const ok = mind.teach(uid, pattern, answer);
    return json(res, ok ? 200 : 400, { ok });
  }

  if (urlPath === '/api/feedback' && req.method === 'POST') {
    const delta = body.kind === 'up' ? 1 : body.kind === 'down' ? -1 : 0;
    if (!delta) return json(res, 400, { error: 'kind must be up or down' });
    return json(res, 200, { ok: mind.feedback(uid, String(body.text || '').slice(0, 4000), delta) });
  }

  if (urlPath === '/api/verify' && req.method === 'POST') {
    const ok = mind.verify(uid, String(body.type || ''), Number(body.id || 0), body.verdict === 'right' ? 'right' : 'wrong');
    return json(res, ok ? 200 : 400, { ok });
  }

  if (urlPath === '/api/history' && req.method === 'GET') {
    if (qs.all === '1') return json(res, 200, { messages: mind.history(uid, 200) });
    const roomId = Number(qs.roomId || 0);
    if (roomId) {
      const room = store.get('SELECT session_id FROM chat_rooms WHERE id = ? AND user_id = ?', roomId, uid);
      if (!room) return json(res, 400, { error: 'room not found' });
      return json(res, 200, { messages: mind.history(uid, 200, room.session_id) });
    }
    return json(res, 200, { messages: mind.history(uid, 60) });
  }

  /* ---- 聊天室 ---- */
  if (urlPath === '/api/rooms' && req.method === 'GET') {
    const rooms = store.all(`SELECT r.id, r.name, r.session_id, r.created_at, r.updated_at,
      (SELECT COUNT(*) FROM brain_memories m WHERE m.user_id = r.user_id AND m.session_id = r.session_id AND m.role IN ('user','mind','thought')) AS msgs,
      (SELECT m.text FROM brain_memories m WHERE m.user_id = r.user_id AND m.session_id = r.session_id AND m.role IN ('user','mind','thought') ORDER BY m.id DESC LIMIT 1) AS last
      FROM chat_rooms r WHERE r.user_id = ? ORDER BY r.updated_at DESC, r.id DESC`, uid);
    const legacy = store.get(`SELECT COUNT(*) AS n FROM brain_memories m WHERE m.user_id = ? AND m.role IN ('user','mind','thought') AND m.session_id NOT IN (SELECT session_id FROM chat_rooms WHERE user_id = ?)`, uid, uid);
    const list = rooms.map(r => ({ id: r.id, name: r.name, msgs: r.msgs, last: r.last ? String(r.last).slice(0, 60) : '', updated_at: r.updated_at }));
    if (legacy && legacy.n > 0) list.push({ id: 0, name: '默认聊天室', legacy: true, msgs: legacy.n, last: '', updated_at: '' });
    return json(res, 200, { rooms: list });
  }
  if (urlPath === '/api/rooms' && req.method === 'POST') {
    const name = String(body.name || '').trim().slice(0, 40) || ('聊天室 ' + new Date().toLocaleTimeString('zh-CN', { hour12: false }));
    const sid = 'r' + Date.now().toString(36) + Math.random().toString(36).slice(2, 10);
    const info = store.run('INSERT INTO chat_rooms (user_id, name, session_id) VALUES (?, ?, ?)', uid, name, sid);
    const room = store.get('SELECT id, name, session_id, created_at, updated_at FROM chat_rooms WHERE id = ?', info.lastInsertRowid);
    return json(res, 200, { room: { id: room.id, name: room.name, msgs: 0, last: '', updated_at: room.updated_at } });
  }
  let mRoom = urlPath.match(/^\/api\/rooms\/(\d+)$/);
  if (mRoom && req.method === 'DELETE') {
    const id = Number(mRoom[1]);
    const room = store.get('SELECT session_id FROM chat_rooms WHERE id = ? AND user_id = ?', id, uid);
    if (!room) return json(res, 404, { error: 'room not found' });
    store.run("DELETE FROM brain_memories WHERE user_id = ? AND session_id = ? AND role IN ('user','mind','thought')", uid, room.session_id);
    store.run('DELETE FROM brain_msg_feedback WHERE user_id = ? AND message_id NOT IN (SELECT id FROM brain_memories WHERE user_id = ?)', uid, uid);
    store.run('DELETE FROM chat_rooms WHERE id = ? AND user_id = ?', id, uid);
    return json(res, 200, { ok: true });
  }

  /* ---- 单条消息操作：删除 / 点赞倒赞 / 重写（禁止编辑机器人消息内容） ---- */
  let mMsg = urlPath.match(/^\/api\/messages\/(\d+)\/(feedback|regenerate)$/);
  let mDel = urlPath.match(/^\/api\/messages\/(\d+)$/);
  if (mDel && req.method === 'DELETE') {
    const id = Number(mDel[1]);
    const row = store.get('SELECT id FROM brain_memories WHERE id = ? AND user_id = ?', id, uid);
    if (!row) return json(res, 404, { error: 'message not found' });
    store.run('DELETE FROM brain_msg_feedback WHERE user_id = ? AND message_id = ?', uid, id);
    store.run('DELETE FROM brain_memories WHERE id = ? AND user_id = ?', id, uid);
    return json(res, 200, { ok: true });
  }
  if (mMsg && mMsg[2] === 'feedback' && req.method === 'POST') {
    const id = Number(mMsg[1]);
    const kind = body.kind === 'up' ? 'up' : body.kind === 'down' ? 'down' : '';
    if (!kind) return json(res, 400, { error: 'kind must be up or down' });
    const row = store.get('SELECT id FROM brain_memories WHERE id = ? AND user_id = ?', id, uid);
    if (!row) return json(res, 404, { error: 'message not found' });
    const cur = store.get('SELECT kind FROM brain_msg_feedback WHERE user_id = ? AND message_id = ?', uid, id);
    if (cur && cur.kind === kind) {
      store.run('DELETE FROM brain_msg_feedback WHERE user_id = ? AND message_id = ?', uid, id);
      return json(res, 200, { ok: true, kind: null });
    }
    store.run("INSERT INTO brain_msg_feedback (user_id, message_id, kind) VALUES (?, ?, ?) ON CONFLICT(user_id, message_id) DO UPDATE SET kind = excluded.kind, created_at = datetime('now')", uid, id, kind);
    return json(res, 200, { ok: true, kind });
  }
  if (mMsg && mMsg[2] === 'regenerate' && req.method === 'POST') {
    const id = Number(mMsg[1]);
    const row = store.get('SELECT id, role, session_id FROM brain_memories WHERE id = ? AND user_id = ?', id, uid);
    if (!row) return json(res, 404, { error: 'message not found' });
    if (row.role !== 'mind') return json(res, 400, { error: 'only bot messages can be regenerated' });
    const prev = store.get("SELECT text FROM brain_memories WHERE user_id = ? AND role = 'user' AND session_id = ? AND id < ? ORDER BY id DESC LIMIT 1", uid, row.session_id || '', id);
    if (!prev) return json(res, 400, { error: 'no previous user message to regenerate from' });
    const out = mind.respond(String(prev.text).slice(0, 3000), row.session_id || 'default', uid);
    const reply = String((out && out.reply) || '').slice(0, 3000);
    if (!reply) return json(res, 500, { error: 'regenerate failed' });
    store.run('UPDATE brain_memories SET text = ? WHERE id = ? AND user_id = ?', reply, id, uid);
    return json(res, 200, { ok: true, reply });
  }

  /* ---- 语言注册表（前端 i18n 用） ---- */
  if (urlPath === '/api/languages' && req.method === 'GET') {
    return json(res, 200, { languages: require('./src/languages').LANGUAGES.map(l => ({ code: l.code, name: l.name, native: l.native })) });
  }

  if (urlPath === '/api/state' && req.method === 'GET') {
    /* 只向用户暴露公开计数，内部后台字段（自学/自考/模拟训练/IQ-EQ/风控等）一律不出接口 */
    const s = mind.stats(uid);
    return json(res, 200, { dict: s.dict, memories: s.memories, vocab: s.vocab, qa: s.qa, facts: s.facts, associations: s.associations, persist: store.persist });
  }

  return json(res, 404, { error: 'not found' });
}

const server = http.createServer(async (req, res) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Referrer-Policy', 'no-referrer');
  res.setHeader('Content-Security-Policy', "default-src 'self'; img-src 'self' data:; style-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'");
  res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=(), payment=()');
  res.setHeader('Cross-Origin-Opener-Policy', 'same-origin'); /* 纵深防御: 防跨源窗口引用 */
  res.setHeader('Cross-Origin-Resource-Policy', 'same-origin'); /* 纵深防御: 静态资源禁止被他站嵌入引用 */
  let urlPath, qs = {};
  if (String(req.url || '').split('?')[0] === '/healthz' && req.method === 'GET') { json(res, 200, { ok: true, uptime: Math.round(process.uptime()) }); return; }
  try {
    const u = new URL(req.url || '/', 'http://x');
    urlPath = decodeURIComponent(u.pathname);
    for (const [k, v] of u.searchParams) qs[k] = v;
  } catch (e) {
    return json(res, 400, { error: 'bad url' });
  }
  try {
    if (urlPath.startsWith('/api/')) {
      const fwd = req.headers['x-forwarded-for'];
      const ip = fwd ? fwd.split(',').pop().trim() : (req.socket.remoteAddress || '?');
      if (rateLimited(ip)) return json(res, 429, { error: '太快了，休息一下' }, { 'Retry-After': '60' });
      if ((urlPath === '/api/login' || urlPath === '/api/register') && authRateLimited(ip)) {
        return json(res, 429, { error: '登录尝试太频繁，请 1 分钟后再试' }, { 'Retry-After': '60' });
      }
      if (inFlight >= MAX_INFLIGHT) return json(res, 429, { error: '现在人很多，稍等几秒再试' }, { 'Retry-After': '5' });
      const uid = resolveUid(req);
      inFlight++;
      try {
        return await handleApi(req, res, urlPath, uid, ip, qs);
      } finally {
        inFlight--;
      }
    }
    if (req.method !== 'GET' && req.method !== 'HEAD') { res.writeHead(405); res.end(); return; }
    return serveStatic(req, res, urlPath);
  } catch (e) {
    console.error('[server]', e.message);
    if (!res.headersSent) json(res, 500, { error: 'internal' });
  }
});

server.headersTimeout = 30000;
server.requestTimeout = 60000;
server.keepAliveTimeout = 5000;
server.maxHeadersCount = 60;

purgeAllGuestData();
setInterval(purgeStaleGuests, 30 * 60 * 1000).unref();
/* 主动清缓存：每10分钟清空静态文件缓存，mtime变化会自动重载，防止旧缓存堆积拖慢页面 */
setInterval(() => { try { staticCache.clear(); } catch (e) {} }, 10 * 60 * 1000).unref();

server.listen(PORT, '0.0.0.0', () => {
  console.log('[server] RorLa已启动: http://0.0.0.0:' + PORT);
});

/* 防 502（部署窗口）：Render 部署/重启实例时发 SIGTERM，默认行为是立刻硬杀进程，
   在途请求全被掐断 → 网关回 502。这里改为先停接新连接，等在途请求跑完（最多 8 秒）再退出。 */
let shuttingDown = false;
function gracefulShutdown(sig) {
  if (shuttingDown) return;
  shuttingDown = true;
  console.log('[server] 收到 ' + sig + '，优雅停机中（等待在途请求完成，最多 8 秒）');
  try {
    server.close(() => process.exit(0));
  } catch (e) { process.exit(0); }
  setTimeout(() => process.exit(0), 8000).unref();
}
process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
process.on('SIGINT', () => gracefulShutdown('SIGINT'));

/* 502 辅助诊断: 事件循环卡顿监控 —— Render 网关在服务无响应约 30 秒时也回 502,
   若某请求同步卡死事件循环, 这里会打出卡顿峰值, 便于定位是哪类请求拖垮服务 */
try {
  const { monitorEventLoopDelay } = require('perf_hooks');
  const h = monitorEventLoopDelay({ resolution: 20 });
  h.enable();
  setInterval(() => {
    const p99 = h.percentile(99) / 1e6;
    if (p99 > 1000) console.error('[server] 事件循环卡顿 p99=' + Math.round(p99) + 'ms —— 可能导致网关 502, 请查最近的重请求');
    h.reset();
  }, 60 * 1000).unref();
} catch (e) { /* Node <16 无此 API, 忽略 */ }

/* 防 502（主因）：Render 免费版 15 分钟无外部访问就休眠，唤醒期间网关直接 502。
   若检测到 Render 环境，每 10 分钟向自己的公网地址发一笔健康请求保持不休眠。 */
const RENDER_URL = String(process.env.RENDER_EXTERNAL_URL || '').replace(/\/$/, '');
if (RENDER_URL) {
  /* 502 真根因修复: RENDER_EXTERNAL_URL 是 https:// 前缀, 旧版 http.get 请求 https 地址
     同步抛 ERR_INVALID_PROTOCOL 且被空 catch 吞掉 —— 保活从未发过一个包,
     免费版每 15 分钟无外部访问照常休眠, 网关持续 502。
     现按协议选择 https 模块, 失败打点, 5 分钟一拍(远小于 15 分钟休眠线)。 */
  const keepPing = () => {
    const url = RENDER_URL + '/healthz';
    const mod = url.indexOf('https:') === 0 ? require('https') : http;
    try {
      const rq = mod.get(url, r => { try { r.resume(); } catch (e) {} });
      rq.on('error', (e) => { console.error('[server] 保活 ping 失败:', e && e.message); });
      rq.setTimeout(10000, () => { try { rq.destroy(); } catch (e) {} });
    } catch (e) { console.error('[server] 保活 ping 异常:', e && e.message); }
  };
  setTimeout(keepPing, 30 * 1000);
  const keepTimer = setInterval(keepPing, 5 * 60 * 1000);
  if (keepTimer.unref) keepTimer.unref();
  console.log('[server] 检测到 Render 环境，已开启防休眠保活');
}
