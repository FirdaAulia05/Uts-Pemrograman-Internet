// Aulia Shop - logika halaman: produk, filter, keranjang, promo, kontak
const $ = s => document.querySelector(s);
const rp = n => 'Rp' + n.toLocaleString('id-ID');
const K = ['Semua', 'Printed', 'Polos'];
const P = [
  {id:1, n:'Viscose Printed Terra Muse', k:'Printed', h:89000, o:109000, g:'images/terra-muse.jpg', t:'Motif eksklusif nuansa terracotta dan maroon'},
  {id:2, n:'Viscose Printed Rose Veil', k:'Printed', h:89000, o:109000, g:'images/rose-veil.jpg', t:'Motif pink lembut dengan aksen garis emas'},
  {id:3, n:'Viscose Printed Seafoam Marble', k:'Printed', h:89000, o:109000, g:'images/seafoam-marble.jpg', t:'Motif marble krem dan abu-abu yang kalem'},
  {id:4, n:'Viscose Printed Blue Serenity', k:'Printed', h:89000, o:109000, g:'images/blue-serenity.jpg', t:'Motif marble biru lembut dengan semburat ungu'},
  {id:5, n:'Viscose Cokelat Elegan', k:'Printed', h:95000, o:115000, g:'images/cokelat-elegan.jpg', t:'Gradasi cokelat hangat yang elegan'},
  {id:6, n:'Viscose Polos Pastel Pink Series', k:'Polos', h:69000, o:79000, g:'images/pastel-pink.jpg', t:'6 pilihan warna pink dan krem'},
  {id:7, n:'Viscose Polos Chocolate Series', k:'Polos', h:69000, o:79000, g:'images/chocolate.jpg', t:'5 pilihan warna cokelat dan krem'},
  {id:8, n:'Viscose Polos Neutral Series', k:'Polos', h:69000, o:79000, g:'images/neutral.jpg', t:'Biscuit, Latte, Ivory, Black, White'}
];
let kat = 'Semua', cart = {};
try { cart = JSON.parse(localStorage.getItem('aulia_cart_viscose') || '{}'); } catch (e) {}

function toast(t) {
  const el = $('#aulia_toast'); el.textContent = t; el.classList.add('aulia_buka');
  clearTimeout(toast.w); toast.w = setTimeout(() => el.classList.remove('aulia_buka'), 2200);
}
function chips() {
  $('#aulia_chip').innerHTML = K.map(k => `<button class="aulia_chip${k === kat ? ' aulia_aktif' : ''}" data-kat="${k}">${k}</button>`).join('');
}
function tampil() {
  const q = $('#aulia_cari').value.toLowerCase(), u = $('#aulia_urut').value;
  const l = P.filter(p => (kat === 'Semua' || p.k === kat) && p.n.toLowerCase().includes(q));
  if (u === 'naik') l.sort((a, b) => a.h - b.h);
  if (u === 'turun') l.sort((a, b) => b.h - a.h);
  $('#aulia_grid').innerHTML = l.map(p => `<article class="aulia_kartu"><div class="aulia_foto"><img src="${p.g}" alt="${p.n}" loading="lazy"></div><div class="aulia_info"><small>${p.k}</small><h3>${p.n}</h3><em>${p.t}</em><p><b>${rp(p.h)}</b> <s>${rp(p.o)}</s></p><button class="aulia_tbl" data-id="${p.id}">+ Keranjang</button></div></article>`).join('') || '<p class="aulia_kosong">Produk tidak ditemukan.</p>';
}
function keranjang() {
  const ids = Object.keys(cart); let total = 0, jml = 0;
  $('#aulia_isi').innerHTML = ids.map(id => {
    const p = P.find(x => x.id == id), q = cart[id]; total += p.h * q; jml += q;
    return `<div class="aulia_baris"><img class="aulia_mini" src="${p.g}" alt=""><div><b>${p.n}</b><br><small>${rp(p.h)}</small></div><div class="aulia_qty"><button data-aksi="-" data-id="${id}">−</button><span>${q}</span><button data-aksi="+" data-id="${id}">+</button></div></div>`;
  }).join('') || '<p class="aulia_kosong" style="padding:30px 0">Keranjang masih kosong.</p>';
  $('#aulia_total').textContent = rp(total);
  $('#aulia_jml').textContent = jml;
  $('#aulia_ongkir').textContent = !jml ? '' : total >= 150000 ? 'Selamat, kamu dapat gratis ongkir!' : 'Belanja ' + rp(150000 - total) + ' lagi untuk gratis ongkir';
  try { localStorage.setItem('aulia_cart_viscose', JSON.stringify(cart)); } catch (e) {}
}
function laci(b) { $('#aulia_laci').classList.toggle('aulia_buka', b); $('#aulia_tirai').classList.toggle('aulia_buka', b); }

document.addEventListener('click', e => {
  const k = e.target.closest('[data-kat]');
  if (k) { kat = k.dataset.kat; chips(); tampil(); }
  const t = e.target.closest('.aulia_tbl');
  if (t) { cart[t.dataset.id] = (cart[t.dataset.id] || 0) + 1; keranjang(); toast('Ditambahkan ke keranjang'); }
  const a = e.target.closest('[data-aksi]');
  if (a) { const id = a.dataset.id; cart[id] += a.dataset.aksi === '+' ? 1 : -1; if (cart[id] <= 0) delete cart[id]; keranjang(); }
  if (e.target.closest('.aulia_nav a')) $('#aulia_nav').classList.remove('aulia_buka');
});
$('#aulia_cari').oninput = tampil;
$('#aulia_urut').onchange = tampil;
$('#aulia_tbl_keranjang').onclick = () => laci(true);
$('#aulia_tutup').onclick = $('#aulia_tirai').onclick = () => laci(false);
$('#aulia_tbl_menu').onclick = () => $('#aulia_nav').classList.toggle('aulia_buka');
$('#aulia_checkout').onclick = () => {
  if (!Object.keys(cart).length) return toast('Keranjang masih kosong');
  cart = {}; keranjang(); laci(false); toast('Pesanan diterima, terima kasih!');
};
$('#aulia_form').onsubmit = e => {
  e.preventDefault();
  const n = $('#aulia_nama').value, m = $('#aulia_email').value, p = $('#aulia_pesan').value;
  location.href = 'mailto:queenprincess@gmail.com?subject=' + encodeURIComponent('Pesan dari ' + n) + '&body=' + encodeURIComponent(p + '\n\n' + n + ' (' + m + ')');
  toast('Terima kasih, pesanmu siap dikirim'); e.target.reset();
};

// hitung mundur promo sampai tengah malam
setInterval(function h() {
  const t = new Date(), e = new Date(); e.setHours(24, 0, 0, 0);
  const s = Math.floor((e - t) / 1000), z = n => String(n).padStart(2, '0');
  $('#aulia_hitung').textContent = z(Math.floor(s / 3600)) + ':' + z(Math.floor(s % 3600 / 60)) + ':' + z(s % 60);
  return h;
}(), 1000);

// tandai menu sesuai bagian yang sedang dilihat
const nav = document.querySelectorAll('.aulia_nav a');
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) nav.forEach(a => a.classList.toggle('aulia_aktif', a.getAttribute('href') === '#' + e.target.id));
}), { rootMargin: '-40% 0px -55% 0px' });
document.querySelectorAll('main section').forEach(s => io.observe(s));

chips(); tampil(); keranjang();
