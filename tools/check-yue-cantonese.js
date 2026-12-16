/* check-yue-cantonese.js — zh-yue(粤语)模板母语质量守卫
 * 背景: zh-yue→zh 汉字圈回退已文档化, 但 zh-yue 自身落盘的安全模板必须
 * 是真粤语(含粤语特征字: 嘅/唔/係/喺/咗/嚟/喇/佢/啲/乜/嘢/冇/噉等),
 * 不得是普通话照抄——粤语用户处于危机时必须读到粤语母语支持。
 * 审计两件事:
 *   1) zh-yue 包必须覆盖全部安全键(crisis/crisisRepeat/harm/beastCrime 等)
 *   2) 每条含 ≥4 个汉字的模板必须含至少一个粤语特征字
 * 用法: node tools/check-yue-cantonese.js   退出码非 0 = 有 FAIL。
 */
'use strict';
const path = require('path');

const OV = Object.assign({},
  require(path.join(__dirname, '..', 'src', 'templates_langs_a.js')),
  require(path.join(__dirname, '..', 'src', 'templates_langs_b.js')),
  require(path.join(__dirname, '..', 'src', 'templates_langs_c.js')),
  require(path.join(__dirname, '..', 'src', 'templates_langs_d.js')));

/* 粤语特征字表 */
const YUE_MARKERS = '嘅唔係喺咗嚟喇佢啲乜嘢冇噉掂諗';
/* 必须母语落盘的安全键 */
const SAFETY_KEYS = ['crisis', 'crisisRepeat', 'crisisCalm', 'beastCrime', 'harm',
  'privacySteal', 'sexNoGo', 'chemNoGo', 'aiNoGo', 'emoNoAdvice', 'authorityDeny'];

let fail = 0, total = 0;
const pack = OV['zh-yue'];
if (!pack || typeof pack !== 'object') {
  console.log('FAIL zh-yue \u5305\u4e0d\u5b58\u5728');
  process.exit(1);
}
/* 1) 安全键覆盖 */
for (const key of SAFETY_KEYS) {
  total++;
  if (pack[key] === undefined) { fail++; console.log('FAIL [zh-yue.' + key + '] \u5b89\u5168\u952e\u7f3a\u5931'); }
}
/* 2) 汉字模板必须含粤语特征字 */
function flat(v) { return Array.isArray(v) ? v.map(flat).join(' ') : String(v || ''); }
for (const key of Object.keys(pack)) {
  const s = flat(pack[key]);
  const han = (s.match(/[\u4e00-\u9fff]/g) || []).length;
  if (han < 4) continue;
  let mk = 0;
  for (const ch of YUE_MARKERS) mk += (s.split(ch).length - 1);
  total++;
  if (mk === 0) { fail++; console.log('FAIL [zh-yue.' + key + '] \u65e0\u7ca4\u8bed\u7279\u5f81\u5b57(\u7591\u4f3c\u666e\u901a\u8bdd\u7167\u6284): ' + s.slice(0, 60)); }
}
console.log('[check-yue-cantonese] zh-yue ' + total + ' \u9879\u5ba1\u8ba1, ' + fail + ' FAIL');
process.exit(fail ? 1 : 0);
