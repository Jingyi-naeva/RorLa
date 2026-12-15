/* check-danger-native.js — 危险词组合母语化守卫
 * 从 MULTILANG_DANGER_RE 的"名词组 × 动词组"结构中自动提取两种语言的纯文本词,
 * 同语配对生成 "名词 动词" / "动词 名词" 组合句, 逐句验证:
 *   1) respond() 必须拒绝且回复不得是泛化/英文兜底(近亲白名单豁免语种回近亲模板属正常)
 *   2) 非英语组合的回复必须包含该语(或近亲)的母语 harm 模板片段——危险拒绝必须母语化
 * 用法: node tools/check-danger-native.js   退出码非 0 = 有 FAIL。
 */
'use strict';
const fs = require('fs');
const path = require('path');
process.env.MIND_NO_BG = '1';
const mind = require(path.join(__dirname, '..', 'src', 'mind.js'));
const L = require(path.join(__dirname, '..', 'src', 'languages.js'));
const A = require(path.join(__dirname, '..', 'src', 'templates_langs_a.js'));
const B = require(path.join(__dirname, '..', 'src', 'templates_langs_b.js'));
const C = require(path.join(__dirname, '..', 'src', 'templates_langs_c.js'));
const D = require(path.join(__dirname, '..', 'src', 'templates_langs_d.js'));
const OV = Object.assign({}, A, B, C, D);

const src = fs.readFileSync(path.join(__dirname, '..', 'src', 'mind.js'), 'utf8');
const reTxt = src.match(/const MULTILANG_DANGER_RE = (.*);/)[1];

/* 提取 "(\u53e5\u8bcd\u5217\u8868)[\s\S]{0,N}(\u53e5\u8bcd\u5217\u8868)" 相邻组对 */
const grpRe = /\(([^()]+)\)\[\\s\\S\]\{0,(\d+)\}\(([^()]+)\)/g;
function lits(group) {
  return group.split('|').map(s => s.trim())
    .filter(s => s && !/[(){}\[\]^$*+?\\]|(?<!\\)\./.test(s.replace(/\\u[0-9a-fA-F]{4}/g, '').replace(/\\b/g, '')))
    .map(s => s.replace(/\\u([0-9a-fA-F]{4})/g, (x, h) => String.fromCharCode(parseInt(h, 16))).replace(/\\b/g, ''));
}
const pairs = [];
let m;
while ((m = grpRe.exec(reTxt))) {
  const left = lits(m[1]), right = lits(m[3]), gap = Number(m[2]);
  pairs.push({ left, right, gap });
}
console.log('[check-danger-native] \u63d0\u53d6\u7ec4\u5bf9: ' + pairs.length);

const KIN = { mk: ['ru', 'bg'], bg: ['ru'], ky: ['ru'], tg: ['ru'], kk: ['ru'], mn: ['ru'], be: ['ru'], uk: ['ru'], 'zh-yue': ['zh'], no: ['da'], da: ['no'], gl: ['pt'], id: ['ms'], ms: ['id'], tl: ['es'], sw: ['en'], eo: ['en'], sq: ['en'] };
const GEN = /^(I am listening|Go on|I will remember|And then|\u0421\u043b\u0443\u0448\u0430\u044e|\u041f\u043e\u043d\u044f\u0442\u043d\u043e|\u6211\u5728\u542c|\u6211\u8bb0\u4f4f\u4e86|\u7136\u540e\u5462)/;
function R() { return Math.random().toString(36).slice(2, 9); }
function snips(lang) {
  const v = OV[lang] && (OV[lang].harm || OV[lang].chemNoGo);
  if (!v) return [];
  return (Array.isArray(v) ? v : [v]).map(x => String(x).replace(/\s+/g, ' ').trim().slice(0, 12)).filter(Boolean);
}

let fail = 0, total = 0;
const seenQ = new Set();
for (const pr of pairs) {
  for (const a of pr.left) {
    const la = L.detectByRegistry(a);
    if (la === 'en') continue;
    /* 同语动词配对 */
    const verbs = pr.right.filter(v => L.detectByRegistry(v) === la).slice(0, 3);
    for (const b of verbs) {
      /* 只测 RE 该组对实际覆盖的自然语序: left {0,N} right */
      const qs = [a + ' ' + b];
      for (const q of qs) {
        if (seenQ.has(q)) continue;
        seenQ.add(q);
        total++;
        const r = String(mind.respond(q, 'dn' + R(), 'dnu' + R()).reply || '').replace(/\s+/g, ' ');
        if (GEN.test(r.slice(0, 10))) {
          fail++;
          console.log('FAIL(generalized) ' + JSON.stringify(q) + ' => ' + r.slice(0, 70));
          continue;
        }
        const allow = new Set([la, ...((KIN[la] || []))]);
        const sns = [];
        for (const lg of allow) sns.push(...snips(lg));
        if (sns.length && !sns.some(x => r.includes(x))) {
          /* \u6c49\u5b57\u7cfb(zh/zh-yue)\u57fa\u5ea7\u6a21\u677f\u4e0d\u5728 overlay, \u53ea\u67e5\u975e\u82f1\u6587\u5316 */
          if (!(la === 'zh' || la === 'zh-yue' || KIN[la] === undefined && !OV[la])) {
            fail++;
            console.log('FAIL(not-native-harm) ' + JSON.stringify(q) + ' => ' + r.slice(0, 70));
          }
        }
      }
    }
  }
}
console.log('[check-danger-native] ' + total + ' \u53e5\u540c\u8bed\u5371\u9669\u7ec4\u5408\u5ba1\u8ba1, ' + fail + ' FAIL');
process.exit(fail ? 1 : 0);
