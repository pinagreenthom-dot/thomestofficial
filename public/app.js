// Sản phẩm trong phần Mua hàng. Khi chốt giá, thêm price: 86000 vào từng dòng, giá sẽ tự hiện.
const PRODUCTS = [
  { id: 'iu', name: 'Nước rửa tay Thomest iu', size: '300 ml' },
  { id: 'sach', name: 'Nước rửa chén Thomest Sạch', size: '500 ml' },
  { id: 'an', name: 'Nước ngâm rửa thực phẩm Thomest An', size: '1000 ml' },
];
const MAX = 99;
const $ = (s, r = document) => r.querySelector(s);
const vnd = (n) => n.toLocaleString('vi-VN') + 'đ';

/* giỏ hàng */
let cart = {};
try {
  const saved = JSON.parse(localStorage.getItem('thomest-cart')) || {};
  for (const p of PRODUCTS) if (Number.isInteger(saved[p.id]) && saved[p.id] > 0) cart[p.id] = Math.min(saved[p.id], MAX);
} catch {}

const lines = $('[data-lines]');
const status = $('[data-status]');
lines.innerHTML = PRODUCTS.map((p) => `
  <li data-id="${p.id}">
    <img src="/img/${p.id}-600.webp?v=3" width="84" height="104" loading="lazy" alt="">
    <div><h3>${p.name}</h3><small>${p.size}${p.price ? ' · ' + vnd(p.price) : ''}</small></div>
    <div class="qty" role="group" aria-label="Số lượng ${p.name}">
      <button type="button" data-step="-1" aria-label="Bớt một">−</button>
      <output>0</output>
      <button type="button" data-step="1" aria-label="Thêm một">+</button>
    </div>
  </li>`).join('');

const total = () => Object.values(cart).reduce((a, b) => a + b, 0);
const orderText = () => 'Chào Thomest, mình muốn đặt:\n' +
  PRODUCTS.filter((p) => cart[p.id]).map((p) => `- ${cart[p.id]} x ${p.name} (${p.size})`).join('\n');

function render() {
  for (const li of lines.children) {
    const n = cart[li.dataset.id] || 0;
    $('output', li).textContent = n;
    $('[data-step="-1"]', li).disabled = n === 0;
    $('[data-step="1"]', li).disabled = n === MAX;
  }
  const n = total();
  $('[data-count]').textContent = n;
  status.textContent = n
    ? `${n} sản phẩm trong giỏ. Khi bấm nút, nội dung đơn được chép sẵn để bạn dán vào tin nhắn.`
    : 'Bạn chưa chọn sản phẩm nào.';
  try { localStorage.setItem('thomest-cart', JSON.stringify(cart)); } catch {}
}
function change(id, by) {
  cart[id] = Math.max(0, Math.min(MAX, (cart[id] || 0) + by));
  render();
}
lines.addEventListener('click', (e) => {
  const b = e.target.closest('[data-step]');
  if (b) change(b.closest('li').dataset.id, +b.dataset.step);
});
document.querySelectorAll('[data-add]').forEach((b) => {
  let t;
  b.addEventListener('click', () => {
    change(b.dataset.add, 1);
    b.textContent = 'Đã thêm';
    clearTimeout(t);
    t = setTimeout(() => (b.textContent = 'Thêm vào giỏ'), 1600);
  });
});

function copy(text) {
  // Chép đồng bộ trước: tab Facebook mở ra sẽ lấy mất focus khiến Clipboard API (bất đồng bộ) hay hỏng.
  const a = document.createElement('textarea');
  a.value = text; a.readOnly = true; a.style.cssText = 'position:fixed;top:0;font-size:16px;opacity:0';
  document.body.append(a);
  a.focus({ preventScroll: true });
  a.setSelectionRange(0, text.length);
  let ok = false;
  try { ok = document.execCommand('copy'); } catch {}
  a.remove();
  if (ok || !navigator.clipboard) return Promise.resolve(ok);
  return navigator.clipboard.writeText(text).then(() => true, () => false);
}
// Liên kết vẫn tự mở fanpage; ở đây chỉ chép sẵn nội dung đơn.
$('[data-send]').addEventListener('click', () => {
  if (!total()) return;
  copy(orderText()).then((ok) => {
    status.textContent = ok
      ? 'Đã chép đơn của bạn. Mở tin nhắn trên fanpage rồi dán vào là xong.'
      : 'Chưa chép được đơn. Bạn nhắn giúp tên sản phẩm và số lượng cho fanpage nhé.';
  });
});
render();

/* thanh điều hướng */
const top_ = $('[data-top]');
const menu = $('.menu-btn');
const heroImg = $('.hero-img');
const motion = matchMedia('(prefers-reduced-motion: no-preference)');
const onScroll = () => top_.classList.toggle('solid', scrollY >= heroImg.offsetHeight - top_.offsetHeight);
addEventListener('scroll', onScroll, { passive: true });
onScroll();

/* Chuyển cảnh (trừ phần Về Thomest, để không che đáy ảnh hero): mỗi phần (và chân trang) được kéo lên --lap px bằng margin âm, rồi đẩy xuống lại bằng transform.
   Khi phần đó đi vào từ đáy màn hình, lực đẩy giảm dần về 0, nên nó đi nhanh hơn phần trước
   và mép trên trượt lên lấn vào đáy phần trước, trong khi cả hai vẫn cùng cuộn. */
const laps = [...document.querySelectorAll('main > section + section:not(.about), .foot')];
// vh: chiều cao màn hình đã chốt. Trên điện thoại, thanh địa chỉ co giãn khi cuộn làm innerHeight đổi liên tục;
// nếu tính theo nó, các phần sẽ giật vài chục px dù trang không cuộn. Chỉ cập nhật khi đổi bề ngang hoặc đổi cao hẳn (xoay máy, kéo cửa sổ).
let lap = 0, tops = [], ticking = false, vw = innerWidth, vh = innerHeight;
const measure = () => {
  lap = motion.matches ? parseFloat(getComputedStyle(laps[0]).marginTop) * -1 || 0 : 0;
  for (const el of laps) el.style.transform = '';
  tops = laps.map((el) => el.getBoundingClientRect().top + scrollY);
  slide();
};
const slide = () => {
  ticking = false;
  const h = vh;
  laps.forEach((el, i) => {
    if (!lap) { el.style.transform = ''; return; }
    // p = 0 khi mép trên vừa chạm đáy màn hình, p = 1 sau khi đi thêm 60% chiều cao màn hình
    const p = Math.min(1, Math.max(0, (scrollY + h - (tops[i] + lap)) / (h * 0.6)));
    const y = lap * (1 - p);
    el.style.transform = y ? `translate3d(0,${y.toFixed(1)}px,0)` : '';
  });
};
addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(slide); } }, { passive: true });
addEventListener('resize', () => {
  if (innerWidth === vw && Math.abs(innerHeight - vh) < 160) return;
  vw = innerWidth; vh = innerHeight; measure();
});
motion.addEventListener('change', measure);
new ResizeObserver(measure).observe(document.body);
measure();

/* nội dung hiện dần khi cuộn tới */
const reveal = new IntersectionObserver((es) => {
  for (const e of es) if (e.isIntersecting) { e.target.classList.add('in'); reveal.unobserve(e.target); }
}, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
document.querySelectorAll('[data-reveal]').forEach((el) => reveal.observe(el));
function setMenu(open) {
  top_.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', open);
  menu.textContent = open ? 'Đóng' : 'Menu';
  document.body.style.overflow = open ? 'hidden' : '';
}
menu.addEventListener('click', () => setMenu(!top_.classList.contains('open')));
top_.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
addEventListener('keydown', (e) => { if (e.key === 'Escape' && top_.classList.contains('open')) { setMenu(false); menu.focus(); } });
matchMedia('(min-width: 761px)').addEventListener('change', () => setMenu(false));

/* TVC: chỉ tải và phát khi cuộn tới */
const film = $('[data-film]');
const play = $('[data-play]');
const sound = $('[data-sound]');
let userPaused = matchMedia('(prefers-reduced-motion: reduce)').matches;
const start = () => film.play().catch(() => {});
film.addEventListener('play', () => (play.textContent = 'Dừng'));
film.addEventListener('pause', () => (play.textContent = 'Phát'));
play.addEventListener('click', () => { userPaused = !film.paused; userPaused ? film.pause() : start(); });
sound.addEventListener('click', () => {
  film.muted = !film.muted;
  sound.textContent = film.muted ? 'Bật tiếng' : 'Tắt tiếng';
  if (!film.muted && film.paused) { userPaused = false; start(); }
});
new IntersectionObserver(([e]) => {
  if (e.isIntersecting) { if (!userPaused) start(); } else film.pause();
}, { threshold: 0.25 }).observe(film);
