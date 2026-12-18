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
/* NOTICE_PACKS(public/notices.js)审计: 全部语言包必须有 n1+n2 两条警告文案 */
try {
  const ncode = fs.readFileSync(path.join(__dirname, '..', 'public', 'notices.js'), 'utf8');
  const nsb = { window: {} };
  nsb.window = nsb.window;
  vm.createContext(nsb);
  vm.runInContext(ncode, nsb);
  const NP = nsb.window.NOTICE_PACKS;
  if (!NP || typeof NP !== 'object') { console.error('I18N FAIL: NOTICE_PACKS 不存在'); fail++; }
  else {
    let packs = 0;
    for (const k of Object.keys(NP)) {
      packs++;
      const pk = NP[k];
      if (!pk.n1 || typeof pk.n1 !== 'string' || pk.n1.length < 10 || !pk.n2 || typeof pk.n2 !== 'string' || pk.n2.length < 10) {
        console.error('I18N FAIL(NOTICE ' + k + '): n1/n2 缺失或过短');
        fail++;
      }
    }
    if (packs < 30) { console.error('I18N FAIL: NOTICE_PACKS 语言包数量异常(' + packs + ')'); fail++; }
    if (fail === 0) console.log('[check-i18n-frontend] NOTICE_PACKS ' + packs + ' 包 n1+n2 全齐');
  }
} catch (e) { console.error('I18N FAIL: notices.js 审计异常 ' + e.message); fail++; }
/* 未收录语种回退探针: 任何未收录语言码/怪码都必须优雅回退英文(不出现裸 key) */
for (const lg of ['fi', 'hi', 'ta', 'zu', 'xx-YY']) {
  const store = {};
  const fsb = { window: {}, navigator: { language: lg }, localStorage: { getItem: k => store[k] || '', setItem: (k, v) => { store[k] = v; } }, document: { querySelectorAll: () => [] }, addEventListener: () => {} };
  fsb.window = fsb.window;
  vm.createContext(fsb);
  try {
    vm.runInContext(code, fsb);
    const t = fsb.window.I18N.t;
    if (t('notice1') === 'notice1' || t('send') === 'send' || t('netError') === 'netError') {
      console.error('I18N FAIL(回退 ' + lg + '): 未收录语种未优雅回退英文'); fail++;
    }
  } catch (e) { console.error('I18N FAIL(回退 ' + lg + '): ' + e.message); fail++; }
}
if (fail === 0) console.log('[check-i18n-frontend] 9 语言包 x ' + KEYS.length + ' 键全齐, app.js ' + used.size + ' 个 T() 调用全覆盖, NOTICE_PACKS 审计通过, 未收录语种回退探针通过');
process.exit(fail ? 1 : 0);
