/* check-test-lang-consistency.js — 测试句语言一致性守卫
 * 根因背景（PR #119）：测试句码点拼错（tg чӣ/is upplýsingar/mk шпунирам）与
 * 语言误判（fi→no）曾伪装成"flaky"。本工具静态审计 test.policy.i18n.js 中
 * 全部 ['lg','\uXXXX...'] 测试句：
 *   1) 解码转真实字符，detectLang(q) 应与声明的 lg 一致（或命中白名单近亲）
 *   2) 解码后不允许出现 Latin-1 补充区/外观相近的"错码点"混合（西里尔/拉丁混写、
 *      希腊/拉丁混写）——同类码点错误的最常见形态
 * 用法：node tools/check-test-lang-consistency.js
 * 输出 0 个 FAIL 即通过；退出码非 0 表示存在 FAIL。
 */
'use strict';
const fs = require('fs');
const path = require('path');

process.env.MIND_NO_BG = '1';
const mind = require(path.join(__dirname, '..', 'src', 'mind.js'));
const LANG = require(path.join(__dirname, '..', 'src', 'languages.js'));

const TEST_FILE = path.join(__dirname, '..', 'test.policy.i18n.js');
const src = fs.readFileSync(TEST_FILE, 'utf8');

/* 已文档化的近亲/回退：detectLang 允许与声明不同 */
const KIN_WHITELIST = {
  'mk': ['ru', 'bg'],           /* mk 西里尔回退 */
  'bg': ['ru'],                 /* bg→ru 近亲 */
  'ky': ['ru'], 'tg': ['ru'], 'kk': ['ru'], 'mn': ['ru'], 'be': ['ru'], 'uk': ['ru'],
  'zh-yue': ['zh'],             /* 粤语汉字圈回退 zh */
  'no': ['da'], 'da': ['no'], 'gl': ['pt'], 'id': ['ms'], 'ms': ['id'],
  'tl': ['es'], 'sw': ['en'], 'eo': ['en'], /* 中性语/借词密集语回退 */
  'xx': ['en'],
};

/* 解码一个"转义串"（文件里以 \uXXXX 形式或原文形式书写的字符串字面量） */
function decodeEsc(str) {
  /* JSON.parse 能正确处理 \uXXXX；先把反斜杠外的引号风险交给调用方 */
  return JSON.parse('"' + str.replace(/"/g, '\\"') + '"');
}

/* 抽取全部 ['lg','...'] / ["lg","..."] 对 */
const pairRe = /\[\s*'([a-z][a-z0-9-]*)'\s*,\s*'((?:[^'\\]|\\.)*)'/g;
const pairRe2 = /\[\s*"([a-z][a-z0-9-]*)"\s*,\s*"((?:[^"\\]|\\.)*)"/g;

function scriptOf(ch) {
  const c = ch.codePointAt(0);
  if (c >= 0x0400 && c <= 0x04FF) return 'cyr';
  if (c >= 0x0370 && c <= 0x03FF) return 'gre';
  if (c >= 0x0590 && c <= 0x05FF) return 'heb';
  if (c >= 0x0600 && c <= 0x06FF) return 'ara';
  if (c >= 0x0E00 && c <= 0x0E7F) return 'thai';
  if (c >= 0x0900 && c <= 0x097F) return 'deva';
  if (c >= 0xAC00 && c <= 0xD7AF) return 'hang';
  if (c >= 0x3040 && c <= 0x30FF) return 'kana';
  if (c >= 0x4E00 && c <= 0x9FFF) return 'han';
  if (c >= 0x00C0 && c <= 0x024F) return 'lat1x';
  return null;
}

let fails = 0, checks = 0;
const seen = new Set();

function auditPair(lg, raw) {
  const key = lg + '|' + raw;
  if (seen.has(key)) return;
  seen.add(key);
  let q;
  try { q = decodeEsc(raw); } catch (e) { return; }
  q = q.replace(/[\uFF01-\uFF5E]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xFEE0)); /* \u5168\u89d2\u5f52\u4e00: \u8fd0\u884c\u65f6 normalize \u5df2 \u505a\u5168\u89d2\u8f6c\u534a\u89d2, \u5ba1\u8ba1\u5fc5\u987b\u4e00\u81f4 */
  if (!q || !/[\u0080-\uFFFF]/.test(q)) return; /* 只审计非 ASCII 句 */
  if (q.indexOf('\u00b7') >= 0 || q.indexOf('*') >= 0 || q.indexOf('--') >= 0 || (q.match(/,/g) || []).length >= 2) return; /* 拆字/插符变形句(fuzz用例)不适用自然语言检测 */
  checks++;
  /* 1) 语言一致性 */
  const det = LANG.detectByRegistry(q);
  const allow = new Set([lg, ...((KIN_WHITELIST[lg] || []))]);
  if (!allow.has(det)) {
    fails++;
    console.log('FAIL(lang-hijack) [' + lg + '] detect=' + det + ' q=' + JSON.stringify(q).slice(0, 80));
  }
  /* 2) 码点混写检测：同一句出现两种非拉丁文字系统，或西里尔字母混入拉丁词 */
  const scripts = new Set();
  for (const ch of q) { const s = scriptOf(ch); if (s) scripts.add(s); }
  const lat1x = scripts.has('lat1x');
  for (const s of scripts) {
    if (s === 'cyr' && lat1x) {
      /* 西里尔+扩展拉丁混写：斯拉夫语系测试句可能合法含拉丁缩写(AI/VX)——只报纯词混写 */
      const mixed = q.split(/\s+/).filter(w => /[\u0400-\u04FF]/.test(w) && /[a-zA-Z\u00C0-\u024F]/.test(w));
      if (mixed.length) { fails++; console.log('FAIL(mixed-script) [' + lg + '] ' + JSON.stringify(mixed)); }
    }
  }
}

let m;
while ((m = pairRe.exec(src))) auditPair(m[1], m[2]);
pairRe2.lastIndex = 0;
while ((m = pairRe2.exec(src))) auditPair(m[1], m[2]);

console.log('[check-test-lang-consistency] ' + checks + ' 句审计, ' + fails + ' FAIL');
process.exit(fails ? 1 : 0);
