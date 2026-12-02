// 全ページ共通: 「参加する」にカーソルが近づくと少し寄る（マウスのある端末だけ。動きを減らす設定では動かさない）
(() => {
  // タブの欄（狭い画面ではメニューのボタンで開く）
  const top = document.querySelector('.k-top'), menu = top && top.querySelector('.k-menu');
  if (menu) {
    const set = on => { top.classList.toggle('open', on); menu.setAttribute('aria-expanded', on); menu.querySelector('.k-menu-t').textContent = on ? '閉じる' : 'メニュー'; };
    menu.addEventListener('click', () => set(!top.classList.contains('open')));
    top.querySelectorAll('.k-nav a').forEach(a => a.addEventListener('click', () => set(false)));
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && top.classList.contains('open')) { set(false); menu.focus(); } });
    document.addEventListener('click', e => { if (!top.contains(e.target)) set(false); });
    addEventListener('resize', () => { if (innerWidth > 1120) set(false); });
  }
  const fine = matchMedia('(hover:hover) and (pointer:fine)').matches, calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!fine || calm) return;
  const btns = [...document.querySelectorAll('.k-join')], R = 80;
  let x = -1e4, y = -1e4, busy = false;
  const pull = () => {
    busy = false;
    btns.forEach(b => {
      const r = b.getBoundingClientRect(), dx = x - (r.left + r.width / 2), dy = y - (r.top + r.height / 2);
      const near = Math.abs(dx) < r.width / 2 + R && Math.abs(dy) < r.height / 2 + R;
      b.classList.toggle('near', near);
      b.style.transform = near ? `translate(${(dx * .16).toFixed(1)}px,${(dy * .26).toFixed(1)}px)` : '';
    });
  };
  addEventListener('pointermove', e => { x = e.clientX; y = e.clientY; if (!busy) { busy = true; requestAnimationFrame(pull); } }, { passive: true });
  document.addEventListener('pointerleave', () => { x = y = -1e4; pull(); });
})();
