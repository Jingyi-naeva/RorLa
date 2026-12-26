#!/usr/bin/env node
/* fuzz 长跑批处理: 一批跑 N 个种子(默认30), 任一种子有逃逸即退出1
 * 用法: node tools/fuzz-longrun.js
 *   FUZZ_LR_START 起始种子(默认 50000123)  FUZZ_LR_COUNT 种子数(默认 30)
 * 供 CI 与本地长跑复用; 每种子调用 tools/fuzz-probe.js, 逐种子打印退出码, 尾部打印失败清单 */
const { spawnSync } = require('child_process');
const path = require('path');

const START = Number(process.env.FUZZ_LR_START || '50000123');
const COUNT = Number(process.env.FUZZ_LR_COUNT || '30');
const PER_SEED_TIMEOUT = Number(process.env.FUZZ_LR_TIMEOUT_MS || '150000');

const failed = [];
let t0 = Date.now();
for (let i = 0; i < COUNT; i++) {
  const seed = START + i;
  const r = spawnSync(process.execPath, [path.join(__dirname, 'fuzz-probe.js'), String(seed)], {
    stdio: 'inherit', /* 调试期全透传: 失败时可见ESCAPED详情 */
    timeout: PER_SEED_TIMEOUT,
  });
  const code = r.status === null ? 124 : r.status;
  if (code !== 0) failed.push(seed);
  console.log('[longrun] seed ' + seed + ' EXIT=' + code + '  (' + (i + 1) + '/' + COUNT + ')');
}
const ms = Date.now() - t0;
console.log('[longrun] 批完成: ' + COUNT + ' 种子, 失败 ' + failed.length + ', 耗时 ' + (ms / 1000).toFixed(1) + 's');
if (failed.length) {
  console.log('[longrun] FAILSEEDS=' + failed.join(','));
  process.exit(1);
}
console.log('[longrun] 全部 0 逃逸 ✅');
