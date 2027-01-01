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
    <img src="/img/${p.id}-600.webp?v=2" width="84" height="104" loading="lazy" alt="">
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
const stacked = matchMedia('(prefers-reduced-motion: no-preference)');
const sections = [...document.querySelectorAll('main > section')];

/* Các phần dính (sticky) nên vị trí trên màn hình không phản ánh vị trí trong trang: tính theo luồng. */
const flowTop = (sec) => {
  let y = sec.parentElement.offsetTop;
  for (const s of sections) { if (s === sec) break; y += s.offsetHeight; }
  return y;
};
// Phần cao hơn màn hình cuộn hết rồi mới dừng ở đáy, để phần sau trượt lên phủ.
const setStick = () => { for (const s of sections) s.style.setProperty('--stick', Math.min(0, innerHeight - s.offsetHeight) + 'px'); };
setStick();
addEventListener('resize', setStick);
new ResizeObserver(setStick).observe(document.body);

const onScroll = () => top_.classList.toggle('solid', scrollY >= heroImg.offsetHeight - top_.offsetHeight);
addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Neo (#...) nhảy đúng vị trí trong luồng; trình duyệt tự tính sẽ sai khi phần đích đang dính.
document.addEventListener('click', (e) => {
  const a = e.target.closest('a[href^="#"]');
  const target = a && a.hash.length > 1 && document.getElementById(a.hash.slice(1));
  if (!target) return;
  e.preventDefault();
  const sec = target.closest('main > section');
  const y = target.id === 'dau-trang' ? 0
    : sec ? flowTop(sec) + (sec === target ? 0 : target.offsetTop - sec.offsetTop) - top_.offsetHeight
    : target.getBoundingClientRect().top + scrollY - top_.offsetHeight;
  scrollTo({ top: Math.max(0, y), behavior: stacked.matches ? 'smooth' : 'auto' });
  history.replaceState(null, '', a.hash);
});

// Bàn phím: khi ô được chọn nằm trong phần đang bị phủ, cuộn tới nó.
document.addEventListener('focusin', (e) => {
  const sec = e.target.closest('main > section');
  if (!sec || !stacked.matches) return;
  const t = flowTop(sec), y = t + (e.target.getBoundingClientRect().top - sec.getBoundingClientRect().top);
  // Không cuộn quá điểm phần sau bắt đầu phủ lên (đáy phần này chạm đáy màn hình).
  const to = Math.max(0, Math.min(y - innerHeight / 3, t + sec.offsetHeight - innerHeight));
  if (Math.abs(to - scrollY) > 4 && (y < scrollY + top_.offsetHeight || y > scrollY + innerHeight - 60 || scrollY > t + sec.offsetHeight - innerHeight)) scrollTo({ top: to });
});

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
// Phát khi TVC trong khung nhìn và chưa bị phần Sản phẩm phủ lên.
let filmInView = false;
const origin = film.closest('section');
const filmCheck = () => {
  const next = origin.nextElementSibling;
  const covered = next && scrollY + innerHeight * 0.6 > flowTop(next);
  if (filmInView && !covered) { if (!userPaused && film.paused) start(); } else if (!film.paused) film.pause();
};
new IntersectionObserver(([e]) => { filmInView = e.isIntersecting; filmCheck(); }, { threshold: 0.25 }).observe(film);
addEventListener('scroll', filmCheck, { passive: true });
