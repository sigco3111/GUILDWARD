// GUILDWARD — ギルド「風見鶏」の広間（拠点）。依頼板・編成・鍛冶屋・記録・帰還の場面・第一章の結末
(function () {
  'use strict';
  const H = {
    st: null, panel: null, selReq: null, pick: [], talk: null, seq: [], pending: null, hoverId: null,
    res: null, count: 0, shopMsg: null, boardScroll: 0, ending: null, confetti: [], lastTalk: {},
  };
  const app = () => window.APP21;
  const HUB = {};

  // ---------- 増えても収まる形（v0.4.1）：章のタブと、送れる一覧 ----------
  // 依頼・印・品・仲間が増えても画面からはみ出さないように、一覧は「見えている数」をこえたら ▲▼ とつまみを出し、
  // その一覧の上でマウスのホイールを回しても送れる。依頼板と腕だめし帳の印は、章ごとのタブで分ける（まだ解放されていない章は出さない）
  const KANJI = ['〇', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10'];
  function chName(n) { return '제' + (KANJI[n] || n) + '장'; }
  H.scroll = {}; H.areas = [];
  // 一覧の送り：key ごとに、いまの先頭の番号を覚える。n 件のうち vis 件を (x, y, w, h) に並べるとき、先頭の番号を返す
  function listScroll(key, n, vis, x, y, w, h) {
    const a = app();
    const max = Math.max(0, n - vis);
    const s = H.scroll[key] = Math.max(0, Math.min(max, H.scroll[key] || 0));
    H.areas.push({ key, x, y, w: w + 44, h, max });
    if (max > 0) {
      const bx = x + w + 8;
      a.button(key + '_up', '▲', bx, y, 32, 34, () => scrollBy(key, -1), { off: s <= 0, size: 14 });
      a.button(key + '_down', '▼', bx, y + h - 34, 32, 34, () => scrollBy(key, 1), { off: s >= max, size: 14 });
      const ty = y + 40, th = h - 80, kh = Math.max(16, th * vis / n), ky = ty + (th - kh) * (s / max);
      a.ctx.fillStyle = 'rgba(170,160,210,0.22)'; a.ctx.fillRect(bx + 13, ty, 6, th);
      a.ctx.fillStyle = 'rgba(232,200,96,0.85)'; a.ctx.fillRect(bx + 12, ky, 8, kh);
    }
    return s;
  }
  function scrollBy(key, d) { const ar = H.areas.find(q => q.key === key); H.scroll[key] = Math.max(0, Math.min(ar ? ar.max : 0, (H.scroll[key] || 0) + d)); }
  // i 番目が見えるように送る
  function scrollTo(key, i, vis) { const s = H.scroll[key] || 0; if (i < s) H.scroll[key] = i; else if (i >= s + vis) H.scroll[key] = i - vis + 1; }
  // 章（または区切り）のタブ。tabs：[{ id, label, mark }]。押すと onPick(id)
  function tabRow(key, tabs, cur, x, y, onPick) {
    const a = app();
    let xx = x;
    for (const t of tabs) {
      const w = Math.max(110, t.label.length * 16 + 30);
      const on = cur === t.id;
      a.button(key + '_' + t.id, t.label, xx, y, w, 36, () => { if (cur !== t.id) { onPick(t.id); a.A.sfx('click'); } }, { size: 15, bg: on ? 'rgba(96,84,150,0.97)' : undefined });
      // 印（新しい依頼など）は、タブの右上の角に小さな札で（章の名前に重ねない）
      if (t.mark) { a.ctx.fillStyle = '#c03a2a'; a.ctx.fillRect(xx + w - 40, y - 9, 40, 17); a.txt(t.mark, xx + w - 20, y + 4, 11, '#ffffff', 'center'); }
      xx += w + 8;
    }
  }

  // ---------- 広間をつくる ----------
  function buildWorld() {
    const { S, D, G } = app();
    const st = S.create(D.HUB, { party: ['riko'] });
    for (const p of D.PEOPLE) {
      if (!p.when(G.prof)) continue;
      st.units.push({ id: p.id, k: p.k, team: 'n', x: p.x, y: p.y, z: 1, hp: 9, mhp: 9, mv: 0, acted: true, frozen: 0, ko: false, face: p.face, name: p.name, rescue: false, found: true });
    }
    // 依頼を終えるごとに、広間がにぎやかになる
    const extra = [];
    if (G.prof.done.m5) extra.push({ k: 'deco', sub: 'flagdeco', x: 11, y: 1, h: 2, col: '#3a7a5a', id: 'flag_m5' });
    if (G.prof.chapterDone) extra.push({ k: 'deco', sub: 'flagdeco', x: 1, y: 1, h: 2, col: '#c84a3a', id: 'flag_end' });
    // 第二章の結末のあと：赤い旗がもう一本（v0.5。07 5章）
    if (G.prof.chapter2Done) extra.push({ k: 'deco', sub: 'flagdeco', x: 5, y: 1, h: 2, col: '#c84a3a', id: 'flag_end2' });
    for (const o of extra) { o.z = 1; st.objs.push(o); }
    return st;
  }
  function refreshDeco() {
    const { R, C, G } = app();
    R.trophies = G.prof.trophies.slice();
    R.rankStar = C.rankInfo(G.prof).star;
    R.boardGlow = C.freshCount(G.prof) > 0;
    R.boardNotes = Math.max(2, Math.min(6, C.board(G.prof).filter(x => x.state === 'open').length + 2));
  }

  function loadHall() {
    const st=H.st, assets=GWRender.assets;
    H.loading='pending';
    app().G.buttons=[];
    assets.prepare(st,true);
    assets.ready().then(()=>{
      if (H.st!==st || app().G.scene!=='guild') return;
      H.loading=assets.failed()?'error':'ready';
    });
  }
  HUB.loading = () => !!H.loading;

  HUB.enter = function (res, first) {
    const a = app(); const { G, S, R, A, D } = a;
    G.scene = 'guild';
    G.menu = false; G.help = false; G.loseMenu = false;
    H.st = buildWorld();
    G.st = H.st; G.vs = S.clone(H.st); G.sec = D.HUB;
    G.disp = {}; G.odisp = {}; G.queue = []; G.cur = null; G.busy = false; G.fx = []; G.lines = []; G.pops = []; G.bubbles = []; G.narr = []; G.banner = null; G.caption = null; G.bloom = null; G.poi = [];
    H.hoverId=null; loadHall();
    G.sel = 'riko'; const cam=G.guildCamera; R.k=GWRender.mod(cam?.v===1?cam.k|0:0); R.rot=Math.floor(R.k/2); R.zoom=Math.max(.5,Math.min(2,cam?.zoom || R.baseZoom(H.st))); G.camOff=[0,0]; R.hubPick = true;
    a.resetBox();
    R.resetCache(H.st);
    refreshDeco();
    H.panel = null; H.talk = null; H.seq = []; H.pending = null;
    a.snapCam();
    A.bgm('guild');
    if (res) {
      if (res.evaluation) H.seq.push({ k: 'comparison', res });
      H.seq.push({ k: 'result', res });
      // 帰還の場面の台詞（v0.4 から、(p, res) => 並び の形も。同行した二人や、済ませた依頼で分ける）
      const rs = D.RETURN_SAY[res.req.id];
      const rl = typeof rs === 'function' ? rs(G.prof, res) : (rs || []);
      for (const l of rl) if (res.first) H.seq.push({ k: 'talk', who: l[0], lines: [l[1]] });
      // 印の数が腕だめし帳のごほうびに届いたら、ドーラのひとこと（帳面は、石切り場のあとからひらく）
      const C = a.C;
      if (C.ledgerOpen(G.prof) && C.ledgerReady(G.prof) && (res.ledgerNew.length || (res.req.id === 'm3' && res.first))) {
        H.seq.push({ k: 'talk', who: 'dora', lines: ['솜씨 시험 인장이 ' + C.stampCount(G.prof) + ' 개가 됐구나. 장부에 보상이 있단다. 나중에 내 책상으로 오렴'] });
      }
      if (res.rankUp) H.seq.push({ k: 'rank', res });
      for (const j of res.joined) H.seq.push({ k: 'join', who: j });
      if (res.chapter) H.seq.push({ k: 'ending', ch: res.chapter === 2 ? 2 : 1 });
      else if (res.newReqs.length || res.shopNew.length || res.teaser) H.seq.push({ k: 'news', res });
    } else if (first) {
      H.seq.push({ k: 'talk', who: 'dora', lines: ['리코, 오늘부터 정식 모험가란다. 축하해', '세 명이 한 조가 우리 규칙이란다. 가르드와 세나가 마침 손이 비어 있어'] });
      H.seq.push({ k: 'talk', who: 'mimoza', lines: ['첫 의뢰는 뒤쪽 의뢰 게시판에 붙어 있어요. 눌러 봐요!', '홀의 사람에게 말을 걸면 여러 가지를 알려 줄 거예요'] });
    }
    nextStep();
  };

  function nextStep() {
    const a = app(); const { G, A } = a;
    const s = H.seq.shift();
    if (!s) { H.panel = null; H.talk = null; a.save(); return; }
    if (s.k === 'talk') { H.panel = 'talk'; H.talk = { who: s.who, lines: s.lines, k: 0, t: 0, then: null }; return; }
    if (s.k === 'comparison') { H.panel = 'comparison'; H.res = s.res; return; }
    if (s.k === 'result') { H.panel = 'result'; H.res = s.res; H.count = 0; H.resT = 0; for (let k = 0; k < 4; k++) H['stampSfx' + k] = false; A.sfx('fanfare'); return; }
    if (s.k === 'rank') { H.panel = 'rank'; H.res = s.res; H.rankT = 0; A.sfx('rank'); refreshDeco(); return; }
    if (s.k === 'join') { H.panel = 'join'; H.joinWho = s.who; H.joinT = 0; A.sfx('win'); return; }
    if (s.k === 'news') { H.panel = 'news'; H.res = s.res; H.newsT = 0; A.sfx('page'); return; }
    if (s.k === 'ending') { H.panel = 'ending'; H.ending = { k: 0, t: 0, final: false, ch: s.ch || 1 }; A.bgm('ending'); for (let i = 0; i < 80; i++) H.confetti.push(confettiBit(true)); return; }
    void G;
  }
  function confettiBit(init) {
    const cols = ['#ffe080', '#ff8a6a', '#8fd45e', '#72cdff', '#c792ff', '#ef8a45'];
    return { x: Math.random() * 1280, y: init ? Math.random() * 720 - 720 : -20, vx: (Math.random() - 0.5) * 40, vy: 60 + Math.random() * 80, r: Math.random() * 6, col: cols[(Math.random() * cols.length) | 0] };
  }

  HUB.busy = () => !!H.pending;
  HUB.openParty = (reqId) => openParty(reqId);   // 確かめ用（v0.6）：「だれと行く？」をひらく
  // 確かめ用（開発者向け）：画面をひらく（'ledger'・'records'・'board'・'shop'）
  HUB.open = (panel) => { if (panel === 'ledger') openLedger(); else if (panel === 'shop') openShop(); else if (panel === 'board') openBoard(); else H.panel = panel; };
  HUB.debug = () => ({ panel: H.panel, pick: H.pick.slice(), selReq: H.selReq, count: H.count, ending: H.ending ? { k: H.ending.k, final: H.ending.final } : null, seq: H.seq.length,
    talk: H.talk ? { who: H.talk.who, line: H.talk.lines[H.talk.k] } : null, seqTalk: H.seq.filter(q => q.k === 'talk').map(q => q.who + ':' + q.lines[0]) });
  HUB.camTarget = function () {
    const { R, G } = app();
    const st = G.vs || H.st;
    const [a, b] = R.rawProj(st, 6, 5, 1);
    return [a + 40 + G.camOff[0], b - 30 + G.camOff[1]];
  };

  // ---------- 入力 ----------
  HUB.hover = function () {
    const { G, R, S } = app();
    H.hoverId = null;
    if (H.loading || H.panel || G.busy || H.pending) return;
    const [mx, my] = G.mouse;
    if (G.buttons.some(b => mx >= b.x && my >= b.y && mx < b.x + b.w && my < b.y + b.h)) return;
    const lxp = mx / 2, lyp = my / 2;
    for (let k = R.unitRects.length - 1; k >= 0; k--) {
      const r = R.unitRects[k];
      if (lxp >= r.x && lxp < r.x + r.w && lyp >= r.y && lyp < r.y + r.h) { const u = S.unitById(H.st, r.id); if (u && u.team === 'n') { H.hoverId = u.id; return; } }
    }
    for (let k = (R.objRects || []).length - 1; k >= 0; k--) {
      const r = R.objRects[k];
      if (lxp >= r.x && lxp < r.x + r.w && lyp >= r.y && lyp < r.y + r.h) { H.hoverId = r.id; return; }
    }
  };
  HUB.click = function (x, y) {
    const { G, S, R } = app();
    if (H.panel === 'talk') { talkNext(); return; }
    if (H.panel === 'ending') { endingNext(); return; }
    if (H.panel) return;
    if (G.busy || H.pending) return;
    HUB.hover();
    if (H.hoverId) { approach(H.hoverId); return; }
    const cell = R.pick(H.st, x / 2, y / 2);
    if (cell) {
      const p = S.plan(H.st, 'riko', { k: 'move', x: cell[0], y: cell[1] });
      if (p.ok) walk(p);
    }
  };
  HUB.back = function () {
    if (H.panel === 'party' && H.charmFor) { H.charmFor = null; return; }
    if (H.panel === 'party') { H.panel = 'board'; return; }
    if (H.panel && !['talk', 'result', 'rank', 'join', 'news', 'ending'].includes(H.panel)) H.panel = null;
  };
  HUB.key = function (k) {
    const { G, A } = app();
    if (k === 'm' || k === 'M') { G.opt.on = !G.opt.on; A.setOn(G.opt.on); app().saveOpt(); return; }
    if (H.panel === 'talk') { if (k === ' ' || k === 'Enter') talkNext(); return; }
    if (H.panel === 'ending') { if (k === ' ' || k === 'Enter') endingNext(); return; }
    if (['comparison', 'result', 'rank', 'join', 'news'].includes(H.panel)) { if (k === ' ' || k === 'Enter') { if (H.panel === 'result' && H.count < 1) H.count = 1; else nextStep(); } return; }
    if (k === 'Escape') { if (H.panel) HUB.back(); else H.panel = 'menu'; return; }
    if (!H.panel && (k === 'b' || k === 'B')) openBoard();
  };

  function walk(p, then) {
    const { G, S, queue } = app();
    const prev = S.clone(H.st);
    const evs = S.apply(H.st, p);
    G.vs = prev;
    H.pending = then || null;
    queue(evs);
    if (!evs.length) HUB.idle();
  }
  // 人や物のそばまで歩いてから、話す・ひらく
  function approach(id) {
    const { S } = app();
    const st = H.st;
    const u = S.unitById(st, id), o = u ? null : S.objById(st, id);
    const ent = u || o;
    if (!ent) return;
    const me = S.unitById(st, 'riko');
    const dist = S.reach(st, me, { ignoreUnits: true });
    let best = null, bc = 1e9;
    for (const [dx, dy] of S.DIRS) {
      const x = ent.x + dx, y = ent.y + dy;
      if (!S.inside(st, x, y)) continue;
      const i = S.idx(st, x, y);
      if (!dist.has(i) || !S.surface(st, x, y).stand || (S.unitAt(st, x, y) && !(x === me.x && y === me.y))) continue;
      if (dist.get(i).c < bc) { bc = dist.get(i).c; best = [x, y]; }
    }
    const then = () => interact(id);
    if (!best) { then(); return; }
    if (best[0] === me.x && best[1] === me.y) { me.face = S.faceTo(me.x, me.y, ent.x, ent.y, me.face); then(); return; }
    const p = S.plan(st, 'riko', { k: 'move', x: best[0], y: best[1] });
    if (p.ok) walk(p, () => { const m = S.unitById(H.st, 'riko'); m.face = S.faceTo(m.x, m.y, ent.x, ent.y, m.face); then(); });
    else then();
  }
  HUB.idle = function () {
    const { G, S } = app();
    G.vs = S.clone(H.st); G.disp = {}; G.odisp = {};
    const f = H.pending; H.pending = null;
    if (f) f();
  };
  function interact(id) {
    const { D, A } = app();
    A.sfx('select', { f: 700 });
    if (id === 'board' || id === 'counter1' || id === 'counter2') { if (id !== 'board') return talkTo('mimoza', () => openBoard()); return openBoard(); }
    if (id === 'shelf') { H.panel = 'records'; return; }
    if (id === 'anvil' || id === 'tonbo') return talkTo('tonbo', openShop);
    if (id === 'desk' || id === 'dora') return talkDora();
    if (id === 'hearth') return talkTo('narr', null, ['난로의 불이 탁탁 튀고 있다. 선반 위의 물건이 불빛에 비쳐 빛나고 있다']);
    if (id === 'banner') return talkTo('narr', null, ['길드 깃발. 리코의 카드에 있는 별 수만큼 금별이 꿰매져 있다']);
    if (id === 'barrel') return talkTo('narr', null, ['사과주 통. 모험 전에 마시는 건 도라가 금지했다']);
    if (id === 'mimoza') return talkTo('mimoza', () => openBoard());
    const P = D.PEOPLE.find(p => p.id === id);
    if (P) return talkTo(P.hero || P.id);
  }
  // ドーラ：石切り場のあとからは、話すと腕だめし帳がひらく（受けとれる段があれば、そのことを先に言う）
  function talkDora() {
    const { C, G } = app();
    if (!C.ledgerOpen(G.prof)) return talkTo('dora');
    const n = C.ledgerReady(G.prof);
    if (n) return talkTo('dora', openLedger, ['솜씨 시험 장부구나. 인장이 ' + C.stampCount(G.prof) + ' 개. 보상을 받아 가렴']);
    return talkTo('dora', openLedger);
  }
  function openLedger() { H.panel = 'ledger'; H.ledgerMsg = null; H.ledFocus = true; H.ledCh = null; H.scroll.ledst = 0; }
  function talkTo(key, then, lines) {
    const { D, G } = app();
    if (!lines) {
      const list = D.TALK[key] || [];
      const ent = list.find(e => e.when(G.prof));
      lines = ent ? ent.text : ['……'];
    }
    const who = key;
    H.panel = 'talk';
    H.talk = { who, lines, k: 0, t: 0, then };
  }
  function talkNext() {
    const t = H.talk; if (!t) return;
    if (t.t < 0.25) return;
    if (t.k < t.lines.length - 1) { t.k++; t.t = 0; app().A.sfx('click'); return; }
    const then = t.then;
    H.talk = null; H.panel = null;
    if (H.seq.length) { nextStep(); return; }
    if (then) then();
  }
  function openBoard() {
    const { G, C } = app();
    H.panel = 'board';
    const list = C.board(G.prof);
    const fresh = list.find(x => x.fresh);
    // 新しい依頼がなければ、まだ済んでいない依頼のうち新しい章のもの、それもなければ、いちばん新しい章の最後の依頼（v0.4.1）
    const pick = fresh || list.filter(x => x.state === 'open').pop() || list[list.length - 1];
    H.selReq = pick ? pick.r.id : null;
    // 章のタブは、選んだ依頼の章（新しい依頼があれば、その章）。札が見えるように送る（v0.4.1）
    const sr = H.selReq && app().D.req(H.selReq);
    H.boardCh = sr ? (sr.chapter || 1) : null; H.scroll.boardlist = 0; H.boardFocus = true;
  }

  HUB.update = function (dt) {
    if (H.loading) return;
    if (H.talk) H.talk.t += dt;
    if (H.panel === 'result') { H.resT += dt; if (H.resT > 0.4) { const before = H.count; H.count = Math.min(1, H.count + dt * 1.2); if (Math.floor(before * 10) !== Math.floor(H.count * 10) && H.count < 1) app().A.sfx('coin'); } }
    if (H.panel === 'rank') H.rankT += dt;
    if (H.panel === 'join') H.joinT += dt;
    if (H.panel === 'news') H.newsT += dt;
    if (H.ending) H.ending.t += dt;
    for (const c of H.confetti) { c.x += c.vx * dt; c.y += c.vy * dt; c.r += dt * 4; }
    H.confetti = H.confetti.filter(c => c.y < 760);
    if (H.panel === 'ending' && H.confetti.length < 60) H.confetti.push(confettiBit(false));
  };

  // ---------- 描く ----------
  HUB.draw = function () {
    const a = app(); const { G, ctx, txt, button, C, S } = a;
    if (!G.vs) return;
    H.areas = [];   // 送れる一覧の場所（このコマで描いたもの。ホイールの行き先）
    if (H.loading==='ready') H.loading=null;
    if (H.loading) {
      ctx.fillStyle='#211b2a'; ctx.fillRect(0,0,1280,720);
      const failed=H.loading==='error';
      txt(failed?'홀 재료를 불러오지 못했습니다':'길드 홀을 준비 중…',640,345,24,'#f4ecd8','center');
      if (failed) {
        txt(GWRender.assets.error(),640,381,15,'#d4c5ad','center');
        button('hallRetry','다시 불러오기',446,412,188,48,loadHall);
        button('hallTitle','타이틀로',646,412,188,48,()=>{a.save();a.endingDone();});
      }
      return;
    }
    const hi = {};
    if (H.hoverId) hi[H.hoverId] = '#ffffff';
    if (H.hoverId) { const u = S.unitById(G.vs, H.hoverId); if (u) { const d = G.disp[u.id] || (G.disp[u.id] = { x: u.x, y: u.y, z: u.z, tmp: true }); d.ring = '#ffffff'; } }
    a.drawWorld(G.vs, a.D.HUB, { hi, focus: null });
    for (const id in G.disp) { if (G.disp[id].tmp) delete G.disp[id]; else delete G.disp[id].ring; }
    // 人の名前（指しているとき）
    if (H.hoverId && !H.panel) {
      const u = S.unitById(G.vs, H.hoverId), o = u ? null : S.objById(G.vs, H.hoverId);
      const ent = u || o;
      if (ent) {
        const label = u ? (u.name + (personRole(u.id) ? '(' + personRole(u.id) + ')' : '')) : objLabel(o);
        const [sx, sy] = a.toScreen(ent.x, ent.y, (ent.z || 1) + (u ? 3.6 : 4.2*a.R.spriteScale(o.k)));
        const w = label.length * 17 + 24;
        a.panel(sx - w / 2, sy - 34, w, 34, 0.9);
        txt(label, sx, sy - 11, 16, '#ffe9a0', 'center');
      }
    }
    // 依頼板の「！」
    if (C.freshCount(G.prof) > 0 && !H.panel) {
      const o = S.objById(G.vs, 'board');
      const [sx, sy] = a.toScreen(o.x, o.y, o.z+5.2*a.R.spriteScale(o.k));
      txt('!', sx, sy - 14 + Math.sin(G.t * 6) * 5, 34, '#ffe680', 'center');
      txt('새 의뢰 ' + C.freshCount(G.prof), sx + 76, sy + 10, 15, '#ffe680', 'center');
    }
    drawTopBar();
    if (!H.panel) a.cameraButtons(660,12,true);
    if (!H.panel || H.panel === 'menu') {
      const fresh = C.freshCount(G.prof);
      button('h_board', '의뢰 게시판 B', 1280 - 16 - 150, 76, 150, 46, openBoard, { pulse: fresh > 0, size: 18 });
      button('h_shop', '대장장이', 1280 - 16 - 150, 130, 150, 46, () => talkTo('tonbo', openShop), { size: 18 });
      button('h_rec', '기록', 1280 - 16 - 150, 184, 150, 46, () => { H.panel = 'records'; }, { size: 18 });
      txt('사람이나 의뢰 게시판을 누르면 곁으로 가서 이야기한다', 24, 700, 15, '#a8a0c8', 'left', 'normal');
    }
    if (H.panel === 'board') drawBoard();
    if (H.panel === 'party') drawParty();
    if (H.panel === 'shop') drawShop();
    if (H.panel === 'records') drawRecords();
    if (H.panel === 'ledger') drawLedger();
    if (H.panel === 'talk') drawTalk();
    if (H.panel === 'comparison') drawComparison();
    if (H.panel === 'result') drawResult();
    if (H.panel === 'rank') drawRank();
    if (H.panel === 'join') drawJoin();
    if (H.panel === 'news') drawNews();
    if (H.panel === 'menu') drawMenu();
    if (H.panel === 'ending') drawEnding();
    for (const c of H.confetti) { ctx.save(); ctx.translate(c.x, c.y); ctx.rotate(c.r); ctx.fillStyle = c.col; ctx.fillRect(-4, -2, 8, 4); ctx.restore(); }
  };
  function personRole(id) { const P = app().D.PEOPLE.find(p => p.id === id); return P && P.role; }
  function objLabel(o) { return { board: '의뢰 게시판', shelf: '장식 선반(기록)', counter: '접수', desk: '길드 마스터의 책상', hearth: '난로', anvil: '대장간', banner: '길드 깃발', barrel: '통', table: '테이블', flagdeco: '깃발' }[o.sub] || ''; }

  function drawTopBar() {
    const a = app(); const { G, txt, C, ctx } = a;
    const p = G.prof;
    txt('바람개비 길드', 22, 38, 24, '#f4ecd8');
    const rk = C.rankInfo(p), nx = C.nextRank(p);
    const maxStar = a.D.RANKS[a.D.RANKS.length - 1].star;
    txt('★'.repeat(rk.star) + '☆'.repeat(Math.max(0, maxStar - rk.star)) + '　' + rk.name, 24, 66, 18, '#e8c860', 'left');
    if (nx) {
      const prev = rk.merit, frac = Math.min(1, (p.merit - prev) / (nx.merit - prev));
      const bx0 = 300;
      ctx.fillStyle = 'rgba(0,0,0,0.5)'; ctx.fillRect(bx0, 54, 140, 12);
      ctx.fillStyle = '#e8c860'; ctx.fillRect(bx0, 54, 140 * frac, 12);
      txt('다음 별까지 공적 ' + (nx.merit - p.merit), bx0 + 150, 66, 14, '#c8c0e0', 'left', 'normal');
    }
    txt('은화 ' + p.coins, 24, 94, 18, '#ffe6a0', 'left');
    const mm = Math.floor(p.time / 60);
    txt('동료 ' + (p.roster.length + 1) + '명　솜씨 시험 인장 ' + C.stampCount(p) + '　여기까지 ' + mm + '분', 140, 94, 14, '#a8a0c8', 'left', 'normal');
    const bx = 1280 - 16;
    a.button('h_menu', '≡', bx - 44, 12, 44, 40, () => { H.panel = H.panel === 'menu' ? null : 'menu'; });
    a.button('h_sound', G.opt.on ? '♪' : '×', bx - 96, 12, 44, 40, () => { G.opt.on = !G.opt.on; a.A.setOn(G.opt.on); a.saveOpt(); });
  }

  // ---------- 依頼板 ----------
  function wrappedNames(names, width, size, prefix = '') {
    const { ctx } = app();
    ctx.save(); ctx.font = size + 'px "Malgun Gothic","Apple SD Gothic Neo","Noto Sans KR","Nanum Gothic",sans-serif';
    const rows = []; let line = prefix;
    for (const name of names) {
      const next = line + (line && line !== prefix ? '·' : '') + name;
      if (line && line !== prefix && ctx.measureText(next).width > width) { rows.push(line); line = name; }
      else line = next;
    }
    ctx.restore();
    rows.push(line); return rows;
  }
  function equipmentRows(names, width) {
    const rows = wrappedNames(names.length ? names : ['끔'], width, 13, '도구: ');
    if (rows.length <= 2) return { rows };
    const {ctx,D,FONT} = app();
    ctx.save(); ctx.font = '13px ' + FONT;
    let shown = names.length - 1;
    const brief = n => '도구: ' + names.slice(0,n).join('·') + '　그 외 ' + (names.length-n) + ' 개';
    while (shown > 1 && ctx.measureText(brief(shown)).width > width) shown--;
    ctx.restore();
    return { rows: [brief(shown)], details: names.map(name => {
      const item = D.SHOP.find(s => s.name === name);
      return name + '　' + (item ? item.text : name === '당김 갈고리' ? '가벼운 물건을 끌어당긴다' : '먼 쇠고리로 건넌다');
    }) };
  }
  function drawEquipmentList(details, x, y) {
    const {wrap,panel,txt} = app(), rows=details.flatMap(line=>wrap(line,30));
    const width=520, height=rows.length*21+22;
    x=Math.max(8,Math.min(1272-width,x)); y=Math.max(8,Math.min(702-height,y));
    panel(x,y,width,height,0.98,'#e8c860');
    rows.forEach((line,i)=>txt(line,x+14,y+26+i*21,15,'#f4ecd8','left','normal'));
  }
  function drawBoard() {
    const a = app(); const { G, txt, panel, button, wrap, C, D, ctx, S } = a;
    ctx.fillStyle = 'rgba(4,3,12,0.55)'; ctx.fillRect(0, 0, 1280, 720);
    panel(60, 60, 1160, 610, 0.95, '#b88a5a');
    txt('의뢰 게시판', 100, 104, 28, '#f4ecd8');
    txt('의뢰를 골라 「누구와 갈까?」에서 동행할 두 사람을 정한다', 220, 102, 15, '#c8c0e0', 'left', 'normal');
    const list = C.board(G.prof);
    // 第二章の予告の札は、第二章の依頼が貼られるまで（v0.3 で m7 に置きかわる）。風守りの里のあとは、峠の三つの依頼が貼られる（v0.4）。
    // v0.4 の m12 の予告の札（TEASER3）は、v0.5 で本物の依頼に置きかえた。第二章の結末のあとは、第三章の予告（v0.5）
    const teaser = G.prof.chapterDone && !list.some(x => x.r.chapter === 2) ? D.TEASER : G.prof.chapter2Done && D.TEASER4 && !list.some(x => x.r.chapter === 3) ? D.TEASER4 : !D.req('m9') && G.prof.done.m8 && D.TEASER2 ? D.TEASER2 : null;
    // 章ごとのタブ（v0.4.1）。札は章の中だけを並べ、入りきらなければ送れる。まだ依頼のない章は出さない（予告の札だけの章は出す）
    const chOf = (r) => r.chapter || 1;
    const chs = [...new Set(list.map(x => chOf(x.r)).concat(teaser ? [teaser.chapter || 2] : []))].sort((p, q) => p - q);
    if (!H.boardCh || !chs.includes(H.boardCh)) H.boardCh = chs[chs.length - 1];
    const x = 90, w = 400;   // 右の ▲▼（送れるとき）が、くわしい欄（540〜）にかからない幅
    let y0 = 128;
    if (chs.length > 1) {
      tabRow('boardtab', chs.map(n => ({ id: n, label: chName(n), mark: list.some(it => it.fresh && chOf(it.r) === n) ? 'NEW' : '' })), H.boardCh, x, 124, (n) => {
        H.boardCh = n; H.scroll.boardlist = 0;
        const it = list.find(q => q.fresh && chOf(q.r) === n) || list.find(q => q.state === 'open' && chOf(q.r) === n) || list.find(q => chOf(q.r) === n);
        H.selReq = it ? it.r.id : (teaser && (teaser.chapter || 2) === n ? teaser.id : H.selReq);
      });
      y0 = 172;
    }
    const cards = list.filter(it => chOf(it.r) === H.boardCh).map(it => ({ it })).concat(teaser && (teaser.chapter || 2) === H.boardCh ? [{ T: teaser }] : []);
    const CH = 56, ROW = 64, vis = Math.max(1, Math.floor((650 - y0 + 8) / ROW));
    const selK = cards.findIndex(c => (c.it ? c.it.r.id : c.T.id) === H.selReq);
    if (H.boardFocus && selK >= 0) { scrollTo('boardlist', selK, vis); H.boardFocus = false; }
    const s0 = listScroll('boardlist', cards.length, vis, x, y0, w, vis * ROW - 8);
    cards.slice(s0, s0 + vis).forEach((c, k) => {
      const y = y0 + k * ROW, h = CH;
      if (c.T) {
        const T = c.T;
        ctx.fillStyle = H.selReq === T.id ? 'rgba(140,128,166,0.85)' : 'rgba(120,110,140,0.6)'; ctx.fillRect(x, y, w, h);
        ctx.strokeStyle = '#a89cc8'; ctx.lineWidth = 1; ctx.setLineDash([4, 3]); ctx.strokeRect(x + 0.5, y + 0.5, w - 1, h - 1); ctx.setLineDash([]);
        ctx.font = 'bold 18px ' + a.FONT; ctx.textAlign = 'left'; ctx.fillStyle = '#e8e0f8'; ctx.fillText(T.title, x + 14, y + 23);
        ctx.font = '13px ' + a.FONT; ctx.fillStyle = '#d0c8e8'; ctx.fillText(T.kind + '　(준비 중)', x + 14, y + 44);
        G.buttons.push({ key: 'req_' + T.id, label: T.title, x, y, w, h, fn: () => { H.selReq = T.id; } });
        return;
      }
      const it = c.it, r = it.r, sel = H.selReq === r.id;
      ctx.fillStyle = sel ? 'rgba(244,236,216,0.97)' : it.state === 'done' ? 'rgba(200,192,176,0.75)' : 'rgba(232,222,196,0.92)';
      ctx.fillRect(x, y, w, h);
      ctx.strokeStyle = sel ? '#e8c860' : '#8a6a4a'; ctx.lineWidth = sel ? 3 : 1; ctx.strokeRect(x + 0.5, y + 0.5, w - 1, h - 1);
      ctx.fillStyle = '#c03a2a'; ctx.fillRect(x + w / 2 - 3, y - 3, 6, 6);
      ctx.font = 'bold 18px ' + a.FONT; ctx.textAlign = 'left'; ctx.fillStyle = '#2a2236'; ctx.fillText(r.title, x + 14, y + 23);
      ctx.font = '13px ' + a.FONT; ctx.fillStyle = '#5a4a3a'; ctx.fillText(r.kind + '　' + '★'.repeat(r.stars) + '　의뢰인: ' + r.client, x + 14, y + 44);
      if (it.fresh) { ctx.fillStyle = '#c03a2a'; ctx.fillRect(x + w - 64, y + 6, 54, 20); ctx.font = 'bold 14px ' + a.FONT; ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.fillText('NEW', x + w - 37, y + 21); }
      if (it.state === 'done') { ctx.font = 'bold 16px ' + a.FONT; ctx.fillStyle = '#3a7a4a'; ctx.textAlign = 'right'; ctx.fillText('완료', x + w - 14, y + 23); }
      // 腕だめしの印 ◆（とれた）◇（まだ）
      const sts = D.STAMPS[r.id] || [];
      if (sts.length) {
        ctx.font = 'bold 16px ' + a.FONT; ctx.textAlign = 'right';
        sts.forEach((st, k2) => { ctx.fillStyle = G.prof.stamps[st.id] ? '#c8901e' : '#8a7a6a'; ctx.fillText(G.prof.stamps[st.id] ? '◆' : '◇', x + w - 74 - (sts.length - 1 - k2) * 18, y + 24); });
      }
      G.buttons.push({ key: 'req_' + r.id, label: r.title, x, y, w, h, fn: () => { H.selReq = r.id; } });
    });
    // 詳しく
    const dx = 540, dw = 650;
    const TS = [D.TEASER, D.TEASER2, D.TEASER4].filter(Boolean);
    if (TS.some(q => q.id === H.selReq)) {
      const T = TS.find(q => q.id === H.selReq);
      txt(T.title, dx, 160, 26, '#e8e0f8');
      wrap(T.text, 34).forEach((l, k) => txt(l, dx, 204 + k * 26, 18, '#d8d0f0', 'left', 'normal'));
    } else if (H.selReq) {
      const r = D.req(H.selReq), state = C.reqState(G.prof, r);
      G.prof.seenReq[r.id] = true;
      txt(r.title, dx, 160, 26, '#f4ecd8');
      txt(r.kind + '　' + r.area + '　' + '★'.repeat(r.stars), dx, 188, 16, '#e8c860', 'left', 'normal');
      const content = [];
      const row = (...args) => content.push(args);
      let yy = 222;
      wrap('「' + r.text + '」', 36).forEach((l, k) => { row(l, dx, yy, 17, '#e8e0f8', 'left', 'normal'); yy += 24; });
      yy += 10;
      row('목적', dx, yy, 16, '#ffe08a'); row(r.goal, dx + 60, yy, 16, '#f4ecd8', 'left', 'normal'); yy += 28;
      row('볼거리', dx, yy, 16, '#ffe08a'); for (const line of wrappedNames(r.features, dw-110, 16)) {
        row(line, dx+80, yy, 16, '#f4ecd8', 'left', 'normal'); yy += 22;
      }
      yy += 6;
      row('단서', dx, yy, 16, '#ffe08a');
      wrap(C.needText(G.prof, r), 34).forEach((l, k) => { row(l, dx + 80, yy, 16, '#bfe0ff', 'left', 'normal'); if (k) void k; yy += 22; }); yy += 6;
      // 同行の条件（v0.3.3。04 6.2）：いまの仲間のどれかの組が出発できないときだけ、依頼人の言葉で出す
      const blocked = r.cond ? C.blockedPairs(G.prof, r) : [];
      if (blocked.length) { row('동행', dx, yy, 16, '#ffe08a'); row(r.cond.text || '조건이 있는 의뢰', dx + 60, yy, 16, '#ffc8a0', 'left', 'normal'); yy += 26; }
      const rw = r.reward;
      row('보상', dx, yy, 16, '#ffe08a');
      row(state === 'done' ? '은화 ' + Math.round(rw.coins / 4) + '(2번째부터는 적음. 공적은 없음. 가져온 보물 상자는 비어 있음)' : '은화 ' + rw.coins + (rw.perSack ? '(+지킨 쌀가마 한 가마마다 ' + rw.perSack + ')' : '') + '　공적 +' + rw.merit + (rw.item ? '　' + D.ITEM[rw.item] : ''), dx + 60, yy, 16, '#ffe6a0', 'left', 'normal'); yy += 26;
      // 峠の三つの依頼：帰ると、鍛冶屋にだれの新しい道具が並ぶか（03 8章。力の中身は書かない。v0.4）
      if (r.smith && state !== 'done') { row('돌아가면', dx, yy, 16, '#ffe08a'); row('대장간에 ' + S.HERO[r.smith].name + '의 새 도구', dx + 60, yy, 16, '#bfe0ff', 'left', 'normal'); yy += 26; }
      yy += 4;
      // 編成の記録（いまの仲間で組める二人を全部）
      if (state === 'done' || !r.fixed) {
        row('편성 기록', dx, yy, 16, '#ffe08a');   // v0.6（U-9）：「攻略した編成」から
        const log = G.prof.partyLog[r.id] || [];
        let xx = dx + 120;
        let anyX = false;
        for (const c of C.pairs(G.prof, r)) {
          const key = C.pairKey(c);
          const ok = log.includes(key);
          // 同行の条件に合わず、出発できない組は、うすく × で（数に入れない。v0.3.3）
          const can = C.partyCheck(G.prof, r, c).ok;
          const lab = c.map(id => S.HERO[id].name).join('+');
          const wd = lab.length * 16 + 40;
          // 仲間が4人（6組）になると一行に収まらないので、二行に折り返す（v0.3.3）
          if (xx + wd > dx + dw + 10 && xx > dx + 120) { xx = dx + 120; yy += 22; }
          row((ok ? '✓ ' : can ? '· ' : '× ') + lab, xx, yy, 15, ok ? '#a8ffb0' : can ? '#8a84a8' : '#5a5478', 'left', ok ? 'bold' : 'normal');
          if (!can) anyX = true;
          xx += wd;
        }
        // 凡例（v0.6・U-9）
        const legend = '✓ 해냄　· 아직' + (anyX ? '　× 출발할 수 없음' : '');
        if (xx + legend.length * 13 > dx + dw + 10) { xx = dx + 120; yy += 22; }
        row(legend, xx, yy, 13, '#6a6488', 'left', 'normal');
        yy += 28;
      }
      // 腕だめしの印（条件は最初から見える）
      const sts = D.STAMPS[r.id] || [];
      if (sts.length) {
        row('솜씨 시험', dx, yy, 16, '#ffe08a');
        sts.forEach((s, k) => {
          const got = !!G.prof.stamps[s.id];
          let t = (got ? '◆ ' : '◇ ') + D.STAMP_KIND[s.kind] + ': ' + s.text;
          if (s.kind === 'pair' && !got && C.pairImpossible(G.prof, r)) t += '(지금 동료로는 짤 수 없다)';
          row(t, dx + 90, yy + k * 22, 15, got ? '#ffd860' : '#d8d0f0', 'left', got ? 'bold' : 'normal');
        });
        yy += sts.length * 22;
      }
      const offset = listScroll('detail_'+r.id, Math.ceil((yy-202)/22), 17, dx, 200, dw-20, 386) * 22;
      ctx.save(); ctx.beginPath(); ctx.rect(dx-2, 200, dw, 386); ctx.clip();
      for (const [line,x,y,...style] of content) txt(line, x, y-offset, ...style);
      ctx.restore();
      const lab = state === 'done' ? '한 번 더 받기(누구와 갈까?)' : '이 의뢰 받기(누구와 갈까?)';
      button('take', lab, dx, 600, 400, 50, () => openParty(r.id), { pulse: state !== 'done', size: 19, bg: 'rgba(110,80,30,0.95)' });
    }
    button('closeboard', '닫기', 1050, 600, 140, 50, () => { H.panel = null; });
  }

  // ---------- だれと行く？ ----------
  function openParty(reqId) {
    const { G, D, C } = app();
    const r = D.req(reqId);
    H.panel = 'party'; H.selReq = reqId; H.charmFor = null; H.scroll.charmpick = 0;
    const ids = C.pickable(G.prof, r);
    // 同行が決まっているのは初回だけ。受けなおしは、だれとでも（m3 はトビを選べない）
    if (C.fixedParty(G.prof, r) || ids.length <= 2) H.pick = (C.fixedParty(G.prof, r) ? G.prof.roster : ids).slice(0, 2);
    else {
      const lp = G.prof.lastParty.filter(id => ids.includes(id));
      H.pick = lp.length === 2 ? lp.slice() : ids.slice(0, 2);
    }
  }
  function partyLocked() { const { G, D, C } = app(); const r = D.req(H.selReq); return C.fixedParty(G.prof, r) || C.pickable(G.prof, r).length <= 2; }
  function togglePick(id) {
    const { A } = app();
    H.charmFor = null;
    const i = H.pick.indexOf(id);
    if (i >= 0) { H.pick.splice(i, 1); A.sfx('select', { f: 330 }); return; }
    if (H.pick.length >= 2) H.pick.shift();
    H.pick.push(id);
    A.sfx('select', { f: { gard: 440, sena: 880, tobi: 550 }[id] || 600 });
  }
  function drawParty() {
    const a = app(); const { G, txt, panel, button, wrap, D, S, SP, ctx, C } = a;
    const r = D.req(H.selReq);
    const p = G.prof;
    const fixedNow = C.fixedParty(p, r);
    const locked = partyLocked();
    const showCharm = (p.charms || []).length > 0;   // お守りの枠は、はじめて一つ手に入れたときから出る
    ctx.fillStyle = 'rgba(4,3,12,0.6)'; ctx.fillRect(0, 0, 1280, 720);
    panel(60, 40, 1160, 650, 0.95, '#8fd45e');
    txt('누구와 갈까?', 100, 88, 32, '#f6eed8');
    txt(r.title + '　―　' + r.goal, 330, 86, 17, '#e8c860', 'left', 'normal');
    // 札の高さ（v0.6・U-5）：仲間のひとことを五行まで、字を小さくせずに描けるように 296 → 342
    const CY = 102, CH = 358;
    let fullSay = null;   // 六行以上のひとことは、札を指すと全文を大きめの板で出す（いまはない。先の章のための決まり）
    // 仲間が4人になったら（第二章）、札を細くして5枚並べる（v0.3）
    const slots = S.COMPANIONS.length, CW = slots >= 4 ? 210 : 250, GAP = slots >= 4 ? 12 : 20;
    const wrapN = CW < 240 ? 11 : 13;
    const unmet = C.guestUnmet(p, r);   // 同行のゲストに、まだ出会っていない（初めての m8。v0.3.2）
    // 同行の条件（v0.3.3。04 6.2）：いまの二人で出発できるか。印は、出発できない組があるときだけ
    const chk = !fixedNow && H.pick.length === 2 ? C.partyCheck(p, r, H.pick) : { ok: H.pick.length === 2 };
    const anyBlocked = r.cond && C.blockedPairs(p, r).length > 0;
    const condMark = anyBlocked ? S.COMPANIONS.filter(id => p.roster.includes(id) && C.condHelps(r, id)) : null;
    const card = (id, x, y, on, lock, fixed, note) => {
      const w = CW, h = CH;
      const col = S.HERO[id].color;
      ctx.fillStyle = on ? 'rgba(48,40,80,0.97)' : 'rgba(26,22,44,0.92)'; ctx.fillRect(x, y, w, h);
      ctx.strokeStyle = on ? col : 'rgba(170,160,210,0.35)'; ctx.lineWidth = on ? 4 : 2; ctx.strokeRect(x + 1, y + 1, w - 2, h - 2);
      if (on && !fixed) { ctx.strokeStyle = `rgba(255,233,160,${0.3 + 0.3 * Math.sin(G.t * 4)})`; ctx.lineWidth = 2; ctx.strokeRect(x - 3, y - 3, w + 6, h + 6); }
      const fr = SP.frame(id, 0, on ? 'act' : 'idle');
      ctx.imageSmoothingEnabled = false;
      if (fr) { ctx.globalAlpha = lock ? 0.35 : 1; const sc = Math.min((w-16)/fr.w,118/fr.h); ctx.drawImage(fr.c, x + w/2-fr.w*sc/2, y+132-fr.h*sc, fr.w*sc, fr.h*sc); ctx.globalAlpha = 1; }
      txt(S.HERO[id].name, x + w / 2, y + 148, 24, on ? '#fff' : '#cfc8e8', 'center');
      txt(S.HERO[id].role + '　「' + S.verbLabel(id, p.up) + '」', x + w / 2, y + 174, w < 240 && S.verbLabel(id, p.up).length > 6 ? 13 : 15, col, 'center');
      const hpb = C.rankIndex(p.merit);
      const fx = on && p.equip[id] && p.charms.includes(p.equip[id]) ? (S.CHARM_FX[p.equip[id]] || {}) : {};
      txt('체력 ' + (S.HERO[id].hp + hpb + (fx.hp || 0)) + (fx.hp ? '(+' + fx.hp + ')' : '') + '　이동 ' + (S.HERO[id].mov + (fx.mov || 0)) + (fx.mov ? '(+' + fx.mov + ')' : ''), x + w / 2, y + 196, 14, fx.hp || fx.mov ? '#ffe6a0' : '#c8c0e0', 'center', 'normal');
      const gear = D.SHOP.filter(s => s.who === id && p.up[s.id]).map(s => s.name).concat(id === 'riko' && p.up.rope2 ? ['긴 갈고리 밧줄'] : []).concat(id === 'riko' && p.up.hook ? ['당김 갈고리'] : []);
      const gearInfo = equipmentRows(gear, w-20), brief=gearInfo.rows;
      brief.forEach((line,i) => txt(line, x+w/2, y+216+i*16, 13, gear.length ? '#ffe6a0' : '#8a84a8', 'center', 'normal'));
      if (gearInfo.details && G.mouse[0] >= x && G.mouse[0] < x+w && G.mouse[1] >= y && G.mouse[1] < y+h) {
        fullSay = { x, y, details:gearInfo.details };
      }
      const say = note || (id === 'riko' ? (fixed ? '나는 항상 가!' : '') : (unmet && r.sayFirst && r.sayFirst[id]) || (r.say && r.say[id]) || '');
      if (say && (on || id !== 'riko')) {
        const ls = wrap(say, wrapN);
        const warnNote = note && fixed !== 'guest';
        const shown = ls.length > 5 ? ls.slice(0, 4).concat(['…(가리키면 전문)']) : ls;
        shown.forEach((l, k) => txt(l, x + 14, y + 240 + (brief.length-1)*16 + k * 19, 14, warnNote ? '#ffb0a0' : on ? '#f4ecd8' : '#a8a0c8', 'left', 'normal'));
        if (!fullSay?.details && ls.length > 5 && G.mouse[0] >= x && G.mouse[0] < x + w && G.mouse[1] >= y && G.mouse[1] < y + h) fullSay = { text: say, x, y };
      }
      if (fixed) txt(fixed === 'guest' ? '동행 게스트·고르지 않음' : '주인공·항상 간다', x + w / 2, y + h - 8, 13, fixed === 'guest' ? col : '#8fd45e', 'center', 'normal');
      // 同行の条件を満たす力を持つ仲間に、小さな印（出発できない組があるときだけ。v0.3.3）
      if (condMark && condMark.includes(id) && !fixed) txt('◎ 이 의뢰의 힘', x + w / 2, y + h - 8, 13, '#ffe08a', 'center', 'normal');
    };
    // お守りの枠（同行する三人だけ）
    const charmSlot = (id, x) => {
      if (!showCharm) return;
      const cid = p.equip[id] && p.charms.includes(p.equip[id]) ? p.equip[id] : null;
      const y = CY + CH + 8, w = CW, h = 36;
      const open = H.charmFor === id;
      ctx.fillStyle = open ? 'rgba(90,70,30,0.95)' : cid ? 'rgba(60,48,24,0.92)' : 'rgba(30,26,46,0.9)'; ctx.fillRect(x, y, w, h);
      ctx.strokeStyle = cid ? '#e8c860' : 'rgba(170,160,210,0.4)'; ctx.lineWidth = 2; ctx.strokeRect(x + 1, y + 1, w - 2, h - 2);
      txt('부적', x + 12, y + 24, 14, '#ffe08a', 'left');
      txt(cid ? '◆ ' + D.CHARMS[cid].name : '없음(눌러서 선택)', x + 66, y + 24, w < 240 ? 13 : 15, cid ? '#ffe6a0' : '#a8a0c8', 'left', cid ? 'bold' : 'normal');
      G.buttons.push({ key: 'charm_' + id, label: '부적', x, y, w, h, fn: () => { H.charmFor = H.charmFor === id ? null : id; } });
    };
    card('riko', 90, CY, true, false, true);
    charmSlot('riko', 90);
    const all = S.COMPANIONS;
    const allowed = C.pickable(p, r);
    all.forEach((id, k) => {
      const x = 90 + (k + 1) * (CW + GAP), y = CY;
      const have = p.roster.includes(id);
      // 同行のゲスト（m8 のナギ）：選ばない。出会ったあとの受けなおしでは、いつも4人目として同行する（05 5.2）
      // 初めて（まだ出会っていない）は札を出さない。里で出会ってから加わる（v0.3.2）
      if (r.guest === id && have) {
        card(id, x, y, true, false, 'guest', '이 의뢰에서는 항상 동행한다(고르지 않음)');
        charmSlot(id, x);
        return;
      }
      if (!have) {
        ctx.fillStyle = 'rgba(20,18,34,0.85)'; ctx.fillRect(x, y, CW, CH);
        ctx.strokeStyle = 'rgba(170,160,210,0.25)'; ctx.lineWidth = 2; ctx.setLineDash([6, 4]); ctx.strokeRect(x + 1, y + 1, CW - 2, CH - 2); ctx.setLineDash([]);
        txt('?', x + CW / 2, y + 150, 60, '#4a4468', 'center');
        txt('아직 만나지 않았다', x + CW / 2, y + 200, 15, '#6a6488', 'center', 'normal');
        return;
      }
      const ok = allowed.includes(id);
      const on = H.pick.includes(id);
      card(id, x, y, on, !ok, false, ok ? null : '이 의뢰에서는 바위 턱에서 도움을 기다리는 쪽(고를 수 없음)');
      if (on) charmSlot(id, x);
      if (!locked && ok) G.buttons.push({ key: 'pick_' + id, label: S.HERO[id].name, x, y, w: CW, h: CH, fn: () => togglePick(id) });
    });
    // この編成でできること
    const ty = showCharm ? CY + CH + 66 : CY + CH + 40;
    const goers = H.pick.concat(r.guest && !H.pick.includes(r.guest) && !unmet ? [r.guest] : []);
    const v = C.verbsOf(goers, p.up);
    const names = { push: '밀기', freeze: '얼리기', blast: '폭파', shoot: '쏘기', rope: '갈고리 밧줄', pull: '당기기', waft: '부채질' };
    const can = ['shoot', 'rope', 'pull', 'push', 'freeze', 'blast', 'waft'].filter(k => v.has(k)).map(k => names[k]);
    // できないこと：いまの仲間（と、この依頼のゲスト）が持つ力のうち、連れていかないもの
    const known = ['push', 'freeze', 'blast'].concat(p.roster.includes('nagi') ? ['waft'] : []);
    const cant = known.filter(k => !v.has(k)).map(k => names[k]);
    txt('이 ' + (goers.length >= 3 ? '4' : '3') + '명으로 할 수 있는 일: ' + can.join('·'), 90, ty, 18, '#a8ffb0', 'left');
    if (cant.length && p.roster.length > 2) txt('할 수 없는 일: ' + cant.join('·'), 90, ty + 26, 16, '#ffb0a0', 'left', 'normal');
    txt('단서: ' + C.needText(p, r), 90, ty + 52, 16, '#bfe0ff', 'left', 'normal');
    if (fixedNow) txt('첫 의뢰는 지금 길드에서 손이 빈 두 사람이 동행한다(달성한 뒤에는 누구와든 다시 받을 수 있다)', 90, ty + 78, 15, '#a8a0c8', 'left', 'normal');
    else if (locked && p.roster.length > 2) txt('이 의뢰에서 고를 수 있는 건 이 두 사람뿐', 90, ty + 78, 15, '#a8a0c8', 'left', 'normal');
    else if (p.roster.length > 2) txt('카드를 눌러 동행할 두 사람을 고른다(지금 ' + H.pick.length + ' / 2 명)' + (showCharm ? '. 부적은 카드 아래 칸에서 한 사람에게 하나' : ''), 90, ty + 78, 15, '#c8c0e0', 'left', 'normal');
    // 同行の条件に合わない二人は、出発できない（v0.3.3。v0.3.2 までの赤字の知らせ replayWarn は、これに置きかえた）
    if (!chk.ok && H.pick.length === 2) txt('! ' + chk.why + '(출발할 수 없음)', 90, ty + 106, 16, '#ff9a80', 'left');
    else if (anyBlocked && chk.have !== null && chk.have !== undefined) txt('이 두 사람으로 움직일 수 있는 장치: ' + chk.have + '(' + chk.need + ' 개 필요)', 90, ty + 106, 15, '#a8ffb0', 'left', 'normal');
    button('depart', '출발!', 840, 620, 220, 56, () => {
      if (H.pick.length !== 2 || !chk.ok) return;
      // 出発の並び（＝地図の開始位置・札の番号）は、選んだ順ではなく、いつも同じ順（ガルド・セナ・トビ）にする（v0.2。依頼の仕様の開始位置はこの順が前提）
      const party = S.COMPANIONS.filter(id => H.pick.includes(id));
      p.lastParty = party.slice();
      H.panel = null; H.charmFor = null;
      a.startMission(H.selReq, party);
    }, { pulse: H.pick.length === 2 && chk.ok && !H.charmFor, size: 24, bg: 'rgba(60,110,50,0.95)', off: H.pick.length !== 2 || !chk.ok });
    button('backboard', '돌아가기', 1080, 620, 120, 56, () => { H.panel = 'board'; H.charmFor = null; });
    if (fullSay?.details && !H.charmFor) drawEquipmentList(fullSay.details,fullSay.x,fullSay.y+195);
    else if (fullSay && !H.charmFor) { const ls = wrap(fullSay.text, 26); const pw = 26 * 17 + 28, ph = ls.length * 24 + 24; const px = Math.min(1270 - pw, fullSay.x), py = fullSay.y + 200; panel(px, py, pw, ph, 0.97, '#e8c860'); ls.forEach((l, k) => txt(l, px + 14, py + 30 + k * 24, 16, '#f4ecd8', 'left', 'normal')); }
    if (H.charmFor) drawCharmPicker();
  }
  // お守りを選ぶ（持っているお守りの一覧。ほかの人が持っていれば、移しかえる）
  function drawCharmPicker() {
    const a = app(); const { G, txt, panel, button, D, S, C } = a;
    const p = G.prof, who = H.charmFor;
    const list = p.charms.slice();
    // お守りが増えても収まるように、見えるのは7つまで。多ければ送れる（v0.4.1）
    const vis = Math.min(list.length, 7);
    const w = 560, h = 120 + (vis + 1) * 58, x = 640 - w / 2, y = Math.max(40, 340 - h / 2);
    panel(x, y, w + (list.length > vis ? 44 : 0), h, 0.97, '#e8c860');
    txt(S.HERO[who].name + '에게 지니게 할 부적', x + 24, y + 40, 22, '#f4ecd8');
    txt('한 사람에게 하나. 같은 물건은 둘도 없다', x + 24, y + 66, 14, '#c8c0e0', 'left', 'normal');
    const s0 = listScroll('charmpick', list.length, vis, x + 20, y + 84, w - 40, vis * 58 - 8);
    let yy = y + 84;
    for (const cid of list.slice(s0, s0 + vis)) {
      const c = D.CHARMS[cid];
      const hold = C.holder(p, cid);
      const mine = hold === who;
      button('charmpick_' + cid, '', x + 20, yy, w - 40, 50, () => { C.equipCharm(p, who, cid); H.charmFor = null; a.A.sfx('select', { f: 760 }); a.save(); }, { bg: mine ? 'rgba(90,70,30,0.95)' : undefined });
      txt('◆ ' + c.name, x + 36, yy + 22, 17, '#ffe6a0', 'left');
      txt(c.text, x + 36, yy + 42, 13, '#d8d0f0', 'left', 'normal');
      if (hold) txt(mine ? '지니게 하고 있음' : S.HERO[hold].name + ' 님이 지니고 있음(옮기기)', x + w - 32, yy + 22, 13, mine ? '#a8ffb0' : '#ffb0a0', 'right', 'normal');
      yy += 58;
    }
    button('charmpick_none', '지니게 하지 않음', x + 20, yy, (w - 52) / 2, 46, () => { C.equipCharm(p, who, null); H.charmFor = null; a.save(); }, { size: 16 });
    button('charmclose', '돌아가기', x + 32 + (w - 52) / 2, yy, (w - 52) / 2, 46, () => { H.charmFor = null; }, { size: 16 });
  }

  // ---------- 鍛冶屋 ----------
  // v0.3：品が増えても収まるように、左に品の一覧（道具／お守りのタブ。多ければスクロール）、右に選んだ品のくわしい説明と「鍛える」
  // （v0.2 までは一列に並べていたので、道具5・お守り2 で画面からはみ出した。二段目の道具・お守りが増えても、この形のまま並ぶ）
  const SHOP_ROWS = 7;
  function openShop() { H.panel = 'shop'; H.shopMsg = null; H.shopSel = null; H.shopScroll = 0; H.shopTab = null; }
  function shopLists() {
    const { G, C } = app();
    const list = C.shop(G.prof);
    // 鍛えられる品を先に、鍛えずみ（持っている）品をあとに。どちらも店に並んだ順
    const order = (l) => l.filter(it => !it.owned).concat(l.filter(it => it.owned));
    return { tool: order(list.filter(it => it.s.kind !== 'charm')), charm: order(list.filter(it => it.s.kind === 'charm')) };
  }
  function shopScrollBy(n) {
    const L = shopLists()[H.shopTab || 'tool'] || [];
    H.shopScroll = Math.max(0, Math.min(Math.max(0, L.length - SHOP_ROWS), (H.shopScroll || 0) + n));
  }
  // ホイール：鍛冶屋の一覧、またはマウスの下にある送れる一覧（なければ、その画面の最初の送れる一覧）を送る（v0.4.1）
  HUB.wheel = function (dy) {
    if (H.panel === 'shop') return shopScrollBy(dy > 0 ? 1 : -1);
    const m = app().G.mouse || [0, 0];
    const live = H.areas.filter(q => q.max > 0);
    const ar = live.find(q => m[0] >= q.x && m[0] <= q.x + q.w && m[1] >= q.y && m[1] <= q.y + q.h) || live[0];
    if (ar) scrollBy(ar.key, dy > 0 ? 1 : -1);
  };
  function drawShop() {
    const a = app(); const { G, txt, panel, button, wrap, C, S, SP, ctx, A, D } = a;
    ctx.fillStyle = 'rgba(4,3,12,0.55)'; ctx.fillRect(0, 0, 1280, 720);
    panel(140, 40, 1000, 646, 0.95, '#9aa6ba');
    txt('톰보의 대장간', 180, 84, 28, '#f4ecd8');
    txt('은화 ' + G.prof.coins, 1100, 84, 22, '#ffe6a0', 'right');
    const close = () => button('closeshop', '닫기', 970, 640, 140, 40, () => { H.panel = null; }, { size: 17 });
    const lists = shopLists();
    if (!lists.tool.length && !lists.charm.length) { txt('「아직 만들 수 있는 물건이 없군. 의뢰를 해내고 다시 와라」', 180, 160, 18, '#e8e0f8', 'left', 'normal'); close(); return; }
    if (!H.shopTab || !lists[H.shopTab].length) H.shopTab = lists.tool.length ? 'tool' : 'charm';
    const L = lists[H.shopTab];
    // トンボのひとこと（買ったとき・買えないときは、その返事）
    const msg = H.shopMsg && G.t - H.shopMsg.t < 5 ? H.shopMsg.text : null;
    txt(msg || '톰보 「단련한 도구는 다음 의뢰부터 바로 쓸 수 있다. 부적은 출발할 때 한 사람에게 하나씩 지니게 해라」', 180, 120, 15, msg ? '#ffe9a0' : '#a8a0c8', 'left', msg ? 'bold' : 'normal');
    // タブ（道具／お守り）
    const tab = (key, label, x) => {
      const on = H.shopTab === key;
      button('shoptab_' + key, label + '(' + lists[key].length + ')', x, 138, 170, 38, () => { H.shopTab = key; H.shopSel = null; H.shopScroll = 0; A.sfx('click'); },
        { size: 16, bg: on ? 'rgba(96,84,150,0.97)' : undefined, off: !lists[key].length });
    };
    tab('tool', '도구', 180); tab('charm', '부적', 360);
    // 選んでいる品（はじめは、いま鍛えられる品）
    if (!H.shopSel || !L.some(it => it.s.id === H.shopSel)) H.shopSel = (L.find(it => !it.owned && it.afford && !it.needFirst) || L.find(it => !it.owned) || L[0]).s.id;
    const maxScroll = Math.max(0, L.length - SHOP_ROWS);
    H.shopScroll = Math.max(0, Math.min(maxScroll, H.shopScroll || 0));
    // 左：品の一覧
    const LX = 180, LW = 380, RH = 58, LY = 188;
    L.slice(H.shopScroll, H.shopScroll + SHOP_ROWS).forEach((it, k) => {
      const s = it.s, y = LY + k * (RH + 6), sel = H.shopSel === s.id, charm = s.kind === 'charm';
      ctx.fillStyle = sel ? 'rgba(70,62,112,0.97)' : it.owned ? 'rgba(36,52,42,0.9)' : 'rgba(34,30,54,0.92)'; ctx.fillRect(LX, y, LW, RH);
      ctx.strokeStyle = sel ? '#e8c860' : it.owned ? 'rgba(122,200,138,0.6)' : 'rgba(170,160,210,0.4)'; ctx.lineWidth = sel ? 3 : 1.5; ctx.strokeRect(LX + 1, y + 1, LW - 2, RH - 2);
      if (charm) txt('◆', LX + 28, y + 40, 26, '#e8c860', 'center');
      else { const fr = SP.frame(s.who, 0, 'idle'); if (fr) { ctx.imageSmoothingEnabled = false; const sc=Math.min(2,48/fr.h);ctx.drawImage(fr.c,LX+12,y+5,fr.w*sc,fr.h*sc); } }
      txt(s.name, LX + 56, y + 25, 18, it.owned ? '#cfe8d4' : '#f4ecd8');
      txt(charm ? '부적' : S.HERO[s.who].name + '의 도구', LX + 56, y + 47, 13, charm ? '#e8c860' : S.HERO[s.who].color, 'left', 'normal');
      const st = it.owned ? (charm ? '지님' : '단련 완료') : it.needFirst ? '먼저 1단째를' : '은화 ' + s.cost;
      txt(st, LX + LW - 14, y + 36, 15, it.owned ? '#a8ffb0' : it.needFirst ? '#ffb0a0' : it.afford ? '#ffe6a0' : '#8a84a8', 'right');
      G.buttons.push({ key: 'shopitem_' + s.id, label: s.name, x: LX, y, w: LW, h: RH, fn: () => { H.shopSel = s.id; A.sfx('select', { f: 620 }); } });
    });
    if (maxScroll > 0) {
      const bottom = LY + SHOP_ROWS * (RH + 6) - 6;
      button('shopup', '▲', LX + LW + 8, LY, 34, 40, () => shopScrollBy(-1), { off: H.shopScroll <= 0, size: 15 });
      button('shopdown', '▼', LX + LW + 8, bottom - 40, 34, 40, () => shopScrollBy(1), { off: H.shopScroll >= maxScroll, size: 15 });
      txt((H.shopScroll + 1) + '〜' + Math.min(L.length, H.shopScroll + SHOP_ROWS) + '　/ ' + L.length + '(휠로도 넘길 수 있다)', LX, bottom + 22, 13, '#a8a0c8', 'left', 'normal');
    }
    // 右：選んだ品のくわしい説明と「鍛える」
    const it = L.find(q => q.s.id === H.shopSel);
    const s = it.s, charm = s.kind === 'charm';
    const DX = 628, DY = 188, DW = 482, DH = 440;
    ctx.fillStyle = 'rgba(26,22,44,0.94)'; ctx.fillRect(DX, DY, DW, DH);
    ctx.strokeStyle = it.owned ? 'rgba(122,200,138,0.7)' : 'rgba(232,200,96,0.6)'; ctx.lineWidth = 2; ctx.strokeRect(DX + 1, DY + 1, DW - 2, DH - 2);
    if (charm) txt('◆', DX + 70, DY + 104, 72, '#e8c860', 'center');
    else { const fr = SP.frame(s.who, 0, 'idle'); if (fr) { ctx.imageSmoothingEnabled = false; const sc=Math.min(4,112/fr.h);ctx.drawImage(fr.c,DX+70-fr.w*sc/2,DY+18,fr.w*sc,fr.h*sc); } }
    txt(s.name, DX + 140, DY + 58, 26, '#f4ecd8');
    txt(charm ? '부적(한 사람에게 하나 지니게 함)' : S.HERO[s.who].name + '의 도구', DX + 140, DY + 90, 15, charm ? '#e8c860' : S.HERO[s.who].color, 'left', 'normal');
    let yy = DY + 160;
    wrap(s.text, 27).forEach((l) => { txt(l, DX + 28, yy, 17, '#e8e0f8', 'left', 'normal'); yy += 27; });
    yy += 10;
    const note = charm ? '「누구와 갈까?」 카드 아래 칸에서 한 사람에게 하나 지니게 한다. 같은 물건은 둘도 없다' : '단련한 도구는 뺄 수 없다. ' + S.HERO[s.who].name + ' 출격 시 항상 효과가 있다';
    wrap(note, 32).forEach((l) => { txt(l, DX + 28, yy, 14, '#a8a0c8', 'left', 'normal'); yy += 21; });
    if (charm && it.owned) { const hold = C.holder(G.prof, s.id); txt(hold ? '지금은 ' + S.HERO[hold].name + ' 님이 지니고 있다' : '지금은 아무도 지니고 있지 않다', DX + 28, yy + 8, 14, '#ffe6a0', 'left', 'normal'); }
    if (!it.member && !it.owned) txt('(' + S.HERO[s.who].name + ' 아직 동료가 아니다)', DX + 28, DY + DH - 92, 14, '#ffb0a0', 'left', 'normal');
    const by = DY + DH - 72;
    if (it.owned) txt(charm ? '지님' : '단련 완료', DX + DW / 2, by + 36, 24, '#a8ffb0', 'center');
    else if (it.needFirst) txt('먼저 「' + ((D.SHOP.find(q => q.id === it.needFirst) || {}).name || it.needFirst) + '」 단련', DX + DW / 2, by + 36, 18, '#ffb0a0', 'center');
    else {
      button('buy_' + s.id, '은화 ' + s.cost + (charm ? ' · 구매' : ' · 단련'), DX + 24, by, DW - 48, 54, () => {
        // 商品やタブの変更と次の描画が同じフレームに入った場合。
        if (H.panel!=='shop' || H.shopSel!==s.id || H.shopTab!==(charm?'charm':'tool')) return;
        const r = C.buy(G.prof, s.id);
        if (r.ok) { A.sfx('rank'); H.shopMsg = { text: charm ? '톰보 「' + s.name + ' 완성이다! 누구에게 지니게 할지는 출발할 때 정해라」' : '톰보 「' + s.name + ' 완성이다! ' + S.HERO[s.who].name + '에게 넘겨 두마」', t: G.t }; a.save(); }
        else { A.sfx('deny'); H.shopMsg = { text: r.why, t: G.t }; }
      }, { off: !it.afford, size: 20, bg: it.afford ? 'rgba(110,80,30,0.95)' : undefined });
      if (!it.afford) txt('은화가 부족하다(앞으로 ' + (s.cost - G.prof.coins) + ')', DX + DW / 2, by - 12, 14, '#ffb0a0', 'center', 'normal');
    }
    close();
  }

  // ---------- 記録（飾り棚） ----------
  // v0.4.1：「仲間／飾り棚／お守り／名場面」のタブに分けた（品や仲間が増えて、一枚に収まらなくなった）。どのタブも、入りきらなければ送れる
  function drawRecords() {
    const a = app(); const { G, txt, panel, button, D, S, SP, ctx, wrap } = a;
    ctx.fillStyle = 'rgba(4,3,12,0.55)'; ctx.fillRect(0, 0, 1280, 720);
    panel(80, 34, 1120, 652, 0.95, '#e8c860');
    const p = G.prof, C = a.C;
    txt('리코의 의뢰 수첩', 120, 78, 28, '#f4ecd8');
    if (p.titles && p.titles.length) txt('칭호 「' + p.titles[p.titles.length - 1] + '」', 330, 76, 18, '#ffd860', 'left');
    txt('달성한 의뢰 ' + Object.keys(p.done).length + ' / ' + D.REQUESTS.length + '　전투 ' + p.stats.fights + '회　연계 ' + p.stats.combos + '회', 120, 108, 16, '#d8d0f0', 'left', 'normal');
    const allStamps = Object.values(D.STAMPS).reduce((n, l) => n + l.length, 0);
    const nl = C.nextLedger(p);
    txt('솜씨 시험 인장 ' + C.stampCount(p) + ' / ' + allStamps + (C.ledgerReady(p) ? '　도라의 장부에 받을 수 있는 보상이 있다' : nl ? '　다음 보상까지 앞으로 ' + nl.left : ''), 640, 108, 16, '#ffe08a', 'left', 'normal');
    const members = ['riko'].concat(p.roster);
    const trs = Object.keys(D.TROPHY), chs = Object.keys(D.CHARMS);
    const ms = (p.moments || []);
    H.recTab = H.recTab || 'party';
    tabRow('rectab', [
      { id: 'party', label: '동료 ' + members.length + '사람' },
      { id: 'trophy', label: '장식 선반 ' + p.trophies.length + '/' + trs.length },
      { id: 'charm', label: '부적 ' + (p.charms || []).length + '/' + chs.length },
      { id: 'moment', label: '명장면 ' + ms.length },
    ], H.recTab, 120, 124, (t) => { H.recTab = t; });
    const X = 120, Y = 178, W = 1000, BOTTOM = 620;
    if (H.recTab === 'party') {
      // 仲間の働きと道具（二列。仲間が増えたら送れる）
      const CW = 484, RH = 124, vis = Math.floor((BOTTOM - Y) / RH);
      const rowsN = Math.ceil(members.length / 2);
      const s0 = listScroll('recparty', rowsN, vis, X, Y, W, vis * RH - 8);
      let gearTip;
      members.slice(s0 * 2, (s0 + vis) * 2).forEach((id, k) => {
        const x = X + (k % 2) * (CW + 20), y = Y + ((k / 2) | 0) * RH;
        ctx.fillStyle = 'rgba(30,26,46,0.85)'; ctx.fillRect(x, y, CW, RH - 10);
        const fr = SP.frame(id, 0, 'idle');
        if (fr) { ctx.imageSmoothingEnabled = false; const sc=Math.min(3,78/fr.h);ctx.drawImage(fr.c,x+12,y+10,fr.w*sc,fr.h*sc); }
        txt(S.HERO[id].name, x + 76, y + 28, 19, S.HERO[id].color);
        txt(S.HERO[id].role + '　' + S.verbLabel(id, p.up) + ' ' + (p.stats.acts[id] || 0) + '회　쓰러뜨린 적 ' + (p.stats.kills[id] || 0), x + 76, y + 50, 13, '#ddd', 'left', 'normal');
        const gear = D.SHOP.filter(q => q.who === id && p.up[q.id]).map(q => q.name).concat(id === 'riko' && p.up.rope2 ? ['긴 갈고리 밧줄'] : []).concat(id === 'riko' && p.up.hook ? ['당김 갈고리'] : []);
        const hold = p.equip && p.equip[id] && (p.charms || []).includes(p.equip[id]) ? D.CHARMS[p.equip[id]] : null;
        // 道具とお守りは、別の行に（折り返して読みにくくならないように）
        const gearInfo=equipmentRows(gear,CW-94);
        if (gearInfo.details && G.mouse[0]>=x && G.mouse[0]<x+CW && G.mouse[1]>=y && G.mouse[1]<y+RH-10)
          gearTip={details:gearInfo.details,x,y};
        gearInfo.rows.forEach((line,i) =>
          txt(line, x+76, y+70+i*16, 13, gear.length ? '#ffe6a0' : '#8a84a8', 'left', 'normal'));
        if (hold) txt('부적: ' + hold.name, x + 76, y + 104, 12, '#e8c860', 'left', 'normal');
      });
      if (gearTip) drawEquipmentList(gearTip.details,gearTip.x,gearTip.y+64);
    } else if (H.recTab === 'trophy') {
      // 飾り棚（三列）
      const CW = 320, RH = 54, vis = Math.floor((BOTTOM - Y) / RH);
      const rowsN = Math.ceil(trs.length / 3);
      const s0 = listScroll('rectrophy', rowsN, vis, X, Y, W, vis * RH - 6);
      trs.slice(s0 * 3, (s0 + vis) * 3).forEach((id, k) => {
        const have = p.trophies.includes(id);
        const x = X + (k % 3) * (CW + 20), y = Y + ((k / 3) | 0) * RH;
        ctx.fillStyle = have ? 'rgba(60,50,30,0.7)' : 'rgba(30,26,46,0.6)'; ctx.fillRect(x, y, CW, RH - 8);
        txt((have ? '◆ ' : '◇ ') + (have ? D.TROPHY[id].name : '？？？'), x + 12, y + 20, 15, have ? '#ffe6a0' : '#6a6488', 'left', have ? 'bold' : 'normal');
        txt(have ? D.TROPHY[id].from : '', x + 30, y + 38, 12, '#a8a0c8', 'left', 'normal');
      });
    } else if (H.recTab === 'charm') {
      const RH = 60, vis = Math.floor((BOTTOM - Y) / RH);
      const s0 = listScroll('reccharm', chs.length, vis, X, Y, W, vis * RH - 6);
      chs.slice(s0, s0 + vis).forEach((cid, k) => {
        const c = D.CHARMS[cid], have = (p.charms || []).includes(cid), hold = have ? C.holder(p, cid) : null, y = Y + k * RH;
        ctx.fillStyle = have ? 'rgba(60,50,30,0.7)' : 'rgba(30,26,46,0.6)'; ctx.fillRect(X, y, W, RH - 8);
        txt((have ? '◆ ' + c.name : '◇ ???'), X + 14, y + 22, 16, have ? '#ffe6a0' : '#6a6488', 'left', have ? 'bold' : 'normal');
        txt(have ? c.text : '단서: ' + c.from, X + 34, y + 42, 13, have ? '#d8d0f0' : '#a8a0c8', 'left', 'normal');
        if (have) txt(hold ? S.HERO[hold].name + '에게 지니게 하고 있다' : '아무에게도 지니게 하지 않았다', X + W - 14, y + 22, 13, hold ? '#a8ffb0' : '#a8a0c8', 'right', 'normal');
      });
    } else {
      const RH = 54, vis = Math.floor((BOTTOM - Y) / RH);
      if (!ms.length) txt('(의뢰를 해내면 여기에 남는다)', X + 20, Y + 30, 15, '#8a84a8', 'left', 'normal');
      const s0 = listScroll('recmoment', ms.length, vis, X, Y, W, vis * RH - 6);
      ms.slice(s0, s0 + vis).forEach((m, k) => {
        const r = D.req(m.req), y = Y + k * RH;
        let xx = X + 14;
        for (const id of m.who) { ctx.fillStyle = (S.HERO[id] || { color: '#bbb' }).color; ctx.fillRect(xx, y + 8, 12, 12); xx += 16; }
        txt((r ? r.title : '') + ': ' + m.who.map(w => (S.HERO[w] || {}).name || '').join(' · ') + (m.who.length > 1 ? '의 연계' : ''), xx + 6, y + 20, 15, '#e8e0f8', 'left', 'bold');
        txt(m.text + (m.cells ? '(' + m.cells + '칸의 길)' : '') + (m.kills ? '(' + m.kills + '마리)' : ''), X + 34, y + 40, 14, '#cfc8e8', 'left', 'normal');
      });
    }
    button('closerec', '닫기', 1040, 636, 140, 40, () => { H.panel = null; });
  }

  // ---------- ドーラの腕だめし帳 ----------
  // v0.4.1：ごほうびの段は送れる一覧（はじめは、受けとれる段か次の段が見える所）。印の一覧は章のタブで分け、章の中で送れる
  function drawLedger() {
    const a = app(); const { G, txt, panel, button, D, S, C, ctx, A } = a;
    const p = G.prof;
    ctx.fillStyle = 'rgba(4,3,12,0.6)'; ctx.fillRect(0, 0, 1280, 720);
    panel(70, 34, 1140, 652, 0.96, '#e8823a');
    txt('도라의 솜씨 시험 장부', 110, 80, 28, '#f4ecd8');
    txt('인장 ' + C.stampCount(p), 1170, 80, 24, '#ffd860', 'right');
    txt('의뢰마다 셋. 다른 방법으로 해내면 하나당 한 번만 인장이 찍힌다(다시 받아도 받는 은화는 적다)', 110, 108, 14, '#c8c0e0', 'left', 'normal');
    // ごほうびの段（左）
    txt('보상', 110, 146, 18, '#ffe08a');
    const rows = C.ledger(p);
    const RW = 50, rvis = 9, ry0 = 160;
    if (H.ledFocus) { const k = rows.findIndex(q => q.ready); scrollTo('ledrew', k >= 0 ? k : Math.max(0, rows.findIndex(q => !q.got)), rvis); }
    const rs = listScroll('ledrew', rows.length, rvis, 110, ry0, 520, rvis * RW - 6);
    rows.slice(rs, rs + rvis).forEach((row, k) => {
      const t = row.t, y = ry0 + k * RW;
      const parts = [];
      if (t.charm) parts.push('부적 「' + D.CHARMS[t.charm].name + '」');
      if (t.coins) parts.push('은화 ' + t.coins);
      if (t.trophy) parts.push('장식 선반 「' + D.TROPHY[t.trophy].name + '」');
      if (t.title) parts.push('칭호 「' + t.title + '」');
      ctx.fillStyle = row.got ? 'rgba(40,60,44,0.85)' : row.ready ? 'rgba(90,70,30,0.95)' : 'rgba(30,26,46,0.85)';
      ctx.fillRect(110, y, 520, 44);
      txt('인장 ' + t.n, 124, y + 28, 17, row.got ? '#a8ffb0' : row.ready ? '#ffe08a' : '#a8a0c8', 'left');
      txt(parts.join('+'), 196, y + 28, 15, row.got ? '#c8e8c8' : '#f4ecd8', 'left', 'normal');
      if (row.got) txt('받았다', 618, y + 28, 14, '#a8ffb0', 'right', 'normal');
      else if (row.ready) button('ledger_' + t.n, '받기', 520, y + 5, 104, 34, () => {
        const r = C.claim(p, t.n);
        if (r.ok) {
          A.sfx('rank');
          const g = r.got.map(x => x.k === 'charm' ? '부적 「' + D.CHARMS[x.id].name + '」' : x.k === 'coins' ? '은화 ' + x.n : x.k === 'trophy' ? '「' + D.TROPHY[x.id].name + '」' : '칭호 「' + x.text + '」').join(' · ');
          H.ledgerMsg = { text: '「' + g + '」. 가져가라' + (r.got.some(x => x.k === 'charm') ? '(부적은 「누구와 갈까?」에서 지니게 한다)' : ''), t: G.t };
          a.save();
        }
      }, { size: 15, pulse: true });
      else txt('앞으로 ' + row.left, 618, y + 28, 14, '#8a84a8', 'right', 'normal');
    });
    // 印の一覧（右）：章のタブ。解放された依頼のある章だけ
    txt('인장 목록', 680, 146, 18, '#ffe08a');
    const reqs = D.REQUESTS.filter(r => (D.STAMPS[r.id] || []).length);
    const open = (r) => C.reqState(p, r) !== 'locked';
    const chs = [...new Set(reqs.filter(open).map(r => r.chapter || 1))].sort((q, w) => q - w);
    if (!H.ledCh || !chs.includes(H.ledCh)) H.ledCh = chs[chs.length - 1] || 1;
    if (chs.length > 1) tabRow('ledtab', chs.map(n => {
      const ids = reqs.filter(r => (r.chapter || 1) === n).flatMap(r => D.STAMPS[r.id].map(q => q.id));
      return { id: n, label: chName(n) + ' ' + ids.filter(q => p.stamps[q]).length + '/' + ids.length };
    }), H.ledCh, 780, 124, (n) => { H.ledCh = n; H.scroll.ledst = 0; });
    const mine = reqs.filter(r => (r.chapter || 1) === H.ledCh);
    const SW = 52, svis = 8, sy0 = 172;
    const ss = listScroll('ledst', mine.length, svis, 680, sy0 - 6, 486, svis * SW - 4);
    mine.slice(ss, ss + svis).forEach((r, k) => {
      const yy = sy0 + 14 + k * SW, op = open(r);
      txt(op ? r.title : '？？？', 680, yy, 15, op ? '#e8e0f8' : '#6a6488', 'left');
      D.STAMPS[r.id].forEach((st, k2) => {
        const got = !!p.stamps[st.id];
        txt((got ? '◆ ' : '◇ ') + (op ? st.name : '？？？'), 696 + k2 * 160, yy + 21, 13, got ? '#ffd860' : '#a8a0c8', 'left', got ? 'bold' : 'normal');
      });
    });
    txt('조건은 의뢰 게시판 카드의 「솜씨 시험」에 나와 있다', 680, sy0 + svis * SW + 2, 13, '#a8a0c8', 'left', 'normal');
    H.ledFocus = false;
    if (H.ledgerMsg && G.t - H.ledgerMsg.t < 5) txt(H.ledgerMsg.text, 640, 662, 16, '#ffe9a0', 'center');
    button('closeledger', '닫기', 1050, 640, 140, 36, () => { H.panel = null; }, { size: 16 });
    void S;
  }

  // ---------- 話す ----------
  function portraitKind(who) {
    const { D } = app();
    if (who === 'narr') return null;
    if (who==='dan' || who==='m2') return 'dan';
    if (who==='bolo' || who==='m1') return 'miner';
    if (who==='tb') return 'tobi';
    const P = D.PEOPLE.find(p => p.id === who || p.hero === who);
    return P ? P.k : who;
  }
  function drawTalk() {
    const a = app(); const { G, txt, panel, wrap, SP, ctx } = a;
    const t = H.talk;
    const who = t.who;
    const x = 160, y = 470, w = 960, h = 190;
    panel(x, y, w, h, 0.95, a.colorOf(who));
    const kind = portraitKind(who);
    const fr = kind && SP.frame(kind);
    if (fr) {
      // 正式素材の身長差を保つ。槌・盾・杖の張り出しは共通の人物欄に収める。
      const scale = 4;
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(fr.c, x + 120 - fr.footX * scale, y + 152 - fr.footY * scale,
        fr.w * scale, fr.h * scale);
    }
    const tx = kind ? x + 224 : x + 40;
    if (who !== 'narr') txt(a.nameOf(who), tx, y + 44, 22, a.colorOf(who));
    const lines = wrap(t.lines[t.k], kind ? 33 : 36);
    const vis = Math.floor(Math.min(1, t.t * 3) * 999);
    let n = 0;
    lines.forEach((l, k) => { const s = l.slice(0, Math.max(0, vis - n)); n += l.length; txt(s, tx, y + 84 + k * 30, 20, '#f4ecd8', 'left', 'normal'); });
    txt((t.k + 1) + ' / ' + t.lines.length + '　클릭하여 다음 ▶', x + w - 20, y + h - 16, 14, '#a8a0c8', 'right', 'normal');
    void G;
  }

  // ---------- 帰還の場面 ----------
  function drawResult() {
    const a = app(); const { G, txt, panel, button, D, ctx, S } = a;
    const r = H.res;
    ctx.fillStyle = 'rgba(4,3,12,0.55)'; ctx.fillRect(0, 0, 1280, 720);
    panel(290, 70, 700, 580, 0.96, '#e8c860');
    txt(r.first ? '의뢰 달성!' : '의뢰 달성(' + ((G.prof.done[r.req.id] || {}).times || 2) + '번째)', 640, 126, 38, '#ffe08a', 'center');
    txt(r.req.title + '　―　' + r.req.client, 640, 160, 18, '#e8e0f8', 'center', 'normal');
    const c = H.count;
    let y = 206;
    const row = (label, val, col) => { txt(label, 360, y, 19, '#e8e0f8', 'left', 'normal'); txt(val, 920, y, 21, col || '#ffe6a0', 'right'); y += 36; };
    row('보상', '은화 ' + Math.round(r.coins * c));
    if (r.found) row('지도에서 찾은 은화', '은화 ' + Math.round(r.found * c));
    if (r.sackBonus) row('지킨 쌀가마의 사례', '은화 ' + Math.round(r.sackBonus * c));
    if (r.merit) row('공적', '+' + r.merit, '#e8c860');
    for (const it of r.items) row('손에 넣었다', D.ITEM[it] || it, '#bfe0ff');
    for (const cm of r.charms || []) row('부적(누구와 갈까?에서 지니게 한다)', (D.CHARMS[cm] || {}).name || cm, '#ffe6a0');   // 地図の宝箱のお守り（v0.4）
    if (r.trophy) row('길드 장식 선반에', D.TROPHY[r.trophy].name, '#ffd0a0');
    // 腕だめしの印（とれた印の名を一つずつ）
    (r.stamps || []).forEach((s, k) => {
      const show = c >= 0.6 + k * 0.12;
      if (show && !H['stampSfx' + k]) { H['stampSfx' + k] = true; app().A.sfx('ding'); }
      txt(k === 0 ? '솜씨 시험 인장' : '', 360, y, 19, '#e8e0f8', 'left', 'normal');
      if (show) txt('◆ ' + (s.kind === 'pair' ? s.name : a.D.STAMP_KIND[s.kind] + ': ' + s.name), 920, y, 19, '#ffd860', 'right');
      y += 32;
    });
    ctx.fillStyle = 'rgba(232,200,96,0.4)'; ctx.fillRect(360, y - 20, 560, 1);
    txt('현재 은화', 360, y + 12, 18, '#c8c0e0', 'left', 'normal'); txt(String(G.prof.coins - Math.round((r.coins + r.found + r.sackBonus) * (1 - c))), 920, y + 12, 24, '#ffe6a0', 'right');
    if (r.stamps && r.stamps.length) txt('인장은 전부 ' + r.stampTotal, 360, y + 40, 15, '#ffd860', 'left', 'normal');
    const party = (G.prof.done[r.req.id] || {}).party || [];
    txt('동행: 리코·' + party.map(id => S.HERO[id].name).join('·'), 640, 586, 16, '#a8a0c8', 'center', 'normal');
    if (c >= 1) button('resnext', '다음', 560, 598, 160, 42, nextStep, { pulse: true });
  }
  function drawRank() {
    const a = app(); const { txt, panel, button, ctx } = a;
    const r = H.res.rankUp;
    ctx.fillStyle = 'rgba(4,3,12,0.6)'; ctx.fillRect(0, 0, 1280, 720);
    const p = Math.min(1, H.rankT * 2);
    panel(340, 170, 600, 360, 0.96, '#e8c860');
    txt('랭크가 올랐다!', 640, 230, 34, '#ffe08a', 'center');
    ctx.globalAlpha = p;
    txt('★'.repeat(r.to.star), 640, 310, 54 + Math.round(Math.sin(H.rankT * 6) * 2), '#e8c860', 'center');
    ctx.globalAlpha = 1;
    txt('「' + r.from.name + '」 → 「' + r.to.name + '」', 640, 368, 22, '#f4ecd8', 'center', 'normal');
    txt('동료 모두의 체력 +1. 어려운 의뢰가 들어오게 된다', 640, 410, 17, '#a8ffb0', 'center', 'normal');
    txt('길드 깃발에 별이 하나 꿰매졌다', 640, 440, 16, '#c8c0e0', 'center', 'normal');
    if (H.rankT > 0.8) button('ranknext', '다음', 560, 470, 160, 44, nextStep, { pulse: true });
  }
  function drawJoin() {
    const a = app(); const { txt, panel, button, ctx, S, SP } = a;
    const id = H.joinWho;
    ctx.fillStyle = 'rgba(4,3,12,0.6)'; ctx.fillRect(0, 0, 1280, 720);
    panel(300, 120, 680, 470, 0.96, S.HERO[id].color);
    txt(S.HERO[id].name + ' 길드의 동료가 되었다!', 640, 176, 30, '#ffe08a', 'center');
    const fr = SP.frame(id);
    if (fr) {
      const scale=4, footX=640, footY=335;
      ctx.save();
      ctx.beginPath(); ctx.rect(426,190,428,160); ctx.clip();
      ctx.imageSmoothingEnabled=false;
      ctx.drawImage(fr.c,footX-fr.footX*scale,footY-fr.footY*scale,fr.w*scale,fr.h*scale);
      ctx.restore();
    }
    txt(S.HERO[id].role + '　「' + S.HERO[id].verbName + '」', 640, 372, 20, S.HERO[id].color, 'center');
    const L = (app().D.JOIN || {})[id] || [];
    L.forEach((l, k) => txt('·' + l, 380, 410 + k * 28, 17, '#e8e0f8', 'left', 'normal'));
    if (H.joinT > 0.8) button('joinnext', '다음', 560, 530, 160, 44, nextStep, { pulse: true });
  }
  function drawNews() {
    const a = app(); const { txt, panel, button, ctx, D } = a;
    const r = H.res;
    ctx.fillStyle = 'rgba(4,3,12,0.5)'; ctx.fillRect(0, 0, 1280, 720);
    panel(340, 190, 600, 320, 0.96, '#b88a5a');
    txt('길드 소식', 640, 240, 28, '#f4ecd8', 'center');
    let y = 290;
    if (r.newReqs.length) { txt('의뢰 게시판에 새 의뢰가 ' + r.newReqs.length + ' 건', 640, y, 22, '#ffe08a', 'center'); y += 34; for (const id of r.newReqs) { txt('·' + D.req(id).title + '(' + D.req(id).kind + ')', 640, y, 18, '#e8e0f8', 'center', 'normal'); y += 28; } }
    if (r.shopNew.length) { y += 6; txt('대장간의 새 물건: ' + r.shopNew.map(id => D.SHOP.find(s => s.id === id).name).join('·'), 640, y, 17, '#bfe0ff', 'center', 'normal'); y += 30; }
    // v0.4 の「次の依頼の予告（準備中）」の行は、v0.5 で m12 が本物の依頼になったので出さない（新しい依頼の行に出る）
    if (H.newsT > 0.5) button('newsnext', '알겠다', 560, 450, 160, 44, nextStep, { pulse: true });
  }
  function drawComparison() {
    const a = app(), { D, S, panel, txt, button } = a, r = H.res, c = r.evaluation;
    panel(180, 65, 920, 585, 0.98, '#c9a25c');
    txt(r.req.title + '　비교 결과', 224, 128, 31, '#ffe49c');
    txt(a.evaluationLabel(c) + '　출발 시 ★' + c.rank, 224, 181, 20, '#dbd6eb');
    const gear = D.SHOP.filter(s => c.up[s.id]).map(s => s.name);
    const members = ['riko', ...r.party];
    txt(members.map(id => S.HERO[id].name + '(' + (c.charms[id] ? D.CHARMS[c.charms[id]].name : '부적 없음') + ')').join('　'), 224, 235, 18, '#bfdfcd');
    txt('출발 시 구매 장비', 224, 292, 17, '#e4c98c');
    a.wrap(gear.join('·') || '끔', 45).forEach((line, i) => txt(line, 224, 324+i*25, 17, '#e9e4ed'));
    txt('전투　' + c.turns + ' 턴(각 전투의 마지막 턴 합계)', 224, 419, 22, '#fff0bf');
    txt('동료의 피해　' + c.damage + '　　전투 불능　' + c.downed + ' 명(연인원 ' + c.downs + ' 회)', 224, 465, 22, '#fff0bf');
    if (r.req.id === 'm12') txt('호위 대상의 피해　' + c.escort, 224, 509, 21, '#fff0bf');
    button('comparison_next', '귀환 기록으로', 475, 558, 330, 53, nextStep);
  }
  function drawMenu() {
    const a = app(); const { G, txt, panel, button, ctx, A } = a;
    ctx.fillStyle = 'rgba(4,3,12,0.6)'; ctx.fillRect(0, 0, 1280, 720);
    panel(440, 160, 400, a.evaluating ? 444 : 380);
    txt('메뉴', 640, 206, 26, '#f4ecd8', 'center');
    let y = 236;
    const b = (k, l, fn) => { button(k, l, 470, y, 340, 46, fn); y += 56; };
    b('hm_resume', '계속하기', () => { H.panel = null; });
    b('hm_fast', '연출: ' + (G.opt.fast ? '빠름' : '보통'), () => { G.opt.fast = !G.opt.fast; a.saveOpt(); });
    b('hm_vol', '음량: ' + Math.round(G.opt.vol * 10) + '　(누르면 바뀐다)', () => { G.opt.vol = G.opt.vol >= 1 ? 0.2 : Math.round((G.opt.vol + 0.2) * 10) / 10; A.setVol(G.opt.vol); A.sfx('select'); a.saveOpt(); });
    b('hm_help', '길드 이용 방법', () => talkTo('mimoza', null, ['의뢰 게시판에서 의뢰를 골라 「누구와 갈까?」에서 동행할 두 사람을 정하고 출발이에요', '의뢰를 달성하면 은화와 공적을 받아요. 공적이 쌓이면 랭크가 올라요', '은화는 대장장이 톰보 씨에게. 도구를 단련하면 다음 의뢰부터 바로 쓸 수 있어요', '한 번 해낸 의뢰도 누구와든 다시 받을 수 있어요. 의뢰 게시판의 「편성 기록」에 해낸 조가 남아요', '의뢰 게시판 카드의 ◇는 솜씨 시험. 다른 방법으로 해내면 인장이 찍혀요. 인장이 모이면 도라 씨의 장부로', '부적은 「누구와 갈까?」에서 한 사람에게 하나씩 지니게 할 수 있어요. 같은 물건은 둘도 없어요']));
    if (a.evaluating) b('hm_reset', '처음 상태로 되돌리기(조건 선택)', () => { a.save(); H.panel = null; a.openEvaluation(); });
    b('hm_title', '타이틀로(저장됨)', () => { a.save(); H.panel = null; a.endingDone(); });
  }

  // ---------- 章の結末（第一章 v0.1／第二章 v0.5。07 6章） ----------
  function endingPages(e) { const { D, G } = app(); return e.ch === 2 && D.epilogue2 ? D.epilogue2(G.prof) : D.EPILOGUE; }
  function endingNext() {
    const e = H.ending; if (!e || e.t < 0.6) return;
    const { A } = app();
    const pages = endingPages(e);
    if (!e.final && e.k < pages.length - 1) {
      e.k++; e.t = 0; A.sfx('click');
      // 第二章：峠を風が下りていく一枚と、ナギのうちわがふくらむ一枚（07 6章・m14 の9章）
      if (e.ch === 2 && e.k === 1) A.sfx('whoosh');
      if (e.ch === 2 && e.k === 2) { A.sfx('waft'); A.sfx('chime'); }
      return;
    }
    if (!e.final) { e.final = true; e.t = 0; A.sfx('rank'); return; }
  }
  function drawEnding() {
    const a = app(); const { G, txt, button, wrap, ctx, SP } = a;
    const e = H.ending;
    const pages = endingPages(e);
    if (!e.final) {
      // 第二章の三枚目：ナギのうちわが、ひとりでにふくらむ（絵を一枚）
      if (e.ch === 2 && e.k === 2 && SP) {
        const fr = SP.frame('nagi', 0, e.t % 1.2 < 0.6 ? 'idle' : 'act');
        ctx.fillStyle = 'rgba(4,3,12,0.35)'; ctx.fillRect(0, 0, 1280, 500);
        if (fr) { ctx.imageSmoothingEnabled = false; const sc = 7 + Math.min(1, e.t) * 0.6; ctx.drawImage(fr.c, 640 - fr.w * sc / 2, 150, fr.w * sc, fr.h * sc); }
        for (let k = 0; k < 18; k++) { const q = (e.t * 0.7 + k / 18) % 1; ctx.fillStyle = 'rgba(244,248,255,' + (0.6 * (1 - q)) + ')'; ctx.fillRect(300 + q * 680, 180 + ((k * 53) % 260) - q * 40, 14 + (k % 3) * 6, 2); }
      }
      ctx.fillStyle = 'rgba(4,3,12,0.62)'; ctx.fillRect(0, 500, 1280, 180);
      ctx.globalAlpha = Math.min(1, e.t * 2);
      const lines = wrap(pages[e.k], 34);
      lines.forEach((l, k) => txt(l, 640, 574 + k * 38 - (lines.length - 1) * 19, 26, '#f6eed8', 'center', 'normal'));
      ctx.globalAlpha = 1;
      txt('클릭하여 다음', 1240, 668, 15, '#9a94b8', 'right', 'normal');
      return;
    }
    ctx.fillStyle = 'rgba(4,3,12,0.7)'; ctx.fillRect(0, 0, 1280, 720);
    const p = Math.min(1, e.t * 1.5);
    ctx.globalAlpha = p;
    txt(e.ch === 2 ? '제2장　끝' : '제1장　끝', 640, 250, 52, '#ffe08a', 'center');
    txt('― 의뢰 수첩은 아직 이어진다 ―', 640, 310, 26, '#e8e0f8', 'center', 'normal');
    const t = G.prof;
    txt('지금까지의 시간 ' + Math.floor(t.time / 60) + '분　달성한 의뢰 ' + Object.keys(t.done).length + '　연계 ' + t.stats.combos + '회', 640, 370, 18, '#c8c0e0', 'center', 'normal');
    txt(e.ch === 2 ? '길드로 돌아가면 남은 의뢰를 받거나 제3장의 예고를 볼 수 있다' : '길드로 돌아가면 의뢰 게시판에 제2장 「북쪽 고개의 바람」 의뢰가 늘어선다. 다른 동료와 의뢰를 다시 받을 수도 있다', 640, 410, 16, '#a8a0c8', 'center', 'normal');
    ctx.globalAlpha = 1;
    if (e.t > 1) {
      button('end_guild', '길드로 돌아가기', 420, 460, 210, 54, () => { H.ending = null; H.panel = null; HUB.enter(null); }, { pulse: true, size: 19 });
      button('end_title', '타이틀로', 650, 460, 210, 54, () => { H.ending = null; H.panel = null; a.save(); a.endingDone(); }, { size: 19 });
    }
  }

  window.HUB21 = HUB;
})();
