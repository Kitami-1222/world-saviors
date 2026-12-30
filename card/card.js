// カード1枚を画面に出す部品。classic script として読み込み、window.CardView を使う（TypeScriptへ移してよい）。
//   const el = CardView.create(card, { letter: 'K', size: 'l', art: '/art/l/CHO-B01.webp', live: true });
//   document.body.append(el); CardView.fit(el);
// card は data/cards.json の1件。攻撃、HP、移動が変わっているときは now: {atk,hp,move} を渡すと、増減の色が付く。
// 絵、枠、文字は別々のまま重ねる。1枚の画像に焼き込まない（ナンバーは対戦ごとに、攻撃とHPは効果で変わるため）。
// size: 's' は、手札のように並べるとき用の軽い枠。大きく出すときは 'l'（省くと 'l'）。絵も public/art/s と l を使い分ける。
// live: true にすると、レア度5と6の光が動く（大きく出す1枚だけにする。並べるときは false で、止まった光を重ねる）。
(function (root) {
  const TYPE = { battle: '戦闘用', special: '特殊効果', enchant: 'エンチャント', trump: '切り札' };
  const ICON = {
    battle: '<path d="M5 4l13 13M19 4L6 17M4.5 14.5l5 5M19.5 14.5l-5 5"/>',
    special: '<path d="M12 2l2.6 7.4L22 12l-7.4 2.6L12 22l-2.6-7.4L2 12l7.4-2.6z" fill="#fff"/>',
    enchant: '<circle cx="12" cy="15" r="6.6"/><path d="M12 1.6l3.4 3.4L12 8.4 8.6 5z" fill="#fff"/>',
    trump: '<path d="M4.4 15.5L2.8 6.6l5.3 4L12 4.2l3.9 6.4 5.3-4-1.6 8.9zM4.6 19.4h14.8"/>'
  };
  const el = (t, c, p) => Object.assign(document.createElement(t), { className: c }, p);
  function create(card, o = {}) {
    const base = o.base ?? '/card/', dir = `${base}frames/${o.size === 's' ? 's/' : ''}`, battle = card.type === 'battle', now = o.now || {};
    const e = el('div', 'card'); e.dataset.world = card.world; e.dataset.type = card.type; e.dataset.rarity = card.rarity; e.dataset.id = card.id;
    if (o.width) e.style.setProperty('--card-w', typeof o.width === 'number' ? o.width + 'px' : o.width);
    const none = () => el('div', 'card-noart', { textContent: '絵の準備中' });
    if (o.art) { const a = el('img', 'card-art', { src: o.art, alt: '', draggable: false, decoding: 'async' }); a.onerror = () => a.replaceWith(none()); e.append(a); } else e.append(none());
    e.append(el('img', 'card-frame', { src: `${dir}r${card.rarity}_${battle ? 'battle' : 'other'}.webp`, alt: '', draggable: false }));
    if (card.rarity >= 5) { // 5は虹（holo.js）、6はダイヤモンド（holo6.js）
      if (o.live && glow(e)) { const c = el('canvas', 'card-holo', { width: 624, height: 1176 }); e.append(c); tilt(e, 0, 0); }
      else e.append(el('img', 'card-holo', { src: `${dir}holo${card.rarity > 5 ? 6 : ''}.webp`, alt: '', draggable: false }));
    }
    const nm = el('div', 'card-name'); nm.append(el('span', '', { textContent: card.name.replace(/　/g, ' ') })); e.append(nm);
    for (const k of battle ? ['atk', 'hp', 'move'] : ['move']) {
      const v = now[k] ?? card[k], n = el('div', 'card-num', { textContent: v }); n.dataset.n = k; if (v !== card[k]) n.dataset.diff = v > card[k] ? 'up' : 'down'; e.append(n);
    }
    if (o.letter) e.append(el('div', 'card-letter', { textContent: o.letter }));
    if (o.icon !== false) e.append(el('div', 'card-type', { innerHTML: `<svg viewBox="0 0 24 24" aria-hidden="true">${ICON[card.type]}</svg>` }));
    e.setAttribute('role', 'img');
    e.setAttribute('aria-label', [`レア度${card.rarity}`, TYPE[card.type], card.name, battle ? `攻撃${now.atk ?? card.atk}、HP${now.hp ?? card.hp}` : '', `移動${now.move ?? card.move}`, o.letter ? `ナンバー${o.letter}` : ''].filter(Boolean).join('、'));
    return e;
  }
  // 長い名前は、欄からはみ出さないように横だけ縮める。画面に出したあとと、書体を読み終えたあとに呼ぶ
  function fit(e) { const s = e.querySelector('.card-name>span'); s.style.transform = ''; const m = e.clientWidth * 690 / 832; if (s.offsetWidth > m) s.style.transform = `scaleX(${m / s.offsetWidth})`; }
  const glow = (e) => (e.dataset.rarity > 5 ? root.drawHolo6 : root.drawHolo);
  function tilt(e, x, y) { const c = e.querySelector('canvas.card-holo'); if (c) glow(e)(c.getContext('2d'), c.width, c.height, x, y, 1.05); }
  root.CardView = { create, fit, tilt, TYPE };
})(window);
