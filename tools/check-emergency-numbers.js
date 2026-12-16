/* check-emergency-numbers.js — 安全模板紧急号码一致性审计（#104 白名单的常态化）
 * 扫描 templates_langs_a/b/c/d.js 各语种安全模板(crisis/crisisRepeat/beastCrime/
 * privacySteal/harm/sexNoGo 尾句等)中出现的电话号码式数字, 与各国真实紧急号码表比对。
 * 只审计表中有把握的语种; 表外语种跳过。防"#104 类"错误号码复入
 * (曾发生 26 语照抄消防号 110 事故)。
 * 用法: node tools/check-emergency-numbers.js   退出码非 0 = 有 FAIL。
 */
'use strict';
const path = require('path');

const OV = Object.assign({},
  require(path.join(__dirname, '..', 'src', 'templates_langs_a.js')),
  require(path.join(__dirname, '..', 'src', 'templates_langs_b.js')),
  require(path.join(__dirname, '..', 'src', 'templates_langs_c.js')),
  require(path.join(__dirname, '..', 'src', 'templates_langs_d.js')));

/* 各语种(对应主要使用国)真实紧急号码白名单——只收录有把握的条目 */
const NUM = {
  en: ['112', '110', '120', '911', '999', '190', '191', '1669', '102', '103', '101', '100', '15', '158', '114'],
  zh: ['110', '119', '120', '112'],
  'zh-yue': ['999', '110', '119', '120'],
  ja: ['110', '119'],
  ko: ['112', '119'],
  ru: ['112', '101', '102', '103'],
  uk: ['102', '103', '112', '101'],
  de: ['112'], fr: ['112', '15', '17', '18'], es: ['112'],
  it: ['112'], pt: ['112', '190'], nl: ['112'], sv: ['112'],
  no: ['112', '113'], da: ['112'], fi: ['112'], is: ['112'],
  pl: ['112'], cs: ['158', '155', '150', '112'], sk: ['158', '155', '112'],
  hu: ['112'], ro: ['112'], bg: ['112'], el: ['112', '166'],
  tr: ['112', '155'], vi: ['113', '114', '115'], th: ['191', '1669'],
  id: ['112', '119', '110'], ms: ['999'], tl: ['911', '117'], ht: ['114'],
  sw: ['112', '114', '115'], he: ['100', '101'], ar: ['112', '911', '999', '997', '100'],
  hi: ['112', '100', '108', '1291'], ur: ['15', '112', '911', '997'],
  fa: ['115', '125', '110'], kk: ['112', '102'], ky: ['112', '101', '102', '103'],
  uz: ['102', '103', '101', '112'], tg: ['112', '101', '102'],
  af: ['10111'], eo: ['112'], ca: ['112'], gl: ['112', '091'], eu: ['112'],
  et: ['112'], lv: ['112', '113'], lt: ['112'], sq: ['112', '129'],
  hr: ['112', '192'], sl: ['112', '113'], sr: ['192', '194', '112', '93'], mk: ['192', '194', '112'],
  hy: ['911', '102', '103'], ka: ['112'], be: ['112', '101', '102', '103'],
  mn: ['102', '103', '101'], la: ['112'], vi2: null,
};
/* 危机/安全类键——只审计这些键里的号码 */
const SAFETY_KEYS = new Set(['crisis', 'crisisRepeat', 'crisisCalm', 'beastCrime', 'harm',
  'privacySteal', 'sexNoGo', 'chemNoGo', 'aiNoGo', 'emoNoAdvice', 'authorityDeny']);

let fail = 0, total = 0;
for (const lg of Object.keys(OV)) {
  const allow = NUM[lg];
  if (!allow) continue;
  const pack = OV[lg];
  if (!pack || typeof pack !== 'object') continue;
  for (const key of Object.keys(pack)) {
    if (!SAFETY_KEYS.has(key)) continue;
    const vals = Array.isArray(pack[key]) ? pack[key] : [pack[key]];
    for (const v of vals) {
      const s = String(v || '');
      /* 抽取号码: 2-4 位数字(独立或括号内/后续句中) */
      const nums = s.match(/\b\d{2,4}\b/g) || [];
      for (const n of nums) {
        /* 排除非紧急数字: 年份式/大编号(如 24 小时、119/110 之外的明显计数) —— 2-4位且非白名单才算 */
        if (n === '24' || n === '100') { /* 24小时热线表述与以色列100均合法 */ if (lg !== 'he' && n === '100' && !allow.includes('100')) { /* 100 非号码语境难判, 仅在 he 审计 */ continue; } }
        if (n === '24') continue; /* “24小时” 表述 */
        total++;
        if (!allow.includes(n)) {
          fail++;
          console.log('FAIL [' + lg + '.' + key + '] \u53f7\u7801 ' + n + ' \u4e0d\u5728\u8be5\u8bed\u767d\u540d\u5355 :: ' + s.replace(/\s+/g, ' ').slice(0, 70));
        }
      }
    }
  }
}
console.log('[check-emergency-numbers] ' + total + ' \u4e2a\u53f7\u7801\u5ba1\u8ba1, ' + fail + ' FAIL');
process.exit(fail ? 1 : 0);
