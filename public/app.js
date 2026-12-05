'use strict';
(function () {
  const T = (k, v) => window.I18N.t(k, v);
  const chat = document.getElementById('chat');
  const input = document.getElementById('input');
  const sendBtn = document.getElementById('send');
  const statsEl = document.getElementById('stats');
  const userArea = document.getElementById('userArea');
  const intro = document.getElementById('intro');
  const authMask = document.getElementById('authMask');
  const authTitle = document.getElementById('authTitle');
  const authUser = document.getElementById('authUser');
  const authEmail = document.getElementById('authEmail');
  const authPass = document.getElementById('authPass');
  const authError = document.getElementById('authError');
  const authGo = document.getElementById('authGo');
  const authSwitch = document.getElementById('authSwitch');
  const authClose = document.getElementById('authClose');
  const noticeEl = document.getElementById('aiNotice');
  const sidebar = document.getElementById('sidebar');
  const roomList = document.getElementById('roomList');
  const newRoomBtn = document.getElementById('newRoomBtn');
  const selBar = document.getElementById('selBar');
  const selCount = document.getElementById('selCount');
  const selDelete = document.getElementById('selDelete');
  const selCancel = document.getElementById('selCancel');
  const settingsBtn = document.getElementById('settingsBtn');
  const settingsPanel = document.getElementById('settingsPanel');
  const fontSeg = document.getElementById('fontSeg');
  const langSel = document.getElementById('langSel');
  const NOTICES = [
    '⚠️ AI 只是工具，如有真实需求请另寻专业帮助 | AI is only a tool. If you have real needs, please seek proper help.',
    '⚠️ AI 未必永远回答正确，如有疑问请咨询专业人士 | AI may not always be correct. For doubts, please consult a professional.'
  ];
  let noticeIdx = 0;
  if (noticeEl) {
    noticeEl.textContent = NOTICES[0];
    setInterval(() => { noticeIdx = (noticeIdx + 1) % NOTICES.length; noticeEl.textContent = NOTICES[noticeIdx]; }, 5000);
  }

  window.I18N.apply(document);

  /* ---------- 设置：字体大小 + 界面语言 ---------- */
  function applyFont(f) {
    document.body.dataset.font = (f === 'sm' || f === 'lg') ? f : 'md';
    try { localStorage.setItem('mind_font', document.body.dataset.font); } catch (e) {}
    fontSeg.querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.font === document.body.dataset.font));
  }
  applyFont((localStorage.getItem('mind_font') || 'md'));
  fontSeg.querySelectorAll('button').forEach(b => { b.onclick = () => applyFont(b.dataset.font); });
  const modeSeg = document.getElementById('modeSeg');
  let chatMode = localStorage.getItem('mind_mode') || 'normal';
  function applyMode(m) { chatMode = m; try { localStorage.setItem('mind_mode', m); } catch (e) {} modeSeg.querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.mode === m)); }
  modeSeg.querySelectorAll('button').forEach(b => { b.onclick = () => applyMode(b.dataset.mode); });
  applyMode(chatMode);
  settingsBtn.onclick = () => {
    settingsPanel.hidden = !settingsPanel.hidden;
    settingsBtn.setAttribute('aria-expanded', String(!settingsPanel.hidden));
  };
  /* ⚙️ 设置面板里的账号操作：退出登录（保留账号和全部资料）/ 删除账号（不可恢复） */
  function doLogout() {
    if (!confirm(T('logoutCf'))) return;
    api('/api/logout', { method: 'POST' });
    token = '';
    localStorage.removeItem('mind_token');
    localStorage.removeItem('mind_user');
    renderUserArea(null);
    loadRooms(); loadHistory();
  }
  const setLogout = document.getElementById('setLogout');
  const setDelete = document.getElementById('setDelete');
  if (setLogout) setLogout.onclick = doLogout;
  if (setDelete) setDelete.onclick = async () => {
    if (!confirm(T('delCf'))) return;
    const r = await api('/api/account', { method: 'DELETE' });
    if (r.error) { alert(r.error); return; }
    token = '';
    localStorage.removeItem('mind_token');
    localStorage.removeItem('mind_user');
    location.reload();
  };
  api('/api/languages')
    .then(r => r.json())
    .then(data => {
      const langs = data.languages || [];
      langSel.textContent = '';
      for (const l of langs) {
        const o = document.createElement('option');
        o.value = l.code;
        o.textContent = l.native + ' (' + l.name + ')';
        if (window.I18N.match(l.code)) o.selected = true;
        langSel.appendChild(o);
      }
      langSel.onchange = () => {
        window.I18N.setLang(langSel.value);
        document.documentElement.lang = window.I18N.lang;
        if (noticeEl) noticeEl.textContent = NOTICES[noticeIdx];
        renderRooms();
        refreshSelBar();
        refreshStats();
        tickClock();
      };
    })
    .catch(() => {});

  let sessionId = localStorage.getItem('mind_session');
  if (!sessionId) {
    sessionId = 's' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
    localStorage.setItem('mind_session', sessionId);
  }
  let token = localStorage.getItem('mind_token') || '';
  let authMode = 'login';

  let guestKey = '';
  try {
    const arr = new Uint8Array(16);
    crypto.getRandomValues(arr);
    guestKey = Array.from(arr).map(b => b.toString(16).padStart(2, '0')).join('');
  } catch (e) { guestKey = ''; }

  function api(path, opts) {
    opts = opts || {};
    opts.headers = Object.assign({ 'Content-Type': 'application/json' }, opts.headers || {});
    if (token) opts.headers['Authorization'] = 'Bearer ' + token;
    else if (guestKey) opts.headers['x-guest-key'] = guestKey;
    if (opts.body && typeof opts.body !== 'string') opts.body = JSON.stringify(opts.body);
    return fetch(path, opts);
  }

  let lastTook = null;

  /* ---------- 聊天室 ---------- */
  let currentRoomId = 0; // 0 = 默认(旧会话), -1 = 全部记忆, >0 = 具体聊天室
  let rooms = [];

  function renderRooms() {
    roomList.textContent = '';
    const allItem = document.createElement('div');
    allItem.className = 'room-item' + (currentRoomId === -1 ? ' active' : '');
    const allName = document.createElement('span');
    allName.className = 'room-name';
    allName.textContent = '🧠 ' + T('allMemories');
    allItem.appendChild(allName);
    allItem.onclick = () => switchRoom(-1);
    roomList.appendChild(allItem);
    for (const r of rooms) {
      const item = document.createElement('div');
      item.className = 'room-item' + (currentRoomId === r.id ? ' active' : '');
      const name = document.createElement('span');
      name.className = 'room-name';
      name.textContent = (r.legacy ? '💬 ' : '🗨️ ') + r.name;
      name.title = r.last || r.name;
      const meta = document.createElement('span');
      meta.className = 'room-meta';
      meta.textContent = r.msgs ? r.msgs + '' : '';
      const del = document.createElement('span');
      del.className = 'room-del';
      del.textContent = '🗑';
      del.title = '🗑';
      del.onclick = (e) => {
        e.stopPropagation();
        if (!r.legacy && confirm(T('delRoomCf'))) deleteRoom(r.id);
      };
      if (r.legacy) del.style.visibility = 'hidden';
      item.append(name, meta, del);
      item.onclick = () => switchRoom(r.id);
      roomList.appendChild(item);
    }
  }

  function loadRooms() {
    return api('/api/rooms')
      .then(r => r.json())
      .then(data => {
        rooms = data.rooms || [];
        renderRooms();
      })
      .catch(() => {});
  }

  function switchRoom(id) {
    currentRoomId = id;
    clearSelection();
    renderRooms();
    loadHistory();
  }

  function newRoom() {
    const name = prompt(T('roomNamePh'));
    if (name === null) return;
    api('/api/rooms', { method: 'POST', body: { name: name.trim() } })
      .then(r => r.json())
      .then(data => {
        if (data.room) { loadRooms().then(() => switchRoom(data.room.id)); }
      });
  }

  function deleteRoom(id) {
    api('/api/rooms/' + id, { method: 'DELETE' })
      .then(() => {
        if (currentRoomId === id) currentRoomId = -1;
        loadRooms().then(() => { renderRooms(); loadHistory(); });
      });
  }

  newRoomBtn.onclick = newRoom;

  /* ---------- 选中删除 ---------- */
  function selectedBubbles() {
    return Array.from(chat.querySelectorAll('.msg.selected'));
  }
  function refreshSelBar() {
    const n = selectedBubbles().length;
    selBar.hidden = n === 0;
    selCount.textContent = T('selCount', { n });
  }
  function clearSelection() {
    chat.querySelectorAll('.msg.selected').forEach(el => el.classList.remove('selected'));
    refreshSelBar();
  }
  selCancel.onclick = clearSelection;
  selDelete.onclick = async () => {
    const els = selectedBubbles();
    if (!els.length) return;
    for (const el of els) {
      const mid = el.dataset.mid;
      if (mid) { try { await api('/api/messages/' + mid, { method: 'DELETE' }); } catch (e) {} }
      el.remove();
    }
    refreshSelBar();
    loadRooms();
  };

  /* ---------- 消息气泡 ---------- */
  function addBubble(role, text, ref) {
    if (intro.parentNode) intro.remove();
    text = String(text || '').slice(0, 3000);
    const div = document.createElement('div');
    div.className = 'msg ' + role;
    if (ref && ref.id) div.dataset.mid = ref.id;
    const body = document.createElement('div');
    body.className = 'bubble-text';
    body.textContent = text;
    div.appendChild(body);
    if (role === 'mind') attachMindTools(div, ref);
    div.onclick = () => { div.classList.toggle('selected'); refreshSelBar(); };
    chat.appendChild(div);
    chat.scrollTop = chat.scrollHeight;
    return div;
  }

  /* 机器人气泡工具栏：只保留 赞 / 倒赞 / 重写 / 复制（禁止自由编辑气泡内容） */
  function attachMindTools(div, ref) {
    const tools = document.createElement('div');
    tools.className = 'tools';
    const mid = ref && ref.id ? String(ref.id) : (div.dataset.mid || '');
    const up = document.createElement('span');
    up.className = 'fb chip' + (ref && ref.fb === 'up' ? ' on' : '');
    up.textContent = '👍';
    up.title = T('fbUp');
    const down = document.createElement('span');
    down.className = 'fb chip' + (ref && ref.fb === 'down' ? ' on down' : '');
    down.textContent = '👎';
    down.title = T('fbDown');
    if (mid) {
      up.onclick = (e) => { e.stopPropagation(); toggleFeedback(mid, 'up', up, down); };
      down.onclick = (e) => { e.stopPropagation(); toggleFeedback(mid, 'down', up, down); };
    }
    const regen = document.createElement('span');
    regen.className = 'chip regen';
    regen.textContent = '↻';
    regen.title = T('regen');
    if (mid) regen.onclick = (e) => { e.stopPropagation(); regenerate(div, mid); };
    else regen.style.visibility = 'hidden';
    const copy = document.createElement('span');
    copy.className = 'chip copy';
    copy.textContent = '📋';
    copy.title = T('copy');
    copy.onclick = (e) => {
      e.stopPropagation();
      const txt = div.querySelector('.bubble-text').textContent;
      const done = () => { copy.classList.add('copied'); setTimeout(() => copy.classList.remove('copied'), 1200); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(done, done);
      else done();
    };
    tools.append(up, down, regen, copy);
    div.appendChild(tools);
  }

  function toggleFeedback(mid, kind, upEl, downEl) {
    api('/api/messages/' + mid + '/feedback', { method: 'POST', body: { kind } })
      .then(r => r.json())
      .then(data => {
        if (!data || data.ok !== true) return;
        upEl.classList.toggle('on', data.kind === 'up');
        downEl.classList.toggle('on', data.kind === 'down');
        downEl.classList.toggle('down', data.kind === 'down');
      })
      .catch(() => {});
  }

  function regenerate(div, mid) {
    if (div.dataset.busy) return;
    div.dataset.busy = '1';
    const body = div.querySelector('.bubble-text');
    const old = body.textContent;
    body.textContent = T('typing');
    api('/api/messages/' + mid + '/regenerate', { method: 'POST', body: {} })
      .then(r => r.json())
      .then(data => {
        if (data && data.reply) body.textContent = data.reply;
        else body.textContent = old;
      })
      .catch(() => { body.textContent = old; })
      .finally(() => { delete div.dataset.busy; });
  }

  /* ---------- 发送 ---------- */
  let busy = false;
  function send() {
    const text = input.value.trim();
    if (!text || busy) return;
    busy = true;
    input.value = '';
    addBubble('user', text);
    const typing = document.createElement('div');
    typing.className = 'typing';
    typing.textContent = T('typing');
    chat.appendChild(typing);
    chat.scrollTop = chat.scrollHeight;

    const body = { sessionId, text, mode: chatMode };
    if (currentRoomId > 0) body.roomId = currentRoomId;

    api('/api/chat', { method: 'POST', body })
      .then(r => r.json())
      .then(data => {
        typing.remove();
        if (data.reply) addBubble('mind', data.reply, data.ref);
        /* 内部思考(thought)属于后台，不向用户展示 */
        if (typeof data.took_ms === 'number') lastTook = data.took_ms;
        refreshStats();
        loadRooms();
      })
      .catch(() => {
        typing.remove();
        addBubble('mind', T('netError'));
      })
      .finally(() => { busy = false; });
  }

  function refreshStats() {
    api('/api/state')
      .then(r => r.json())
      .then(s => {
        statsEl.textContent = '📖 ' + s.dict + ' · 🧠 ' + s.memories + ' · 🔤 ' + s.vocab +
          ' · ❓ ' + s.qa + ' · 📚 ' + s.facts + ' · 🔗 ' + s.associations +
          (lastTook !== null ? ' · ⚡ ' + lastTook + 'ms' : '');
        const pw = document.getElementById('persistWarn');
        if (pw) pw.hidden = s.persist !== 'local';
      })
      .catch(() => {});
  }

  function loadHistory() {
    let path = '/api/history';
    if (currentRoomId === -1) path = '/api/history?all=1';
    else if (currentRoomId > 0) path = '/api/history?roomId=' + currentRoomId;
    api(path)
      .then(r => r.json())
      .then(data => {
        chat.querySelectorAll('.msg').forEach(el => el.remove());
        const msgs = data.messages || [];
        for (const m of msgs) {
          if (m.role === 'user') addBubble('user', m.text, m);
          else if (m.role === 'mind') addBubble('mind', m.text, m);
          /* thought 为内部后台反思，不渲染给用户 */
        }
        if (!msgs.length) {
          addBubble('mind', T('hello'));
        }
      })
      .catch(() => {});
  }

  sendBtn.onclick = send;
  input.addEventListener('keydown', e => { if (e.key === 'Enter') send(); });

  /* ---------- 百国时间线（聊天框下方，选国家即切换该国时间线） ---------- */
  const tlWrap = document.getElementById('tlWrap');
  const tlCountry = document.getElementById('tlCountry');
  const tlList = document.getElementById('tlList');
  const tlToggle = document.getElementById('tlToggle');
  function renderTimeline(code) {
    const t = window.TIMELINES && window.TIMELINES[code];
    if (!t || !tlList) return;
    tlList.textContent = '';
    const nameEl = document.getElementById('tlName');
    if (nameEl) nameEl.textContent = '🌍 ' + t.name + ' ' + (window.I18N.t('timeline') || '');
    const evs = t.ev.slice().sort((a, b) => a[0] - b[0]);
    for (const [y, txt] of evs) {
      const row = document.createElement('div');
      row.className = 'tl-item';
      const yEl = document.createElement('span');
      yEl.className = 'tl-year';
      yEl.textContent = (y < 0 ? '公元前' + (-y) : y) + '年';
      const eEl = document.createElement('span');
      eEl.className = 'tl-ev';
      eEl.textContent = txt;
      row.appendChild(yEl); row.appendChild(eEl);
      tlList.appendChild(row);
    }
  }
  if (tlWrap && tlCountry && window.TIMELINES) {
    const order = window.TIMELINE_ORDER.filter(c => window.TIMELINES[c]);
    for (const c of order) {
      const o = document.createElement('option');
      o.value = c;
      o.textContent = window.TIMELINES[c].name + ' (' + c + ')';
      tlCountry.appendChild(o);
    }
    let savedTl = 'CN';
    try { savedTl = localStorage.getItem('mind_tl_country') || 'CN'; } catch (e) {}
    if (!window.TIMELINES[savedTl]) savedTl = 'CN';
    tlCountry.value = savedTl;
    renderTimeline(savedTl);
    tlCountry.onchange = () => {
      try { localStorage.setItem('mind_tl_country', tlCountry.value); } catch (e) {}
      renderTimeline(tlCountry.value);
    };
    if (tlToggle) tlToggle.onclick = () => {
      tlWrap.classList.toggle('collapsed');
      tlToggle.setAttribute('aria-expanded', String(!tlWrap.classList.contains('collapsed')));
      tlToggle.textContent = tlWrap.classList.contains('collapsed') ? '▸' : '▾';
    };
  }

  /* 对话框下方时钟：随所选语言改变时间格式（如 zh→24小时制，en→12小时制） */
  const clockEl = document.getElementById('clock');
  function tickClock() {
    if (!clockEl) return;
    const loc = (window.I18N && window.I18N.code) || 'en';
    try {
      clockEl.textContent = new Date().toLocaleTimeString(loc, { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    } catch (e) {
      clockEl.textContent = new Date().toLocaleTimeString('en', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    }
  }
  tickClock();
  setInterval(tickClock, 1000);

  /* ---------- 账号 ---------- */
  function renderUserArea(user) {
    userArea.textContent = '';
    if (user) {
      const name = document.createElement('span');
      name.textContent = '👤 ' + user.username;
      const out = document.createElement('span');
      out.textContent = T('logout');
      out.onclick = () => {
        if (!confirm(T('logoutCf'))) return;
        api('/api/logout', { method: 'POST' });
        token = '';
        localStorage.removeItem('mind_token');
        localStorage.removeItem('mind_user');
        renderUserArea(null);
        loadRooms(); loadHistory();
      };
      const pwd = document.createElement('span');
      pwd.textContent = T('changePass');
      pwd.onclick = async () => {
        try {
          let sentTo = '';
          const r1 = await api('/api/password-code', { method: 'POST', body: {} });
          const d1 = await r1.json();
          if (d1.error) {
            if (d1.error.indexOf('绑定邮箱') >= 0 || d1.error.indexOf('没有绑定') >= 0) {
              const cur = prompt('你的账号还没绑定邮箱。\n第一步：输入当前密码验证身份：');
              if (cur === null) return;
              const ne = prompt('第二步：输入要绑定的 Gmail（xxx@gmail.com）：');
              if (ne === null) return;
              const rb = await api('/api/email', { method: 'POST', body: { currentPassword: cur, email: ne.trim() } });
              const db = await rb.json();
              if (db.error) { alert('绑定失败：' + db.error); return; }
              const r2 = await api('/api/password-code', { method: 'POST', body: {} });
              const d2 = await r2.json();
              if (d2.error) { alert('发送失败：' + d2.error); return; }
              sentTo = d2.sentTo || ne.trim();
            } else { alert('发送失败：' + d1.error); return; }
          } else {
            sentTo = d1.sentTo || '';
          }
          const toLine = sentTo ? '\n（已发到 ' + sentTo + '，验证码只对你们这个账号有效）' : '';
          const code = prompt('验证码已自动发到你的 Gmail 收件箱' + toLine + '\n输入邮件里的 6 位验证码（10分钟内有效）：');
          if (code === null) return;
          const newP = prompt('输入新密码（至少 8 位，必须同时含字母和数字，标点可以用）：');
          if (newP === null) return;
          const r3 = await api('/api/password', { method: 'POST', body: { code: code.trim(), newPassword: newP } });
          const d3 = await r3.json();
          alert(d3.error ? ('修改失败：' + d3.error) : '密码已修改，其他设备已自动退出');
        } catch (e) { alert(T('netErrShort')); }
      };
      userArea.append(name, pwd, out);
    } else {
      const btn = document.createElement('span');
      btn.textContent = T('login') + ' / ' + T('register');
      btn.onclick = () => openAuth('login');
      userArea.appendChild(btn);
    }
  }

  function openAuth(mode) {
    authMode = mode;
    authTitle.textContent = mode === 'login' ? T('authTitleLogin') : T('authTitleReg');
    authGo.textContent = mode === 'login' ? T('login') : T('registerLogin');
    authEmail.hidden = mode !== 'register';
    authSwitch.textContent = mode === 'login' ? T('noAccount') : T('hasAccount');
    if (mode === 'login' && !authUser.value) authUser.value = localStorage.getItem('mind_user') || '';
    authError.textContent = '';
    authMask.hidden = false;
  }
  authSwitch.onclick = () => openAuth(authMode === 'login' ? 'register' : 'login');
  authClose.onclick = () => { authMask.hidden = true; };
  authGo.onclick = async () => {
    authError.textContent = '';
    try {
      const r = await api('/api/' + authMode, {
        method: 'POST',
        body: { username: authUser.value.trim(), password: authPass.value, email: authEmail.value.trim() },
      });
      const data = await r.json();
      if (data.error) { authError.textContent = data.error; return; }
      token = data.token;
      localStorage.setItem('mind_token', token);
      localStorage.setItem('mind_user', data.user.username);
      authMask.hidden = true;
      renderUserArea(data.user);
      loadRooms(); loadHistory();
      refreshStats();
    } catch (e) {
      authError.textContent = T('netErrShort');
    }
  };

  token = localStorage.getItem('mind_token') || '';
  if (token) {
    api('/api/me').then(r => r.json()).then(me => {
      if (me.guest) {
        token = ''; localStorage.removeItem('mind_token');
        renderUserArea(null); openAuth('login');
        authError.textContent = '登录已过期，请重新登录（账号和资料重连后仍保存在云端）';
      }
      else renderUserArea({ username: me.username });
      loadRooms(); loadHistory();
      refreshStats();
    }).catch(() => { loadRooms(); loadHistory(); });
  } else {
    renderUserArea(null);
    openAuth('login');
    loadRooms(); loadHistory();
  }
  refreshStats();
})();
