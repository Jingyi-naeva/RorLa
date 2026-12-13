#!/usr/bin/env node
/**
 * 启动浸泡守卫（零依赖）
 *
 * 目标：加载 src/mind.js 即启动全部后台定时器（bootQueue 各课程/study/sim/companion/cacheSweep）。
 * 运行 STEW_MS（默认 20s）后断言：
 *  1. 进程未崩溃、无未捕获异常（定时器内静默 catch 掩盖的问题会在累计效应下暴露为崩溃/内存爆炸）；
 *  2. heapUsed 低于上限（默认 600MB——2026-12 实测稳态 ~160MB，留 3.7 倍余量）；
 *  3. simRunSnapshot 的 n 单调推进（后台模拟器确实在运转）。
 * 任一不满足退出码 1，供 CI 使用。
 *
 * 用法：node tools/soak-boot.js   （在仓库根目录运行）
 */
'use strict';
const path = require('path');
const STEW_MS = Number(process.env.SOAK_MS || 20000);
const HEAP_LIMIT_MB = Number(process.env.SOAK_HEAP_MB || 600);

let mind;
try {
  mind = require(path.join(__dirname, '..', 'src', 'mind.js'));
} catch (e) {
  console.error('[soak-boot] mind.js 加载失败: ' + e.message);
  process.exit(1);
}
const snap0 = (mind.simRunSnapshot && mind.simRunSnapshot()) || { n: -1 };
const t = setTimeout(() => {
  const m = process.memoryUsage();
  const heapMB = m.heapUsed / 1048576;
  const snap1 = (mind.simRunSnapshot && mind.simRunSnapshot()) || {};
  let fail = 0;
  if (heapMB > HEAP_LIMIT_MB) { console.error('[soak-boot] heap 超限: ' + heapMB.toFixed(1) + 'MB > ' + HEAP_LIMIT_MB + 'MB'); fail = 1; }
  else if (snap0.n >= 0 && !(snap1.n > snap0.n)) { console.error('[soak-boot] 后台模拟未推进: ' + snap0.n + ' -> ' + snap1.n); fail = 1; }
  if (!fail) console.log('[soak-boot] 浸泡 ' + (STEW_MS / 1000) + 's 通过：heapUsed=' + heapMB.toFixed(1) + 'MB，simRun ' + snap0.n + ' -> ' + snap1.n);
  process.exit(fail);
}, STEW_MS);
/* 不 unref：mind.js 全部后台定时器均已 unref，事件循环需要本定时器保持存活才能完成浸泡 */
process.on('uncaughtException', (e) => { console.error('[soak-boot] 未捕获异常: ' + (e && e.message)); process.exit(1); });
