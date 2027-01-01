// 홈 첫 화면: 스크롤하면 숫자 1 안의 사진이 화면 가득 커진다
const hb = document.getElementById('hb');
if (hb) {
  const stage = hb.querySelector('.st'), hole = document.getElementById('hole');
  const [dark, light] = hb.querySelectorAll('.h1');
  const still = matchMedia('(prefers-reduced-motion:reduce)');
  const draw = () => {
    const w = stage.clientWidth, h = stage.clientHeight, r = hb.getBoundingClientRect();
    const q = still.matches ? 0 : Math.min(1, Math.max(0, -r.top / (r.height - h) / .85));
    const u = Math.min((h - 76) * .8, w * 1.3) / 244 * Math.pow(Math.max(w, h) / 18, q * q);
    const c = w > 700 ? .5 : .56, f = 1 - Math.min(1, q * 1.2);
    const X = x => w * (.5 + (c - .5) * f) + (x - 315) * u;
    const Y = y => (h - 76 * f) * (w > 700 ? .5 : .42) + (y - 340 + 25 * f) * u;
    hole.setAttribute('d', `M0 0H${w}V${h}H0ZM${X(228)} ${Y(232)}L${X(289)} ${Y(193)}H${X(348)}V${Y(437)}H${X(283)}V${Y(252)}L${X(228)} ${Y(285)}Z`);
    dark.style.opacity = 1 - Math.min(1, q * 4);
    light.style.opacity = Math.max(0, q * 5 - 4);
  };
  addEventListener('scroll', draw, { passive: true });
  addEventListener('resize', draw);
  still.addEventListener('change', draw);
  draw();
}

// 주문: 박스 수량
const qty = document.getElementById('qn');
if (qty) {
  const minus = document.getElementById('qm'), plus = document.getElementById('qp');
  let n = 1;
  const set = d => { n = Math.max(1, n + d); qty.textContent = n + '박스'; minus.disabled = n < 2; };
  minus.addEventListener('click', () => set(-1));
  plus.addEventListener('click', () => set(1));
  set(0);
}
