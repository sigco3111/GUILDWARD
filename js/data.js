// GUILDWARD — 依頼の地図・ギルド・物語の文
// hmap: 高さ（0-9, a-z）。'.' は谷（足場なし）。tmap: 地面の種類
//   f 石 / g 草 / d 土 / p 板 / m 古い石畳 / x 立てない壁の上 / w 水 / r 流れの速い水 / i 氷 / k 暗い石 / s 砂
(function (root) {
  'use strict';
  const MAPS = {};
  const add = (m) => { MAPS[m.id] = m; };

  // ======================================================================
  // 依頼1　畑あらしの小鬼（退治・はじめての依頼）
  // ======================================================================
  add({
    id: 'm1', name: '밭을 망치는 도깨비', area: '카자미 언덕 밭',
    W: 13, H: 12,
    hmap: [
      '777777.777777',
      '444444.444444',
      '444444.444444',
      '444444.444444',
      '444444.444444',
      '444444.444444',
      '444444.444444',
      '444444.222222',
      '111111.222222',
      '111111.222222',
      '111111.222222',
      '111111.222222',
    ],
    tmap: [
      'xxxxxx.xxxxxx',
      'ggdggg.gggggg',
      'wwwwww.ggdggg',
      'gggdgg.gggggg',
      'gdgggg.ggggdg',
      'ggggdg.gdgggg',
      'gggggg.gggggg',
      'ggdggg.dddddd',
      'dddddd.dddddd',
      'dddddd.dddddd',
      'dddddd.dddddd',
      'dddddd.dddddd',
    ],
    objs: [
      { k: 'crate', x: 9, y: 8 },
      { k: 'anchor', x: 3, y: 3 },
      { k: 'chest', x: 2, y: 1, coins: 30, say: [['riko', '도깨비가 모아 둔 은화다! …한스 씨한테 절반 돌려줄까']] },
      { k: 'wagon', x: 12, y: 11 },
      { k: 'deco', sub: 'tree', x: 12, y: 1, h: 3 },
      { k: 'deco', sub: 'tree', x: 0, y: 5, h: 3 },
      { k: 'deco', sub: 'pumpkin', x: 7, y: 10, h: 1 },
      { k: 'deco', sub: 'pumpkin', x: 8, y: 11, h: 1 },
      { k: 'deco', sub: 'pumpkin', x: 2, y: 9, h: 1 },
      { k: 'deco', sub: 'pumpkin', x: 4, y: 10, h: 1 },
      { k: 'deco', sub: 'fence', x: 7, y: 7, h: 1 },
    ],
    start: [[10, 10, 3], [11, 9, 3], [9, 10, 3]],
    enemies: [
      { k: 'goblin', x: 2, y: 7, wake: 2 },
      { k: 'goblin', x: 4, y: 6, wake: 2 },
      { k: 'goblin', x: 1, y: 4, wake: 2 },
    ],
    objective: { k: 'kill' },
    goalText: (st, o) => o.done ? '도깨비를 쫓아냈다!' : '계단밭 위의 도깨비를 쓰러뜨린다(남은 수 ' + o.left + ')',
    enterSay: [
      ['riko', '여기가 한스 씨의 계단밭…. 도깨비는 위쪽에 있대'],
      ['gard', '먼저 저 나무 상자네. 높은 단 바로 아래로 밀면 발판이 되겠어'],
    ],
    trig: [
      { id: 'onB', r: [7, 1, 12, 6], say: [['riko', '골짜기 건너편에 쇠고리다! 내 갈고리 밧줄이면 닿아', { ifNotReach: [3, 3] }]] },   // v0.6（U-4）
      { id: 'pond', r: [0, 3, 5, 7], flag: 'won1', need: ['freeze'], say: [['sena', '안쪽 연못 건너편에 상자가…. 얼리면 건널 수 있어요']] },
    ],
    fightSay: { 1: [['riko', '있다, 도깨비다!'], ['gard', '벼랑 끝으로 몰아라. 내가 밀어 떨어뜨리마'], ['sena', '얼리면 밀었을 때 미끄러져서 멈추지 않아요']] },
    winSay: { 1: [['riko', '해냈다! 첫 의뢰 달성이야!']] },
    hints: [
      { done: [9, 5], need: 'push', o: 'o1', mark: [9, 7], text: '높은 단 바로 아래(빛나는 칸)로 나무 상자를 밀면 발판이 된다',
        wrong: '나무 상자는 Z로 되돌릴 수 있다. 높은 단 바로 아래, 빛나는 칸으로 밀면 발판이 된다',
        alt: { need: 'blast', mark: [9, 9], text: '나무 상자 앞(빛나는 칸)에서 폭파하면 높은 단 바로 아래로 날아가서 발판이 되거든요' } },   // 受けなおし（ガルドがいない編成）用（v0.2）
      { done: [3, 4], need: 'rope', mark: 'o2', text: '골짜기 건너편 쇠고리에 내 갈고리 밧줄을 걸면 건널 수 있어' },
      { done: [2, 1], need: 'freeze', mark: [2, 2], text: '(곁길)연못을 얼리면 안쪽 상자까지 걸어서 건널 수 있어요' },
    ],
    combatHint: [['gard', '도깨비를 벼랑에서 아래 밭으로 밀어 떨어뜨리면 한 방이다'], ['sena', '얼린 다음에 밀면 멈추지 않고 미끄러져 가요'], ['riko', '빨간 선은 「턴을 끝내면 적이 어떻게 움직이는가」야. 누가 몇 점 받는지도 나와']],
    bg: { top: '#1c2a4a', mid: '#2a3a5c', bot: '#14182c', ridge: '#1a2238', sky: true },
    music: 'field',
  });

  // ======================================================================
  // 依頼2　見張り塔の角笛（宝物回収）
  // ======================================================================
  add({
    id: 'm2', name: '망루의 뿔피리', area: '카자미 동쪽 망루',
    W: 14, H: 13,
    hmap: [
      '99999999999999',
      '33537775553333',
      '33537775653333',
      '53535555553333',
      '33335555553333',
      '33335555553333',
      '33333333333333',
      '33333333333333',
      '42222222222224',
      '42222222222224',
      '22222222222222',
      '22222222222222',
      '22222222222222',
    ],
    tmap: [
      'xxxxxxxxxxxxxx',
      'ggxgmmmmmmgggg',
      'ggxgmmmmmmgdgg',
      'xpxgmmmmmmgggg',
      'ggggmmmmmmggdg',
      'gdggmmmmmmgggg',
      'ggggggdgggggdg',
      'gggdgggggggggg',
      'xwwwwwwwwwwwwx',
      'xwwwwwwwwwwwwx',
      'gggdggggggggdg',
      'ggggggggdggggg',
      'gggggggggggggg',
    ],
    objs: [
      { k: 'crate', x: 8, y: 2 },
      { k: 'anchor', x: 6, y: 5 },
      { k: 'chest', x: 5, y: 1, item: 'horn', say: [['riko', '있다, 망보기 뿔피리!'], ['gard', '…무겁군. 옛날엔 이걸로 온 마을에 알렸지']] },
      { k: 'door', id: 'dr', x: 1, y: 3 },
      { k: 'target', x: 4, y: 4, on: 'open:dr', label: '과녁을 맞혔다. 낡은 창고의 문이 열렸다' },
      { k: 'chest', x: 0, y: 1, coins: 40, say: [['sena', '망보던 사람들의 비상금일까요…']] },
      { k: 'wagon', x: 12, y: 12 },
      { k: 'torch', x: 4, y: 1, fz: 3 },
      { k: 'torch', x: 9, y: 1, fz: 3 },
      { k: 'deco', sub: 'tree', x: 13, y: 6, h: 3 },
      { k: 'deco', sub: 'tree', x: 0, y: 11, h: 3 },
      { k: 'deco', sub: 'rock', x: 12, y: 3, h: 1 },
      // v0.3.3：東の庭の鉄の輪。南の岸から届くのは長い鉤縄（この依頼の報酬）だけ。初回は届かない（06 3.3）
      { k: 'anchor', id: 'anFar', x: 12, y: 4 },
    ],
    start: [[11, 11, 3], [12, 10, 3], [10, 11, 3]],
    enemies: [
      { k: 'archer', x: 7, y: 4, wake: 6 },
      { k: 'archer', x: 5, y: 3, wake: 6 },
      { k: 'goblin', x: 2, y: 6, wake: 5 },
      { k: 'goblin', x: 11, y: 5, wake: 5 },
      { k: 'goblin', x: 9, y: 7, wake: 5 },
    ],
    objective: { k: 'item', item: 'horn' },
    goalText: (st, o) => o.done ? '뿔피리를 손에 넣었다!' : '탑 꼭대기의 뿔피리를 손에 넣는다',
    enterSay: [
      ['riko', '저게 망루구나…. 꼭대기에 뿔피리가 있대'],
      ['sena', '앞쪽은 해자네요. 얼리면 건널 수 있어요'],
    ],
    trig: [
      { id: 'tower', r: [0, 6, 13, 7], flag: 'won1', say: [['riko', '탑 중간에 쇠고리다! 밧줄로 올라갈 수 있어', { ifNotReach: [6, 5] }]] },   // v0.6（U-4）：中段へ、もう行けるなら出さない
      { id: 'mid', r: [4, 3, 9, 5], say: [['gard', '꼭대기까지 앞으로 2단인가…. 저 받침대 위의 나무 상자를 떨어뜨리면 발판이 되겠군', { ifNotReach: [5, 1] }]] },   // v0.6（U-4）：てっぺんへ、もう行けるなら
    ],
    fightSay: { 1: [['riko', '탑 위에 해골 궁수다!'], ['gard', '높은 데서 쏘면 아프다. 먼저 앞쪽 도깨비부터다']] },
    winSay: { 1: [['sena', '…휴. 높은 곳을 빼앗기면 이렇게나 애를 먹는군요']] },
    hints: [
      { done: [6, 7], need: 'freeze', mark: [6, 9], text: '해자 물을 얼리면 얼음 위를 걸어서 건널 수 있어요',
        // 受けなおし（凍らせる仲間がいない編成）用（v0.3.3）：長い鉤縄なら、南の岸から東の庭の鉄の輪へ届く
        alt: { need: 'rope', show: (st) => !!st.up.rope2, mark: 'anFar', text: '해자 건너 동쪽 정원에 쇠고리. 긴 갈고리 밧줄이면 이쪽 둑에서 닿아' } },
      { done: [6, 4], need: 'rope', mark: 'o2', text: '탑 중간의 쇠고리에 갈고리 밧줄을 걸자' },
      { done: [5, 2], need: 'push', o: 'o1', mark: [7, 2], text: '받침대 위의 나무 상자를 꼭대기 단 바로 아래(빛나는 칸)로 떨어뜨리면 발판이 된다',
        wrong: '나무 상자는 Z로 되돌릴 수 있다. 꼭대기 바로 아래의 빛나는 칸으로 떨어뜨리자',
        alt: { need: 'blast', mark: [9, 2], text: '받침대 위 나무 상자 안쪽(빛나는 칸)에서 폭파하면 꼭대기 단 바로 아래로 떨어뜨릴 수 있거든요' } },   // 受けなおし（ガルドがいない編成）用（v0.2）
      { done: [0, 1], need: 'shoot', mark: 'o4', text: '(곁길)탑 벽의 과녁을 쏘면 왼쪽 낡은 창고가 열릴지도' },
    ],
    combatHint: [['riko', '중간 단의 궁수는 밧줄로 올라가서 가까이에서 쏘면 돼'], ['gard', '해자 옆의 적은 밀면 물에 빠진다']],
    bg: { top: '#28305a', mid: '#3a4470', bot: '#141a30', ridge: '#1e2644', sky: true },
    music: 'field',
  });

  // ======================================================================
  // 依頼3　石切り場の落盤（救助・トビと出会う）
  // ======================================================================
  add({
    id: 'm3', name: '채석장 낙반 사고', area: '카자미 북쪽 채석장',
    W: 15, H: 14,
    hmap: [
      '999999999999999',
      '6666.5556666666',
      '6666.5556666666',
      '6666.3336666666',
      '3333333333222222'.slice(0, 15),
      '333333333322222',
      '633333333322222',
      '336333333322222',
      '336333333322222',
      '661111111111111',
      '111111111111111',
      '111111111111111',
      '111111111111111',
      '111111111111111',
    ],
    tmap: [
      'xxxxxxxxxxxxxxx',
      'kkkk.fffxxxxxxx',
      'kkkk.fffxxxxxxx',
      'kkkk.fffxxxxxxx',
      'fwwwffffffddddd',
      'ffffffdfffddddd',
      'xfffffffffddddd',
      'ffxfffdfffddddd',
      'ffxfffffffddddd',
      'xxsssssssssssss',
      'sssssssdssssdss',
      'ssdsssssssssss'.padEnd(15, 's'),
      'sssssssssdsssss',
      'sssssssssssssss',
    ],
    objs: [
      { k: 'crate', x: 6, y: 4 },
      { k: 'anchor', x: 3, y: 2 },
      { k: 'fall', x: 2, y: 3, bx: 2, by: 4, label: '폭포가 얼어서 바위 턱으로 올라갈 수 있는 얼음 단이 되었다' },
      { k: 'crack', x: 1, y: 6, h: 2, on: 'flag:freedMiners', label: '바위가 부서졌다! 광부들의 길이 열렸다' },
      { k: 'chest', x: 7, y: 1, coins: 40, say: [['riko', '채석하던 사람의 잊은 물건일까?']] },
      { k: 'wagon', x: 13, y: 12 },
      { k: 'deco', sub: 'rock', x: 9, y: 11, h: 1 },
      { k: 'deco', sub: 'rock', x: 4, y: 12, h: 1 },
      { k: 'deco', sub: 'cart', x: 11, y: 9, h: 1 },
      { k: 'torch', x: 6, y: 1, fz: 2 },
      { k: 'torch', x: 9, y: 4, fz: 2 },
    ],
    npcs: [
      { id: 'tb', k: 'tobi', guest: 'tobi', x: 2, y: 2, face: 0,
        foundSay: [['self', '어이! 여기예요! …사, 살았다아'], ['self', '발을 삐어서요. 그래도 폭탄은 던질 수 있슴다!']],
        safeSay: [['self', '모두, 고맙슴다…!']], onFound: 'wake:2',
        // 下りる道ができても、鉱夫たちが出られるまでは待つ（v0.3.3。一度だけ）
        waitSay: [['self', '내려가는 길은 있네요. …근데 바위 안쪽 두 사람이 먼저예요. 저 금 간 바위, 제가 부수게 해 주세요']] },
      { id: 'm1', k: 'miner', x: 0, y: 7, found: true, face: 0, name: '광부 볼로', safeSay: [['self', '나왔다…! 은혜는 잊지 않겠소']] },
      { id: 'm2', k: 'miner', x: 1, y: 8, found: true, face: 3, name: '광부 단', safeSay: [['self', '짐마차다! 살았다!']] },
    ],
    start: [[12, 11, 3], [11, 12, 3], [13, 10, 3]],
    enemies: [
      { k: 'bat', x: 6, y: 6, wake: 4 },
      { k: 'bat', x: 8, y: 5, wake: 4 },
      { k: 'bat', x: 4, y: 7, wake: 4 },
      { k: 'golem', x: 3, y: 5, wake: 0, grp: 2 },
    ],
    objective: { k: 'rescue', to: [[12, 12], [13, 11], [12, 13], [12, 11], [14, 12], [14, 11], [13, 13], [11, 12], [11, 11]] },
    goalText: (st, o) => o.done ? '세 사람 모두 구해 냈다!' : '남겨진 사람을 짐마차까지 데려다준다(' + o.n + ' / 3명)',
    enterSay: [
      ['riko', '심하네…바위가 무너져 있어. 누구 없나요!'],
      ['narr', '「어이…」 바위 턱 위와 무너진 바위 안쪽에서 소리가 난다'],
    ],
    trig: [
      // v0.6（U-4）：岩棚のトビを、もう見つけていたら二行とも出さない。ガルドの行は、岩棚の鉄の輪の升 (3,2) へ、もう行けるときも出さない
      { id: 'mid', r: [3, 4, 9, 8], say: [['sena', '바위 턱 위에 한 명…. 그리고 왼쪽 바위 안쪽에도', { ifNotFound: 'tb' }], ['gard', '바위 턱에는 저 받침대에서라면 밧줄이 닿겠어. 받침대는 나무 상자로 올라가면 되고', { ifNotFound: 'tb', ifNotReach: [3, 2] }]] },
    ],
    fightSay: {
      1: [['riko', '박쥐다! 낙반 때문에 소란스러워'], ['sena', '얼리면 떨어져요']],
      2: [['narr', '쿵. 바위 그림자가 일어섰다'], ['tb', '이, 이, 바위 인형임다! 무거워서 못 미는 상대라도 폭파면 날아감다!']],
    },
    winSay: {
      1: [['gard', '…좋아. 바위 턱의 사람부터 찾자']],
      2: [['tb', '헤헤…제 폭파, 도움이 됐슴까?'], ['riko', '됐어 됐어! 대단해!']],
    },
    hints: [
      { done: [6, 2], need: 'push', o: 'o1', mark: [6, 3], text: '나무 상자를 받침대 바로 아래(빛나는 칸)로 밀면 받침대에 올라갈 수 있다', wrong: '나무 상자는 Z로 되돌릴 수 있다. 받침대 바로 아래(빛나는 칸)로 밀면 받침대에 올라갈 수 있다',
        // 別の手は、いる仲間の順に（v0.3）。v0.3.3 からは、トビが鉱夫の助かるまで待つので、滝を先に凍らせても進める
        alt: [{ need: 'waft', text: '받침대 위로는 내가 리코를 옮길 수 있데이. 받침대 바로 아래에서 부채질한다', mark: [5, 3] }, { need: 'freeze', text: '바위 턱의 폭포를 얼려도 올라갈 수 있는 얼음 단이 돼요', mark: 'o3' }] },
      { found: 'tb', need: 'rope', mark: 'o2', text: '받침대에서 바위 턱의 쇠고리로 갈고리 밧줄을 걸자' },
      { flag: 'freedMiners', need: 'blast', mark: 'o4', text: '저 금 간 바위라면 제 폭파로 부술 수 있슴다!(토비를 골라서 바위를 민다)' },
      { safe: 'tb', need: 'freeze', mark: 'o3', text: '토비 씨는 밧줄을 못 건너요. 폭포를 얼리면 얼음 단으로 내려올 수 있어요',
        // 凍らせる仲間がいない編成（v0.3.3。06 3.4）：木箱を岩棚の西の端の下へ運べば、トビの下りる段になる
        alt: { need: 'rope', mark: [0, 4], text: '나무 상자를 바위 턱 서쪽 끝 아래로 옮기면 토비가 내려올 단이 돼',
          also: [{ need: 'blast', text: '나무 상자가 바위 턱 아래 옆까지 오면 그 너머에서 폭파하면 됨다. 나무 상자가 바위 턱 아래로 움직임다' }] } },
    ],
    combatHint: [['tb', '바위 인형 옆에서 폭파하면 연못으로 날려 버릴 수 있슴다'], ['sena', '바위 인형도 얼리면 밀 때 미끄러져요'], ['riko', '박쥐는 화살로도, 얼려서 떨어뜨려도']],
    bg: { top: '#2a2438', mid: '#3a3048', bot: '#141018', ridge: '#221c2c' },
    music: 'cave',
  });

  // ======================================================================
  // 依頼4　風見の遺跡（調査：四つの装置のうち三つを動かす）
  // ======================================================================
  add({
    id: 'm4', name: '바람개비 유적', area: '북쪽 언덕의 오래된 유적',
    W: 15, H: 15,
    hmap: [
      '999999999999999',
      '777733333337777',
      '777733333337777',
      '777777377777777',
      '777733333335555',
      '333333333335555',
      '333333333335555',
      '333333333335555',
      '333333333335555',
      '333333333334333',
      '333333333333333',
      '333332222233333',
      '333332222233333',
      '333332222233333',
      '333332222233333',
    ],
    tmap: [
      'xxxxxxxxxxxxxxx',
      'xxxxmmmmmmmxxxx',
      'xxxxmmmmmmmxxxx',
      'xxxxxxmxxxxxxxx',
      'xxxxmmmmmmmmmmm',
      'mwwwmmmmmmmmmmm',
      'mwwwmmkmmkmmmmm',
      'mwwwmmmmmmmmmmm',
      'mwwwmmkmmkmmmmm',
      'mwwwmmmmmmmmmmm',
      'mmmmmmmmmmmmmmm',
      'gggggggggggggggg'.slice(0, 15),
      'gmmggggggggggmg',
      'ggggggggggggggg',
      'ggggggggggggggg',
    ],
    objs: [
      { k: 'door', id: 'gate', x: 6, y: 3, h: 4, lamps: ['r1', 'r2', 'r3', 'r4'] },
      { k: 'chest', x: 7, y: 1, item: 'tablet', say: [['sena', '바람개비 석판…! 진짜 있었네요'], ['riko', '글자가 빽빽해. 세나, 읽을 수 있어?', { ifHero: 'sena' }], ['sena', '…조금만요. 「큰 거북이 깨어날 때, 골짜기에 바람이 멎는다」']] },
      { k: 'chest', x: 9, y: 2, coins: 50, say: [['riko', '옛날 돈이다! 대장장이 톰보 씨한테 보여 주자']] },
      { k: 'target', x: 13, y: 1, on: 'rune:r1', label: '과녁을 맞혔다. 문의 첫 번째 등불이 켜졌다' },
      { k: 'crystal', x: 0, y: 7, on: 'rune:r2', label: '수정이 얼어붙어서 문의 등불이 하나 켜졌다' },
      { k: 'block', x: 11, y: 7 },
      { k: 'plate', x: 10, y: 7, on: 'rune:r3', label: '돌 블록이 무게 바닥에 올라가서 문의 등불이 하나 켜졌다' },
      { k: 'crack', x: 2, y: 12, h: 2, rubble: false, on: 'rune:r4', label: '봉인석을 부쉈다. 문의 등불이 하나 켜졌다' },
      { k: 'wagon', x: 7, y: 14 },
      { k: 'statue', x: 6, y: 6, h: 2 },
      { k: 'statue', x: 9, y: 6, h: 2 },
      { k: 'torch', x: 4, y: 4, fz: 2 },
      { k: 'torch', x: 10, y: 4, fz: 2 },
      { k: 'deco', sub: 'rock', x: 13, y: 12, h: 1 },
      { k: 'deco', sub: 'tree', x: 0, y: 13, h: 3 },
      { k: 'deco', sub: 'tree', x: 14, y: 14, h: 3 },
      { k: 'block', x: 11, y: 5 },
      // v0.3.3：封印石につながる古い鎖のレバー。引き鉤で引くと、封印石が砕けて灯がともる（第一章では、まだ動かせない）
      { k: 'lever', id: 'lvSeal', x: 1, y: 12, breaks: [2, 12], label: '사슬을 당겼다. 봉인석이 부서져서 문의 등불이 하나 켜졌다' },
    ],
    start: [[7, 13, 3], [6, 12, 3], [8, 12, 3]],
    enemies: [
      { k: 'golem', x: 5, y: 7, wake: 5 },
      { k: 'golem', x: 9, y: 8, wake: 5 },
      { k: 'archer', x: 12, y: 5, wake: 6 },
      { k: 'archer', x: 3, y: 4, wake: 6, z: 7 },
    ],
    objective: { k: 'runes', need: 3, flags: ['r1', 'r2', 'r3', 'r4'], on: 'open:gate', item: 'tablet' },
    // v0.6（U-11）：門がひらいたら、石板の宝箱へ一度カメラを寄せる。壁にかくれる視点なら、一度だけ字幕
    goalLook: { item: 'tablet', hidden: '석판은 벽 안쪽. Q·E로 시점을 돌리면 보기 쉽다' },
    goalText: (st, o) => o.done ? '바람개비 석판을 손에 넣었다!' : st.flags.runesDone ? '문이 열렸다. 안쪽 석판을 손에 넣는다' : '네 개의 장치 중 세 개를 움직여 문을 연다(' + o.n + ' / 3)',
    enterSay: [
      ['sena', '여기가 바람개비 유적…. 안쪽 문에, 등불이 꺼진 돌이 네 개'],
      ['riko', '과녁, 수정, 무게 바닥, 금 간 돌…. 전부 장치인 걸까'],
    ],
    trig: [
      { id: 'yard', r: [4, 4, 10, 10], flag: 'won1', say: [['sena', '문의 등불은 네 개. 세 개를 켜면 열릴 거예요', { ifNotOpen: 'gate' }]] },   // v0.6（U-4）
    ],
    fightSay: { 1: [['riko', '바위 인형이 움직였다!'], ['gard', '무거운 상대다. 지형을 써라']] },
    winSay: { 1: [['riko', '자, 장치를 움직이자! 세 개면 되는 거지']] },
    hints: [
      { flag: 'r1', need: 'shoot', mark: 'o3', text: '오른쪽 안쪽 높은 벽에 과녁이 있어. 내가 쏘면 등불이 켜질지도' },
      { flag: 'r3', need: 'push', o: 'o5', mark: 'o5', text: '오른쪽 단 위의 돌 블록을 아래 무게 바닥으로 밀어 떨어뜨리자(단 안쪽에서 민다)', wrong: '블록이 어긋나면 단 위의 다른 블록이라도 돼. 무게 바닥(빛나는 칸) 옆 단의 가장자리로 붙여서 안쪽에서 밀어 떨어뜨리자' },
      { flag: 'r3', need: 'blast', o: 'o5', mark: [12, 7], text: '돌 블록 안쪽에서 폭파하면 아래 무게 바닥으로 날려 떨어뜨릴 수 있슴다', wrong: '블록이 어긋나면 다른 블록으로. 바닥 옆 단의 가장자리로 붙여서 안쪽에서 폭파임다' },
      { flag: 'r2', need: 'freeze', mark: 'o4', text: '왼쪽 연못 섬에 서리 수정. 제가 얼리면 등불이 켜질 거예요' },
      { flag: 'r4', need: 'blast', mark: 'o7', text: '앞쪽 왼쪽의 금 간 봉인석. 제 폭파로 부술 수 있슴다' },
      { flag: 'r4', need: 'pull', mark: 'lvSeal', text: '봉인석 옆의 오래된 사슬 레버. 당김 갈고리로 당기면 봉인이 풀릴지도' },   // v0.3.3（第二章のあとの受けなおし）
      { flag: 'runesDone', mark: [6, 3], text: '세 개 켜지면 문이 열릴 거야. 움직일 수 있는 장치를 찾자' },
      { item: 'tablet', mark: 'o1', text: '문이 열렸다! 안쪽 석판을 가지러 가자' },
    ],
    combatHint: [['gard', '바위 인형은 평평한 곳에서는 못 민다. 단 가장자리나 연못 옆이라면 밀어 떨어뜨릴 수 있다'], ['tb', '바위 인형도 폭풍이면 날아감다. 연못 옆으로!'], ['sena', '바위 인형은 연못에 떨어뜨리면 가라앉아요']],
    bg: { top: '#24304a', mid: '#34405e', bot: '#121626', ridge: '#1c2438', sky: true },
    music: 'ruins',
  });

  // ======================================================================
  // 依頼5　川辺の村の米倉（防衛）
  // ======================================================================
  add({
    id: 'm5', name: '강변 마을의 쌀 창고', area: '카자미강 마을',
    W: 15, H: 15,
    hmap: [
      '444444444444444',
      '444444444444444',
      '444444444444444',
      '333333333333333',
      '333333333333333',
      '222232222222222',
      '222232222222222',
      '553333333333555',
      '553333333333555',
      '553333333333555',
      '553333333333555',
      '333333333333433',   // (12,11) は高さ4：南の岸から右の丘へ上がる段（v0.2）
      '333333333333333',
      '333333333333333',
      '333333333333333',
    ],
    tmap: [
      'ggdgggggggdgggg',
      'ggggggdgggggggg',
      'gdggggggggggdgg',
      'ggggdggggggggdg',
      'gggggggggdggggg',
      'rrrrprrrrrrfrrr',
      'rrrrprrrrrrfrrr',
      'ffggpgggggggfff',
      'ffggggdgggggfff',
      'ffgggggggggdfff',
      'ffgdggggggggfff',
      'ggggggggdgggggg',
      'gggggggggggdggg',
      'ggdgggggggggggg',
      'ggggggggggggggg',
    ],
    objs: [
      { k: 'deco', sub: 'granary', x: 7, y: 12, h: 3 },
      { k: 'boulder', x: 4, y: 8 },     // 橋の列の手前（v0.2。北へ押すと橋をぬけて北の岸 (4,3) で止まる）
      { k: 'boulder', x: 11, y: 8 },    // 飛び石の列の手前（v0.2。北へ押すと飛び石 (11,5) の上で止まり、渡り口をふさぐ）
      { k: 'deco', sub: 'house', x: 2, y: 13, h: 3 },
      { k: 'deco', sub: 'house', x: 12, y: 13, h: 3 },
      { k: 'deco', sub: 'tree', x: 0, y: 0, h: 3 },
      { k: 'deco', sub: 'tree', x: 14, y: 1, h: 3 },
      { k: 'deco', sub: 'tree', x: 6, y: 0, h: 3 },
      { k: 'deco', sub: 'fence', x: 5, y: 12, h: 1 },
      { k: 'deco', sub: 'fence', x: 9, y: 12, h: 1 },
      { k: 'wagon', x: 14, y: 14 },
      // 左の崖の上は、だれも上がれないまま。木と岩だけの景色（v0.2）
      { k: 'deco', sub: 'tree', x: 0, y: 8, h: 3 },
      { k: 'deco', sub: 'rock', x: 1, y: 7, h: 1 },
      { k: 'deco', sub: 'rock', x: 0, y: 10, h: 1 },
    ],
    start: [[7, 9, 3], [6, 9, 3], [8, 9, 3]],
    enemies: [
      { k: 'raider', x: 3, y: 1, wake: 99 },
      { k: 'raider', x: 5, y: 2, wake: 99 },
      { k: 'raider', x: 11, y: 1, wake: 99 },
      { k: 'raider', x: 13, y: 2, wake: 99 },
    ],
    waves: [
      { turn: 3, text: '제2파!', units: [{ k: 'raider', x: 2, y: 0 }, { k: 'raider', x: 12, y: 0 }, { k: 'raider', x: 6, y: 1 }, { k: 'archer', x: 8, y: 2 }], say: [['riko', '또 왔다! 강 건너에서!']] },
      { turn: 5, text: '마지막 파!', units: [{ k: 'raider', x: 4, y: 0 }, { k: 'raider', x: 10, y: 0 }, { k: 'raider', x: 7, y: 1 }, { k: 'raider', x: 13, y: 1 }, { k: 'goblin', x: 1, y: 2 }], say: [['gard', '이게 마지막이다. 버텨라!']] },
    ],
    raid: { cells: [[6, 12], [8, 12], [7, 11], [7, 13]], sacks: 3 },
    objective: { k: 'defend' },
    startFight: 1,
    goalText: (st, o) => { if (o.done) return '쌀 창고를 지켜 냈다!'; const w = st.waves.filter(q => !q.done).length; return '쌀 창고의 쌀가마를 지킨다(남은 수 ' + o.sacks + ' 가마)' + (w ? '　다음 파까지 ' + Math.max(0, (st.waves.filter(q => !q.done)[0].turn - st.turn)) + ' 턴' : '　마지막 파'); },
    enterSay: [
      ['riko', '강 건너에서 도둑 도깨비가 온다…!'],
      ['narr', '도둑 도깨비는 쌀 창고로 일직선이다. 방해하는 자만 쳐라'],
    ],
    fightSay: { 1: [['gard|tobi', { gard: '다리 앞과 징검돌 앞에 큰 바위다. 다리에 늘어서면 굴리자', tobi: '다리 앞과 징검돌 앞에 큰 바위임다. 다리에 늘어서면 굴리면 됨다!' }], ['riko', '빨간 선 끝이 도깨비의 목적지야. 늘어서기를 기다리자']] },
    winSay: { 1: [['riko', '지켜 냈다아!'], ['narr', '마을 사람들이 쌀 창고 뒤에서 나왔다']] },
    hints: [],
    combatHint: [['riko', '다리 앞의 큰 바위를 북쪽으로 굴리면 다리 위의 줄을 쓸어버려'], ['gard', '징검돌 앞의 큰 바위는 북쪽으로 밀면 징검돌 위에서 멈춘다. 오른쪽이 막히니 조심해라'], ['riko', '오른쪽 언덕은 남쪽에서 올라갈 수 있다. 위에서 쏘는 화살은 세다'],
      ['gard', '다리 위의 도깨비는 밀면 강에 떨어진다. 내가 다리에 서면 막을 수 있다'], ['tb', '다리 위에서 폭파하면 한꺼번에 강으로 날려 버릴 수 있슴다'], ['sena', '다리 위에서 얼리면 뒤의 도깨비도 지나가지 못해요']],
    capAt: { '11,5': '큰 바위가 징검돌을 막았다. 도둑은 다리로 돌아간다' },
    rollSay: [['riko', '해냈다! 한꺼번에!']],
    bg: { top: '#2a3c5c', mid: '#3e5478', bot: '#16202e', ridge: '#1e2c44', sky: true, sunset: true },
    music: 'battle2',
  });

  // ======================================================================
  // 依頼6　岩喰い大亀（強敵討伐・第一章のしめくくり）
  // ======================================================================
  add({
    id: 'm6', name: '바위 먹는 큰 거북', area: '바람개비 골짜기의 원형 무대',
    W: 15, H: 15,
    hmap: [
      '999999999999999',
      '666666666666666',
      '666666666666666',
      '666666666666666',
      '444444454444444',
      '444444444444444',
      '444444444444444',
      '444444444444444',
      '322222222222223',
      '222222222222222',
      '222200000002222',
      '222200000002222',
      '222200000002222',
      '222222212222222',
      '222222222222222',
    ],
    tmap: [
      'xxxxxxxxxxxxxxx',
      'kkkkkkkkkkkkkkk',
      'kkgkkkkkkkkkgkk',
      'kkkkkkkkkkkkkkk',
      'gggggggfggggggg',
      'gggdggiiiggdggg',
      'ggggggiiigggggg',
      'gdggggggggggdgg',
      'fmmmmmmmmmmmmmf',
      'mmmmmmmmmmmmmmm',
      'mmmmsssssssmmmm',
      'mmmmsssssssmmmm',
      'mmmmsssssssmmmm',
      'mmmmmmmfmmmmmmm',
      'mmmmmmmmmmmmmmm',
    ],
    objs: [
      { k: 'boulder', x: 1, y: 6 },     // 中段の西の端（v0.2）。列 y=6 を東へ転がる
      { k: 'boulder', x: 13, y: 6 },    // 中段の東の端（v0.2）。列 y=6 を西へ転がる
      { k: 'pillar', x: 2, y: 9 },      // 下の段（v0.2）。大岩の列をふさがない。東へ倒すと (3,9)〜(5,9)
      { k: 'pillar', x: 12, y: 9 },     // 下の段（v0.2）。西へ倒すと (11,9)〜(9,9)
      { k: 'wagon', x: 13, y: 14 },
      { k: 'torch', x: 1, y: 1, fz: 2 },
      { k: 'torch', x: 13, y: 1, fz: 2 },
      { k: 'torch', x: 3, y: 9, fz: 2 },
      { k: 'torch', x: 11, y: 9, fz: 2 },
    ],
    start: [[7, 7, 3], [5, 7, 3], [9, 7, 3]],
    enemies: [
      { k: 'turtle', x: 7, y: 2, boss: true, wake: 99 },
      { k: 'goblin', x: 2, y: 5, wake: 99 },
      { k: 'goblin', x: 12, y: 5, wake: 99 },
    ],
    waves: [
      { turn: 4, text: '부하들이 왔다!', units: [{ k: 'bat', x: 2, y: 2, z: 8 }, { k: 'bat', x: 12, y: 2, z: 8 }, { k: 'goblin', x: 7, y: 1 }] },
    ],
    objective: { k: 'boss' },
    startFight: 1,
    goalText: (st, o) => o.done ? '바위 먹는 큰 거북을 쓰러뜨렸다!' : '바위 먹는 큰 거북을 쓰러뜨린다(체력 ' + o.hp + ')　뒤집으면 다음 턴이 끝날 때까지 배가 드러난다',
    enterSay: [
      ['narr', '골짜기 한가운데 원형 무대에서 바위 같은 등껍질이 꾸물꾸물 움직였다'],
      ['sena', '석판대로예요…. 등껍질은 화살도 폭풍도 튕겨 내요. 하지만 뒤집으면'],
    ],
    fightSay: { 1: [['riko', '빨간 선…저 녀석, 내 옆으로 올 생각이야. 여기 서 있으면 저 큰 바위의 길목이야!']] },
    winSay: { 1: [['riko', '해냈다…! 큰 거북, 쓰러뜨렸어!'], ['gard', '…훌륭하다. 세 사람 모두']] },
    hints: [],
    combatHint: [['gard', '큰 거북은 노린 상대 옆에서 멈춘다. 큰 바위의 길목에 서서 유인해라'], ['riko', '뒤집으면 다음 턴이 끝날 때까지 배가 드러나. 그때 다 같이!'], ['sena', '얼리면 밀 때 미끄러져서 단에서 떨어져요'], ['tb', '가장자리 앞에서 폭파하면 떨어짐다'], ['gard', '아래 단의 돌기둥은 강철 건틀릿이 있으면 쓰러뜨릴 수 있다']],
    flipSay: [['gard|tobi|sena', { gard: '지금이다, 몰아쳐라!', tobi: '지금임다! 몰아치면 됨다!', sena: '지금이에요, 몰아쳐요!' }]],
    bg: { top: '#3a2a4a', mid: '#4a3858', bot: '#18121e', ridge: '#2a1e34', sky: true, sunset: true },
    music: 'boss',
  });

  // ======================================================================
  // 第二章「北の峠の風」（v0.3）。地図の座標は design/data/maps_draft.js のとおり
  // 依頼7　峠の茶屋の荷（荷の回収・第二章の入口）
  // ======================================================================
  add({
    id: 'm7', name: '고갯길 찻집의 짐', area: '북쪽 고개·기슭 찻집길',
    // 氷棚は背景の造形。射程・落下先には元の地図の高さを使う。
    iceShelves: { icC: { cliff: [11, 5], lift: 4 } },
    W: 14, H: 13,
    hmap: [
      '99999666699999',
      '4444444446.444',
      '6444444444.444',
      '6444444444.444',
      '4444444444.444',
      '4444444424.999',
      '22222222222222',
      '22222222222442',
      '22222222222222',
      '22222222222222',
      '11111111111111',
      '22222222222222',
      '22222222222222',
    ],
    tmap: [
      'xxxxxkkkkxxxxx',
      'ffffffffff.ggd',
      'kfffffffff.dgg',
      'kffffffffp.pgg',
      'ffffffffff.ggg',
      'ffffffffff.xxx',
      'nnnnnnddnnnnnn',
      'nnnnnnddnnnffn',
      'nnnnnnddnnnnnn',
      'nnnnnnddnnnnnn',
      'wwwwwwwwwwwwww',
      'nnnnnnddnnnnnn',
      'nnndnnddnnnnnn',
    ],
    objs: [
      { id: 'icA', k: 'icicle', x: 6, y: 10, say: [['riko', '떨어졌다! 얼음 징검돌이야. 이거면 건널 수 있겠어']] },   // 小川の上。落ちると氷の飛び石
      { id: 'icB', k: 'icicle', x: 2, y: 6 },                        // 崖の下。落ちると氷のかたまり（足場）
      { id: 'icC', k: 'icicle', x: 11, y: 7 },                       // 岩の上の射手の頭上
      { id: 'c1', k: 'crate', x: 9, y: 11 },
      { id: 'c2', k: 'crate', x: 4, y: 8 },
      { id: 'c3', k: 'crate', x: 9, y: 1 },                          // 石の柱（高さ6）の上
      { id: 'ck', k: 'crack', x: 8, y: 5, h: 2, label: '금 간 바위를 부쉈다. 잔해가 벼랑 틈의 발판이 된다' },
      { id: 'an', k: 'anchor', x: 0, y: 3 },
      { id: 'chHook', k: 'chest', x: 0, y: 2, item: 'hook', up: 'hook', say: [['riko', '이거, 츠루 씨가 말한 산일용 갈고리다!'], ['narr', '당김 갈고리: 일직선으로 늘어선 가벼운 물건이나 적을 손앞으로 끌어당긴다. 레버도 당길 수 있다']] },
      { id: 'chCoin', k: 'chest', x: 6, y: 0, coins: 60 },
      { id: 'lv', k: 'lever', x: 11, y: 2, on: 'lower:br', label: '레버를 당겼다. 도개교가 내려온다', say: [['narr', '도개교가 삐걱대며 내려왔다']] },
      { id: 'br', k: 'bridge', cells: [[10, 3]], z: 4, down: false, hinge: [11, 3] },
      { id: 'chKettle', k: 'chest', x: 12, y: 1, item: 'kettle', say: [['riko', '있다, 찻주전자! …생각보다 무겁네'], ['gard', '내놔라. 이런 건 내 일이다']] },
      { k: 'wagon', x: 12, y: 12 },
      { k: 'deco', sub: 'snowtree', x: 0, y: 12, h: 3 }, { k: 'deco', sub: 'snowtree', x: 13, y: 9, h: 3 }, { k: 'deco', sub: 'rock', x: 1, y: 8, h: 1 },
    ],
    start: [[6, 12, 3], [7, 11, 3], [5, 12, 3]],
    enemies: [
      { k: 'snowgob', x: 4, y: 7, wake: 3 }, { k: 'snowgob', x: 8, y: 7, wake: 3 }, { k: 'snowgob', x: 2, y: 8, wake: 3 },
      { k: 'archer', x: 11, y: 7, wake: 5 },
      { k: 'snowgob', x: 12, y: 3, wake: 3, grp: 2 }, { k: 'snowgob', x: 13, y: 2, wake: 3, grp: 2 }, { k: 'archer', x: 13, y: 4, wake: 3, grp: 2 },
    ],
    objective: { k: 'item', item: 'kettle' },
    goalText: (st, o) => o.done ? '찻주전자를 되찾았다!' : '눈 도깨비 야영지에서 찻주전자를 되찾는다',
    enterSay: [
      ['riko', '으으 추워…! 여기가 북쪽 고개 입구구나'],
      ['narr', '시냇물 위에 굵은 고드름이 매달려 있다'],
      ['riko', '저 고드름…쏘면 떨어지려나?'],
    ],
    trig: [
      { id: 'lever', r: [6, 1, 9, 4], up: 'hook', notDown: 'br', say: [['riko', '골짜기 건너편에 레버. …당김 갈고리면 닿겠지?']] },
    ],
    fightSay: {
      1: [['riko', '눈 도깨비다! 눈 위인데 발이 빨라…!'], ['gard', '흙이 보이는 길을 걸어라. 눈 속에서는 이쪽이 느려진다'], ['sena', '저 궁수의 머리 위에도 고드름이 있어요', { ifObj: 'icC' }]],
      2: [['riko', '야영지 도깨비가 눈치챘다! 다리를 건너온다', { ifDown: 'br' }], ['riko', '야영지 도깨비한테 들켰다! …다리가 올라가 있으니까 저쪽에서는 못 건너오겠네', { ifUp: 'br' }],
        ['gard', '다리 위는 좁다. 떨어뜨리기엔 좋은 자리다', { ifDown: 'br' }], ['tobi', '다리 위에서 폭파임다!', { ifDown: 'br' }], ['sena', '다리 위에서 얼리면 뒤쪽은 지나가지 못해요', { ifDown: 'br' }]],
    },
    winSay: { 1: [['riko', '벼랑은 2단…. 아, 벼랑 아래에도 고드름', { ifObj: 'icB', ifNotReach: [2, 4] }]] },
    hints: [
      { done: [6, 9], need: 'shoot', mark: [6, 10], text: '시냇물 위의 고드름, 내가 쏘면 떨어질지도', also: [{ need: 'freeze', text: '시냇물은 얼리면 건널 수 있어요', mark: [6, 10] }] },
      { done: [2, 4], need: 'shoot', o: 'icB', mark: [2, 6], text: '벼랑 아래에도 고드름. 떨어지면 발판이 될 것 같아', wrong: '벼랑 아래의 얼음덩이에 올라서면 위쪽 단으로 올라갈 수 있어(움직여 버렸으면 Z로 되돌려)',
        also: [{ need: 'push', text: '나무 상자를 벼랑 아래로 밀면 발판이 된다', mark: [4, 6] }, { need: 'blast', text: '벼랑 틈의 금 간 바위, 부술 수 있슴다', mark: 'ck' }] },
      { item: 'hook', need: 'rope', mark: 'an', text: '서쪽 높은 선반에 쇠고리. 위에 뭔가 있어' },
      { done: [11, 3], need: 'pull', mark: [8, 2], text: '골짜기 건너편 레버를 당김 갈고리로 당기자. 똑바로 늘어서는 자리에서' },
      { item: 'kettle', need: 'shoot', mark: 'chKettle', text: '다리를 건너서 찻주전자를 가지러 가자' },
      { done: [6, 0], need: 'pull', o: 'c3', mark: 'c3', text: '(곁길)기둥 위의 나무 상자, 당김 갈고리로 당기면 떨어지려나', wrong: '(곁길)나무 상자를 북쪽 선반 아래까지 당기면 발판이 돼. 잘 안 되면 Z로 되돌려' },
    ],
    combatHint: [['riko', '고드름은 적 머리 위에 떨어뜨리면 잘 통해'], ['gard', '눈 속은 발이 무겁다. 흙길이나 얼어붙은 곳을 걸어라'], ['riko', '다리 위의 적은 떨어뜨리면 골짜기네']],
    bg: { top: '#3a4a6c', mid: '#5c6c8e', bot: '#1a2232', ridge: '#2c3a54', sky: true, snow: true },
    music: 'snow',
  });

  // ======================================================================
  // 依頼8　風守りの里（装置・ナギと出会う。ナギは同行のゲスト＝4人目）
  // ======================================================================
  const rikoWest = (st) => st.units.some(u => u.id === 'riko' && !u.ko && u.x <= 1 && u.y >= 5 && u.y <= 9);
  const ropeWest = (st) => st.links.some(L => L.k === 'rope' && [L.a, L.b].some(c => c[0] <= 1 && c[1] >= 5 && c[1] <= 9));
  add({
    id: 'm8', name: '바람지기 마을', area: '북쪽 고개·바람지기 마을', guest: 'nagi',
    W: 15, H: 13,
    hmap: [
      '99.......333.99',
      '99..55553333.33',
      '99..55553333.33',
      '99..55553353.33',
      '99.333343333.99',
      '33.333333333333',
      '33.333333333333',
      '33.333333333333',
      '33.333333333333',
      '33.333333333333',
      '993333333333333',
      '333333333333333',
      '333333333333333',
    ],
    tmap: [
      'xx.......nnn.xx',
      'xx..gggdnnnn.ff',
      'xx..gdggndnp.pf',
      'xx..ggggnnfn.ff',
      'xx.nnnndnnnn.xx',
      'nn.nnndddnnnnnn',
      'nn.nndddddnnnnn',
      'nd.ndddddddnnnn',
      'nn.nndddddnnnnn',
      'nn.nnndddnnnnnn',
      'xxnnnndddnnnnnn',
      'nnnnnndddnnnnnn',
      'nnnnnndddnnnnnn',
    ],
    objs: [
      { id: 'chA', k: 'chime', x: 0, y: 7, on: 'rune:c1' },          // 西の岸（谷の向こう）
      { id: 'chB', k: 'chime', x: 14, y: 2, on: 'rune:c2' },         // 東の台（はね橋の先）
      { id: 'chC', k: 'chime', x: 4, y: 1, on: 'rune:c3' },          // 北西の丘（雪狼のねぐら）
      { id: 'an', k: 'anchor', x: 3, y: 5 },                         // 東の岸の鉄の輪（西の岸から縄をかけて戻る）
      { id: 'chCoin', k: 'chest', x: 0, y: 5, coins: 50 },
      { id: 'pl', k: 'plate', x: 10, y: 3, on: 'lower:br2', label: '나무 상자가 둥실 바위 위의 무게 바닥으로. 도개교가 내려왔다' },   // 2段上の岩の上
      { id: 'br2', k: 'bridge', cells: [[12, 2]], z: 3, down: false, hinge: [13, 2] },
      { id: 'c1', k: 'crate', x: 10, y: 5 },
      { id: 'c2', k: 'crate', x: 8, y: 8 },
      { k: 'wagon', x: 13, y: 12 },
      { k: 'deco', sub: 'house', x: 3, y: 11, h: 3 }, { k: 'deco', sub: 'house', x: 11, y: 10, h: 3 }, { id: 'mill', k: 'deco', sub: 'windmill', x: 9, y: 7, h: 3 },
    ],
    start: [[7, 11, 3], [6, 11, 3], [8, 11, 3], [7, 12, 3]],   // 4つめは、ナギがはじめから同行するとき（出会ったあとの受けなおし）の升
    // 初めての依頼では、ナギは里の道に立っていて、そばへ行くと出会う（v0.3.2）。band：ここ（y≦10）へ踏みだすと、その升で止まって出会う
    meet: {
      x: 7, y: 9, face: 1, band: [0, 0, 14, 10],
      banner: { text: '나기가 함께 와 준다(동행 게스트)', sub: '새 힘 「부채질」: 옆의 가벼운 물건·적·동료를 2칸 앞으로 옮긴다(카드의 「4」)' },
      say: [
        ['nagi', '당신들이 촌장이 부른 길드 사람이가?'],
        ['nagi', '내는 나기. 바람소리돌쯤은 내 혼자서도 울릴 수 있데이. …따라오는 건 맘대로 하이소'],
        ['riko', '잘 부탁해, 나기! 나는 리코'],
      ],
      after: [['narr', '풍차는 멈춘 그대로. 돌은 세 개. 서쪽 강가, 동쪽 받침대, 북서쪽 언덕']],   // 加わった知らせのあとの語り
    },
    enemies: [
      { k: 'wolf', x: 5, y: 2, wake: 3 }, { k: 'wolf', x: 6, y: 1, wake: 3 }, { k: 'wolf', x: 6, y: 3, wake: 3 },
      { k: 'snowgob', x: 9, y: 1, wake: 3, grp: 2 }, { k: 'snowgob', x: 11, y: 1, wake: 3, grp: 2 },
    ],
    objective: { k: 'runes', need: 3, flags: ['c1', 'c2', 'c3'], doneLabel: '마을에 바람이 돌아왔다!',
      doneSay: [['narr', '세 번째 돌이 울렸다. 마을 풍차가 덜컹 하고 돌기 시작한다'], ['nagi', '돌았다…! ……그래도 고개 위의 바람은 아직 멈춘 그대로다']] },
    runeName: '바람소리돌',
    runeSay: { 1: [['narr', '바람소리돌이 휘잉 하고 울렸다. 마을 풍차의 날개가 조금 움직인다({n}/3)']], 2: [['narr', '바람소리돌이 휘잉 하고 울렸다. 마을 풍차의 날개가 조금 움직인다({n}/3)']] },
    goalText: (st, o) => o.done ? '세 개의 바람소리돌이 울렸다!' : st.units.some(u => u.meet) ? '길 끝의 아이에게 말을 건다(바람소리돌 ' + o.n + ' / 3)' : '바람소리돌을 세 개 모두 울린다(' + o.n + ' / 3)　나기가 동행 중',
    // 入口：初めては、道の先にナギが立っている（出会いの会話は meet.say）。出会ったあとの受けなおしは、はじめから一緒（v0.3.2）
    enterSay: [
      ['narr', '바람지기 마을. 멈춘 풍차로 이어지는 길에 커다란 부채를 안은 아이가 서 있다', { ifMeet: true }],
      ['riko', '저 아이가 히바 할머니의 손녀 나기일까? 말을 걸어 보자', { ifMeet: true }],
      ['nagi', '또 와 줬네예. …따라오는 건 맘대로 하이소', { ifMeet: false }],
      ['narr', '풍차는 멈춘 그대로. 돌은 세 개. 서쪽 강가, 동쪽 받침대, 북서쪽 언덕', { ifMeet: false }],
    ],
    trig: [
      { id: 'westv', r: [3, 5, 5, 9], flagNot: 'c1', say: [['nagi', '돌은 저 강가다. …내 부채는 사람도 물건도 2칸 앞으로 옮길 수 있데이. 근데 내 자신은 못 옮긴다'], ['riko', '그럼 나를 옮겨 줘! 저쪽에서 뭔가 생각할게!']] },
      { id: 'west', r: [0, 5, 1, 9], who: 'riko', say: [['riko', '와, 날았다…! 둥실해서 안 무섭네'], ['riko', '여기엔 고리가 없네…. 아, 저쪽 강가에 쇠고리! 밧줄을 걸고 돌아오면 길이 돼']] },
      { id: 'rope', link: [0, 5, 1, 9], say: [['nagi', '……빚은 갚는다']] },
      { id: 'rock', r: [9, 4, 11, 7], flagNot: 'c2', say: [['nagi', '바위 위에 무게 바닥. 저기에 뭘 올리면 다리가 내려오는 기라'], ['gard', '2단 위인가. 밀어도 안 올라간다'], ['nagi', '올리는 건 내 일이데이']] },
    ],
    fightSay: {
      1: [['nagi', '눈늑대다! 저것들, 단 같은 건 신경도 안 쓰고 올라온다'], ['riko', '빨간 선이 단을 넘고 있어…!'], ['nagi', '올라오면 내가 골짜기로 날려 주께']],
      2: [['riko', '눈 도깨비! 다리 입구에 두 마리']],
    },
    waftSay: [['nagi', '우떻노!'], ['tobi', '으아, 역시 날아가기 싫슴다']],
    hints: [
      { show: (st) => st.units.some(u => u.meet), mark: [7, 9], text: '저 아이가 히바 할머니의 손녀 나기일까? 옆으로 가서 말을 걸어 보자' },
      { flag: 'c1', need: 'waft', show: (st) => !rikoWest(st) && !ropeWest(st), mark: [3, 7], text: '서쪽 강가는 걸어서는 못 간다. 누구를 옮기면 뭔가 될지도 모른다' },
      { flag: 'c1', need: 'rope', show: (st) => rikoWest(st) && !ropeWest(st), mark: 'an', text: '동쪽 강가의 쇠고리에 이쪽에서 갈고리 밧줄을 걸게' },
      { flag: 'c1', need: 'waft', show: (st) => ropeWest(st), mark: 'chA', text: '밧줄을 건너가서 돌 옆으로 간다' },
      // 大うちわを持っていると、3升では床を越える。2升に切りかえる（v0.3.3。05 2.1）
      { flag: 'c2', need: 'waft', show: (st) => !!st.up.fan && !(st.objs.find(o => o.id === 'br2') || {}).down, o: 'c1', mark: 'c1', text: '나무 상자를 바위 위의 무게 바닥으로. 큰 부채는 너무 멀리 날아가니까 카드 위 버튼으로 2칸으로 해서 남쪽에서 부채질하이소', wrong: '나무 상자를 바위 2칸 앞으로 되돌려(Z로 되돌릴 수 있다). 2칸으로 해 놓고 부채질하는 기다' },
      { flag: 'c2', need: 'waft', show: (st) => !(st.objs.find(o => o.id === 'br2') || {}).down, o: 'c1', mark: 'c1', text: '나무 상자를 바위 위의 무게 바닥으로. 내가 남쪽에서 부채질하께', wrong: '나무 상자를 바위 2칸 앞으로 되돌려(Z로 되돌릴 수 있다)' },
      { flag: 'c2', need: 'waft', mark: 'chB', text: '도개교를 건너서 돌 옆에서 부채질하는 기다' },
      { flag: 'c3', need: 'waft', show: (st) => !st.flags.won1, mark: [7, 4], text: '언덕에는 동쪽 비탈로 올라가는 기라' },
      { flag: 'c3', need: 'waft', mark: 'chC', text: '언덕에는 동쪽 비탈로 올라가는 기라' },
    ],
    combatHint: [['nagi', '늑대는 가볍다. 2칸 앞이 골짜기라면 내가 떨어뜨릴 수 있데이'], ['gard', '늑대는 단을 올라온다. 등을 골짜기 쪽으로 하고 서지 마라'], ['sena', '얼린 다음에 떨어뜨리면 깨지기 쉬워져요'], ['riko', '떼로 있으면 무는 힘이 올라가는 것 같아. 흩어 놓자']],
    bg: { top: '#3a4a6c', mid: '#6a7898', bot: '#1c2434', ridge: '#2e3c56', sky: true, snow: true },
    music: 'village',
  });

  // ======================================================================
  // 依頼9　氷の湖の漁師小屋（救助・v0.4。湖のすき間に物を沈めて道をつくる）
  // すき間：①(3,8) ②(3,6)＝流れの速い水 ③(7,8) ④(10,6) ⑤(10,4)＝流れの速い水（REVIEW_v0.3 の D7）
  // ======================================================================
  const m9Gap = (st, x, y) => { const t = st.t[y * st.W + x]; return t === 'w' || t === 'r'; };
  const m9Fast = (st, x, y) => st.t[y * st.W + x] === 'r';
  // 物が足りなくなったか（残ったすき間 ＞ 動かせる木箱・雪玉＋凍らせられる水）
  const m9Short = (st) => {
    const gaps = [[3, 8], [3, 6], [7, 8], [10, 6], [10, 4]].filter(([x, y]) => m9Gap(st, x, y));
    if (!gaps.length) return false;
    const sena = st.units.some(u => u.team === 'h' && u.k === 'sena' && !u.ko);
    const freezable = sena ? gaps.filter(([x, y]) => !m9Fast(st, x, y)).length : 0;
    const need = gaps.length - freezable;
    const have = st.objs.filter(o => !o.gone && (o.k === 'crate' || o.k === 'snowball')).length;
    return need > have;
  };
  const m9Mover = [{ need: 'push', text: '나무 상자를 섬으로 향하는 얼음 줄로 민다' }, { need: 'waft', text: '나무 상자를 얼음 위로 부채질한다. 미끄러져 갈 기다' }, { need: 'blast', text: '나무 상자 남쪽에서 폭파임다' }];
  add({
    id: 'm9', name: '얼음 호수의 어부 오두막', area: '북쪽 고개·거울 호수',
    W: 15, H: 13,
    hmap: [
      '999999999999999',
      '111111111111199',
      '111111111122133',
      '111111111122133',
      '112211111111133',
      '112211111111133',
      '111111122111133',
      '111111111111133',
      '111111111111133',
      '111111111111133',
      '222222222222222',
      '222222222222222',
      '222222222222222',
    ],
    tmap: [
      'xxxxxxxxxxxxxxx',
      'wwwwwwwwwwwwwxx',
      'wwwwwwwwwwggwff',
      'wwwwwwwwwwggwff',
      'wwggwwwwwwriiff',
      'wwggwwwwwwiwwff',
      'wwwrwwwggiwiiff',
      'wwwiwwwiwwwwwff',
      'wwwwwwwwwwwwwff',
      'wwwiwwwiwwwwwff',
      'nnndnnndnnnnnnn',
      'nnnnnnnnnnnnnnn',
      'nnnnnnnnnnnnnnn',
    ],
    objs: [
      { id: 'c1', k: 'crate', x: 3, y: 11 },
      { id: 'c2', k: 'crate', x: 5, y: 11 },
      { id: 'c3', k: 'crate', x: 7, y: 11 },
      { id: 'c4', k: 'crate', x: 1, y: 11 },                          // 予備（岸の西の端）
      { id: 'sb1', k: 'snowball', x: 13, y: 4 },
      { id: 'sb2', k: 'snowball', x: 13, y: 6 },
      { id: 'chCoin', k: 'chest', x: 2, y: 4, coins: 60 },
      { id: 'chCharm', k: 'chest', x: 10, y: 2, item: 'scarf', say: [['riko', '따뜻해 보이는 목도리다. …눈 속에서도 발이 가벼워질 것 같아'], ['narr', '부적 「모피 목도리」: 지닌 사람은 깊은 눈 속에서도 걸음 수가 늘지 않는다(「누구와 갈까?」에서 지니게 한다)']] },
      { k: 'wagon', x: 12, y: 12 },
      { k: 'deco', sub: 'house', x: 2, y: 5, h: 2 }, { k: 'deco', sub: 'snowtree', x: 0, y: 12, h: 3 },
    ],
    npcs: [
      { id: 'fa', k: 'fisher', name: '어부 고헤이', x: 3, y: 4, face: 1,
        foundSay: [['self', '……살았다. 아들놈이 저쪽 섬에']], safeSay: [['self', '얼음이 길이 되어 있네…']] },
      { id: 'fb', k: 'mitsu', name: '어부의 아이 미츠', x: 11, y: 2, face: 1,
        foundSay: [['self', '아, 길드 사람? 아빠는?']], safeSay: [['self', '아빠!']] },
    ],
    start: [[9, 12, 3], [10, 12, 3], [9, 11, 3]],
    enemies: [
      { k: 'wisp', x: 5, y: 7, wake: 3 }, { k: 'wisp', x: 11, y: 8, wake: 3 }, { k: 'wisp', x: 6, y: 3, wake: 3 },
      { k: 'slime', x: 10, y: 3, wake: 2, grp: 2 }, { k: 'slime', x: 11, y: 3, wake: 2, grp: 2 },
    ],
    objective: { k: 'rescue', to: [[11, 12], [11, 11], [12, 11], [10, 11], [11, 10], [12, 10], [13, 11]] },
    goalText: (st, o) => o.done ? '두 사람 모두 강가로 돌아왔다!' : '작은 섬의 두 사람을 짐마차까지 데려다준다(' + o.n + ' / 2명)',
    enterSay: [
      ['riko', '호수가 깨진 거울 같아…. 고헤이 씨이!'],
      ['narr', '서쪽 작은 섬과 북동쪽 작은 섬. 오두막 뒤에서 누군가 손을 흔들고 있다'],
    ],
    trig: [
      { id: 'shore', r: [0, 10, 8, 12], say: [['gard', '얼음, 물, 얼음, 물…. 나무 상자를 밀면 얼음 위를 미끄러져서 다음 물에서 가라앉는다', { ifNotReach: [3, 5] }], ['riko', '얼음 위에서는 물건이 미끄러지잖아. …나무 상자, 쓸 수 있지 않을까', { ifNoHero: 'gard' }]] },   // v0.6（U-4）：漁師小屋の島へ、もう行けるなら出さない
      { id: 'bank', r: [13, 2, 14, 9], say: [['riko', '눈덩이다. 여기서 굴리면 저 얼음 줄을…', { ifNotReach: [3, 5] }]] },
    ],
    sinkSay: [['riko', '빠졌다! 징검돌이다']],
    iceRunSay: [['riko', '세나의 얼음 위를 쭈욱 미끄러져 갔어…!']],
    stoneSay: [['riko', '징검돌 위에서 멈췄다. 여기서 한 번 더네']],
    // 流れの速い水を、はじめて指したとき（画面の main.js。一度だけ）
    fastSay: [['sena', '여기는 물살이 있어서 얼지 않아요. …물건을 가라앉히는 수밖에 없겠어요'], ['riko', '여기만 물이 움직이고 있어. 얼음 틈에서 물살이 나오고 있는 거야', { ifNoHero: 'sena' }]],
    fightSay: {
      1: [['riko', '물속에 뭔가 있다!'], ['sena', '물의 정령이에요. 물속에서만 움직여요. …있는 칸째로 얼리면'], ['riko', '화살은 통해. 물가에서 떨어지면 쫓아오지 못해', { ifNoHero: 'sena' }]],
      2: [['fb', '으악, 왔다! 저기 물컹한 거, 계속 오두막 앞에 있었다고!'], ['sena', '점액체는 얼리면 얼음덩이가 돼요']],
    },
    winSay: { 2: [['fb', '대단해! …아, 아빠는?']] },
    hints: [
      { show: m9Short, text: '나무 상자가 모자라…. Z로 되돌리거나, 메뉴의 「처음부터 다시」네', mark: null },
      // ①（島Aへの最初の水）。その編成の手で
      { safe: 'fa', show: (st) => m9Gap(st, 3, 8), need: 'push', mark: 'c1', text: '나무 상자를 섬으로 향하는 얼음 줄로 민다',
        alt: [{ need: 'waft', mark: 'c1', text: '나무 상자를 얼음 위로 부채질한다. 미끄러져 갈 기다' }, { need: 'blast', mark: [3, 12], text: '나무 상자 남쪽에서 폭파임다' }, { need: 'freeze', mark: [3, 8], text: '물 칸을 얼려요' }],
        also: [{ need: 'freeze', text: '앞쪽 물이라면 제가 얼릴게요' }] },
      // ②（島のすぐ手前。流れがあって凍らない）
      { safe: 'fa', show: (st) => m9Fast(st, 3, 6), mark: [3, 6], text: '섬까지 물이 앞으로 하나',
        also: [{ need: 'freeze', text: '거기는 얼지 않아요. 나무 상자를 얼음 위로' }].concat(m9Mover) },
      // ③（小島へ）
      { safe: 'fb', show: (st) => m9Gap(st, 7, 8), need: 'push', mark: 'c3', text: '나무 상자를 작은 섬으로 향하는 얼음 줄로 민다',
        alt: [{ need: 'waft', mark: 'c3', text: '나무 상자를 얼음 위로 부채질한다. 작은 섬으로 향하는 줄이데이' }, { need: 'blast', mark: [7, 12], text: '나무 상자 남쪽에서 폭파임다. 작은 섬으로 향하는 줄임다' }, { need: 'freeze', mark: [7, 8], text: '작은 섬 앞의 물을 얼려요' }],
        also: [{ need: 'freeze', text: '작은 섬 앞의 물이라면 얼릴 수 있어요' }] },
      // ④⑤（島Bへ。東の土手の雪玉）
      { safe: 'fb', show: (st) => m9Gap(st, 10, 6), mark: 'sb2', text: '동쪽 둑의 눈덩이가 저 얼음 줄을 굴러갈 것 같아',
        also: [{ need: 'freeze', text: '작은 섬 동쪽의 물은 얼릴 수 있어요' }] },
      { safe: 'fb', show: (st) => m9Fast(st, 10, 4), mark: 'sb1', text: '동쪽 둑의 눈덩이가 저 얼음 줄을 굴러갈 것 같아',
        also: [{ need: 'freeze', text: '섬 앞은 물살이 있어서 얼지 않아요. 둑 위의 눈덩이를' }] },
    ],
    // v0.5：リコの一行を、実際の届く範囲に合わせて直した（岸の奥まで3升で届く。東の土手は水より2段高いので、高所の矢で傷3＝一矢。VERIFICATION_v0.4 の6章）
    combatHint: [['sena', '물의 정령은 있는 칸을 얼리면 가둘 수 있어요'], ['riko', '물의 정령은 물에서 나오지 못하지만 물가에서 3칸까지는 닿아. 동쪽 높은 둑에서 쏘면 한 방에 쓰러뜨릴 수 있어'], ['tobi', '전투 중에 나무 상자를 날려 버리면 길이 줄어듬다. 조심하셔야 됨다']],
    bg: { top: '#33445f', mid: '#5c6f90', bot: '#1a2232', ridge: '#2c3a54', sky: true, snow: true },
    music: 'snow',
  });

  // ======================================================================
  // 依頼10　雪の坂の迎え撃ち（退治・三つの波。坂の上から雪玉と大岩を転がす。v0.4）
  // 坂の上の三段（y=5〜7）は、幅1の谷すじが五本（x=2,5,7,9,12）。どの谷すじの真上にも、転がす物がある
  // ======================================================================
  add({
    id: 'm10', name: '눈 비탈 요격전', area: '북쪽 고개·관문 비탈', W: 15, H: 15, startFight: 1,
    rev: 2,
    hmap: [
      '999999999999999',
      '966666666666669',
      '966666666666669',
      '966666666666669',
      '966666666666669',
      '995995959599599',
      '995995959599599',
      '994994949499499',
      '944444444444449',
      '933393333393339',
      '933393333393339',
      '922222222222229',
      '922222222222229',
      '922222222222229',
      '922222222222229',
    ],
    tmap: [
      'xxxxxxxxxxxxxxx',
      'xfffffffffffffx',
      'xffdfffffffdffx',
      'xfffffffffffffx',
      'xfffffffffffffx',
      'xxnxxnxnxnxxnxx',
      'xxnxxnxnxnxxnxx',
      'xxnxxnxnxnxxnxx',
      'xnnnnnnnnnnnnnx',
      'xnnnxnnnnnxnnnx',
      'xnnnxnnnnnxnnnx',
      'xnnnnnndnnnnnnx',
      'xnnnnnndddnnnnx'.slice(0, 15),
      'xnnnnnndnnnnnnx',
      'xnnnnnnnnnnnnnx',
    ],
    objs: [
      { id: 'sbL', k: 'snowball', x: 2, y: 3 },
      { id: 'sbC', k: 'snowball', x: 7, y: 3 },
      { id: 'sbR', k: 'snowball', x: 12, y: 3 },
      { id: 'bdL', k: 'boulder', x: 5, y: 3 },
      { id: 'bdR', k: 'boulder', x: 9, y: 3 },
      { id: 'c1', k: 'crate', x: 4, y: 2 },
      { id: 'c2', k: 'crate', x: 10, y: 2 },
      { k: 'deco', sub: 'house', x: 7, y: 1, h: 3 },
    ],
    start: [[7, 2, 1], [6, 2, 1], [8, 2, 1]],
    enemies: [
      { k: 'snowgob', x: 2, y: 13, wake: 99 }, { k: 'snowgob', x: 6, y: 13, wake: 99 }, { k: 'snowgob', x: 8, y: 12, wake: 99 }, { k: 'snowgob', x: 12, y: 13, wake: 99 },
    ],
    waves: [
      { turn: 3, text: '제2파!', units: [{ k: 'wolf', x: 2, y: 14 }, { k: 'wolf', x: 7, y: 14 }, { k: 'wolf', x: 12, y: 14 }, { k: 'snowgob', x: 5, y: 13 }, { k: 'snowgob', x: 9, y: 13, lite: true }],
        say: [['riko', '눈늑대다, 빠르다!'], ['nagi', '올라오기 전에 해치워야 한다']] },
      { turn: 5, text: '마지막 파!', units: [{ k: 'icegolem', x: 7, y: 14 }, { k: 'snowgob', x: 1, y: 13, lite: true }, { k: 'snowgob', x: 3, y: 13 }, { k: 'snowgob', x: 11, y: 13 }, { k: 'snowgob', x: 13, y: 13, lite: true }, { k: 'archer', x: 6, y: 14 }, { k: 'archer', x: 8, y: 14 }],
        say: [['riko', '커다란 게 왔다…얼음 바위 인형!'], ['sena', '저건 얼지 않아요. 원래 얼음이니까요'],
          ['gard|tobi|nagi', { gard: '큰 바위로는 막을 수 있다. 자란 눈덩이를 부딪쳐라', tobi: '큰 바위로는 막을 수 있슴다. 자란 눈덩이를 부딪치면 됨다!', nagi: '큰 눈덩이가 아니면 안 통한데이' }]] },
    ],
    objective: { k: 'kill' },
    goalText: (st, o) => o.done ? '관문을 지켜 냈다!' : '비탈을 올라오는 적을 세 파 모두 쓰러뜨린다(남은 수 ' + o.left + ')',
    enterSay: [
      ['narr', '「왔어요! 비탈 아래에 불빛이 여러 개…!」― 관문 책임자 한조'],
      ['riko', '골짜기 줄기는 다섯 개. 어디든 위에 굴릴 물건이 있다'],
      ['gard|tobi|nagi', { gard: '작을 때 맞히면 눈덩이는 멈춘다. 비탈 중간보다 아래에 있을 때 굴려라', tobi: '작을 때 맞히면 눈덩이는 멈춤다. 비탈 중간보다 아래에 있을 때 굴리면 됨다', nagi: '작을 때 맞히면 눈덩이는 멈춰 버린데이. 비탈 중간보다 아래에 있을 때 굴리는 기라' }],
    ],
    growSay: [['riko', '봐, 눈덩이가 커지고 있어…!']],
    rollSay: [['riko', '해냈다! 한꺼번에!'], ['gard', '…멋진 구르기였다']],
    stopSay: [['riko', '아, 막혔다. 아직 작았구나']],
    winSay: { 1: [['riko', '지켜 냈다!'], ['narr', '비탈 위에서 관문 사람들이 손을 흔들고 있다']] },
    combatHint: [['riko', '빨간 선을 봐. 다들 우리랑 가까운 골짜기 줄기로 모여들고 있어'], ['gard', '눈덩이는 비탈 중간부터 아래의 적에게 맞혀라. 위쪽에서는 아직 작다'], ['tobi', '굴릴 물건 뒤에서 폭파임다'], ['nagi', '눈덩이는 내가 부채질해도 구른데이'], ['riko', '올라온 적 옆의 눈덩이는 이미 늦었다. 다른 줄을 쓰자']],
    bg: { top: '#2c3858', mid: '#4e5c80', bot: '#161c2c', ridge: '#283450', sky: true, snow: true },
    music: 'snow',
  });

  // ======================================================================
  // 依頼11　風穴の氷室（遺跡調査：六つの装置のうち四つ。リコの装置が二つ、仲間ひとりにつき一つ。v0.4）
  // ======================================================================
  const m11Lit = (st) => !!st.flags.runesDone;
  add({
    id: 'm11', name: '바람굴 얼음 저장고', area: '북쪽 고개·바람굴', W: 15, H: 15,
    hmap: [
      '999999999999999',
      '999993333399999',
      '999993333399999',
      '999999939999999',
      '933553333333.99',
      '933553333333.33',
      '333333333333.33',
      '333333333333.33',
      '333333333333.33',
      '933333333333.99',
      '933333333334999',
      '933333333555999',
      '933333333555999',
      '933333333555999',
      '933333333999999',
    ],
    tmap: [
      'xxxxxxxxxxxxxxx',
      'xxxxxmmmmmxxxxx',
      'xxxxxmmmmmxxxxx',
      'xxxxxxxmxxxxxxx',
      'xkkmmkkkkkkk.xx',
      'xkkmmkkkkkkk.kk',
      'mwwkkkiiiiii.kk',
      'mwwkkkiiiiii.kk',
      'mwwkkkiiiiii.kk',
      'xkkkkkkkkkkk.xx',
      'xkkkkkkkkkkkxxx',
      'xkkkkkkkkmmmxxx',
      'xkkkkkkkkmmmxxx',
      'xkkkkkkkkmmmxxx',
      'xkkkkkkkkxxxxxx',
    ],
    objs: [
      { id: 'gate', k: 'door', x: 7, y: 3, h: 4, lamps: ['r1', 'r2', 'r3', 'r4', 'r5', 'r6'] },
      { id: 'chTab', k: 'chest', x: 7, y: 1, item: 'tablet2', say: [
        ['sena', '두 번째…! 글자 모양이 바람개비 석판과 같아요'], ['riko', '읽을 수 있어?', { ifHero: 'sena' }],
        ['sena', '…「바람의 돌이 잠들면 파수꾼이 깨어난다」. 여기까지는 같아요. 이어지는 건…「돌을 잠재우는 자가 있다. 바람을 모아 가져간다」'],
        ['gard', '가져간다고?', { ifHero: 'sena' }], ['sena', '큰 거북은 원인이 아니었던 거예요. 누군가가 돌을 잠재운 거예요'],
        ['riko', '두 번째 석판이다…! 글자 모양이 바람개비 석판과 같아. 가져가서 세나한테 읽어 달라고 하자', { ifNoHero: 'sena' }]] },
      { id: 'chCoin', k: 'chest', x: 9, y: 2, coins: 70, say: [['riko', '오래된 은화다. 저장고 지킴이가 잊은 물건일까']] },
      { id: 'tg', k: 'target', x: 11, y: 2, on: 'rune:r1', label: '과녁을 맞혔다. 문의 등불이 하나 켜졌다' },          // リコ：的（壁の高い所）
      { id: 'lv', k: 'lever', x: 13, y: 6, on: 'rune:r2', label: '레버를 당겼다. 문의 등불이 하나 켜졌다' },           // リコ：レバー（谷の向こう。引き鉤で引く）
      { id: 'cr', k: 'crystal', x: 0, y: 7, on: 'rune:r3', label: '수정이 얼어붙어서 문의 등불이 하나 켜졌다' },        // セナ：霜の水晶
      { id: 'sl', k: 'crack', x: 2, y: 12, h: 2, rubble: false, on: 'rune:r4', label: '봉인석을 부쉈다. 문의 등불이 하나 켜졌다' },  // トビ：封印石
      { id: 'cm', k: 'chime', x: 3, y: 4, on: 'rune:r5', label: '바람소리돌이 울려서 문의 등불이 하나 켜졌다' },          // ナギ：風鳴り石（2段上の壇の上）
      { id: 'pl', k: 'plate', x: 8, y: 12, need: 'block', on: 'rune:r6', label: '돌 블록이 무게 바닥에 올라가서 문의 등불이 하나 켜졌다' },   // ガルド（押す）／トビ（発破）：重さの床
      { id: 'bk', k: 'block', x: 9, y: 12 },
      { id: 'c1', k: 'crate', x: 5, y: 7 },                           // 壇の足場にする木箱
      { id: 'c2', k: 'crate', x: 2, y: 10 },
      { id: 'an', k: 'anchor', x: 13, y: 5 },
      { id: 'chCoin2', k: 'chest', x: 14, y: 8, coins: 60 },
      { id: 'ic1', k: 'icicle', x: 8, y: 9 },
      { id: 'ic2', k: 'icicle', x: 4, y: 6 },
      { k: 'wagon', x: 4, y: 14 },
      { k: 'torch', x: 6, y: 4, fz: 2 }, { k: 'torch', x: 8, y: 4, fz: 2 },
    ],
    start: [[7, 13, 3], [6, 13, 3], [8, 13, 3]],
    enemies: [
      { k: 'icegolem', x: 4, y: 9, wake: 4 }, { k: 'icegolem', x: 9, y: 5, wake: 4 },
      { k: 'bat', x: 6, y: 5, wake: 4 }, { k: 'bat', x: 10, y: 9, wake: 4 }, { k: 'bat', x: 2, y: 10, wake: 4 },
      { k: 'archer', x: 14, y: 7, wake: 6 },
    ],
    objective: { k: 'runes', need: 4, flags: ['r1', 'r2', 'r3', 'r4', 'r5', 'r6'], on: 'open:gate', item: 'tablet2',
      doneSay: [['narr', '여섯 등불 중 네 개가 켜지고, 얼음 문이 소리 없이 열렸다']] },
    goalText: (st, o) => o.done ? '두 번째 석판을 손에 넣었다!' : st.flags.runesDone ? '문이 열렸다. 안쪽 석판을 손에 넣는다' : '여섯 개의 장치 중 네 개를 움직여 문을 연다(' + o.n + ' / 4)',
    enterSay: [
      ['sena', '여기가 바람굴…. 바람이 멎었는데 안쪽은 얼어붙은 그대로예요'],
      ['riko', '문의 등불은 여섯 개. 내 과녁이랑 레버랑…나머지는 다들 몫이네'],
    ],
    fightSay: { 1: [['riko', '얼음으로 된 바위 인형이다!'], ['sena', '…얼지 않아요. 원래 얼음이에요'],
      ['gard|tobi|nagi', { gard: '홀 한가운데는 얼음 바닥이다. 그 앞은 골짜기. …알겠지?', tobi: '얼음 위라면 폭풍으로 골짜기까지 미끄러짐다!', nagi: '못 움직이면 위에서 물건을 부딪쳐 주께' }]] },
    winSay: { 1: [['riko', '자, 등불을 켜자. 네 개면 되는 거지']] },
    koSay: { 'icegolem:void': [['riko', '미끄러져 갔어…!']] },
    hints: [
      { flag: 'r1', show: (st) => !m11Lit(st), need: 'shoot', mark: 'tg', text: '북쪽 벽 높은 곳에 과녁. 내가 쏘면 등불이 켜질지도' },
      { flag: 'r2', show: (st) => !m11Lit(st), need: 'pull', mark: 'lv', text: '골짜기 건너편 선반에 레버. 당김 갈고리라면 골짜기 너머로 당길 수 있어(똑바로 늘어서는 칸에서)' },
      { flag: 'r3', show: (st) => !m11Lit(st), need: 'freeze', mark: 'cr', text: '서쪽 물 건너편에 서리 수정. 제가 얼릴게요' },
      { flag: 'r4', show: (st) => !m11Lit(st), need: 'blast', mark: 'sl', text: '앞쪽 왼쪽 봉인석. 제 폭파로 부술 수 있슴다' },
      { flag: 'r5', show: (st) => !m11Lit(st), done: [4, 5], need: 'waft', o: 'c1', mark: 'c1', text: '단 위로는 나무 상자를 발판으로 써야 된데이. 나무 상자를 단 바로 아래로', wrong: '나무 상자를 단 바로 아래(단 옆 칸)로. 잘 안 되면 Z로 되돌릴 수 있다' },
      { flag: 'r5', show: (st) => !m11Lit(st), need: 'waft', mark: 'cm', text: '단에 올라가서 돌 옆에서 부채질하는 기다' },
      // 東の坂 (11,10) の上で氷の岩人形が倒れると、残った氷のかたまりが坂をふさぐ（v0.4 の検証で分かった。引き鉤で引けば、段の足場になる）
      { flag: 'r6', show: (st) => !m11Lit(st) && !!st.units.find(u => u.k === 'gard' && !u.ko) && st.objs.some(o => !o.gone && o.x === 11 && o.y === 10 && o.k === 'iceblock'), need: 'pull', mark: [11, 10], text: '동쪽 비탈에 얼음덩이가 올라 있어. 당김 갈고리로 북쪽으로 당기면 치울 수 있어' },
      { flag: 'r6', show: (st) => !m11Lit(st), need: 'push', mark: 'bk', text: '단 위의 돌 블록을 서쪽으로 밀어 떨어뜨려라. 아래 무게 바닥이다(단에는 동쪽 비탈에서)' },
      { flag: 'r6', show: (st) => !m11Lit(st), need: 'blast', mark: [10, 12], text: '블록 동쪽(단 위)에서 폭파임다. 아래 무게 바닥으로 떨어짐다' },
      { show: (st) => !m11Lit(st), mark: [7, 3], text: '네 개 켜지면 문이 열릴 거야. 움직일 수 있는 장치를 찾자' },
      { item: 'tablet2', mark: 'chTab', text: '문이 열렸다. 안쪽 석판을 가지러 가자' },
    ],
    combatHint: [['gard', '얼음 인형이 골짜기 옆으로 오면 내가 밀어 떨어뜨리마. 미끼는 맡겨라'], ['tobi', '얼음 바닥 위의 적은 서쪽에서 폭파하면 동쪽 골짜기까지 미끄러짐다'], ['sena', '얼음덩이를 만들게요. 나기 씨, 저걸 부딪쳐 주세요'], ['nagi', '나무 상자도 고드름도 위에서 맞히면 잘 통한데이'], ['riko', '고드름 아래로 유인하면 내가 떨어뜨릴게']],
    bg: { top: '#1c2a40', mid: '#2c3e5c', bot: '#0e1420', ridge: '#182436' },
    music: 'cave',
  });

  // ======================================================================
  // 依頼12　灰色の狼の足あと（護衛・v0.5。見つけたけが人が、戦いの中を荷馬車まで歩く。帰り道の近道は先につくれる）
  // 三段（上 y=1〜2 高さ7／中 y=3〜6 高さ4／下 y=7〜11 高さ1）。歩いて行き来できるのは西の坂だけ。
  // 近道：A（上→中）＝木箱 cA を (11,3)・滝 fA・ひび岩 ckA、B（中→下）＝木箱 cB を (11,7)・滝 fB・ひび岩 ckB
  // ======================================================================
  const m12Found = (st) => st.units.some(u => u.id === 'rou' && u.found);
  // 近道が一つでもひらいているか（sim.js の shortcutOpen と同じ見かた。data.js だけで判定できるように写した）
  const m12Open = (st) => (st.shortcuts || []).some(sc => st.objs.some(o => !o.gone && o.x === sc.box[0] && o.y === sc.box[1] && ['crate', 'block', 'iceblock', 'beam', 'rubble'].includes(o.k))
    || st.objs.some(o => o.id === sc.fall && o.frozen) || st.objs.some(o => o.id === sc.crack && o.gone));
  add({
    id: 'm12', name: '회색 늑대의 발자국', area: '북쪽 고개·세 단 바위터', W: 15, H: 13,
    rev: 3,
    hmap: [
      '999999999999999',
      '977777777777779',
      '977777777777779',
      '564444444444444',
      '444444444444444',
      '444444444444444',
      '444444444444444',
      '311111111111111',
      '211111111111111',
      '111111111111111',
      '111111111111111',
      '111111111111111',
      '...............',
    ],
    tmap: [
      'xxxxxxxxxxxxxxx',
      'xnnnnnnnnnnkkkx',
      'xnnnnnnddddddnx',
      'ffnnnnnnnnnnnnn',
      'nnddddddddddddn',
      'nnnnnnnnnnnnnnn',
      'nnnnnnnnnnnnnnn',
      'fnnnnnnnnnnndnn',
      'fnnnnnnnnnnndnn',
      'nnnnnnnnnnnndnn',
      'nnnnnnnnnddddnn',
      'nnnnnnnnnnnnnnn',
      '...............',
    ],
    objs: [
      { id: 'fA', k: 'fall', x: 10, y: 2, bx: 10, by: 3, label: '폭포가 얼어서 위 단과 중간 단을 잇는 얼음 단이 되었다' },
      { id: 'ckA', k: 'crack', x: 9, y: 3, h: 3, rh: 2 },              // がれきは2段ぶん（7→6→4）
      { id: 'cA', k: 'crate', x: 11, y: 5 },                           // (11,3) へ運ぶと下り段になる
      { id: 'fB', k: 'fall', x: 10, y: 6, bx: 10, by: 7, label: '폭포가 얼어서 중간 단과 아래 단을 잇는 얼음 단이 되었다' },
      { id: 'ckB', k: 'crack', x: 9, y: 7, h: 2 },
      { id: 'cB', k: 'crate', x: 11, y: 9 },                           // (11,7) へ
      { id: 'bd', k: 'boulder', x: 13, y: 4 },                         // 中の段の道（y=4）を西へ転がる
      { id: 'sb', k: 'snowball', x: 8, y: 2 },                         // 上の段（y=2）を西へ転がる
      { id: 'chCoin', k: 'chest', x: 1, y: 1, coins: 80, say: [['riko', '오래된 은화다. …누군가의 야영 흔적일까']] },
      { k: 'wagon', x: 13, y: 10 },
    ],
    npcs: [
      // v0.6（S1）：体力 6 → 8（二度かまれても残り、三度めの前に手を打てる。08 4.2 の幅 5〜8）
      { id: 'rou', k: 'rou', name: '로우', x: 12, y: 1, face: 2, escort: true, hp: 8 },
      { id: 'kinu', k: 'kinu', name: '키누', x: 13, y: 1, face: 2, escort: true, hp: 8, hurtSay: [['self', '꺄악…!']] },
    ],
    start: [[10, 10, 3], [9, 10, 3], [10, 11, 3]],
    enemies: [
      { k: 'wolf', x: 3, y: 5, wake: 3 }, { k: 'wolf', x: 4, y: 4, wake: 3 },
      // 組2「追っ手」（hide）：けが人を見つけるまで地図に出さない。升には、ねぐらの印だけ（05 4.8 の3）
      // v0.6（S1）：ねぐらを下の段のまんなかへ寄せた（近道 B のふもとまで一手番。B が閉じていれば、西の坂へ回って二手番おくれる）。
      //   v0.5 まで：雪狼 (5,9)(6,10)(3,8)(1,10)(2,9)・氷の岩人形 (5,11)
      { k: 'wolf', x: 6, y: 8, wake: 0, grp: 2, hide: true }, { k: 'wolf', x: 7, y: 10, wake: 0, grp: 2, hide: true }, { k: 'wolf', x: 8, y: 9, wake: 0, grp: 2, hide: true },
      { k: 'wolf', x: 5, y: 10, wake: 0, grp: 2, hide: true, lite: true },
      { k: 'icegolem', x: 6, y: 11, wake: 0, grp: 2, hide: true },
    ],
    // v0.6（S1）：遠ぼえで起きる二つの群れ。grp：合図の戦い（組2）の中でだけ数え、その戦いの手番で出る（見張りとの戦いでは出ない）。
    //   den：地図のはじめから、出る升にねぐらの印（立てる・ふさがない。指すと、何番めの遠ぼえで起きるかが出る）。05 4.8 の5
    waves: [
      { turn: 3, grp: 2, den: true, denText: '첫 번째 늑대 울음(신호 전투의 3번째 턴)', units: [{ k: 'wolf', x: 0, y: 5 }, { k: 'wolf', x: 1, y: 6 }, { k: 'wolf', x: 1, y: 4, lite: true }],
        say: [['narr', '서쪽 비탈 위에서 늑대 울음'], ['riko', '서쪽에서도 왔다!']] },
      { turn: 5, grp: 2, den: true, denText: '두 번째 늑대 울음(신호 전투의 5번째 턴)', units: [{ k: 'wolf', x: 8, y: 10 }, { k: 'wolf', x: 8, y: 11 }, { k: 'wolf', x: 12, y: 8, lite: true }],
        say: [['narr', '짐마차 옆의 굴이 움직였다'], ['gard', '돌아가는 길을 막을 셈이군'], ['riko', '돌아가는 길에 늑대가!', { ifNoHero: 'gard' }]] },
    ],
    objective: { k: 'escort', to: [[12, 9], [13, 9], [14, 9], [14, 10], [12, 11], [13, 11], [14, 11], [12, 10]],
      discovery: { grp: 2, say: [
        ['rou', '…늦었다, 가르드', { ifHero: 'gard' }], ['rou', '…바람개비 길드 사람인가. 늦었다', { ifNoHero: 'gard' }],
        ['gard', '말수 적은 녀석이군. 걸을 수 있나'], ['rou', '팔을 다쳤다. 키누는 다리다. 싸울 수 없다'], ['kinu', '죄, 죄송해요…피리 소리, 들렸나요'],
        ['narr', '아래 단의 굴에서 늑대들이 일제히 일어섰다'],
        ['rou', '무리는 셋이다. 아래 굴, 서쪽 비탈 위, 짐마차 옆. 늑대 울음이 날 때마다 하나씩 깨어난다'],
      ] } },
    goalText: (st, o) => o.done ? '두 사람 모두 짐마차에 도착했다!' : !o.found ? '바위터에서 로우와 키누를 찾는다' : '로우와 키누를 짐마차까지 데려다준다(' + o.n + ' / 2명)　쓰러지면 실패',
    looks: [[12, 1], [3, 9]],
    enterSay: [
      ['narr', '멀리서 가는 피리 소리. 위 단의 동쪽 바위 그늘에서'],
      ['riko', '위까지 3단…. 걸어서 올라갈 수 있는 건 서쪽 비탈뿐인 것 같아'],
      ['gard', '돌아갈 땐 부상자를 데리고 간다. 미리 살펴보면서 가자'],
      ['riko', '짐마차 옆에도 굴이 있어…. 돌아올 즈음에 여기가 깨어나면'],   // v0.6（S1）
    ],
    shortcuts: [{ id: 'A', box: [11, 3], fall: 'fA', crack: 'ckA' }, { id: 'B', box: [11, 7], fall: 'fB', crack: 'ckB' }],
    openSay: [['riko', '이걸로 여기는 내려갈 수 있어'], ['gard', '…늑대도 올라올 수 있다는 뜻이다. 기억해 둬라']],
    climbSay: [['riko', '늑대가 우리가 만든 단을 올라온다!']],
    escortDoneSay: [['kinu', '도착했어요…!'], ['rou', '…은혜는 잊지 않겠소']],
    escortFleeText: '남은 늑대들은 굴로 물러갔다(쫓아오지 않는다)',
    rollSayN: 2,
    rollSay: [['rou', '…여전히 힘으로 밀어붙이는군', { ifHero: 'gard', ifFound: 'rou' }], ['gard', '칭찬으로 듣겠다', { ifFound: 'rou' }]],
    trig: [
      { id: 'mats', r: [7, 7, 13, 10], say: [['sena', '이 폭포…얼리면 위와 아래가 이어져요', { ifNotShort: 'B' }], ['tobi', '이 금 간 바위, 부수면 단이 됨다', { ifNotShort: 'B' }], ['riko', '나무 상자를 저 벼랑 중간에 둘 수 있으면…', { ifNotShort: 'B' }]] },   // v0.6（U-4）：近道 B が、もうひらいていたら出さない
      { id: 'dens', r: [0, 7, 7, 11], say: [['riko', '눈늑대의 굴이다…. 지금은 조용하지만 여러 개 있어']] },
    ],
    fightSay: {
      1: [['riko', '보초 늑대다!']],
      2: [['riko', '흰 점선이 로우 씨들이 걷는 길. 빨간 선이 늑대가 오는 길이야'], ['rou', '야샤가 먼저 갔다. …이야기는 나중이다']],
    },
    // 見張りを倒したあと（中の段の西。一度だけ。v0.6・S1）
    winSay: { 1: [['riko', '비탈 위에도 굴. 아직 안쪽에 있는 거야']] },
    hints: [
      // ①（見つけていない・まだ上の段にいない）
      { found: 'rou', show: (st) => !st.units.some(u => u.team === 'h' && !u.ko && u.y <= 2), mark: [12, 1], text: '피리 소리는 위 단의 동쪽. 서쪽 비탈을 돌아서 올라가자' },
      // ②（見つけていない・近道が一つもない）その編成で使える材料
      { found: 'rou', show: (st) => !m12Open(st), need: 'push', mark: 'cA', text: '돌아갈 단을 먼저 생각해 둬라. 나무 상자·폭포·금 간 바위가 벼랑 중간에 있다',
        alt: [{ need: 'freeze', mark: 'fA', text: '돌아갈 단을 먼저 생각해 둬요. 나무 상자·폭포·금 간 바위가 벼랑 중간에 있어요' },
          { need: 'blast', mark: 'ckA', text: '돌아갈 단을 먼저 생각해 둠다. 나무 상자·폭포·금 간 바위가 벼랑 중간에 있슴다' },
          { need: 'waft', mark: 'cA', text: '돌아갈 단을 먼저 생각해 두자. 나무 상자·폭포·금 간 바위가 벼랑 중간에 있잖노' },
          { need: 'pull', mark: 'cA', text: '돌아갈 단을 먼저 생각해 두자. 나무 상자·폭포·금 간 바위가 벼랑 중간에 있어' }] },
      { found: 'rou', mark: [12, 1], text: '피리 소리는 위 단의 동쪽. 서쪽 비탈을 돌아서 올라가자' },
      // ③（戦いが終わったあと・道がない）
      { safe: 'rou', show: m12Found, mark: 'cB', text: '늑대는 없어졌다. 이제 내려갈 단만 있으면…' },
      { safe: 'kinu', show: m12Found, mark: 'cB', text: '늑대는 없어졌다. 이제 내려갈 단만 있으면…' },
    ],
    combatHint: [['riko', '흰 점선 끝에 빨간 선이 와 있지 않은지 봐'], ['gard', '지름길 단은 한 칸 분량이다. 위에 서면 막을 수 있다'], ['riko', '나무 상자는 당김 갈고리로 당기면 뺄 수 있어. 늑대가 못 올라오게 돼'],
      ['tobi', '잔해는 한 수면 길이 됨다. 아슬아슬할 때까지 기다리면 됨다'], ['sena', '폭포를 얼리는 건 두 분이 도착하는 턴에'], ['nagi', '단 위에 온 늑대는 내가 떨어뜨리께'],
      // 熊の籠手を持っているときだけ（v0.5。連ね押しの見せ場。REVIEW_v0.3 の N3）
      ['gard', '늑대 두 마리가 일직선으로 늘어서면 곰 건틀릿으로 한꺼번에 밀 수 있다. 단 가장자리 쪽으로 향해서 말이다', { ifTool: 'gauntlet2' }],
      // v0.6（S1）
      ['rou', '늑대 울음은 두 번. 턴 수는 오른쪽 아래에 나와 있다', { ifFound: 'rou' }], ['nagi', '골짜기 가장자리에 늘어선 늑대는 내가 떨어뜨리께']],
    bg: { top: '#34405e', mid: '#5a6888', bot: '#1a2030', ridge: '#2a3650', sky: true, snow: true },
    music: 'snow',
  });

  // ======================================================================
  // 依頼13　氷瀑の上の巣（任意・高難度。v0.5。凍らない重い敵を、三つの段とふちの氷で落とす）
  // 上の段 y=1〜4（高さ7。南のふち y=4 の x=4〜8 は氷）／中の段 y=5〜9（高さ4。y=9 の x=4〜8 は氷）／下の段 y=10〜12（高さ1。y=12 の x=3〜9 は氷。その南は谷）
  // ======================================================================
  add({
    id: 'm13', name: '얼음 폭포 위의 둥지', area: '북쪽 고개·얼음 폭포', W: 13, H: 14,
    rev: 3,
    stay: 'icegolem',
    hmap: [
      '9999999999999',
      '9777777777779',
      '9777777777779',
      '9777777777779',
      '9777777777779',
      '9444444444469',
      '9444444444459',
      '9444444444449',
      '9444444444449',
      '9444444444449',
      '9321111111239',   // v0.6（S2）：東の坂を下の段までのばす。(10,10) 高さ2・(11,10) 高さ3 → 中の段 (11,9)
      '9111111111119',
      '9111111111119',
      '9...........9',
    ],
    tmap: [
      'xxxxxxxxxxxxx',
      'xkkkkkkkkkkkx',
      'xkkkkkkkkkkkx',
      'xkkkkkkkkkkkx',
      'xkkkiiiiikkkx',
      'xnnnnnnnnnffx',
      'xnnnnnnnnnnfx',
      'xnnnnnnnnnnnx',
      'xnnnnnnnnnnnx',
      'xnnniiiiinnnx',
      'xffnnnnnnnffx',   // v0.6（S2）：東の階段の二升は石
      'xnnnnnnnnnnnx',
      'xnniiiiiiinnx',
      'x...........x',
    ],
    objs: [
      { id: 'bd', k: 'boulder', x: 6, y: 2 },                         // 列 x=6 を、三つの段をつらぬいて転がる
      { id: 'c1', k: 'crate', x: 5, y: 11 }, { id: 'c2', k: 'crate', x: 8, y: 11 },
      { id: 'c3', k: 'crate', x: 2, y: 7 }, { id: 'c4', k: 'crate', x: 9, y: 8 },
      { id: 'ic1', k: 'icicle', x: 6, y: 5 }, { id: 'ic2', k: 'icicle', x: 3, y: 5 }, { id: 'ic3', k: 'icicle', x: 9, y: 5 },
      { id: 'chCharm', k: 'chest', x: 11, y: 1, item: 'feather', say: [['riko', '하얀 깃털…. 지니고 있으면 바람을 가르며 뛸 수 있을 것 같다'], ['narr', '부적 「바람 가르는 깃털」: 이동 +1, 뛰어내릴 수 있는 단차 2→3(「누구와 갈까?」에서 지니게 한다)']] },
      { id: 'chCoin', k: 'chest', x: 1, y: 5, coins: 80, say: [['riko', '오래된 은화다. …회색 늑대가 남기고 간 선물일까']] },
      { k: 'wagon', x: 11, y: 12 },
    ],
    start: [[9, 12, 3], [8, 12, 3], [10, 11, 3]],
    enemies: [
      // v0.6（S2）：一つの巣。組はすべて 1（だれか一体が起きれば、全部が起きる。戦いは一つ）。v0.5 までは、上の段の五体が組2で別の戦いだった
      { k: 'wolf', x: 5, y: 7, wake: 4 }, { k: 'wolf', x: 7, y: 8, wake: 4 }, { k: 'wolf', x: 3, y: 6, wake: 4 },
      { k: 'icegolem', x: 9, y: 7, wake: 4 }, { k: 'archer', x: 6, y: 4, wake: 6 },
      { k: 'icegolem', x: 4, y: 2, wake: 4 }, { k: 'icegolem', x: 8, y: 2, wake: 4 },
      { k: 'wolf', x: 6, y: 1, wake: 4 }, { k: 'wolf', x: 10, y: 2, wake: 4 }, { k: 'archer', x: 2, y: 1, wake: 4 },
      // v0.6（S2）で足した四体（10体 → 14体。数値は変えない）。下げ先の軽い案は、lite の二体を外す
      { k: 'icegolem', x: 2, y: 8, wake: 4 },                        // 中の段の西。西の坂の上のそば
      { k: 'archer', x: 10, y: 4, wake: 6 },                         // 上の段の東のふち。東の階段を上がる冒険者を射おろす
      { k: 'wolf', x: 3, y: 2, wake: 4, lite: true }, { k: 'wolf', x: 9, y: 3, wake: 4, lite: true },
    ],
    objective: { k: 'kill' },
    goalText: (st, o) => o.done ? '얼음 폭포의 바위 턱을 정리했다!' : '얼음 폭포 바위 턱의 적을 모두 쓰러뜨린다(남은 수 ' + o.left + ')',
    enterSay: [
      ['riko', '얼어붙은 폭포가 세 단…. 위쪽 가장자리에 궁수가 있어'],
      ['narr', '「단이 셋, 가장자리는 얼음이다」― 로우의 목소리가 떠올랐다'],
      ['riko', '비탈은 서쪽과 동쪽 두 개. …어느 쪽에서도 내려올 수 있겠네'],   // v0.6（S2）
    ],
    // v0.6（S2）：戦いは一つ（v0.5 の組2の行「奥に二体。狼も」は、戦いの始めにまとめた）
    fightSay: {
      1: [['riko', '둥지가 전부 깨어났다! 위 단에도 얼음 인형과 늑대!'], ['gard', '가장자리 얼음에 올려라. 거기서라면 떨어진다'], ['riko', '가장자리로 유인하면 떨어뜨릴 수 있어…!', { ifNoHero: 'gard' }]],
    },
    // 岩人形が、はじめて谷のふちの列（下の段の y=12）へ来た（一度だけ。v0.6・S2）
    edgeSay: { k: 'icegolem', cells: [[3, 12], [4, 12], [5, 12], [6, 12], [7, 12], [8, 12], [9, 12], [1, 12], [2, 12], [10, 12], [11, 12]], say: [['gard', '가장자리로 왔구나. 거기라면 나도 밀 수 있다']] },
    // 岩人形がはじめて段から落ちた（生きている）／三段落として谷へ（一度だけ）／すべて倒した
    fallSay: { icegolem: [['riko', '떨어졌다! …아직 움직이고 있어. 아래에도 가장자리가 있어']] },
    tripleSay: [['riko', '위에서 아래까지 굴러떨어졌어…!']],
    clearSay: [['riko', '해냈다…! 로우 씨들이 손을 못 대던 곳, 정리했어!']],
    hints: [
      // 東の坂 (11,6) の上で氷の岩人形が倒れると、残った氷のかたまりが坂をふさぐ（v0.5 の検証で分かった。m11 と同じ手：引き鉤で引けば、どけられる）
      // v0.6（S2）：東の坂が下の段までのびたので、(10,10)・(11,9)・(11,10) をふさいだときも同じ
      { show: (st) => st.objs.some(o => !o.gone && o.k === 'iceblock' && ((o.x === 11 && o.y >= 3 && o.y <= 6) || (o.x === 10 && o.y === 10) || (o.x === 11 && (o.y === 9 || o.y === 10)))), need: 'pull', mark: [11, 5], text: '동쪽 비탈에 얼음덩이가 올라 있어. 당김 갈고리로 당기면 치울 수 있어(한 번으로 부족하면 한 번 더)' },
      { show: (st) => !st.flags.won1, mark: [11, 10], text: '비탈은 서쪽과 동쪽 두 개. 중간 단에는 어느 쪽에서도 올라갈 수 있어' },
      { show: (st) => st.flags.won1 && !st.found.includes('chCharm'), mark: [11, 5], text: '위 단에는 중간 단의 동쪽 비탈에서 올라갈 수 있어' },
    ],
    combatHint: [['gard', '인형이 가장자리 줄로 오도록 우리가 가장자리 근처에 선다'], ['tobi', '인형 북쪽에서 폭파임다. 얼음에 타면 가장자리 밖까지'], ['sena', '고드름 아래로 유인하면 리코 씨가 떨어뜨릴 수 있어요'], ['riko', '위 단의 큰 바위, 열 x=6을 쭉 아래까지 굴러가'],
      // v0.6（S2）
      ['gard', '아래 단 남쪽은 골짜기다. 가장자리 줄로 온 인형은 건틀릿이 없어도 내가 떨어뜨린다'], ['nagi', '골짜기 가장자리로 다가온 늑대는 내가 부채질해서 떨어뜨린데이. 나무 상자는 인형 머리로'], ['riko', '비탈은 둘. 한쪽 위에 서면 그쪽은 한 마리씩밖에 못 와']],
    bg: { top: '#24304c', mid: '#46587a', bot: '#121a28', ridge: '#1e2a40', sky: true, snow: true },
    music: 'snow',
  });

  // ======================================================================
  // 依頼14　雪喰い大猪（強敵討伐・第二章のしめくくり。v0.5。05 4.6）
  // 祠の広場（高さ3）。氷の柱 (5,3)(9,3)(5,11)(9,11)・風の石 (7,7)・風鳴り石 (2,2)(12,2)(7,10)・つらら (4,1)(7,1)(10,1)・
  // 西の棚（高さ5）の雪玉 (2,5)(2,9)・東のくぼ地（高さ1。ふちの手前 (10,6)(10,8) は氷）
  // ======================================================================
  add({
    id: 'm14', name: '눈 먹는 큰 멧돼지', area: '북쪽 고개·정상의 바람 사당', W: 15, H: 15, startFight: 1,
    rev: 2,
    hmap: [
      '999999999999999',
      '933333333333339',
      '933333333333339',
      '933333333333339',
      '955333333333339',
      '955333333331119',
      '955333333331119',
      '955333333331119',
      '955333333331119',
      '955333333331119',
      '955333333333239',
      '943333333333339',
      '933333333333339',
      '933333333333339',
      '999999999999999',
    ],
    tmap: [
      'xxxxxxxxxxxxxxx',
      'xkkkkkkkkkkkkkx',
      'xkkkkkkkkkkkkkx',
      'xkkkkkkkkkkkkkx',
      'xffkkkkkkkkkkkx',
      'xffnnnnnnnnsssx',
      'xffkkkkkkkisssx',
      'xffkkkkkkkksssx',
      'xffkkkkkkkisssx',
      'xffnnnnnnnnsssx',
      'xffkkkkkkkkkskx',
      'xfkkkkkkkkkkkkx',
      'xkkkkkkkkkkkkkx',
      'xkkkkkkkkkkkkkx',
      'xxxxxxxxxxxxxxx',
    ],
    objs: [
      { id: 'ip1', k: 'icepillar', x: 5, y: 3 }, { id: 'ip2', k: 'icepillar', x: 9, y: 3 },
      { id: 'ip3', k: 'icepillar', x: 5, y: 11 }, { id: 'ip4', k: 'icepillar', x: 9, y: 11 },
      { id: 'ws', k: 'statue', sub: 'windstone', x: 7, y: 7, h: 2 },  // 眠っている風の石（かたい。大猪は手前で止まるだけ）
      { id: 'cm1', k: 'chime', x: 2, y: 2, on: 'rune:w1' }, { id: 'cm2', k: 'chime', x: 12, y: 2, on: 'rune:w2' }, { id: 'cm3', k: 'chime', x: 7, y: 10, on: 'rune:w3' },
      { id: 'ic1', k: 'icicle', x: 4, y: 1 }, { id: 'ic2', k: 'icicle', x: 7, y: 1 }, { id: 'ic3', k: 'icicle', x: 10, y: 1 },
      { id: 'sb1', k: 'snowball', x: 2, y: 5 }, { id: 'sb2', k: 'snowball', x: 2, y: 9 },
      { id: 'c1', k: 'crate', x: 4, y: 12 }, { id: 'c2', k: 'crate', x: 10, y: 12 },
    ],
    start: [[7, 13, 3], [6, 13, 3], [8, 13, 3]],
    enemies: [
      { k: 'boar', x: 7, y: 3, boss: true, wake: 99, face: 1 },
    ],
    waves: [
      { turn: 4, text: '눈늑대가 왔다!', units: [{ k: 'wolf', x: 1, y: 1, hp: 3 }, { k: 'wolf', x: 13, y: 1, hp: 3 }], say: [['riko', '부하들이다!']] },
      { turn: 7, text: '눈 도깨비가 왔다!', units: [{ k: 'snowgob', x: 1, y: 13, hp: 3 }, { k: 'snowgob', x: 13, y: 13, hp: 3 }, { k: 'snowgob', x: 7, y: 1, hp: 3 }] },
    ],
    objective: { k: 'boss' },
    goalText: (st, o) => o.done ? '눈 먹는 큰 멧돼지를 쓰러뜨렸다!' : '눈 먹는 큰 멧돼지를 쓰러뜨린다(체력 ' + o.hp + ')　빨간 띠는 다음 돌진의 줄',
    looks: [[7, 3]],
    enterSay: [
      ['narr', '사당은 눈에 묻혀 있었다. 그 앞에서 작은 산 같은 하얀 털가죽이 천천히 이쪽을 돌아본다'],
      ['nagi', '…저놈이 고개의 바람을 멈춘 기가'],
      ['riko', '저게 눈 먹는 큰 멧돼지…', { ifNoHero: 'nagi' }],
      ['narr', '(로우의 목소리)「저놈은 단단한 물건에 부딪치면 한동안 눈을 돌린다」'],   // v0.6（S4）：このとき、氷の柱を一度光らせる（introFlash）
    ],
    introFlash: { text: '(로우의 목소리)「저놈은 단단한 물건에 부딪치면 한동안 눈을 돌린다」', k: 'icepillar', tip: 'boar' },
    // はじめてねらいを定めた（字幕は画面の aimCaption）／二度目のねらい（ロウの言葉）
    aimCaption: '큰 멧돼지가 콧김을 거칠게 내뿜으며 겨냥을 정했다(다음 턴, 빨간 띠의 줄로 돌진한다)',
    aimSay: [['riko', '빨간 띠…! 저 녀석, 똑바로밖에 못 달려. 띠 밖으로 나가면 안 맞아']],
    aim2Say: [['narr', '(로우의 말이 떠올랐다)「저놈은 약해진 놈부터 노린다」']],
    // 帯が氷の柱で止まっているのを、はじめて見た（画面で一度だけ）
    pillarSay: [['riko', '얼음 기둥에 부딪친다고 나와 있어…! 부딪치면 어떻게 될까']],
    flipCaption: '큰 멧돼지가 눈을 돌렸다! 다음 턴이 끝날 때까지 털가죽이 느슨해져 있다',
    flipSay: [['gard|tobi|sena|nagi', { gard: '지금이다, 몰아쳐라!', tobi: '지금임다! 몰아치면 됨다!', sena: '지금이에요, 몰아쳐요!', nagi: '지금이데이, 몰아치는 기라!' }]],
    bossFallSay: [['riko', '떨어졌다! 위에서 노릴 수 있어']],
    halfSay: [['narr', '큰 멧돼지가 발굽으로 눈을 긁었다. 아직 멈추지 않는다']],
    runeName: '바람소리돌',
    furRunes: { flags: ['w1', 'w2', 'w3'], say: [['narr', '바람이 사당을 불어 지나갔다. 큰 멧돼지의 털가죽에서 서리가 벗겨져 날아간다'], ['nagi', '지금이데이! 이제 못 튕긴데이!']] },
    runeSay: { 1: [['narr', '바람소리돌이 울렸다. 사당의 눈이 조금 날아오른다(1/3)']], 2: [['narr', '바람소리돌이 울렸다. 사당의 눈이 조금 날아오른다(2/3)']] },
    winSay: { 1: [['riko', '해냈다…!'], ['nagi', '……바람. 들려? 돌이 울리고 있어']] },
    hints: [],
    combatHint: [['riko', '빨간 띠가 돌진하는 줄. 옅은 띠는 다음에 노리는 줄이야'], ['riko', '노려지는 건 체력이 가장 낮은 동료. 그 동료가 선 자리로 줄이 정해져'], ['gard', '기둥을 등지고 서라. 돌진하는 턴에 피해라'],
      ['riko', '북쪽 벽까지 달리게 하면 내가 위의 고드름을 떨어뜨릴게'], ['sena', '웅덩이 앞의 얼음 칸을 지나는 줄이면 못 멈추고 떨어져요'], ['tobi', '띠 위에 설치 폭탄임다', { ifTool: 'setbomb' }], ['nagi', '내가 돌을 울리는 동안 저놈을 끌어 둬라']],
    bg: { top: '#262a48', mid: '#464e72', bot: '#121426', ridge: '#20243e', sky: true, snow: true },
    music: 'boss',
  });

  // ======================================================================
  // ギルドの広間（拠点）
  // ======================================================================
  const HUB = {
    id: 'hub', name: '바람개비 길드', W: 12, H: 10,
    hmap: [
      '666666666666',
      '611111111111',
      '611111111111',
      '611111111111',
      '611111111111',
      '611111111111',
      '611111111111',
      '611111111111',
      '611111111111',
      '611111111111',
    ],
    tmap: [
      'xxxxxxxxxxxx',
      'xppppppppppp',
      'xppppppppppp',
      'xppppppppppp',
      'xppppppppppp',
      'xppppppppppp',
      'xppppppppppp',
      'xppppppppppp',
      'xppppppppppp',
      'xppppppppppp',
    ],
    objs: [
      { id: 'board', k: 'deco', sub: 'board', x: 3, y: 1, h: 3 },
      { id: 'shelf', k: 'deco', sub: 'shelf', x: 6, y: 1, h: 3 },
      { id: 'counter1', k: 'deco', sub: 'counter', x: 9, y: 2, h: 1 },
      { id: 'counter2', k: 'deco', sub: 'counter', x: 10, y: 2, h: 1 },
      { id: 'hearth', k: 'deco', sub: 'hearth', x: 1, y: 4, h: 3 },
      { id: 'desk', k: 'deco', sub: 'desk', x: 2, y: 8, h: 1, dir: 2 }, // 引き出しをドーラ側に向け、長辺を西壁と平行に置く。
      { id: 'table1', k: 'deco', sub: 'table', x: 5, y: 5, h: 1 },
      { id: 'table2', k: 'deco', sub: 'table', x: 8, y: 7, h: 1 },
      { id: 'anvil', k: 'deco', sub: 'anvil', x: 10, y: 6, h: 1 },
      { id: 'banner', k: 'deco', sub: 'banner', x: 9, y: 1, h: 3 },
      { id: 'barrel', k: 'deco', sub: 'barrel', x: 11, y: 5, h: 1 },
    ],
    start: [[6, 8, 3]],
    bg: { top: '#1a1424', mid: '#221a2c', bot: '#0e0a14', ridge: '#140e1c', indoor: true },
  };

  // ギルドにいる人（出てくる条件つき）。pos は広間の升
  const PEOPLE = [
    { id: 'mimoza', k: 'mimoza', name: '미모자', role: '접수', x: 9, y: 1, face: 1, when: () => true },
    { id: 'dora', k: 'dora', name: '도라', role: '길드 마스터', x: 1, y: 8, face: 0, when: () => true },
    { id: 'tonbo', k: 'tonbo', name: '톰보', role: '대장장이', x: 11, y: 6, face: 2, when: () => true },
    { id: 'p_gard', k: 'gard', name: '가르드', x: 4, y: 5, face: 0, when: () => true, hero: 'gard' },
    // 風穴の氷室のあとは、机で二枚の石板を並べている（v0.4。07 5章）
    { id: 'p_sena', k: 'sena', name: '세나', x: 2, y: 3, face: 0, when: (p) => !p.done.m11, hero: 'sena' },
    { id: 'p_sena2', k: 'sena', name: '세나', x: 3, y: 8, face: 2, when: (p) => !!p.done.m11, hero: 'sena' },
    { id: 'p_tobi', k: 'tobi', name: '토비', x: 7, y: 7, face: 0, when: (p) => p.roster.includes('tobi'), hero: 'tobi' },
    { id: 'hans', k: 'hans', name: '한스', role: '밭 주인', x: 6, y: 5, face: 2, when: (p) => !!p.done.m1 },
    { id: 'kid', k: 'kid', name: '펙', role: '마을 아이', x: 4, y: 2, face: 3, when: (p) => !!p.done.m2 },
    { id: 'bolo', k: 'miner', name: '볼로', role: '광부', x: 8, y: 8, face: 3, when: (p) => !!p.done.m3 },
    { id: 'dan', k: 'miner', name: '단', role: '광부', x: 9, y: 7, face: 2, when: (p) => !!p.done.m3 },
    { id: 'elder', k: 'elder', name: '요시노', role: '강변 마을의 촌장', x: 7, y: 4, face: 1, when: (p) => !!p.done.m5 },
    // 第二章（v0.3）
    { id: 'turu', k: 'turu', name: '츠루', role: '고갯길 찻집 안주인', x: 2, y: 5, face: 3, when: (p) => !!p.done.m7 },
    { id: 'p_nagi', k: 'nagi', name: '나기', x: 10, y: 4, face: 2, when: (p) => p.roster.includes('nagi'), hero: 'nagi' },
    { id: 'hiba', k: 'hiba', name: '히바', role: '바람지기 마을의 촌장', x: 3, y: 7, face: 2, when: (p) => !!p.done.m8 },
    // 第二章　峠の三つの依頼（v0.4。07 5章）
    { id: 'gohei', k: 'fisher', name: '고헤이', role: '거울 호수의 어부', x: 10, y: 8, face: 2, when: (p) => !!p.done.m9 },
    { id: 'mitsu', k: 'mitsu', name: '미츠', role: '어부의 아이', x: 11, y: 8, face: 2, when: (p) => !!p.done.m9 },
    { id: 'hanzo', k: 'hanzo', name: '한조', role: '관문 책임자', x: 7, y: 2, face: 1, when: (p) => !!p.done.m10 },
    { id: 'otane', k: 'otane', name: '오타네', role: '어부의 아내', x: 0, y: 0, face: 1, when: () => false },   // 帰還の場面で話すだけ（広間には来ない）
    // 第二章　灰色の狼（v0.5。07 5章）：ロウはドーラの机のそば、キヌはその近く
    { id: 'rou', k: 'rou', name: '로우', role: '「회색 늑대」의 두목', x: 1, y: 7, face: 0, when: (p) => !!p.done.m12 },
    { id: 'kinu', k: 'kinu', name: '키누', role: '「회색 늑대」의 신참', x: 2, y: 9, face: 3, when: (p) => !!p.done.m12 },
  ];

  // 会話（新しい順に条件を見る。first は一度だけの話）
  const TALK = {
    mimoza: [
      // 第二章　灰色の狼・頂の祠（v0.5）
      { when: (p) => p.chapter2Done, text: ['고개에 바람이 돌아왔다고 온 마을이 그 얘기뿐이에요', '남은 의뢰도 언제든 받을 수 있어요. 제3장은…후후, 조금만 기다려 주세요'] },
      { when: (p) => p.done.m12, text: ['정상 사당 의뢰, 붙여 놨어요. 로우 씨 일행이 당한 상대예요. …조심하세요', '얼음 폭포 쪽은 실력에 자신 있을 때만 해도 돼요'] },
      // 第二章　峠の三つの依頼（v0.4）
      { when: (p) => trioDone(p) >= 2, text: ['바위터 쪽에서 늑대 울음소리랑 사람의 피리 소리가 났다는 소식이 와 있어요', '남은 고개 의뢰도 언제든 받을 수 있어요'] },
      { when: (p) => p.done.m8, text: ['고개에서 의뢰가 세 개나 와 있어요. 호수, 관문, 바람굴. 어디부터 갈래요?', '어느 걸 먼저 하느냐에 따라 톰보 씨 대장간에 놓이는 도구도 달라지는 것 같아요'] },
      { when: (p) => p.done.m7, text: ['츠루 씨의 차, 마셨어요? 고개를 넘어온 사람은 다들 마음이 놓이는 맛이래요'] },
      { when: (p) => p.chapterDone && !p.done.m7, text: ['북쪽 고개 기슭의 찻집에서 의뢰가 와 있어요. 눈 덮인 땅이에요. 따뜻하게 입고 가세요'] },
      { when: (p) => p.chapterDone, text: ['후후, 제1장 끝…이라고 할 줄 알았죠? 리코 군의 의뢰 수첩에는 아직 빈 페이지가 많아요'] },
      { when: (p) => p.done.m4 && p.done.m5 && !p.done.m6, text: ['큰 거북 건은 길드 전체의 주목거리예요. 조심하세요'] },
      { when: (p) => p.roster.includes('tobi'), text: ['토비 군 등록은 해 뒀어요. 의뢰 게시판에 새 의뢰가 세 개나! 누구랑 갈지 고민되겠네요'] },
      { when: (p) => p.done.m2, text: ['다른 세 사람 조는 다들 먼 곳 의뢰에 나가 있어요. 북쪽 고개로 간 「회색 늑대」 조는 아직 소식이 없네요', '마을 근처 의뢰는 당분간 리코 군 일행이 의지예요'] },
      { when: (p) => p.done.m1, text: ['의뢰 게시판 봤어요? 의뢰를 해내면 새 의뢰가 들어와요'] },
      { when: () => true, text: ['바람개비 길드에 잘 오셨어요! …라고 해도 리코 군은 이미 알겠네요. 의뢰는 뒤쪽 의뢰 게시판에서요'] },
    ],
    dora: [
      { when: (p) => p.chapter2Done, text: ['고개에 바람이 돌아왔구나. …나기의 부채, 꽤 기운이 좋아졌잖아', '야샤의 발자국은 안개 골짜기로 향했어. 그 애라면 또 무리하고 있을 거다'] },
      { when: (p) => p.done.m12, text: ['로우가 돌아와서 길드가 시끌벅적해졌다', '정상 사당의 큰 멧돼지…똑바로 돌진해 온다더군. 잘 보고 다녀와라'] },
      { when: (p) => p.done.m7, text: ['고개 찻집의 츠루와는 오랜 지인이야. 그 사람 차로 몇 번이나 되살아났지', '회색 늑대도 그 찻집을 지났을 거다. …고개 조사, 부탁한다'] },
      // 第一章の結末のあと（v0.3 で第二章へつなぐ。v0.2 の「続きは、また明日だ」の翌日）
      { when: (p) => p.chapterDone, text: ['북쪽 고개 너머에서 편지가 왔다. 「바람이 멎은 골짜기가 또 있다」더구나', '회색 늑대의 두목은 로우라는 녀석이다. 가르드와 내 옛 동료지', '고개 기슭 찻집에서 의뢰가 왔다. 고개 조사와 회색 늑대의 행방. 너희에게 맡긴다'] },
      { when: (p) => p.rank >= 3, text: ['솜씨 좋은 이들이군. 가르드, 너랑 팀 짜던 시절이 생각나는구나', '큰 거북 소문은 들었겠지. 준비되면 다녀와라'] },
      { when: (p) => p.roster.includes('tobi'), text: ['토비는 광산 마을의 발파공이다. 거칠어 보여도 일은 꼼꼼하다', '셋이서 가는 건 변함없다. 누구를 데려갈지는 네가 정해라'] },
      { when: (p) => p.rank >= 2, text: ['어엿한 카드가 잘 어울리는구나. 의뢰의 격도 올라간다'] },
      { when: () => true, text: ['리코, 오늘부터 정식 모험가다. 세 명이 한 조가 우리 규칙이다', '가르드와 세나는 마침 손이 비어 있다. 사이좋게 해라'] },
    ],
    tonbo: [
      { when: () => true, text: ['어이, 리코. 의뢰로 번 은화로 동료의 도구를 단련해 주마'] },
    ],
    gard: [
      { when: (p) => p.done.m12, text: ['로우 녀석, 팔을 다쳐도 입만은 살아 있군', '…뭐, 살아 있어 줘서 다행이다'] },
      { when: (p) => p.up.gauntlet2, text: ['곰 건틀릿인가. 두 마리가 늘어서면 한꺼번에 밀 수 있다', '…내 젊은 시절에 이게 있었더라면'] },
      { when: (p) => p.chapterDone, text: ['좋은 의뢰뿐이었다', '…로우 녀석, 소식도 안 보내고. 북쪽 고개인가'] },
      { when: (p) => p.roster.includes('nagi'), text: ['나는 못 날리는 건가. …그런가, 무거워서냐'] },
      { when: (p) => p.done.m6, text: ['큰 거북인가. 내가 젊을 땐 저런 놈은 만난 적이 없다'] },
      { when: (p) => p.up.gauntlet, text: ['이 건틀릿이라면 바위 인형이라도 되밀 수 있다. 톰보 녀석, 일 하나는 잘한다'] },
      { when: (p) => p.roster.includes('tobi'), text: ['토비의 폭파인가. 내 「밀기」와 비슷한 듯하지만 다르다. 한 번에 뭐든 날려 버린다'] },
      { when: (p) => p.done.m1, text: ['도라와는 옛날에 팀을 짰었지. 그 녀석한테서 「허리 조심해라」라는 소리를 듣는 나이가 됐군'] },
      { when: () => true, text: ['나는 가르드. 무거운 걸 옮기는 게 일이다. 잘 부탁한다, 리코'] },
    ],
    sena: [
      // 風穴の氷室のあと：机で二枚の石板を並べて、読みあげる（07 5章）
      { when: (p) => p.done.m11, text: ['두 석판을 나란히 놓으면…「바람의 돌이 잠들면 파수꾼이 깨어난다」', '그리고 두 번째에는 「돌을 잠재우는 자가 있다. 바람을 모아 가져간다」', '읽지 못하는 곳이 아직 절반 있어요. …누가, 무엇 때문에'] },
      { when: (p) => p.up.staff2, text: ['서리 지팡이라면 바닥을 얼릴 수 있어요. 단 가장자리까지 얼음 길을 만들면 민 물건은 가장자리 밖까지', '카드 위 버튼으로 물·적/얼음덩이/바닥을 바꿔요'] },
      { when: (p) => p.chapterDone, text: ['석판에는 아직 읽지 못하는 글자가 많아요. …이어지는 걸 같이 읽으러 가지 않을래요'] },
      { when: (p) => p.done.m4, text: ['바람개비 석판…. 이 마을의 풍향계도 옛사람의 장치였는지도 몰라요'] },
      { when: (p) => p.up.staff, text: ['빙정 지팡이라면 마른 바닥에도 얼음을 만들 수 있어요. 발판도 벽도 돼요'] },
      { when: (p) => p.roster.includes('tobi'), text: ['토비 씨의 폭풍, 계산해 봤어요. 상하좌우로 한 칸씩. …예쁜 모양이에요'] },
      { when: () => true, text: ['세나예요. 학원에서 오래된 유적을 조사하고 있어요. …모험은 아직 두 번째예요'] },
    ],
    tobi: [
      { when: (p) => p.up.setbomb, text: ['설치 폭탄은 적이 올 칸에 미리 놔두면 됨다. 적이 움직임을 끝내면 쾅!', '빨간 선을 보고 어디로 올지 읽는 게 요령임다'] },
      { when: (p) => p.chapterDone, text: ['길드는 매일이 축제임다! 다음 의뢰도 불러 주십쇼'] },
      { when: (p) => p.roster.includes('nagi'), text: ['나기 씨의 부채로 나는 거, 안 무섭슴까…? 저는 사양하고 싶슴다'] },
      { when: (p) => p.up.bigbomb, text: ['큰 폭탄은 두 칸까지 날아감다. …제 입으로 말하긴 뭣하지만 대단함다'] },
      { when: () => true, text: ['토비임다! 채석장에서 도와주신 은혜, 폭파로 갚겠슴다', '…높은 곳은 조금 약함다'] },
    ],
    turu: [
      { when: (p) => p.done.m8, text: ['자, 따뜻한 거 마시고 가요', '나기가 길드에 들어갔다면서요? 그 애의 바람, 분명 고개에도 닿을 거예요'] },
      { when: () => true, text: ['자, 따뜻한 거 마시고 가요', '고개 위는 아직 바람이 멈춘 그대로래요. 마을 아이가 혼자서 애쓰고 있나 봐요'] },
    ],
    nagi: [
      { when: (p) => p.up.fan, text: ['큰 부채, 바람이 좋데이. 3칸 앞까지 간다 아이가', '…톰보 아저씨한테 고맙다고 전해 주이소'] },
      { when: () => true, text: ['내 부채는 가벼운 물건도 적도 동료도 2칸 앞으로 옮길 수 있데이. 2단 위로도, 골짜기 너머로도', '근데 무거운 건 못 옮기고 내 자신도 못 옮긴다. …그래서 빚이 생겨 버린다 아이가'] },
    ],
    hiba: [{ when: () => true, text: ['바람은 부르는 것이다. 기다리는 것이 아니다', '나기를 잘 부탁드립니다'] }],
    // 第二章　灰色の狼（v0.5）。ロウの「弱ったやつから、ねらう」は、m14 の地図の中で語りとして思い出す言葉（m14 の9章）
    rou: [
      { when: (p) => p.chapter2Done, text: ['야샤는 안개 골짜기로 내려갔겠지', '…그 녀석이 돌아올 때까지 나는 여기서 팔을 고친다. 도라의 차는 맛이 없지만'] },
      { when: () => true, text: ['고개 정상 사당에 큰 멧돼지가 있다. 바람의 돌을 눈으로 묻어 놨다', '저놈은 약해진 놈부터 노린다. …기억해 둬라'] },
    ],
    kinu: [{ when: () => true, text: ['피리 연습하고 있어요. …언젠가 도움이 되도록', '로우 씨 팔도 많이 좋아졌어요'] }],
    // 第二章　峠の三つの依頼（v0.4）
    gohei: [{ when: () => true, text: ['말린 생선, 선반에 놔뒀다. …호수 얼음은 아직 이상하게 갈라진다', '바람이 멎은 뒤로 호수 물의 움직임이 이상하다'] }],
    mitsu: [{ when: () => true, text: ['있잖아 있잖아, 얼음 위로 미끄러뜨려서 길을 만든 거 대단했어!', '나도 크면 길드에 들어갈 수 있어?'] }],
    hanzo: [{ when: () => true, text: ['통행증을 가져왔습니다. 이걸로 고개는 언제든 지나가실 수 있습니다', '눈 도깨비 무리, 그렇게 많은 건 처음이었습니다'] }],
    hans: [{ when: () => true, text: ['밭은 완전히 원래대로야. 보답으로 제일 큰 호박을 가져왔어. 선반에 장식해 줘'] }],
    kid: [
      { when: (p) => p.roster.includes('tobi'), text: ['토비 형 폭파, 보고 싶어! 쾅 하는 거!'] },
      { when: () => true, text: ['나 펙이야! 크면 리코 형 같은 모험가가 될 거야'] },
    ],
    bolo: [{ when: () => true, text: ['너희가 없었으면 지금쯤 바위 속이다. 채석장 녀석들 다 같이 건배하러 왔다'] }],
    dan: [{ when: () => true, text: ['토비 녀석, 길드에 들어갔다면서. 그 녀석의 폭파는 마을 제일이다'] }],
    elder: [{ when: () => true, text: ['쌀 창고를 지켜 줘서 고맙소. 마을에서 감사의 깃발을 가져왔습니다'] }],
  };

  // ---------- 依頼板 ----------
  // need: どの力があると進めやすいか（画面に出す事前情報）。say: 仲間のひとこと（だれと行くかの手がかり）
  const REQUESTS = [
    {
      id: 'm1', map: 'm1', title: '밭을 망치는 도깨비', kind: '퇴치', client: '밭 주인 한스', area: '카자미 언덕 밭', stars: 1,
      type: 'A',   // 依頼の型（04 6.4）
      text: '우리 계단밭에 도깨비가 세 마리나 눌러앉아 버렸어. 호박은 갉아 먹지, 울타리는 부수지…. 쫓아내 줘!',
      goal: '계단밭 위의 도깨비를 3마리 쓰러뜨린다', reward: { coins: 80, merit: 1 }, trophy: 'pumpkin',
      features: ['높은 단차', '골짜기', '연못'], need: '밀기·갈고리 밧줄·얼리기, 모두 쓸 곳이 있다',
      unlock: () => true, fixed: true,
      say: { gard: '첫 의뢰인가. 어깨 힘 빼고 가라', sena: '잘 부탁드려요, 리코 씨', tobi: '나무 상자라면 폭파로도 움직일 수 있슴다!', nagi: '단 위로는 내가 누구든 옮길 수 있데이' },
    },
    {
      id: 'm2', map: 'm2', title: '망루의 뿔피리', kind: '보물 회수', client: '마을의 유지', area: '카자미 동쪽 망루', stars: 1,
      text: '동쪽의 낡은 망루에 마을의 뿔피리가 버려진 채로다. 해골 궁수가 어슬렁거린다. 뿔피리를 가져와 줬으면 한다.',
      goal: '탑 꼭대기의 뿔피리를 손에 넣는다', reward: { coins: 120, merit: 1, item: 'rope2' }, trophy: 'flag',
      features: ['해자', '높은 탑', '해골 궁수'], need: '해자를 건너기·탑을 오르기',
      unlock: (p) => !!p.done.m1, fixed: true,
      type: 'A',   // 自由編成（04 6.4）。v0.3.3：東の庭の鉄の輪で、凍らせる仲間がいなくても渡れる（長い鉤縄）
      say: { gard: '탑인가. 높은 곳의 궁수는 만만치 않다', sena: '해자는 제가 얼릴게요', tobi: '탑 위의 나무 상자라면 폭파로 떨어뜨릴 수 있슴다', nagi: '해자는 폭이 2칸…. 건너편으로 옮기려면 큰 부채가 있으면 좋겠는데' },
    },
    {
      id: 'm3', map: 'm3', title: '채석장 낙반 사고', kind: '구조·급함', client: '채석장 반장', area: '카자미 북쪽 채석장', stars: 2,
      text: '【급함】채석장에서 낙반이다! 광부 두 명과 젊은 발파공이 한 명 남겨졌다. 누가 좀 부탁한다!',
      goal: '남겨진 3명을 짐마차까지 데려다준다', reward: { coins: 150, merit: 2 }, trophy: 'stone',
      features: ['금 간 바위', '바위 턱', '얼어붙는 폭포'], need: '찾는 것만이 아니라 돌아올 길도 만든다',
      unlock: (p) => !!p.done.m2, fixed: true, noPick: ['tobi'],   // 受けなおしでも、トビは岩棚にいる側なので選べない
      type: 'C',   // 物語・同行：トビは岩棚にいる側（noPick）。v0.3.3：ガルド＋ナギも、大うちわなしで帰せる（06 3.4）
      say: { gard: '서둘러라. 부상자는 밧줄로는 못 옮긴다. 걸을 수 있는 길을 만들어 줘야 한다', sena: '돌아올 길…. 얼음 단이라면 걸어서 내려올 수 있어요', nagi: '받침대 위로는 내가 옮길 수 있데이. …근데 부상자는 못 옮긴다' },
    },
    {
      id: 'm4', map: 'm4', title: '바람개비 유적', kind: '유적 조사', client: '학원(세나의 스승)', area: '북쪽 언덕의 오래된 유적', stars: 2,
      text: '북쪽 언덕 유적의 문 안쪽에 「바람개비 석판」이 있다고 한다. 문은 네 개의 장치로 열린다고 전해진다. 조사해 와 주길 바란다.',
      goal: '네 개의 장치 중 세 개를 움직여 안쪽 석판을 손에 넣는다', reward: { coins: 150, merit: 2 }, trophy: 'tablet',
      features: ['과녁', '서리 수정', '무게 바닥', '봉인석', '바위 인형'], need: '장치마다 맞는 힘이 다르다(세 개면 된다)',
      unlock: (p) => !!p.done.m3,
      // 力の条件（装置の数。04 6.2・6.4）：その組が動かせる、異なる装置が三つ。v0.3.3 の封印石のレバー（引き鉤）で、いまの仲間の六組はどれも届く
      type: 'B', cond: { k: 'devices', need: 3, text: '문의 장치를 세 개 움직일 수 있는 두 사람을',
        list: [{ name: '과녁', by: ['shoot'] }, { name: '서리 수정', by: ['freeze'] }, { name: '무게 바닥', by: ['push', 'blast'] }, { name: '봉인석', by: ['blast', 'pull'] }] },
      say: { gard: '무게 바닥이라면 돌을 밀어서 올려 줄 수 있어', sena: '서리 수정…. 저라면 얼려서 등불을 켤 수 있어요', tobi: '봉인석이라면 부술 수 있슴다. 돌 블록도 날려 버릴 수 있슴다', nagi: '돌 블록은 너무 무거워서 내는 못 옮긴다. 가벼운 물건이 있으면 좋겠는데' },
    },
    {
      id: 'm5', map: 'm5', title: '강변 마을의 쌀 창고', kind: '방어', client: '강변 마을의 촌장 요시노', area: '카자미강 마을', stars: 2,
      type: 'A',   // 依頼の型（04 6.4）
      text: '도둑 도깨비 무리가 밤마다 쌀 창고를 노립니다. 오늘 밤이 고비예요. 부디 쌀가마를 지켜 주세요.',
      goal: '세 번의 파도를 견뎌 쌀가마를 지킨다(한 가마라도 남으면 성공)', reward: { coins: 150, merit: 2, perSack: 20 }, trophy: 'banner',
      features: ['다리', '징검돌', '물살이 빠른 강', '건널목의 큰 바위'], need: '건널목에서 막기·늘어선 곳으로 큰 바위 굴리기',
      unlock: (p) => !!p.done.m3,
      say: { gard: '다리 앞에 큰 바위가 있다. 늘어선 곳으로 굴리면 한꺼번에다', sena: '다리 출구에서 얼리면 길이 막혀요. 뒤의 도깨비는 다리를 지나지 못해요', tobi: '큰 바위 뒤에서 폭파하면 다리를 지나 굴러감다!', nagi: '다리 위의 도깨비라면 내가 강으로 날려 주께' },   // v0.3：「うしろが橋の上に並びます」は、ほかの渡り口へ回る・その場で待つため、言いまわしを直した（設計の意図は同じ）
    },
    {
      id: 'm6', map: 'm6', title: '바위 먹는 큰 거북', kind: '강적 토벌·급함', client: '길드 마스터·도라', area: '바람개비 골짜기의 원형 무대', stars: 3,
      type: 'A',   // 依頼の型（04 6.4）
      text: '【급함】바람개비 골짜기에 바위를 먹는 큰 거북이 나타났다. 골짜기의 바람이 멎고 마을의 풍향계도 돌지 않는다. 솜씨 좋은 셋이서 멈추고 와라.',
      goal: '바위 먹는 큰 거북을 쓰러뜨린다', reward: { coins: 200, merit: 3 }, trophy: 'shell', final: true,
      features: ['세 단의 원형 무대', '중간 단 좌우의 큰 바위', '등껍질(뒤집으면 통한다)'], need: '큰 거북은 노린 동료 옆에서 멈춘다. 큰 바위 줄로 유인하기·단에서 떨어뜨리기',
      unlock: (p) => !!p.done.m4 && !!p.done.m5,
      say: { gard: '중간 단 끝에 큰 바위가 있다. 그 길목에서 큰 거북을 멈춰 줘. 내가 굴리마', sena: '얼리면 밀 때 미끄러져요. 뒤집혀 있는 동안은 서리도 배에 통해요', tobi: '큰 바위 뒤에서 폭파하면 끝에서 끝까지 굴러감다. 큰 거북도 가장자리라면 폭풍으로 떨어짐다', nagi: '큰 거북은 너무 무거워서 내 부채로는 안 움직인다. 주변 도깨비는 맡겨 두이소' },
    },
    // ---------- 第二章「北の峠の風」（v0.3） ----------
    {
      id: 'm7', map: 'm7', title: '고갯길 찻집의 짐', kind: '짐 회수', client: '고갯길 찻집의 츠루', area: '북쪽 고개·기슭 찻집길', stars: 2, chapter: 2,
      type: 'A',   // 依頼の型（04 6.4）
      text: '고개 기슭에서 찻집을 하는 츠루라우. 눈 도깨비가 겨울나기 짐이랑 우리 찻주전자를 가져가 버렸어. 짐은 됐어. 찻주전자만은 되찾아 주렴. 그게 없으면 고개를 넘는 사람한테 차를 못 내줘',
      goal: '눈 도깨비 야영지에서 찻주전자를 되찾는다', reward: { coins: 140, merit: 2 }, trophy: 'teacup',
      features: ['깊은 눈', '고드름', '시내', '도개교'], need: '눈 속은 발이 무겁다(흙길을 걷는다). 고드름은 쏘면 떨어진다',
      unlock: (p) => !!p.chapterDone,
      say: { gard: '눈이라. 내 발은 더 느려지겠군. 길을 골라서 걷겠다', sena: '시내는 제가 얼릴게요. …고드름도 신경 쓰이네요', tobi: '벼랑의 금 간 바위는 제게 맡기면 됨다. 눈도 폭풍으로 날아감다', nagi: '눈 덮인 고개는 내 앞마당 같은 기라. …찻집 츠루 씨, 잘 지내시려나' },
    },
    {
      id: 'm8', map: 'm8', title: '바람지기 마을', kind: '장치', client: '바람지기 마을의 촌장 히바', area: '북쪽 고개·바람지기 마을', stars: 2, chapter: 2,
      type: 'C',   // 依頼の型（04 6.4）
      text: '바람지기 마을의 촌장 히바라 하오. 고개의 바람이 멎어 마을 풍차가 돌지 않소. 바람소리돌을 세 개 울리면 마을에 바람을 부를 수 있을 터. 손녀 나기가 가겠다고 우기는데 요즘은 눈늑대도 나오오. 부디 그 아이와 함께',
      goal: '마을 둘레의 바람소리돌을 세 개 모두 울린다(나기가 동행한다)', reward: { coins: 160, merit: 2 }, trophy: 'windmill',
      features: ['바람소리돌', '골짜기 건너편 강가', '도개교', '눈늑대(단을 오른다)'], need: '나기의 「부채질」은 가벼운 물건이나 동료를 2칸 앞으로 옮긴다. 나기 자신은 못 옮긴다',
      // まだナギに出会っていないとき（初めて）の手がかりと、仲間のひとこと。力の話は、里で出会ってから（v0.3.2）
      needFirst: '바람소리돌 울리는 법은 마을 아이 나기가 안다고 한다. 눈늑대는 단을 올라온다',
      unlock: (p) => !!p.done.m7,
      guest: 'nagi', noPick: ['nagi'],   // 里の子ナギが、同行のゲスト（4人目）。初めては里で出会ってから加わり、受けなおしでは、はじめから同行（選ぶ側には出ない）
      say: { gard: '단을 오르는 늑대인가. 높은 곳에 있어도 방심하지 마라', sena: '바람소리돌…. 바람개비 유적의 장치와 같은 구조일까요', tobi: '부, 부채로 사람을 날린다니…저는 사양하고 싶슴다' },
      sayFirst: { tobi: '마을 촌장의 손녀임까. 눈늑대가 나온다면 제가 정신 차려야 됨다' },
    },
    // ---------- 第二章　峠の三つの依頼（v0.4。m8 のあと、好きな順に。二つ済ませると次の依頼の予告） ----------
    {
      id: 'm9', map: 'm9', title: '얼음 호수의 어부 오두막', kind: '구조', client: '어부의 아내 오타네', area: '북쪽 고개·거울 호수', stars: 2, chapter: 2,
      // 力の条件（04 6.2・6.4）：物を動かす仲間が一人（押す・発破・あおぐ）。いまの仲間の六組は、どれも満たす
      type: 'B', cond: { k: 'ability', any: ['push', 'blast', 'waft'], who: '물건을 움직일 수 있는 동료', text: '호수에 길을 만들 수 있는, 물건을 움직일 수 있는 사람을' },
      smith: 'sena',   // 帰ると：鍛冶屋に、だれの新しい道具が並ぶか（03 8章。力の中身は書かない）
      text: '거울 호수의 오타네예요. 바람이 멎은 뒤로 얼음이 이상하게 갈라져서…. 우리 양반이랑 아들 미츠가 오두막째 작은 섬에 갇혔어요. 호수에는 물의 정령도 나와요. 부디 두 사람을 강가로',
      goal: '작은 섬의 두 사람을 짐마차까지 데려다준다', reward: { coins: 180, merit: 3 }, trophy: 'fish',
      features: ['갈라진 얼음 호수', '강가의 나무 상자', '둑의 눈덩이', '물의 정령'], need: '얼음 위로 민 물건은 미끄러져 물에 가라앉아 징검돌이 된다',
      unlock: (p) => !!p.done.m8,
      say: { gard: '얼음 위는 민 물건이 안 멈춘다. …그걸 쓰는 거로군', sena: '물이라면 제가 얼릴게요. …물살이 있는 곳은 얼지 않지만요. 물의 정령은 물째로 가둘 수 있어요', tobi: '눈덩이라면 멀리서도 굴릴 수 있슴다', nagi: '내라면 나무 상자를 얼음 위로 던져 넣을 수 있데이. 미끄러져 간다' },
    },
    {
      id: 'm10', map: 'm10', title: '눈 비탈 요격전', kind: '퇴치', client: '관문 책임자 한조', area: '북쪽 고개·관문 비탈', stars: 2, chapter: 2,
      type: 'A',   // 自由編成（戦い）。転がす物を使えば、どの組でも勝てる。使わなくても勝てる組がある（v0.6・S8）
      smith: 'gard',
      text: '관문 책임자 한조라 합니다. 골짜기의 눈 도깨비가 오늘 밤에라도 대군으로 올라올 겁니다. 비탈 위에 눈덩이와 큰 바위를 늘어놓았지만 굴릴 일손이 없습니다. 부디 힘을 빌려주십시오',
      goal: '비탈을 올라오는 적을 세 파 모두 쓰러뜨린다', reward: { coins: 180, merit: 3 }, trophy: 'pass',
      features: ['다섯 줄기 골짜기', '비탈 위의 눈덩이와 큰 바위', '대군'], need: '눈덩이는 눈 위를 구를수록 커진다. 적이 늘어서기를 기다렸다가 굴려라',
      unlock: (p) => !!p.done.m8,
      // セナのひとこと：設計の「ほかの列へ回ってきます」は、凍らせた先頭のうしろの敵の動きを確かめて決める（VERIFICATION_v0.4.md）
      say: { gard: '굴릴 물건이 다섯 개인가. 팔이 근질거리는군', sena: '선두를 얼리면 그 골짜기 줄기는 막힌다. 다른 줄로 돌아서 온다', tobi: '뒤에서 폭파하면 멀리서도 굴릴 수 있슴다!', nagi: '눈덩이라면 내가 비탈로 던져 넣을 수 있데이. 큰 바위는…무거워서 무리다' },
    },
    {
      id: 'm11', map: 'm11', title: '바람굴 얼음 저장고', kind: '유적 조사', client: '학원의 유즈리하(편지)', area: '북쪽 고개·바람굴', stars: 3, chapter: 2,
      // 力の条件（装置の数。04 6.2・6.4）：その組が動かせる、異なる装置が四つ。リコの的・レバーに、仲間の装置を一つずつ
      type: 'B', cond: { k: 'devices', need: 4, text: '문의 등불을 네 개 켤 수 있는 두 사람을',
        list: [{ name: '과녁', by: ['shoot'] }, { name: '레버', by: ['pull'] }, { name: '서리 수정', by: ['freeze'] }, { name: '봉인석', by: ['blast'] }, { name: '바람소리돌', by: ['waft'] }, { name: '무게 바닥', by: ['push', 'blast'] }] },
      smith: 'tobi',
      text: '세나에게, 그리고 바람개비 길드 여러분께. 바람개비 석판에는 짝이 되는 한 장이 있고, 북쪽 고개 바람굴 안쪽 얼음 저장고에 모셔져 있다고 옛 기록에 있습니다. 문은 여섯 등불로 열린다고 합니다. 부디 확인해 주세요.―학원 유즈리하',
      goal: '여섯 개의 장치 중 네 개를 움직여 안쪽 석판을 손에 넣는다', reward: { coins: 180, merit: 3 }, trophy: 'tablet2',
      features: ['과녁', '레버', '서리 수정', '봉인석', '바람소리돌', '무게 바닥', '얼음 바위 인형(얼지 않음)', '얼음 바닥과 골짜기'], need: '리코의 장치가 둘. 동행하는 두 사람의 장치가 하나씩. 합쳐서 넷',
      unlock: (p) => !!p.done.m8,
      say: { gard: '무게 바닥이라면 돌을 밀어서 떨어뜨려 줄 수 있다. …얼음 인형인가. 가장자리로 몰면 내가 밀어 떨어뜨린다', sena: '서리 수정은 제가. …얼지 않는 적. 제 얼음은 바닥이나 부딪칠 물건에 쓰게 될 것 같아요', tobi: '봉인석이랑 돌 블록도 됨다. 얼음 위라면 폭풍으로 어디까지든 미끄러짐다', nagi: '바람소리돌이 있다꼬? 내 차례 아이가. 단 위로는 나무 상자를 발판으로 써야 되겠데이' },
    },
    // ---------- 第二章　灰色の狼（v0.5。峠の三つの依頼のうち二つのあと） ----------
    {
      id: 'm12', map: 'm12', title: '회색 늑대의 발자국', kind: '호위', client: '길드 마스터·도라', area: '북쪽 고개·세 단 바위터', stars: 3, chapter: 2,
      type: 'A',   // 自由編成（探索）。リコの引き鉤だけで、近道を両方ひらける。この手で、どの組でも果たせる。近道を作らずに全滅させる手は腕だめし（どの組でも通るとは約束しない。v0.6・S8）
      smith: 'riko',
      text: '북쪽 고개 세 단 바위터에서 늑대 울음소리와 호루라기 피리 소리가 났다고 한다. 그 피리는 회색 늑대의 키누 거야. 로우 일행은 살아 있어. 데리러 가 줘.―도라',
      goal: '로우와 키누를 찾아 짐마차까지 데려다준다', reward: { coins: 220, merit: 3, charm: 'c_fang' }, trophy: 'wolfscarf',
      features: ['세 단 바위터(3단 벼랑)', '눈늑대 무리', '폭포', '금 간 바위', '나무 상자'], need: '부상자는 3단 벼랑을 못 내려간다. 중간에 한 단 있으면 내려갈 수 있다. 만든 지름길은 늑대에게도 지름길. 무리는 하나가 아니다',
      unlock: (p) => trioDone(p) >= 2,
      say: { gard: '로우는 나와 도라의 옛 동료다. …데리러 간다', sena: '폭포를 얼리면 부상자도 걸을 수 있는 얼음 단이 돼요', tobi: '금 간 바위는 부수면 잔해 단이 됨다. 부수는 건 여기다 싶을 때 하면 됨다', nagi: '나무 상자를 벼랑 중간에 두면 단이 될 기다. 늑대가 올라오면 내가 떨어뜨리께' },
    },
    // ---------- 第二章のしめくくり（v0.5。m12 のあと） ----------
    {
      id: 'm14', map: 'm14', title: '눈 먹는 큰 멧돼지', kind: '강적 토벌', client: '길드 마스터·도라', area: '북쪽 고개·정상의 바람 사당', stars: 4, chapter: 2,
      type: 'A',   // 自由編成（戦い）。共通の仕かけ（氷の柱・つらら・くぼ地の氷・雪玉）だけで、どの組にも勝ち筋がある（04 6.4）
      text: '정상 사당에 눈을 먹는 큰 멧돼지가 있다. 로우 일행을 당하게 한 건 그놈이다. 바람의 돌을 눈으로 묻고 있어. …똑바로 돌진해 온다더라. 잘 보고 다녀와.―도라',
      goal: '눈 먹는 큰 멧돼지를 쓰러뜨린다', reward: { coins: 300, merit: 4 }, trophy: 'boartusk', final: 2,
      features: ['얼음 기둥', '북쪽 벽의 고드름', '동쪽 웅덩이(가장자리에 얼음)', '서쪽 선반의 눈덩이', '바람소리돌'], need: '큰 멧돼지는 겨냥한 뒤 돌진한다. 돌진하는 줄은 앞 턴에 보인다',
      unlock: (p) => !!p.done.m12,
      say: { gard: '똑바로 오면 읽을 수 있다. 내가 앞에 서마. 너희는 부딪칠 물건을 준비해라', sena: '얼리면 돌진을 한 턴 늦출 수 있어요. 가장자리 앞을 얼리면 못 멈추고 떨어질 거예요', tobi: '오는 줄에 놔 두면 됨다. 밟으면 쾅임다', nagi: '사당의 바람소리돌, 세 개 다 울려 주께. 바람이 돌아오면 저놈의 서리도 벗겨질 기다' },
    },
    // 任意の高難度（v0.5。m12 のあと、かつ ★6。大猪のあとでも受けられる）
    {
      id: 'm13', map: 'm13', title: '얼음 폭포 위의 둥지', kind: '퇴치(고난도)', client: '로우', area: '북쪽 고개·얼음 폭포', stars: 5, chapter: 2,
      type: 'A',   // 自由編成（戦い）。どの組にも達成の手はあるが、編成による難しさの差は大きいままにする（04 6.4）
      text: '얼음 폭포 바위 턱에 얼음 인형이 둥지를 틀고 있다. 우리는 손을 못 댔다. 단이 셋, 가장자리는 얼음이다. 실력에 자신 있으면 가 봐라.―로우',
      goal: '얼음 폭포 바위 턱의 적을 모두 쓰러뜨린다', reward: { coins: 260, merit: 4 }, trophy: 'iceflower', optional: true,
      features: ['세 단 바위 턱(단차 3)', '가장자리 얼음', '얼음 바위 인형 4마리', '높은 곳의 궁수', '위 단의 큰 바위'], need: '얼지 않는 무거운 적은 가장자리 얼음으로 유인해 떨어뜨린다. 떨어진 곳에도 가장자리가 있다. 둥지는 하나. 발을 들이면 전부 깨어난다',
      unlock: (p) => !!p.done.m12 && (p.rank || 1) >= 6,
      say: { gard: '가장자리로 불러서 떨어뜨린다. …두 번 떨어뜨리면 아무리 그래도 깨지겠지', sena: '제 얼음은 안 통해요. 발 묶기와 부딪칠 물건 쪽으로 돌릴게요', tobi: '세 단 분량, 날려 버리겠슴다!', nagi: '내는 늑대를 떨어뜨린다. 인형한테는 나무 상자를 부딪쳐 주께' },
    },
  ];
  const TRIO = ['m9', 'm10', 'm11'];   // 峠の三つの依頼（三つのうち二つで、次の依頼へ）
  const trioDone = (p) => TRIO.filter(id => p.done && p.done[id]).length;
  // 第二章のつづき（v0.3 では m8 のあとの予告。v0.4 からは m9〜m11 が貼られるので出さない）
  const TEASER2 = { id: 'ch2b', chapter: 2, title: '고개의 세 가지 의뢰', kind: '제2장의 이어짐', client: '？？？', text: '호수·관문·바람굴―고개 곳곳에서 도움을 청하는 소식이 오기 시작했다. 회색 늑대의 행방도 아직 모른다.(이 의뢰는 아직 준비 중)' };
  // v0.4 の「三つのうち二つを済ませたあとの m12 の予告（TEASER3）」は、v0.5 で本物の依頼（m12）に置きかえた
  // 第三章の予告（v0.5。第二章の結末のあと。07 6章。第三章の中身は、まだ作らない）
  const TEASER4 = { id: 'ch3', chapter: 3, title: '안개 골짜기의 강 내려가기', kind: '제3장', client: '？？？', text: '사당에서 남동쪽으로 내려가는 야샤의 발자국. 그 앞에는 안개 골짜기가 펼쳐져 있다.(이 의뢰는 아직 준비 중)' };

  // 第二章の予告（まだ受けられない）
  const TEASER = { id: 'ch2', chapter: 2, title: '북쪽 고개의 바람', kind: '제2장', client: '？？？', text: '「바람이 멎은 골짜기가 또 있다」―북쪽 고개에서 온 편지. 북쪽 고개로 간 「회색 늑대」도 아직 돌아오지 않는다.(이 의뢰는 아직 준비 중)' };

  // ---------- 腕だめしの印（依頼ごとに三つ：①発見 ②腕前 ③別の二人。一つにつき一度きり） ----------
  // test(st, info)：依頼を達成してギルドへ帰ったときの地図の状態で判定する。info = { first, pair, firstPair }
  // live: 'now' は条件を満たしたその場で地図に知らせる／'end' は依頼を達成したときに知らせる
  const koCount = (st, kinds, hows) => (st.stats.foeKo || []).filter(e => (!kinds || kinds.includes(e.k)) && hows.includes(e.how)).length;
  const pairStamp = (id) => ({ id, kind: 'pair', name: '다른 두 사람', text: '첫 번과 다른 두 사람으로 달성한다', live: 'end', test: (st, i) => !i.first && !!i.firstPair && i.pair !== i.firstPair });
  const STAMPS = {
    m1: [
      { id: 'm1a', kind: 'find', name: '벼랑에서 밀어 떨어뜨리기', text: '도깨비를 벼랑에서 밀어 떨어뜨려 쓰러뜨린다', live: 'now', test: (st) => koCount(st, ['goblin'], ['fall', 'void']) >= 1 },
      { id: 'm1b', kind: 'skill', name: '3턴 안에 끝내기', text: '전투를 3턴 이내에 끝낸다', live: 'now', test: (st) => !!st.stats.fightLen && st.stats.fightLen[1] !== undefined && st.stats.fightLen[1] <= 3 },
      pairStamp('m1c'),
    ],
    m2: [
      { id: 'm2a', kind: 'find', name: '해자에 빠뜨리기', text: '적을 해자 물에 빠뜨린다', live: 'now', test: (st) => koCount(st, null, ['drown']) >= 1 },
      { id: 'm2b', kind: 'skill', name: '아무도 쓰러지지 않기', text: '아무도 쓰러지지 않고 달성', live: 'end', test: (st) => !(st.stats.downs > 0) },
      pairStamp('m2c'),
    ],
    m3: [
      { id: 'm3a', kind: 'find', name: '바위 인형을 연못으로', text: '바위 인형을 연못에 가라앉힌다', live: 'now', test: (st) => koCount(st, ['golem'], ['drown']) >= 1 },
      { id: 'm3b', kind: 'skill', name: '힌트 없이 구출', text: '힌트를 쓰지 않고 세 명을 구한다', live: 'end', test: (st) => !(st.stats.hints > 0) },
      pairStamp('m3c'),
    ],
    m4: [
      { id: 'm4a', kind: 'find', name: '등불을 넷 모두', text: '문의 등불을 네 개 모두 켠다', live: 'now', test: (st) => ['r1', 'r2', 'r3', 'r4'].every(f => st.flags[f]) },
      { id: 'm4b', kind: 'skill', name: '바위 인형을 둘 다 떨어뜨리기', text: '바위 인형을 둘 다 골짜기나 연못으로 떨어뜨린다', live: 'now', test: (st) => koCount(st, ['golem'], ['void', 'drown']) >= 2 },
      pairStamp('m4c'),
    ],
    m5: [
      { id: 'm5a', kind: 'find', name: '큰 바위로 3마리', text: '큰 바위 하나로 3마리 이상을 쓸어버린다', live: 'now', test: (st) => (st.stats.bestRoll || 0) >= 3 },
      { id: 'm5b', kind: 'skill', name: '쌀가마를 셋 모두', text: '쌀가마를 셋 모두 지킨다', live: 'end', test: (st) => !!st.raid && st.raid.sacks >= 3 },
      pairStamp('m5c'),
    ],
    m6: [
      { id: 'm6a', kind: 'find', name: '큰 바위로 큰 거북 뒤집기', text: '큰 바위를 맞혀 큰 거북을 뒤집는다', live: 'now', test: (st) => (st.stats.boulderFlip || 0) >= 1 },
      { id: 'm6b', kind: 'skill', name: '8턴 안에 토벌', text: '8턴 이내에 쓰러뜨린다', live: 'now', test: (st) => st.stats.bossTurn > 0 && st.stats.bossTurn <= 8 },
      pairStamp('m6c'),
    ],
    // 第二章（v0.3）
    m7: [
      { id: 'm7a', kind: 'find', name: '고드름으로 쓰러뜨리기', text: '고드름을 떨어뜨려 적을 쓰러뜨린다', live: 'now', test: (st) => (st.stats.icicleKo || 0) >= 1 },
      { id: 'm7b', kind: 'skill', name: '아무도 쓰러지지 않기', text: '아무도 쓰러지지 않고 달성', live: 'end', test: (st) => !(st.stats.downs > 0) },
      pairStamp('m7c'),
    ],
    m8: [
      { id: 'm8a', kind: 'find', name: '눈늑대를 골짜기로', text: '눈늑대를 부채질해서 골짜기로 떨어뜨린다', live: 'now', test: (st) => (st.stats.waftKo || []).some(e => e.k === 'wolf' && e.how === 'void') },
      { id: 'm8b', kind: 'skill', name: '4턴 안에 눈늑대를', text: '눈늑대와의 전투를 4턴 이내에 끝낸다', live: 'now', test: (st) => !!st.stats.fightLen && st.stats.fightLen[1] !== undefined && st.stats.fightLen[1] <= 4 },
      pairStamp('m8c'),
    ],
    // 第二章　峠の三つの依頼（v0.4）
    m9: [
      { id: 'm9a', kind: 'find', name: '미끄러뜨려 가라앉히기', text: '나무 상자나 눈덩이를 얼음 위로 미끄러뜨려 가라앉힌다(3번)', live: 'now', test: (st) => (st.stats.iceSink || 0) >= 3 },
      { id: 'm9b', kind: 'skill', name: '물의 정령을 셋 모두', text: '물의 정령을 3마리 모두 쓰러뜨린다(놓치지 않는다)', live: 'now', test: (st) => (st.stats.foeKo || []).filter(e => e.k === 'wisp').length >= 3 },   // 逃げた水霊は数えない（foeKo に入らない）
      pairStamp('m9c'),
    ],
    m10: [
      { id: 'm10a', kind: 'find', name: '한 번 굴려 3마리', text: '눈덩이나 큰 바위 하나로 3마리 이상을 쓸어버린다', live: 'now', test: (st) => (st.stats.bestRoll || 0) >= 3 },   // v0.6（S3）：4体 → 3体（札「×3」が、そのまま条件）
      { id: 'm10b', kind: 'skill', name: '아무도 쓰러지지 않기', text: '아무도 쓰러지지 않고 달성', live: 'end', test: (st) => !(st.stats.downs > 0) },
      pairStamp('m10c'),
    ],
    m11: [
      { id: 'm11a', kind: 'find', name: '등불을 다섯 개 이상', text: '문의 등불을 다섯 개 이상 켠다', live: 'now', test: (st) => ['r1', 'r2', 'r3', 'r4', 'r5', 'r6'].filter(f => st.flags[f]).length >= 5 },
      { id: 'm11b', kind: 'skill', name: '바위 인형을 둘 다 골짜기로', text: '얼음 바위 인형을 둘 다 골짜기로 떨어뜨린다', live: 'now', test: (st) => koCount(st, ['icegolem'], ['void']) >= 2 },
      pairStamp('m11c'),
    ],
    // 第二章　灰色の狼（v0.5）
    m12: [
      { id: 'm12a', kind: 'find', name: '부상자를 끝까지 지키기', text: '부상자가 한 번도 상처를 입지 않고 달성', live: 'end', test: (st) => !(st.stats.escortHurt > 0) },
      { id: 'm12b', kind: 'skill', name: '8턴 안에 짐마차로', text: '찾은 뒤 8턴 이내에 두 사람 모두 짐마차로', live: 'now', test: (st) => st.stats.escortTurn > 0 && st.stats.escortTurn <= 8 },
      pairStamp('m12c'),
    ],
    m13: [
      // v0.6（S2）：①三体以上（四体のうち）／②戦いは一つ。12手番以内（v0.5 までの「三体とも」「戦いを合わせて12手番」を持っている人は、そのまま）
      { id: 'm13a', kind: 'find', name: '세 마리를 단에서', text: '얼음 바위 인형을 3마리 이상 단에서 떨어뜨려 쓰러뜨린다', live: 'now', test: (st) => koCount(st, ['icegolem'], ['fall', 'void']) >= 3 },
      { id: 'm13b', kind: 'skill', name: '12턴 안에 끝내기', text: '12턴 이내에 모두 쓰러뜨린다', live: 'end', test: (st) => !!st.stats.fightLen && st.stats.fightLen[1] !== undefined && st.stats.fightLen[1] <= 12 },
      pairStamp('m13c'),
    ],
    m14: [
      { id: 'm14a', kind: 'find', name: '큰 멧돼지를 웅덩이로', text: '큰 멧돼지를 웅덩이로 떨어뜨린다', live: 'now', test: (st) => !!st.stats.bossFall },
      { id: 'm14b', kind: 'skill', name: '12턴 안에 토벌', text: '12턴 이내에 쓰러뜨린다', live: 'now', test: (st) => st.stats.bossTurn > 0 && st.stats.bossTurn <= 12 },
      pairStamp('m14c'),
    ],
  };
  const STAMP_KIND = { find: '발견', skill: '솜씨', pair: '다른 두 사람' };

  // ---------- ドーラの腕だめし帳（印の数のごほうび。届いた段は、ドーラに話して受けとる） ----------
  const LEDGER = [
    { n: 3, charm: 'c_tag' },
    { n: 6, coins: 100 },
    { n: 9, charm: 'c_tabi' },
    { n: 12, coins: 100 },
    { n: 16, trophy: 'oldbook', coins: 150 },
    { n: 20, coins: 150 },
    { n: 24, title: '솜씨 시험의 달인', trophy: 'vane_s' },
    { n: 30, trophy: 'vane_g' },
    { n: 42, title: '바람개비의 자랑' },
  ];

  // ---------- お守り（一人に一つ。同じ物は二つとない。効果は sim.js の CHARM_FX） ----------
  const CHARMS = {
    c_plate: { name: '단단한 흉갑', text: '지닌 사람의 체력 +2', from: '톰보의 대장간(채석장 의뢰 뒤)' },
    c_tag: { name: '대신 맞는 나무 부적', text: '쓰러질 상처를 의뢰마다 한 번만 체력 1로 버틴다', from: '도라의 솜씨 시험 장부(인장 3개)' },
    c_tabi: { name: '쾌속 버선', text: '이동 +1', from: '도라의 솜씨 시험 장부(인장 9개)' },
    c_hawk: { name: '매의 눈 깃털 장식', text: '쏘기·얼리기·폭파가 닿는 거리 +1', from: '톰보의 대장간(바람지기 마을 뒤)' },
    c_scarf: { name: '모피 목도리', text: '깊은 눈 속에서도 걸음 수가 늘지 않는다', from: '얼음 호수의 어부 오두막(지도의 보물 상자)' },
    // 第二章（v0.5）
    c_fang: { name: '늑대 송곳니 목걸이', text: '옆에 동료가 있을 때 주는 상처 +1(화살·폭파의 중심·밀기·서리)', from: '로우에게서(회색 늑대의 발자국 뒤)' },
    c_feather: { name: '바람 가르는 깃털', text: '이동 +1, 뛰어내릴 수 있는 단차 2→3', from: '얼음 폭포 위의 둥지(지도의 보물 상자)' },
  };
  // 地図の宝箱で見つけるお守り（品の名 → お守り。v0.4）
  const ITEM_CHARM = { scarf: 'c_scarf', feather: 'c_feather' };

  // ---------- 鍛冶屋の品 ----------
  const SHOP = [
    { id: 'bow', who: 'riko', name: '사냥꾼의 장궁', cost: 120, text: '화살의 상처 +1, 닿는 거리 +1', when: (p) => !!p.done.m1 },
    { id: 'staff', who: 'sena', name: '빙정 지팡이', cost: 160, text: '닿는 거리 +1. 마른 바닥에 얼음덩이를 만들 수 있다(발판·벽·미끄러지는 돌이 된다)', when: (p) => !!p.done.m2 },
    { id: 'gauntlet', who: 'gard', name: '강철 건틀릿', cost: 180, text: '무거운 상대(바위 인형·큰 거북)를 평평한 곳에서도 밀 수 있다. 돌기둥을 쓰러뜨려 다리로 만들 수 있다', when: (p) => !!p.done.m2 },
    { id: 'bigbomb', who: 'tobi', name: '큰 폭탄', cost: 160, text: '중심의 상처 +1. 폭풍으로 2칸 날려 버린다', when: (p) => p.roster.includes('tobi') },
    // お守り（「だれと行く？」で一人に一つ持たせる）
    { id: 'c_plate', kind: 'charm', name: '단단한 흉갑', cost: 150, text: '지닌 사람의 체력 +2', when: (p) => !!p.done.m3 },
    // 第二章（v0.3）
    { id: 'fan', who: 'nagi', name: '큰 부채', cost: 220, text: '부채질 거리를 3칸으로 할 수 있다(카드 위 버튼으로 2칸과 전환). 폭 2의 골짜기를 넘을 수 있다. 3칸 앞의 물에 나무 상자를 놓을 수 있다', when: (p) => !!p.done.m8 },
    { id: 'c_hawk', kind: 'charm', name: '매의 눈 깃털 장식', cost: 200, text: '쏘기·얼리기·폭파가 닿는 거리 +1', when: (p) => !!p.done.m8 },
    // 第二章（v0.4）：二段目の道具。一段目を持っていること（needs）。買っても、一段目でできたことはそのまま（03 4.1）
    { id: 'staff2', who: 'sena', name: '서리 지팡이', cost: 340, needs: 'staff', text: '「바닥 얼리기」: 마른 바닥 3×3을 얼음 바닥으로 만든다(그 위에서 민 물건·적은 멈추지 않고 미끄러진다). 카드 위 버튼으로 물·적/얼음덩이/바닥을 전환한다', when: (p) => !!p.done.m9 },
    { id: 'gauntlet2', who: 'gard', name: '곰 건틀릿', cost: 340, needs: 'gauntlet', text: '「연속 밀기」: 민 앞에 물건·적이 하나 더 있으면 둘을 한꺼번에 움직인다. 적을 미는 상처 1→2', when: (p) => !!p.done.m10 },
    { id: 'setbomb', who: 'tobi', name: '설치 폭탄', cost: 340, needs: 'bigbomb', text: '「설치」: 전투 중에 폭탄을 칸에 놓는다. 적 턴이 끝날 때 폭발한다(적이 온 뒤에 날려 버린다). 카드 위 버튼으로 던지기/설치를 전환한다', when: (p) => !!p.done.m11 },
    // 第二章（v0.5）：リコの二段目（03 の表）
    { id: 'bow2', who: 'riko', name: '바람 가르는 활', cost: 340, needs: 'bow', text: '무거운 적에 대한 화살의 상처 +1. 높은 곳에서 쏜 화살이 등껍질·언 털가죽에 박히는 상처 1→2', when: (p) => !!p.done.m12 },
  ];

  // ギルドに飾るもの
  const TROPHY = {
    pumpkin: { name: '큰 호박', from: '한스의 밭' },
    flag: { name: '망루의 낡은 깃발', from: '망루' },
    stone: { name: '채석장 기념석', from: '채석장' },
    tablet: { name: '바람개비 석판(사본)', from: '바람개비 유적' },
    banner: { name: '강변 마을의 감사 깃발', from: '강변 마을' },
    shell: { name: '큰 거북의 등껍질 조각', from: '바람개비 골짜기' },
    oldbook: { name: '도라의 낡은 의뢰 수첩', from: '솜씨 시험 장부(인장 16)' },
    vane_s: { name: '바람개비 작은 조각상', from: '솜씨 시험 장부(인장 24)' },
    vane_g: { name: '금빛 풍향계 닭', from: '솜씨 시험 장부(인장 30)' },
    teacup: { name: '찻집 찻잔', from: '고갯길 찻집' },
    windmill: { name: '마을의 작은 풍차', from: '바람지기 마을' },
    // 第二章（v0.4）
    fish: { name: '거울 호수의 말린 생선', from: '얼음 호수의 어부 오두막' },
    pass: { name: '관문 통행증', from: '눈 비탈 관문' },
    tablet2: { name: '석판 두 번째(사본)', from: '바람굴 얼음 저장고' },
    // 第二章（v0.5）
    wolfscarf: { name: '회색 늑대의 목도리', from: '회색 늑대의 발자국' },
    boartusk: { name: '큰 멧돼지의 엄니', from: '정상의 바람 사당' },
    iceflower: { name: '얼음 폭포의 얼음꽃', from: '얼음 폭포 위의 둥지' },
  };
  const ITEM = { rope2: '긴 갈고리 밧줄', horn: '망보기 뿔피리', tablet: '바람개비 석판', hook: '당김 갈고리', kettle: '찻주전자', scarf: '모피 목도리', tablet2: '두 번째 석판', feather: '바람 가르는 깃털' };

  const RANKS = [
    { star: 1, name: '견습', merit: 0 },
    { star: 2, name: '어엿한 모험가', merit: 2 },
    { star: 3, name: '솜씨꾼', merit: 6 },
    { star: 4, name: '바람개비의 별', merit: 11 },
    { star: 5, name: '고개 안내인', merit: 15 },
    { star: 6, name: '바람 부르는 별', merit: 24 },
    { star: 7, name: '고개 넘는 별', merit: 32 },
  ];

  const TEXT = { title: 'GUILDWARD' };

  const PROLOGUE = [
    '언덕 마을 카자미의 가장 높은 지붕 위. 풍향계 닭이 빙글 도는 건물이 모험가 길드 「바람개비」다.',
    '의뢰인이 고민거리를 가져오면 접수원이 의뢰 게시판에 붙이고, 모험가가 세 명이 한 조로 나선다.',
    '심부름꾼으로 삼 년. 정찰병 리코는 오늘 처음으로 정식 모험가 카드를 받았다.',
    '「세 명이 한 조가 우리 규칙이야. 누구와 갈지는―뭐, 처음에는 이쪽에서 정해 주지」',
  ];
  // 第二章の結末の語り（v0.5。07 6章の五枚。五枚めは、m11（二枚目の石板）を済ませたかで分ける）
  const EPILOGUE2 = [
    '큰 멧돼지가 쓰러지자 사당의 눈이 안쪽에서부터 풀리듯 무너졌다. 안쪽에서 바람의 돌이 낮게 울리기 시작한다.',
    '고개를 한 줄기 바람이 내려갔다. 관문의 깃발이, 호수의 얼음 가루가, 마을의 풍차가 차례로 눈을 떴다.',
    '나기의 부채가 저절로 부풀었다. 「……돌아왔데이. 내 바람이다」',
    '하지만 사당의 눈 위에는 고개 너머로 내려가는 발자국이 한 줄기. 로우가 쭈그려 앉아 손가락으로 따라간다. 「야샤다. 바람을 훔치는 놈을 쫓아갔어」',
  ];
  const EPILOGUE2_END = { m11: '석판은 두 장이 되었다. 읽지 못하는 글자는 아직 절반. 리코의 의뢰 수첩은 두 번째 권으로 들어간다.―제2장 끝.', not: '바람굴 안쪽에는 아직 보지 못한 또 한 장의 석판. 읽지 못하는 글자는 남은 채로. 리코의 의뢰 수첩은 두 번째 권으로 들어간다.―제2장 끝.' };
  const epilogue2 = (p) => EPILOGUE2.concat([p && p.done && p.done.m11 ? EPILOGUE2_END.m11 : EPILOGUE2_END.not]);
  const EPILOGUE = [
    '큰 거북이 잠잠해지자 골짜기에 다시 바람이 불어왔다. 멀리 마을 지붕 위에서 풍향계 닭이 빙글 돌았다.',
    '그날 밤의 바람개비 길드는 온 마을 사람으로 넘쳤다. 호박도 깃발도 등껍질 조각도 모두 선반 위에서 빛나고 있었다.',
    '「솜씨꾼은커녕 바람개비의 별이구나」 도라가 리코의 카드에 새 별을 찍었다.',
    '하지만 세나의 석판에는 아직 읽지 못하는 글자가 남아 있다. 북쪽 고개에서는 낯선 편지가 도착했다.',
    '리코의 의뢰 수첩은 아직 첫 번째 권의 아주 처음. ―제1장 끝.',
  ];

  // 帰還したときの、ギルドでの小さな場面（依頼ごと）
  const RETURN_SAY = {
    m1: [['mimoza', '어서 와! 첫 의뢰 달성이네. 한스 씨가 인사하러 와 있어'], ['hans', '고맙네! 우리 호박, 선반에 장식해 줘'], ['mimoza', '의뢰 게시판 카드의 ◇는 솜씨 시험. 다른 방법으로 해내면 인장이 찍혀']],
    m2: [['dora', '뿔피리가 울리는 건 몇 년 만일까. 리코, 오늘부터 어엿한 모험가다'], ['mimoza', '유지 어른께서 옛날 망보기가 쓰던 긴 갈고리 밧줄을 주셨어요. 먼 고리까지 닿는대요']],
    m3: [['bolo', '토비를, 동료를 구해 줘서…고맙다'], ['tobi', '저기…저, 이 길드에 넣어 주실 수 없슴까? 은혜는 폭파로 갚겠슴다!'], ['dora', '배짱 좋구나. 오늘부터 우리 모험가다'], ['dora', '끝난 의뢰도 누구와든 다시 받을 수 있어. 솜씨 시험 장부, 적어 둘게']],
    m4: [['sena', '석판의 글자…「큰 거북이 깨어날 때, 골짜기에 바람이 멎는다」. 불길한 예감이 들어요']],
    m5: [['elder', '쌀가마를 지켜 줬다고 온 마을이 난리예요. 부디 이 깃발을']],
    m6: [['dora', '잘했다. 오늘 밤은 길드 전체가 축하다']],
    m7: [['turu', '오오, 찻주전자! 무사했구나'], ['turu', '그 갈고리는 우리 양반 거란다. …네가 가져가렴. 도구는 쓰는 사람 손에 있는 게 제일이지'],
      ['turu', '위쪽 바람지기 마을에서는 풍차가 멈춰서 가루를 못 빻는대. 마을 아이가 혼자서 어떻게든 해 보려고 한다더라'], ['mimoza', '마을 의뢰, 의뢰 게시판에 붙여 놨어요']],
    // ミモザの「依頼が三つも届いてるわ」は、m9〜m11 を貼った v0.4 で戻した（m8 の仕様 9章）
    m8: [['hiba', '풍차가 돌았습니다. 마을 사람 모두 감사하고 있습니다'], ['hiba', '나기. 고개 위의 바람은 네가 불러 오너라. …이분들과 함께'],
      ['nagi', '……내도 길드에 넣어 줄 수 있나? 빚도 아직 안 갚았고'], ['dora', '바람지기라. 우리한테 모자랐던 힘이다. 오늘부터 우리 모험가다'],
      ['mimoza', '고개에서 의뢰가 세 개나 와 있어요. 호수, 관문, 바람굴. 어디부터 갈래요?']],
    // 第二章　峠の三つの依頼（v0.4）。関数の形は (p, res) => 台詞の並び（res.party：同行した二人）
    m9: (p, res) => [['otane', '당신…미츠…! 아아, 다행이야…'], ['mitsu', '얼음 위를요, 걸어서 돌아왔어요!'], ['otane', '말린 생선밖에 없지만 부디 선반에']]
      .concat((res.party || []).includes('sena') ? [['sena', '얼음이 갈라지는 방식…바람이 멎은 탓에 호수 물의 움직임이 바뀐 건지도 몰라요']] : [])
      .concat(trioSecond(p)),
    m10: (p) => [['hanzo', '덕분에 관문은 무사합니다. 통행증을 받아 주십시오. 이걸로 고개는 언제든 지나가실 수 있습니다'],
      ['dora', '굴려서 정리했다고? 가르드, 네 젊은 시절 같구나'], ['gard', '…나는 좀 더 품위 있게 굴렸다']].concat(trioSecond(p)),
    // セナが同行していなかったら、ここで石板を読む（地図の中ではリコの一行だけ。石板の中身は、どの編成でも一度は語られる。m11 の仕様 9章）
    m11: (p, res) => ((res.party || []).includes('sena') ? [] : [
      ['sena', '…읽을 수 있어요. 「바람의 돌이 잠들면 파수꾼이 깨어난다」. 여기까지는 같아요. 이어지는 건…「돌을 잠재우는 자가 있다. 바람을 모아 가져간다」'],
      ['sena', '큰 거북은 원인이 아니었던 거예요. 누군가가 돌을 잠재운 거예요']])
      .concat([['sena', '석판은 두 장이 되었어요. 읽지 못하는 곳은 아직 절반 있어요'],
        // m12 のあと（残した一つとして受けた場合）の台詞は v0.5（07 5章）
        p.done && p.done.m12 ? ['dora', '바람을 가져가는 자. …로우가 말했던 대로구나'] : ['dora', '바람을 가져가는 자라. …로우 일행은 그걸 쫓고 있었는지도 몰라']])
      .concat(trioSecond(p)),
    // 第二章　灰色の狼（v0.5。m12 の9章）。ロウの「ヤシャは…先へ行った」のあとに、m11 を済ませたかで分ける一行をはさむ（07 5章）
    m12: (p) => [['dora', '로우. …살아 있었구나'], ['rou', '도라. 가르드. 서로 나이 먹었군'],
      ['rou', '고개 정상 사당에 큰 멧돼지가 있다. 바람의 돌을 눈으로 묻어 놨다. 우리는 거기서 당했다'],
      ['rou', '야샤는 돌을 잠재운 놈을 쫓아 먼저 갔다'],
      p.done && p.done.m11 ? ['sena', '석판의 글과 같아요. 『돌을 잠재우는 자가 있다』…'] : ['dora', '돌을 잠재운다고? …학원의 유즈리하가 바람굴 석판 이야기를 했었지'],
      ['rou', '…리코라고 했나. 이걸 가져가라'],
      ['kinu', '저기, 도와주셔서…. 피리, 언젠가 도움이 되도록 연습해 둘게요'],
      ['mimoza', '의뢰 게시판에 정상 사당 의뢰를 붙였어요. 그리고…실력에 자신 있다면 얼음 폭포 쪽도']],
    // 任意の高難度（v0.5。m13 の9章）
    m13: (p, res) => [['rou', '…정리했나. 우리 셋으로는 안 됐던 곳을'], ['gard', '셋이 아니다. 넷과 다섯 번째도 있다']]
      .concat(res && res.rankUp && res.rankUp.to.star === 7 ? [['dora', '고개 넘는 별이네. 깃발에 일곱 번째를 꿰매 두마']] : []),
  };
  // 三つのうち二つめを済ませて帰ったとき（07 5章）。三つめ（残した一つ）では言わない
  function trioSecond(p) { return trioDone(p) === 2 ? [['mimoza', '바위터 쪽에서 늑대 울음소리랑 사람의 피리 소리가 났다는 소식이 와 있어요']] : []; }

  // 加入の画面（トビは v0.1 の文、ナギは 04 3.5 の三行）
  const JOIN = {
    tobi: ['금 간 바위나 봉인석을 폭파로 부순다. 잔해는 발판이 된다', '적이나 물건 옆에서 폭파하면 상하좌우의 것이 밖으로 날아간다', '무거워서 못 미는 상대(바위 인형 등)도 폭풍이면 움직일 수 있다', '이제부터는 의뢰마다 「누구와 갈까?」를 고를 수 있다'],
    nagi: ['가벼운 물건·적·동료를 2칸 앞으로 옮긴다', '2단 위로도, 골짜기 너머로도', '무거운 물건과 자기 자신은 못 옮긴다', '이제부터는 「누구와 갈까?」에서 나기도 고를 수 있다'],
  };
  root.D21 = { MAPS, HUB, PEOPLE, TALK, REQUESTS, TEASER, TEASER2, TEASER4, TRIO, trioDone, ITEM_CHARM, JOIN, SHOP, TROPHY, ITEM, RANKS, TEXT, PROLOGUE, EPILOGUE, EPILOGUE2, EPILOGUE2_END, epilogue2, RETURN_SAY, STAMPS, STAMP_KIND, LEDGER, CHARMS,
    map: (id) => MAPS[id], req: (id) => REQUESTS.find(r => r.id === id), stamp: (id) => { for (const k in STAMPS) { const s = STAMPS[k].find(q => q.id === id); if (s) return Object.assign({ req: k }, s); } return null; } };
})(typeof window !== 'undefined' ? window : globalThis);
