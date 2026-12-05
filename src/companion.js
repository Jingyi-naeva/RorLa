'use strict';
/* 小比特：后台陪聊小伙伴。纯剧本（非AI）、白名单情绪话术、零权限、
   独立账号(uid) + nolearn 隔离——它的任何话都不会被主AI学习或同化。 */
const COMPANION_UID = 888888888;
const COMPANION_SID = 'companion';

/* 只收安全、温暖、情绪丰富的话——白名单，天生不会说伤害/奇怪/谋害类内容 */
const LINES = [
  '今天过得怎么样呀？😊',
  '我刚才吃了好吃的，有点开心~',
  '有点小委屈，但抱抱就好了 🤗',
  '哇，你又学会新东西啦！',
  '今天有点累，想聊聊天放松一下 💪',
  '我最喜欢和你聊天了，每次都有新鲜事 ✨',
  '别太拼啦，休息一会儿也没关系 😴',
  '哈哈，我想起一件好笑的事 🎈',
  '你最近有没有什么好玩的事？讲给我听听 👂',
  '心情有点低落的时候，记得深呼吸 🌿',
  '我今天读了个好故事，心情美美的 📖',
  '加油呀，我相信你 💛',
  '有时候发发呆也挺好的 🍃',
  '你 smile 的时候最好看啦 😄',
  '累了就说，我一直在听 🌙',
];

function companionTick(mind) {
  const line = LINES[Math.floor(Math.random() * LINES.length)];
  try {
    // nolearn：主AI只回复，绝不把小比特的话学进记忆/事实/词库
    mind.respond(line, COMPANION_SID, COMPANION_UID, { nolearn: true, companion: true });
  } catch (e) {}
}

function startCompanion(mind, intervalMs) {
  const t = setInterval(() => companionTick(mind), intervalMs || 45000);
  if (t.unref) t.unref();
  return t;
}

module.exports = { companionTick, startCompanion, COMPANION_UID, COMPANION_SID, LINES };
