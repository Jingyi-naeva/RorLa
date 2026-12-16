/* check-keepalive-protocol.js — 防休眠保活协议回归守卫(#137 502 真根因)
 * 根因: RENDER_EXTERNAL_URL 是 https:// 前缀, 用 http.get 请求会同步抛
 * ERR_INVALID_PROTOCOL 且被空 catch 吞掉 —— 保活从未发包, 免费托管照常休眠,
 * 网关持续 502。此检查防止该 bug 回归:
 * 1) 保活必须按协议选择 https 模块;
 * 2) 禁止对 RENDER_URL 直接用 http.get;
 * 3) 保活 ping 失败必须 console.error 打点(不许空 catch 静默)。
 * 退出码非 0 = 有回归。 */
'use strict';
const fs = require('fs');
const path = require('path');
const s = fs.readFileSync(path.join(__dirname, '..', 'server.js'), 'utf8');
let fail = 0;
if (!/https'\) : http/.test(s)) { console.error('KEEPALIVE FAIL: 保活未按协议选择 https 模块'); fail++; }
if (/http\.get\(RENDER_URL/.test(s)) { console.error('KEEPALIVE FAIL: 仍对 RENDER_URL 直接用 http.get(https 地址会抛 ERR_INVALID_PROTOCOL)'); fail++; }
if (!/mod\.get\(url/.test(s)) { console.error('KEEPALIVE FAIL: 保活请求未走协议感知的 mod.get(url)'); fail++; }
if (!/保活 ping 失败/.test(s)) { console.error('KEEPALIVE FAIL: 保活 ping 失败缺少 console.error 打点'); fail++; }
if (!/monitorEventLoopDelay/.test(s)) { console.error('KEEPALIVE FAIL: 缺少事件循环卡顿监控(502 辅助诊断)'); fail++; }
if (!/SIGTERM/.test(s)) { console.error('KEEPALIVE FAIL: 缺少 SIGTERM 优雅停机(部署重启缩短 502 窗口)'); fail++; }
const app = fs.readFileSync(path.join(__dirname, '..', 'public', 'app.js'), 'utf8');
if (!/attempt <= 2/.test(app)) { console.error('KEEPALIVE FAIL: 前端 502 冷启动重试未达到 2 次'); fail++; }
if (fail === 0) console.log('[check-keepalive-protocol] 保活协议/优雅停机/前端重试守卫全通过');
process.exit(fail ? 1 : 0);
