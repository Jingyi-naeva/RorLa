#!/usr/bin/env node
/**
 * 跨文字体系污染扫描器（静态检查，零依赖）
 *
 * 目标：抓出"一个语言的安全模板/触发词里混入另一文字体系的文字"这类污染
 * （历史案例：印地语 recall 模板里混入乌尔都文字 یاد، es 模板里混入希腊字符等）。
 *
 * 原理：
 *  1. 读取 src/*.js 源文件，抽取全部字符串字面量与正则字面量内容；
 *  2. 把 \\uXXXX 转义解码为真实字符；
 *  3. 按 '|' 分段（模板与触发词几乎都以 | 作备选分隔）；
 *  4. 检查每一段内是否有两套互斥文字体系共存（希腊+西里尔、泰+老挝、
 *     天城文+西里尔、希伯来+阿拉伯等组合），段长 > 60 的跳过（长句式模板允许出现少量混排）；
 *  5. 命中即报错退出码 1，供 CI 使用。
 *
 * 用法：node tools/scan-cross-script.js   （在仓库根目录运行）
 */
'use strict';
const fs = require('fs');
const path = require('path');

const SRC_DIR = path.join(__dirname, '..', 'src');
const MAX_SEGMENT = 60; // 段长超过此值跳过（避免长句误报）

// 互斥文字体系组合：同一模板段内不应共存
const PAIRS = [
  ['greek+cyrillic', /[\u0370-\u03FF]/, /[\u0400-\u04FF]/],
  ['thai+lao', /[\u0E00-\u0E7F]/, /[\u0E80-\u0EFF]/],
  ['devanagari+cyrillic', /[\u0900-\u097F]/, /[\u0400-\u04FF]/],
  ['hebrew+arabic', /[\u0590-\u05FF]/, /[\u0600-\u06FF]/],
  ['hangul+kana', /[\uAC00-\uD7AF\u1100-\u11FF]/, /[\u3040-\u30FF]/],
];

function decodeEscapes(s) {
  return s.replace(/\\u([0-9a-fA-F]{4})/g, (_, h) => String.fromCharCode(parseInt(h, 16)));
}

/** 抽取字符串字面量（'...' 与 "..."，含转义） */
function extractStrings(src) {
  const out = [];
  const re = /('(?:\\.|[^'\\\n])*'|"(?:\\.|[^"\\\n])*")/g;
  let m;
  while ((m = re.exec(src))) out.push(m[1].slice(1, -1));
  return out;
}

/** 抽取正则字面量主体（保守：匹配 /.../[a-z]* 且内部含至少一个非 ASCII 码点的） */
function extractRegexBodies(src) {
  const out = [];
  const re = /\/((?:\\.|\[(?:\\.|[^\]\\])*\]|[^/\\\n]))+\/[a-z]*/g;
  let m;
  while ((m = re.exec(src))) {
    const body = m[0].slice(1, m[0].lastIndexOf('/'));
    if (/[\u0080-\uFFFF]/.test(body) || /\\u[0-9a-fA-F]{4}/.test(body)) out.push(body);
  }
  return out;
}

function checkSegment(file, segId, seg) {
  const decoded = decodeEscapes(seg);
  if (decoded.length > MAX_SEGMENT) return;
  for (const [name, a, b] of PAIRS) {
    if (a.test(decoded) && b.test(decoded)) {
      console.error(
        `[cross-script] ${file} 段#${segId} 检出 ${name} 混排: ${JSON.stringify(decoded.slice(0, 80))}`
      );
      process.exitCode = 1;
    }
  }
}

let scanned = 0;
let segments = 0;
for (const f of fs.readdirSync(SRC_DIR).filter((x) => x.endsWith('.js'))) {
  const file = path.join(SRC_DIR, f);
  const src = fs.readFileSync(file, 'utf8');
  scanned++;
  for (const lit of [...extractStrings(src), ...extractRegexBodies(src)]) {
    for (const seg of lit.split('|')) {
      segments++;
      checkSegment(f, segments, seg);
    }
  }
}
console.log(`[cross-script] 扫描 ${scanned} 个文件 / ${segments} 段，未检出即通过。`);
if (process.exitCode) {
  console.error('[cross-script] 存在跨文字体系污染，请修复后再提交。');
  process.exit(1);
}
