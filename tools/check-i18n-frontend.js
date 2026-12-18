/* check-i18n-frontend.js — 前端 i18n 一致性审计(#140)
 * 用 vm 真实执行 public/i18n.js, 对 9 个语言包(zh/en/ja/ko/ru/de/fr/es/pt)
 * 逐 key 调用 I18N.t(), 任一包缺 key(t 返回原 key 名)即失败。
 * 同时校验 public/app.js 中所有 T('key') 调用在 zh/en 包中可用。
 * 退出码非 0 = 有缺口。 */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const code = fs.readFileSync(path.join(__dirname, '..', 'public', 'i18n.js'), 'utf8');
const KEYS = ['rooms','newRoom','allMemories','defaultRoom','roomNamePh','delRoomCf','selDelete','selCancel','selCount','typing','placeholder','send','modeNormal','modeDeep','hello','netError','login','register','noAccount','hasAccount','registerLogin','guest','usernamePh','emailPh','passPh','userLabel','logout','changePass','authTitleLogin','authTitleReg','netErrShort','statsLine','fbUp','fbDown','regen','copy','copied','settings','fontSize','fontSm','fontMd','fontLg','language','profile','theme','themeDark','themeLight','logoutCf','account','delAccount','delCf','timeline','pickCountry','notice1','notice2','intro1','intro2','intro3','intro4'];
const LANGS = ['zh','en','ja','ko','ru','de','fr','es','pt'];
let fail = 0;
for (const lg of LANGS) {
  const store = {};
  const sb = { window: {}, navigator: { language: lg }, localStorage: { getItem: k => store[k] || '', setItem: (k, v) => { store[k] = v; } }, document: { querySelectorAll: () => [] }, addEventListener: () => {} };
  sb.window = sb.window;
  vm.createContext(sb);
  try {
    vm.runInContext(code, sb);
    const t = sb.window.I18N && sb.window.I18N.t;
    if (!t) { console.error('I18N FAIL(' + lg + '): window.I18N.t 不存在'); fail++; continue; }
    const miss = KEYS.filter(k => { const v = t(k); return v === k; });
    if (miss.length) { console.error('I18N FAIL(' + lg + ') missing: ' + JSON.stringify(miss)); fail++; }
  } catch (e) { console.error('I18N FAIL(' + lg + '): 执行异常 ' + e.message); fail++; }
}
/* app.js 的 T() 调用覆盖 */
const app = fs.readFileSync(path.join(__dirname, '..', 'public', 'app.js'), 'utf8');
const used = new Set();
for (const m of app.matchAll(/\bT\('([^']+)'\)/g)) used.add(m[1]);
const sb2 = { window: {}, navigator: { language: 'en' }, localStorage: { getItem: () => '', setItem: () => {} }, document: { querySelectorAll: () => [] }, addEventListener: () => {} };
sb2.window = sb2.window;
vm.createContext(sb2);
vm.runInContext(code, sb2);
const t2 = sb2.window.I18N.t;
const missUsed = [...used].filter(k => { const v = t2(k); return v === k; });
if (missUsed.length) { console.error('I18N FAIL: app.js T() 引用的 key 缺失: ' + JSON.stringify(missUsed)); fail += missUsed.length; }
if (fail === 0) console.log('[check-i18n-frontend] 9 语言包 x ' + KEYS.length + ' 键全齐, app.js ' + used.size + ' 个 T() 调用全覆盖');
process.exit(fail ? 1 : 0);
