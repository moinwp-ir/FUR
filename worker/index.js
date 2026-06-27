/**
 * ============================================================
 *  MoinWP API Worker — Cloudflare Workers
 *  Endpoints under /api/*
 * ============================================================
 *  Bindings: DB (D1), SESSIONS/OTP/RATE (KV), TELEGRAM_BOT_TOKEN, JWT_SECRET
 * ============================================================
 */

const CORS = {
  'Access-Control-Allow-Origin': typeof SITE_URL !== 'undefined' ? SITE_URL : '*',
  'Access-Control-Allow-Methods': 'GET,POST,OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type,Authorization'
};

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname;

    // CORS preflight
    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: CORS });
    }

    // ---- Routing ----
    try {
      if (path === '/api/contact' && request.method === 'POST') {
        return await handleContact(request, env);
      }
      if (path === '/api/auth/send-otp' && request.method === 'POST') {
        return await handleSendOtp(request, env);
      }
      if (path === '/api/auth/verify-otp' && request.method === 'POST') {
        return await handleVerifyOtp(request, env);
      }
      if (path === '/api/admin/send-otp' && request.method === 'POST') {
        return await handleAdminSendOtp(request, env);
      }
      if (path === '/api/projects' && request.method === 'GET') {
        return await handleGetProjects(request, env);
      }
      if (path === '/api/projects/like' && request.method === 'POST') {
        return await handleLike(request, env);
      }
      if (path === '/api/health' && request.method === 'GET') {
        return json({ ok: true, time: Date.now() }, 200);
      }

      return json({ error: 'Not found' }, 404);
    } catch (err) {
      console.error('Worker error:', err);
      return json({ error: 'Internal server error' }, 500);
    }
  }
};

/* ============ Helpers ============ */
function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json', ...CORS }
  });
}

async function readJSON(request) {
  try { return await request.json(); }
  catch { return {}; }
}

// Basic rate limiting via KV
async function rateLimit(env, key, limit = 10, windowSec = 60) {
  const k = 'rl:' + key;
  const v = parseInt(await env.RATE.get(k) || '0', 10);
  if (v >= limit) return false;
  await env.RATE.put(k, String(v + 1), { expirationTtl: windowSec });
  return true;
}

// Generate 7-digit OTP
function genOtp() {
  return String(Math.floor(1000000 + Math.random() * 9000000));
}

// Send to Telegram bot
async function sendTelegram(env, chatId, text) {
  const token = env.TELEGRAM_BOT_TOKEN;
  if (!token) return false;
  await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ chat_id: chatId, text, parse_mode: 'HTML' })
  });
  return true;
}

// Simple HTML sanitizer (basic)
function sanitize(str = '') {
  return String(str).replace(/[<>"'&]/g, c => ({ '<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;','&':'&amp;' }[c])).slice(0, 5000);
}

/* ============ Handlers ============ */

// Contact form → save to D1 + notify admin via Telegram
async function handleContact(request, env) {
  const data = await readJSON(request);
  const ip = request.headers.get('CF-Connecting-IP') || 'unknown';

  if (!(await rateLimit(env, 'contact:' + ip, 5, 300))) {
    return json({ error: 'rate_limited' }, 429);
  }

  const { name, email, phone, service, budget, message } = data;
  if (!name || !email || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return json({ error: 'invalid_input' }, 400);
  }

  await env.DB.prepare(
    `INSERT INTO contact_messages (name,email,phone,service,budget,message,lang) VALUES (?,?,?,?,?,?,?)`
  ).bind(sanitize(name), sanitize(email), sanitize(phone), sanitize(service), sanitize(budget), sanitize(message), data.lang || 'fa').run();

  // Notify admin via Telegram
  const text = `📩 <b>سفارش جدید</b>\n\n👤 ${sanitize(name)}\n📧 ${sanitize(email)}\n📞 ${sanitize(phone)}\n🏷 ${sanitize(service)}\n💰 ${sanitize(budget)}\n\n📝 ${sanitize(message)}`;
  await sendTelegram(env, env.ADMIN_TELEGRAM_ID, text);

  return json({ ok: true }, 200);
}

// Send OTP to user email (store hash in KV, 5 min TTL)
async function handleSendOtp(request, env) {
  const data = await readJSON(request);
  const ip = request.headers.get('CF-Connecting-IP') || 'unknown';
  if (!(await rateLimit(env, 'otp:' + ip, 5, 300))) return json({ error: 'rate_limited' }, 429);

  const { email } = data;
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return json({ error: 'invalid_email' }, 400);

  const code = genOtp();
  await env.OTP.put('otp:' + email.toLowerCase(), code, { expirationTtl: 300 });

  // ⚠️ Phase 5: integrate Cloudflare Email Routing / Resend to actually email the code
  // For now, return success (client uses demo code in dev)
  return json({ ok: true, note: 'Email integration pending — use demo code in dev' }, 200);
}

// Verify OTP
async function handleVerifyOtp(request, env) {
  const data = await readJSON(request);
  const { email, code } = data;
  const stored = await env.OTP.get('otp:' + (email || '').toLowerCase());
  if (!stored || stored !== String(code)) return json({ error: 'invalid_code' }, 400);

  // Create or fetch user
  let user = await env.DB.prepare('SELECT id,email,name,role FROM users WHERE email=?').bind(email.toLowerCase()).first();
  if (!user) {
    await env.DB.prepare('INSERT INTO users (email, name, verified) VALUES (?,?,1)').bind(email.toLowerCase(), (email.split('@')[0])).run();
    user = await env.DB.prepare('SELECT id,email,name,role FROM users WHERE email=?').bind(email.toLowerCase()).first();
  }
  await env.DB.prepare('UPDATE users SET last_login=datetime(\'now\') WHERE id=?').bind(user.id).run();
  await env.OTP.delete('otp:' + email.toLowerCase());

  // Issue session token (simple; use JWT in production)
  const token = btoa(JSON.stringify({ uid: user.id, email: user.email, t: Date.now() }));
  await env.SESSIONS.put('sess:' + token, JSON.stringify(user), { expirationTtl: 86400 * 7 });

  return json({ ok: true, token, user }, 200);
}

// Admin OTP → sent to admin Telegram
async function handleAdminSendOtp(request, env) {
  const data = await readJSON(request);
  const ip = request.headers.get('CF-Connecting-IP') || 'unknown';
  if (!(await rateLimit(env, 'admin-otp:' + ip, 3, 300))) return json({ error: 'rate_limited' }, 429);

  const code = genOtp();
  await env.OTP.put('otp:admin:' + ip, code, { expirationTtl: 300 });

  const text = `🔐 <b>کد ورود به پنل ادمین MoinWP</b>\n\nکد: <code>${code}</code>\n\nIP: ${ip}`;
  await sendTelegram(env, env.ADMIN_TELEGRAM_ID, text);

  return json({ ok: true }, 200);
}

// Get projects (optionally filtered by cat)
async function handleGetProjects(request, env) {
  const url = new URL(request.url);
  const cat = url.searchParams.get('cat');
  let stmt;
  if (cat && cat !== 'all') {
    stmt = env.DB.prepare('SELECT * FROM projects WHERE status=? AND cat=? ORDER BY date DESC').bind('published', cat);
  } else {
    stmt = env.DB.prepare('SELECT * FROM projects WHERE status=? ORDER BY date DESC').bind('published');
  }
  const { results } = await stmt.all();
  return json({ ok: true, projects: results }, 200);
}

// Like a project (requires session)
async function handleLike(request, env) {
  const auth = request.headers.get('Authorization') || '';
  const token = auth.replace('Bearer ', '');
  const session = await env.SESSIONS.get('sess:' + token);
  if (!session) return json({ error: 'unauthorized' }, 401);

  const user = JSON.parse(session);
  const { projectId, value } = await readJSON(request);
  if (!projectId) return json({ error: 'invalid_input' }, 400);

  const v = value === -1 ? -1 : 1;
  await env.DB.prepare(
    `INSERT INTO likes (user_id, project_id, value) VALUES (?,?,?)
     ON CONFLICT(user_id, project_id) DO UPDATE SET value=excluded.value`
  ).bind(user.id, projectId, v).run();

  const { total } = await env.DB.prepare(
    'SELECT COALESCE(SUM(value),0) as total FROM likes WHERE project_id=?'
  ).bind(projectId).first();

  return json({ ok: true, likes: total }, 200);
}
