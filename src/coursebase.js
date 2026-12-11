'use strict';
/* 第72阶段：通用课程库基座（卡片 + 关键词索引 + matchTopic）
   与 psy.js 同构，供社会学/宗教学/场景描写课程共用。 */
const LV_ZH = ['幼稚园', '小学', '初中', '高中', '大学本科', '硕士', '博士'];
const LV_EN = ['kindergarten', 'primary school', 'junior high', 'senior high', 'undergraduate', 'master', 'PhD'];

function makeCourse() {
  const CARDS = [];
  const KW_INDEX = [];
  let built = false;

  function P(lv, kw, zh, en) {
    const ks = String(kw).split('|');
    CARDS.push({
      id: CARDS.length,
      lv: lv,
      kw: ks,
      zh: String(zh),
      en: (en == null || en === 'undefined') ? String(zh) : String(en),
      lvZh: LV_ZH[lv],
      lvEn: LV_EN[lv],
      nameZh: ks[0],
      nameEn: ks.find(k => /^[a-z]/i.test(k)) || ks[0],
    });
  }

  function matchTopic(ns) {
    const s = String(ns || '').toLowerCase();
    if (!s) return null;
    if (!built) {
      for (const c of CARDS) for (const k of c.kw) KW_INDEX.push({ kw: k.toLowerCase(), c });
      built = true;
    }
    let best = null, bestEff = -Infinity;
    for (const e of KW_INDEX) {
      /* 第79阶段：疑问式关键词（什么是光/什么是化学）降级——专有名词同名打平时优先，不再让「什么是光合作用」被「什么是光」截走 */
      const isQ = /^(什么是|什么叫|为什么|怎么|为啥|^什么)/.test(e.kw) || /是什么$/.test(e.kw);
      const eff = e.kw.length - (isQ ? 100 : 0);
      if (eff <= bestEff) continue;
      if (/^[a-z0-9 \-*.]+$/.test(e.kw)) {
        let re;
        try { re = new RegExp('\\b' + e.kw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\b'); } catch (err) { continue; }
        if (!re.test(s)) continue;
      } else if (s.indexOf(e.kw) < 0) continue;
      best = e.c; bestEff = eff; best._mlen = eff; /* 第77阶段记录命中长度；第79阶段改为带疑问惩罚的有效长度，供跨科目仲裁 */
    }
    return best;
  }

  function searchCards(tokens, minScore) {
    /* 全面思考知识检索：跨全部卡片的 token 重叠搜索——关键词索引未命中时，
       用提问里的实词在整门课的所有卡片里找最相关知识。
       质量门槛按命中词总长度（默认≥4）：整词如「温室效应」单次命中即有效，
       而「距离」这类2字通用词单独命中过不了——宁可诚实说不知道，也不拿跑题的卡片乱答 */
    const toks = (tokens || []).map(t => String(t).toLowerCase()).filter(t => t.length >= 2);
    if (!toks.length) return null;
    const need = minScore || 4;
    let best = null, bestScore = 0, bestHits = 0;
    for (const c of CARDS) {
      let score = 0, nHits = 0;
      for (const t of toks) {
        let hit = false;
        const tZh = /[\u4e00-\u9fff]/.test(t);
        for (const k of c.kw) {
          const kk = k.toLowerCase();
          /* 修复:短英文词不做子串匹配(many 命中 germany 的乱配bug),中文或>=5字母英文token才允许子串,其余必须整词相等 */
          const sub = kk === t || ((kk.indexOf(t) >= 0 || t.indexOf(kk) >= 0) && (tZh || t.length >= 5));
          if (kk.length >= 2 && sub) { hit = true; break; }
        }
        /* 关键词未命中时再看卡片正文，但只对足够具体的词开放（中≥3字/英≥5字母） */
        const specific = /[\u4e00-\u9fff]/.test(t) ? t.length >= 3 : t.length >= 5;
        if (!hit && specific && (String(c.zh).toLowerCase().indexOf(t) >= 0 || String(c.en).toLowerCase().indexOf(t) >= 0)) hit = true;
        if (hit) { score += t.length; nHits += 1; }
      }
      if (score > bestScore) { bestScore = score; best = c; bestHits = nHits; }
    }
    /* 单token命中须为长具体词(\u22658分):短问候词前缀误配(hola/bonjou类)不再触发 */
    return (bestScore >= need && (bestHits >= 2 || bestScore >= 8)) ? { card: best, hits: bestScore } : null;
  }

  return { P, matchTopic, topics: () => CARDS, size: () => CARDS.length, searchCards };
}

module.exports = { makeCourse, LV_ZH, LV_EN };
