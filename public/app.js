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
    <img src="/img/${p.id}-600.webp" width="84" height="104" loading="lazy" alt="">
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
const hero = $('.hero-img');
const onScroll = () => top_.classList.toggle('solid', hero.getBoundingClientRect().bottom <= top_.offsetHeight);
addEventListener('scroll', onScroll, { passive: true });
onScroll();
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
