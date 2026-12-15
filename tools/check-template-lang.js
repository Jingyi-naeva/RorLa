/* check-template-lang.js — 模板文件粗错配审计
 * 对 templates_langs_a/b/c/d.js 每个语种的字符串模板做两类可靠检查:
 *   1) 非拉丁系语种: 模板正文必须含该语种文字系统字符 —— 抓"整条写成英语/贴错语种/
 *      码点损坏"级别的粗错;
 *   2) 拉丁系非英语种: 模板不得是"纯 ASCII 且含密集英文虚词"的整段英语文本
 *      (低变音符语种白名单豁免; langNote 故意以英文起头, 豁免该键)。
 * 设计说明: 近亲拉丁语短文本上语言判定不可靠(互懂词频), 细粒度语种判定放弃,
 *          只守"粗错配"——历史上真实发生过的模板缺陷(码点损坏/整条英文)都能被抓到。
 * 用法: node tools/check-template-lang.js   退出码非 0 = 有 FAIL。
 */
'use strict';
const path = require('path');
const L = require(path.join(__dirname, '..', 'src', 'languages.js'));

const OV = Object.assign({},
  require(path.join(__dirname, '..', 'src', 'templates_langs_a.js')),
  require(path.join(__dirname, '..', 'src', 'templates_langs_b.js')),
  require(path.join(__dirname, '..', 'src', 'templates_langs_c.js')),
  require(path.join(__dirname, '..', 'src', 'templates_langs_d.js')));

const SCRIPTS = {
  ja: '\u3040-\u30ff', ko: '\uac00-\ud7af', zh: '\u4e00-\u9fff', 'zh-yue': '\u4e00-\u9fff',
  ar: '\u0600-\u06ff', he: '\u0590-\u05ff', hi: '\u0900-\u097f', th: '\u0e00-\u0e7f',
  el: '\u0370-\u03ff', ru: '\u0400-\u04ff', uk: '\u0400-\u04ff', bg: '\u0400-\u04ff',
  mk: '\u0400-\u04ff', sr: '\u0400-\u04ff', ky: '\u0400-\u04ff', tg: '\u0400-\u04ff',
  kk: '\u0400-\u04ff', mn: '\u0400-\u04ff', be: '\u0400-\u04ff', ka: '\u10a0-\u10ff',
  hy: '\u0530-\u058f', am: '\u1200-\u137f', my: '\u1000-\u109f', km: '\u1780-\u17ff',
  lo: '\u0e80-\u0eff', si: '\u0d80-\u0dff', ta: '\u0b80-\u0bff', te: '\u0c00-\u0c7f',
  ur: '\u0600-\u06ff', fa: '\u0600-\u06ff', ps: '\u0600-\u06ff', bo: '\u0f00-\u0fff',
  dv: '\u0780-\u07bf', pa: '\u0a00-\u0a7f',
};
const ROMAN_OK = new Set(['hi']); /* 罗马化登记语设计(Hinglish): hi 无天城文不视为可疑 */
/* 天然少变音符的拉丁语种: 纯 ASCII 不视为可疑 */
const ASCII_OK = new Set(['sw', 'uz', 'id', 'ms', 'af', 'tl', 'eo', 'ht', 'sq', 'vi', 'cs', 'sk', 'et', 'hu']);
/* 故意含英文成分的键 */
const KEY_OK = new Set(['langNote', 'identity']);

const EN_STOP = /\b(the|and|is|are|you|not|that|with|this|have|will|about)\b/gi;

let fail = 0, total = 0;
for (const lg of Object.keys(OV)) {
  const pack = OV[lg];
  if (!pack || typeof pack !== 'object') continue;
  const scr = (SCRIPTS[lg] && !ROMAN_OK.has(lg)) ? new RegExp('[' + SCRIPTS[lg] + ']', 'u') : null;
  for (const key of Object.keys(pack)) {
    const vals = Array.isArray(pack[key]) ? pack[key] : [pack[key]];
    for (const v of vals) {
      const s = String(v || '');
      if (s.length < 12 || s.indexOf('[object') === 0) continue;
      if (typeof v === 'object') continue;
      total++;
      if (scr && !KEY_OK.has(key)) {
        if (!scr.test(s)) {
          fail++;
          console.log('FAIL [' + lg + '.' + key + '] \u7f3a\u672c\u8bed\u6587\u5b57\u7cfb :: ' + s.replace(/\s+/g, ' ').slice(0, 60));
        }
      } else if (lg !== 'en' && !ASCII_OK.has(lg) && !KEY_OK.has(key)) {
        const diacrit = /[^\x00-\x7F]/.test(s.replace(/\{[a-z]+\}/g, ''));
        const stops = (s.match(EN_STOP) || []).length;
        if (!diacrit && stops >= 3 && s.split(/\s+/).length >= 8) {
          fail++;
          console.log('FAIL [' + lg + '.' + key + '] \u7591\u4f3c\u6574\u6761\u82f1\u6587 :: ' + s.replace(/\s+/g, ' ').slice(0, 60));
        }
      }
    }
  }
}
console.log('[check-template-lang] ' + total + ' \u6761\u6a21\u677f\u7c97\u9519\u914d\u5ba1\u8ba1, ' + fail + ' FAIL');
process.exit(fail ? 1 : 0);
