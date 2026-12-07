'use strict';
/* 逻辑推理引擎：三段论、传递排序、条件推理（肯定前件/否定前件谬误/否定后件） */
const ADJ_PAIRS = { 高: '矮', 大: '小', 快: '慢', 重: '轻', 长: '短', 贵: '便宜', 早: '晚', 强: '弱', 多: '少', 新: '旧' };
const ADJ_ALL = Object.keys(ADJ_PAIRS).concat(Object.values(ADJ_PAIRS)).filter(a => a !== '便宜').concat(['便宜']);

function norm(s) { return String(s || '').replace(/[\s。，,！!？?的]/g, '').trim(); }

function isEn(text) { return /[a-z]/i.test(String(text)) && !/[\u4e00-\u9fff]/.test(String(text)); }

function solveTransitive(ns) {
  const clauses = [];
  const re = /([^，,。？?；;的]{1,8}?)比([^，,。？?；;的]{1,8}?)(高|矮|大|小|快|慢|重|轻|长|短|早|晚|强|弱|多|少|新|旧|便宜)/g;
  let m;
  while ((m = re.exec(ns)) !== null) clauses.push({ a: norm(m[1]), b: norm(m[2]), adj: m[3] });
  if (clauses.length < 2) return null;
  const baseAdj = clauses[0].adj;
  const anti = ADJ_PAIRS[baseAdj] || (Object.keys(ADJ_PAIRS).find(k => ADJ_PAIRS[k] === baseAdj));
  /* 建立大小序：> 数组，前者大于后者 */
  const order = [];
  for (const c of clauses) {
    let fwd = true;
    if (c.adj === anti) fwd = false;
    else if (c.adj !== baseAdj) return null;
    order.push(fwd ? [c.a, c.b] : [c.b, c.a]);
  }
  /* 线性链排序（支持 A>B, B>C 型） */
  const map = {};
  for (const [x, y] of order) { (map[x] = map[x] || { g: [], l: [] }).g.push(y); (map[y] = map[y] || { g: [], l: [] }).l.push(x); }
  const nodes = Object.keys(map);
  const top = nodes.find(n => map[n].l.length === 0);
  const bottom = nodes.find(n => map[n].g.length === 0);
  if (!top || !bottom) return null;
  const qm = ns.match(/(谁|哪个|哪一个)(最|比较)(高|矮|大|小|快|慢|重|轻|长|短|早|晚|强|弱|多|少|新|旧|便宜)/);
  if (!qm) return null;
  const qAdj = qm[3];
  const up = s => /^[a-z]$/.test(s) ? s.toUpperCase() : s;
  const topU = up(top), bottomU = up(bottom);
  let answer, qdirTop;
  if (qAdj === baseAdj) { answer = topU; qdirTop = true; }
  else if (qAdj === anti) { answer = bottomU; qdirTop = false; }
  else return null;
  const chain = order.map(p => up(p[0]) + ' > ' + up(p[1])).join('，');
  const zh = '逻辑排序：' + chain + '，所以' + qAdj + '的一端是' + answer + '——谁最' + qAdj + '？答案是' + answer + '。推理过程：把每句「比」变成大小关系，串成一条链，最' + qAdj + '的就是链的' + (qdirTop ? '顶端' : '底端') + '。';
  const en = 'Ordering: ' + chain + ' - so the ' + qAdj + ' end is ' + answer + '. Reasoning: turn each "than" clause into a relation, chain them, and the ' + qAdj + ' one is the ' + (qdirTop ? 'top' : 'bottom') + ' of the chain.';
  return { zh, en, answer };
}

function solveSyllogism(ns) {
  const m1 = ns.match(/所有(的)?([^，,。；;]{1,10}?)(都|全)(会|要|能|怕|喜欢|是)?([^，,。；;]{1,14}?)[，,。；;]/);
  if (!m1) return null;
  const X = norm(m1[2]), Y = norm(m1[5]), verb = m1[4] || '';
  /* 分段：前提句 vs 问句——问句里问X是逆命题陷阱，问Y才是正向三段论；只在前提段里找小前提，绝不把问句当前提 */
  const segs = ns.split(/[，,。；;？?]/).map(s => s.trim()).filter(Boolean);
  if (segs.length < 2) return null;
  const qseg = segs[segs.length - 1];
  const mid = segs.slice(1, segs.length - 1).join('，');
  const asksAboutY = qseg.indexOf(Y) >= 0;
  const asksAboutX = qseg.indexOf(X) >= 0;
  if (asksAboutY) {
    const m2 = mid.match(new RegExp('([^，,。；;？?]{1,10}?)(是|养的是|有一只|有一个|是一名|是一只)(一[个只名位棵朵头])?(的)?' + X + '$')) || mid.match(new RegExp('([^，,。；;？?]{1,10}?)(是|养的是|有一只|有一个|是一名|是一只)(一[个只名位棵朵头])?(的)?' + X + '(?:[^，,。；;？?]{0,4})$'));
    if (m2) {
      const Z = norm(m2[1]);
      const zh = '会的。这是标准三段论：大前提「所有的' + X + '都' + (verb || '') + Y + '」，小前提「' + Z + '是' + X + '」，结论——' + Z + '也' + (verb || '') + Y + '。只要两个前提都真，结论必然成立；要推翻它只能推翻前提本身。';
      const en = 'Yes. A textbook syllogism: major premise "all ' + X + ' are ' + Y + '", minor premise "' + Z + ' is a ' + X + '", conclusion - ' + Z + ' is also ' + Y + '. If both premises hold, the conclusion follows necessarily; to overturn it you must overturn a premise.';
      return { zh, en, answer: 'yes' };
    }
  }
  if (asksAboutX) {
    const m3 = mid.match(new RegExp('([^，,。；;？?]{1,10}?)(是|有)?(一[个只名位])?(的)?' + Y + '$'));
    if (m3) {
      const Z = norm(m3[1]);
      const zh = '不一定。「所有的' + X + '都' + (verb || '') + Y + '」不等于「只有' + X + '才' + Y + '」——' + Z + '虽然' + (verb || '') + Y + '，但' + Y + '的来源可能不止' + X + '一种，未必能反推它是' + X + '。把「所有A都是B」反过来推「是B就是A」是经典逻辑谬误（逆命题不成立），合法的翻转只有一条：「不是B的就不是A」。';
      const en = 'Not necessarily. "All ' + X + ' are ' + Y + '" does not mean "only ' + X + ' are ' + Y + '" - ' + Z + ' may be ' + Y + ' through something else; the converse does not follow. Reversing "all A are B" into "B implies A" is the classic fallacy of the converse; the only valid flip is "not B implies not A."';
      return { zh, en, answer: 'uncertain' };
    }
  }
  return null;
}

function negForms(p) {
  /* 中文的否定常把「不/没」插在短语中间（明天下雨 → 明天不下雨），枚举插入位 */
  const out = [];
  for (let i = 1; i <= p.length; i++) out.push(p.slice(0, i) + '不' + p.slice(i));
  return out;
}

function solveConditional(ns) {
  const m = ns.match(/如果([^，,。；;？?]{1,14}?)就([^，,。；;？?]{1,14}?)[，,。；;]/);
  if (!m) return null;
  const P = norm(m[1]), Q = norm(m[2]);
  const rest = ns.slice(ns.indexOf(m[0]) + m[0].length);
  const pNeg = negForms(P).some(f => rest.indexOf(f) >= 0);
  const pPos = !pNeg && rest.indexOf(P) >= 0;
  const qNeg = negForms(Q).some(f => rest.indexOf(f) >= 0) || new RegExp('(不|没)' + Q).test(rest);
  const zhBase = '前提规则：「如果' + P + '，就' + Q + '」。';
  const enBase = 'Rule: "if ' + P + ', then ' + Q + '". ';
  if (pNeg && (rest.indexOf(Q) >= 0 || /那|吗|\?/.test(rest))) {
    const zh = zhBase + '现在「不' + P + '」——**不能确定**会不会' + Q + '。「如果P就Q」只说明P是' + Q + '的一条路，不是唯一的路；P没发生，' + Q + '可能照样由别的原因发生。把「不P」推出「不Q」是否定前件谬误。正确的推理只有两种：P发生→一定Q（肯定前件）；Q没发生→一定没P（否定后件）。';
    const en = enBase + 'Now "' + P + '" did NOT happen - the outcome is undetermined. "If P then Q" only says P is one route to Q, not the only one; without P, Q may still occur for other reasons. Concluding "not P, therefore not Q" is the fallacy of denying the antecedent. Only two moves are valid: P happened - Q must happen (modus ponens); Q did not happen - P did not either (modus tollens).';
    return { zh: zh.replace(/\*\*/g, ''), en, answer: 'uncertain' };
  }
  if (pPos && /(吗|\?|那|会不会|会不会Q)/.test(rest) && rest.indexOf(P) >= 0) {
    const zh = zhBase + '现在「' + P + '」发生了——按规则，就会' + Q + '。这叫肯定前件：前提真、规则真，结论必然真。';
    const en = enBase + 'Now "' + P + '" happened - by the rule, "' + Q + '" follows. This is modus ponens: true premises plus a true rule force the conclusion.';
    return { zh, en, answer: 'yes' };
  }
  if (qNeg) {
    const zh = zhBase + '现在「没' + Q + '」——可以反推「没' + P + '」。这叫否定后件，是唯一合法的反向推理：Q既然没发生，作为它唯一已知原因的P必然也没发生。';
    const en = enBase + 'Now "' + Q + '" did NOT happen - we can conclude "' + P + '" did not either. This is modus tollens, the only valid reversal: since Q is absent, its only known cause P must be absent too.';
    return { zh, en, answer: 'no' };
  }
  return null;
}

const WEEK_ZH = ['一', '二', '三', '四', '五', '六', '天'];
const WEEK_EN = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

function solveTime(ns) {
  const q = ns.match(/(再)?过(一|两|二|三|四|五|六|七|八|九|\d+|10)天(?:之)?后?(?:是星期几|是礼拜几|星期几|礼拜几)/);
  if (!q) return null;
  const nMap = { '一': 1, '两': 2, '二': 2, '三': 3, '四': 4, '五': 5, '六': 6, '七': 7, '八': 8, '九': 9, '10': 10 };
  const nTxt = q[2];
  const n = nMap[nTxt] || parseInt(nTxt, 10);
  if (!n) return null;
  const base = ns.match(/今天(?:是)?(?:星期|礼拜)(一|二|三|四|五|六|天)/);
  if (!base) {
    const zh = '要推星期几，我还缺一个前提——今天是星期几？告诉我今天的星期，我就能用「往后数' + n + '天」算出来（星期是7天一循环）。';
    const en = 'To compute the weekday I need one more premise - what day is today? Given that, I count forward ' + n + ' days (weekdays cycle every 7).';
    return { zh, en, answer: 'need-base' };
  }
  const today = WEEK_ZH.indexOf(base[1]);
  const target = (today + n) % 7;
  const zh = '时间推理：今天星期' + WEEK_ZH[today] + '，过' + nTxt + '天就是往后数' + n + '天。星期是7天一循环：星期' + WEEK_ZH[today] + '+7=星期' + WEEK_ZH[today] + '，所以只要看' + (n % 7) + '：星期' + WEEK_ZH[today] + '往后数' + (n % 7) + '天——答案是星期' + WEEK_ZH[target] + '。';
  const en = 'Time reasoning: today is ' + WEEK_EN[today] + ', ' + n + ' days later. Weekdays cycle every 7, so count ' + (n % 7) + ' forward from ' + WEEK_EN[today] + ' - the answer is ' + WEEK_EN[target] + '.';
  return { zh, en, answer: '星期' + WEEK_ZH[target] };
}

function solve(text) {
  const ns = String(text || '');
  try {
    const t = solveTransitive(ns); if (t) return t;
    const c = solveConditional(ns); if (c) return c;
    const tm = solveTime(ns); if (tm) return tm;
    const s = solveSyllogism(ns); if (s) return s;
  } catch (e) {}
  return null;
}

module.exports = { solve };
