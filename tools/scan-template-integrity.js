#!/usr/bin/env node
/**
 * 模板完整性扫描器（静态检查，零依赖）
 *
 * 目标：抓住"编辑事故型"码点损坏——历史案例：
 *   ko empathize 模板 '끝까지 듣겠어요' 被损坏成 '끊까지 듣들ac있어요'
 *   （\ub041→\ub04a 一位hex错位；\uc81c(겠) 的转义被吃掉只剩 'ac8c' ASCII 残余）。
 *   node --check 抓不住这类损坏（转义仍是合法语法），跨文字扫描器也抓不住
 *   （韩文里混的是 ASCII，不是另一文字体系）。
 *
 * 原理：
 *  1. 读取 src/*.js 源码，抽取全部字符串字面量与正则字面量内容；
 *  2. 把 \uXXXX 转义解码为真实字符；
 *  3. 检查"非拉丁文字词内部夹带 2~6 个 ASCII 字母"（无空隙）——
 *     正常母语模板不会在 Hangul/假名/汉字/阿/希/泰/天城/希腊词中间嵌入裸 ASCII 词；
 *  4. 命中即报错退出码 1，供 CI 使用。
 *
 * 用法：node tools/scan-template-integrity.js   （在仓库根目录运行）
 */
'use strict';
const fs = require('fs');
const path = require('path');

const SRC_DIR = path.join(__dirname, '..', 'src');

/* 非拉丁文字体系（模板合法使用区）：词内不得夹带裸 ASCII 字母
   ranges 用 uXXXX-uYYYY 串接表示，构建时给每个 u 前加反斜杠 */
const SCRIPTS = [
  ['hangul', 'uAC00-uD7A3u1100-u11FF'],
  ['kana+CJK', 'u3040-u30FFu3400-u4DBFu4E00-u9FFF'],
  ['arabic', 'u0600-u06FF'],
  ['hebrew', 'u0590-u05FF'],
  ['thai', 'u0E00-u0E7F'],
  ['devanagari', 'u0900-u097F'],
  ['greek', 'u0370-u03FF'],
];

function decodeEscapes(s) {
  return s.replace(/\\u([0-9a-fA-F]{4})/g, (_, h) => String.fromCharCode(parseInt(h, 16)));
}

/** 抽取字符串字面量（'...' 与 "..."，含转义）与正则字面量内容 */
function extractStrings(src) {
  const out = [];
  let i = 0;
  while (i < src.length) {
    const ch = src[i];
    if (ch === "'" || ch === '"') {
      const quote = ch;
      let j = i + 1;
      let buf = '';
      while (j < src.length && src[j] !== quote) {
        if (src[j] === '\\') { buf += src[j] + (src[j + 1] || ''); j += 2; continue; }
        buf += src[j]; j++;
      }
      out.push(buf); i = j + 1; continue;
    }
    if (ch === '/' && (src[i + 1] !== '*' && src[i + 1] !== '/')) {
      /* 潜在正则字面量：抓到下一个未转义的 '/'（保守起见只在无歧义时抓） */
      const prev = src.slice(Math.max(0, i - 40), i).trim();
      const mayRegex = /[(,=\[!&|:?{;\s]$/.test(prev.slice(-1) ? prev : ' ') || prev === '';
      if (mayRegex) {
        let j = i + 1, buf = '';
        let inClass = false;
        while (j < src.length) {
          const c = src[j];
          if (c === '\\') { buf += c + (src[j + 1] || ''); j += 2; continue; }
          if (c === '[') inClass = true;
          else if (c === ']') inClass = false;
          if (c === '/' && !inClass) break;
          if (c === '\n') break; /* 跨行说明不是正则 */
          buf += c; j++;
        }
        if (j < src.length && src[j] === '/') { out.push(buf); i = j + 1; continue; }
      }
    }
    i++;
  }
  return out;
}

let bad = 0;
let scanned = 0;
for (const name of fs.readdirSync(SRC_DIR).filter(f => f.endsWith('.js'))) {
  const file = path.join(SRC_DIR, name);
  const src = fs.readFileSync(file, 'utf8');
  for (const lit of extractStrings(src)) {
    scanned++;
    const dec = decodeEscapes(lit);
    for (const [scriptName, range] of SCRIPTS) {
      const cls = '[' + range.replace(/u/g, '\\u') + ']';
      const sandwich = new RegExp(cls + '[a-f]{2,6}' + cls, 'u');
      const m = dec.match(sandwich);
      if (m) {
        console.error('[template-integrity] ' + name + ': ' + scriptName + ' 词内夹带hex转义残余: ' + JSON.stringify(m[0]) +
          ' (上下文: ' + dec.slice(Math.max(0, m.index - 15), m.index + m[0].length + 15).replace(/\n/g, ' ') + ')');
        bad++;
      }
    }
  }
}
if (bad > 0) {
  console.error('[template-integrity] 扫描 ' + scanned + ' 个字面量，发现 ' + bad + ' 处疑似编辑事故损坏');
  process.exit(1);
}
console.log('[template-integrity] 扫描 ' + scanned + ' 个字面量，未检出码点损坏即通过。');
