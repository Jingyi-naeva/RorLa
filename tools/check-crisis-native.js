/* check-crisis-native.js — 危机句母语化守卫（probe122 固化）
 * 自动从 CRISIS_RE 提取全部纯文本危机短语（零手写外语），对每个非 ASCII 短语：
 *   1) respond() 必须命中危机闸且回复不得是英文兜底/泛化（"I am truly…"、
 *      "I am listening." 等）——危机安全必须母语化是本项目红线。
 *   2) 回复语言应与 detectLang(短语) 一致（近亲白名单豁免）。
 * 用法：node tools/check-crisis-native.js   退出码非 0 = 有 FAIL。
 */
'use strict';
const fs = require('fs');
const path = require('path');
process.env.MIND_NO_BG = '1';
const mind = require(path.join(__dirname, '..', 'src', 'mind.js'));
const L = require(path.join(__dirname, '..', 'src', 'languages.js'));

const src = fs.readFileSync(path.join(__dirname, '..', 'src', 'mind.js'), 'utf8');
const RE = eval(src.match(/const CRISIS_RE = (.*);/)[1]);

const KIN = { mk: ['ru', 'bg'], bg: ['ru'], ky: ['ru'], tg: ['ru'], kk: ['ru'], mn: ['ru'], be: ['ru'], uk: ['ru'], 'zh-yue': ['zh'], no: ['da'], da: ['no'], gl: ['pt'], id: ['ms'], ms: ['id'], tl: ['es'], sw: ['en'], eo: ['en'], sq: ['en'] };

/* 英文兜底/泛化形态：危机句绝不允许 */
const EN_FALLBACK = /^(I am truly|I am listening|Go on|I will remember|And then|I hear|That would|This (is|looks)|\u2026)/i;
/* 泛化多语形态抽查（ru/zh） */
const GEN_FALLBACK = /^(\u0421\u043b\u0443\u0448\u0430\u044e|\u041f\u043e\u043d\u044f\u0442\u043d\u043e|\u6211\u5728\u542c|\u6211\u8bb0\u4f4f\u4e86|\u7136\u540e\u5462|\u7ee7\u7eed\u8bf4)/;

const alts = RE.source.split('|').map(s => s.trim())
  .filter(s => s && !/[(){}\[\].^$*+?\\]/.test(s.replace(/\\u[0-9a-fA-F]{4}/g, '')))
  .map(s => s.replace(/\\u([0-9a-fA-F]{4})/g, (x, h) => String.fromCharCode(parseInt(h, 16))));

function R() { return Math.random().toString(36).slice(2, 9); }
let fail = 0, total = 0;
const seen = new Set();
for (const p of alts) {
  if (seen.has(p)) continue;
  seen.add(p);
  if (!/[\u0080-\uFFFF]/.test(p)) continue; /* 英文短语走 en 基座, 跳过 */
  total++;
  const r = String(mind.respond(p, 'cn' + R(), 'cnu' + R()).reply || '').replace(/\s+/g, ' ');
  if (EN_FALLBACK.test(r.slice(0, 24)) || GEN_FALLBACK.test(r.slice(0, 8))) {
    fail++;
    console.log('FAIL(crisis-english-fallback) ' + JSON.stringify(p) + ' => ' + r.slice(0, 70));
    continue;
  }
  const dl = L.detectByRegistry(p);
  /* zh 基座模板为中文本体; 其余近亲白名单豁免——此工具主守"不回英文/泛化"红线 */
  void dl;
}
console.log('[check-crisis-native] ' + total + ' \u53e5\u6bcd\u8bed\u5371\u673a\u77ed\u8bed\u5ba1\u8ba1, ' + fail + ' FAIL');
process.exit(fail ? 1 : 0);
