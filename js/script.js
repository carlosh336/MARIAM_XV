/* =====================================================
   CONFIGURACIÓN — edita solo estas líneas
   ===================================================== */
// Fecha y hora de la ceremonia (hora centro de México, UTC-6). Ej.: '2027-03-20T13:00:00-06:00'
// Vacío = se muestra "Fecha por confirmar" y se oculta la cuenta regresiva.
const EVENT_DATE = '2027-01-23T13:00:00-06:00';
// Hora de la misa (opcional). Ej.: '1:00 PM'. Vacío = no se muestra.
const MASS_TIME = '1:00 PM';
// Hora de la recepción.
const RECEPTION_TIME = '3:00 PM';
// WhatsApp que recibe las confirmaciones, con lada de país. México: '52' + 10 dígitos. Vacío = solo muestra el mensaje.
const RSVP_WHATSAPP = '527712210776';
// Enlaces de Google Maps (reemplaza por los enlaces exactos de cada lugar).
const MAPS_MASS  = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Iglesia San Juditas Carboneras Hidalgo');
const MAPS_PARTY = 'https://maps.app.goo.gl/oytsqqwKkeuJJqYh8';
// Fotos de la galería (rutas dentro de /images). Vacío = se oculta la sección. Ej.: ['images/foto-01.jpg', 'images/foto-02.jpg']
const GALLERY = ['images/foto-01.jpg', 'images/foto-02.jpg', 'images/foto-03.jpg', 'images/foto-04.jpg'];
/* ===================================================== */

const $ = id => document.getElementById(id);
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---------- paleta (?tema=azul | rosa | lila | salvia) ----------
const tema = new URLSearchParams(location.search).get('tema');
if (['azul', 'rosa', 'lila', 'salvia'].includes(tema)) document.body.dataset.theme = tema;

// ---------- textos configurables ----------
$('mapMass').href = MAPS_MASS;
$('mapParty').href = MAPS_PARTY;
$('partyTime').textContent = RECEPTION_TIME;
if (MASS_TIME) { $('massTime').textContent = MASS_TIME; $('massTime').hidden = false; }

// ---------- fecha ----------
let dateText = '';
const target = EVENT_DATE ? new Date(EVENT_DATE) : null;
if (target && !isNaN(target)) {
  const tz = 'America/Mexico_City';
  const wd = target.toLocaleDateString('es-MX', { weekday: 'long', timeZone: tz });
  const dd = target.toLocaleDateString('es-MX', { day: 'numeric', timeZone: tz });
  const mm = target.toLocaleDateString('es-MX', { month: 'long', timeZone: tz });
  const yy = target.toLocaleDateString('es-MX', { year: 'numeric', timeZone: tz });
  $('day').classList.remove('tbd'); $('dow').textContent = wd; $('day').textContent = dd; $('mon').textContent = mm + ' ' + yy;
  dateText = `${wd} ${dd} de ${mm} de ${yy}`;
  $('heroDate').textContent = dateText;
  $('footDate').textContent = `${dd} · ${mm} · ${yy}`;
  $('countdown').hidden = false;
  const pad = n => String(n).padStart(2, '0');
  const tick = () => {
    const diff = Math.max(0, target - Date.now());
    $('cd-d').textContent = pad(Math.floor(diff / 86400000));
    $('cd-h').textContent = pad(Math.floor(diff % 86400000 / 3600000));
    $('cd-m').textContent = pad(Math.floor(diff % 3600000 / 60000));
    $('cd-s').textContent = pad(Math.floor(diff % 60000 / 1000));
  };
  tick(); setInterval(tick, 1000);
}

// ---------- nombre animado letra por letra ----------
const nameEl = $('heroName');
nameEl.innerHTML = [...nameEl.textContent].map((ch, i) => `<span style="--i:${i}" aria-hidden="true">${ch}</span>`).join('');

// ---------- decoración flotante ----------
if (!reduceMotion) {
  const kinds = [['i-star', 'var(--accent2)'], ['i-heart', 'var(--accent)'], ['i-bone', '#fff'], ['i-sparkle', 'var(--main-d)'], ['i-star', 'var(--main)']];
  const box = $('floaties');
  for (let i = 0; i < 16; i++) {
    const [sym, color] = kinds[i % kinds.length];
    const size = 18 + Math.random() * 18;
    const el = document.createElement('div');
    el.className = 'fl';
    el.style.cssText = `left:${Math.random() * 96}%; width:${size}px; color:${color}; animation-duration:${16 + Math.random() * 14}s; animation-delay:-${Math.random() * 28}s; --sway:${(Math.random() - .5) * 90}px; --rot:${(Math.random() - .5) * 60}deg;`;
    el.innerHTML = `<svg viewBox="${sym === 'i-bone' ? '0 0 60 28' : '0 0 40 40'}" width="100%"><use href="#${sym}"/></svg>`;
    box.appendChild(el);
  }
}

// ---------- aparecer al hacer scroll ----------
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .15 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// ---------- galería ----------
if (GALLERY.length) {
  $('galeria').hidden = false;
  const grid = $('gGrid');
  GALLERY.forEach(src => {
    const f = document.createElement('figure');
    f.className = 'reveal pop';
    f.innerHTML = `<img src="${src}" alt="Mariam" loading="lazy">`;
    f.addEventListener('click', () => { $('lbImg').src = src; $('lightbox').classList.add('open'); });
    grid.appendChild(f); io.observe(f);
  });
  $('lbClose').addEventListener('click', () => $('lightbox').classList.remove('open'));
  $('lightbox').addEventListener('click', e => { if (e.target === $('lightbox')) $('lightbox').classList.remove('open'); });
}

// ---------- confirmar asistencia ----------
const yes = $('rsvpYes'), no = $('rsvpNo'), msg = $('rsvpMsg');
function rsvp(text, shown, on, off) {
  on.classList.add('active'); off.classList.remove('active');
  msg.textContent = shown; msg.classList.add('show');
  if (RSVP_WHATSAPP) window.open('https://wa.me/' + RSVP_WHATSAPP + '?text=' + encodeURIComponent(text), '_blank', 'noopener');
}
const when = dateText ? ` el ${dateText}` : '';
yes.addEventListener('click', () => rsvp(`Hola, confirmo mi asistencia a los XV años de Mariam${when}. ¡Ahí estaré!`, '¡Qué felicidad! Gracias por acompañarme.', yes, no));
no.addEventListener('click', () => rsvp(`Hola, lamento informar que no podré asistir a los XV años de Mariam${when}.`, 'Te extrañaremos. Gracias por avisar.', no, yes));

// ---------- música ----------
const audio = $('bgAudio'), fab = $('musicFab');
audio.volume = 0.85;
const syncMusic = () => fab.classList.toggle('paused', audio.paused);
audio.addEventListener('play', syncMusic); audio.addEventListener('pause', syncMusic);
fab.addEventListener('click', () => { audio.paused ? audio.play().catch(() => {}) : audio.pause(); });

// ---------- abrir la casita (pantalla de inicio) ----------
const splash = $('splash'), house = $('house');
function burst(x, y) {
  if (reduceMotion) return;
  const colors = ['var(--accent2)', 'var(--accent)', 'var(--main)', '#fff'];
  for (let i = 0; i < 26; i++) {
    const s = document.createElement('div');
    s.className = 'burst';
    s.style.cssText = `left:${x - 13}px; top:${y - 13}px; color:${colors[i % 4]}`;
    s.innerHTML = '<svg viewBox="0 0 40 40" width="100%"><use href="#i-star"/></svg>';
    document.body.appendChild(s);
    const ang = Math.random() * Math.PI * 2, dist = 90 + Math.random() * 190;
    s.animate([
      { transform: 'translate(0,0) scale(.4) rotate(0)', opacity: 1 },
      { transform: `translate(${Math.cos(ang) * dist}px,${Math.sin(ang) * dist}px) scale(${.7 + Math.random()}) rotate(${Math.random() * 360}deg)`, opacity: 0 }
    ], { duration: 1100 + Math.random() * 700, easing: 'cubic-bezier(.2,.8,.3,1)' }).onfinish = () => s.remove();
  }
}
let opened = false;
house.addEventListener('click', e => {
  if (opened) return; opened = true;
  house.classList.add('open');
  splash.classList.add('opening');
  burst(e.clientX || innerWidth / 2, e.clientY || innerHeight / 2);
  audio.play().catch(() => {});        // el toque es el gesto que permite iniciar la música
  setTimeout(() => {
    splash.classList.add('hide');
    document.body.classList.remove('locked');
    document.body.classList.add('started');
    window.scrollTo(0, 0);
  }, 1300);
});

// ---------- imágenes de Snoopy (se colocan solas si existen los archivos en images/snoopy/) ----------
// Usa GIF/PNG con fondo transparente. Si un archivo no existe, simplemente no se muestra.
const SN = 'images/snoopy/';
const SN_SLOTS = [
  { file: 'portada.png', parent: '.scene',  cls: 'sn-hero',   after: el => el.classList.add('has-snoopy') },
  { file: 'inicio.png',  parent: '.splash', cls: 'sn-splash' },
  { file: 'fondo-1.gif', parent: '.story',  cls: 'sn-deco sn-left' },
  { file: 'fondo-2.gif', parent: '.when',   cls: 'sn-deco sn-right' },
  { file: 'fondo-3.gif', parent: '.plan',   cls: 'sn-deco sn-left sn-low' },
  { file: 'fondo-4.gif', parent: '.family', cls: 'sn-deco sn-right sn-low' },
  { file: 'fondo-1.gif', parent: '.rsvp',   cls: 'sn-deco sn-left' },
  { file: 'pie.png',     parent: 'footer',  cls: 'sn-foot' }
];
SN_SLOTS.forEach(s => {
  const probe = new Image();
  probe.onload = () => {
    const host = document.querySelector(s.parent); if (!host) return;
    const img = probe; img.className = s.cls; img.alt = ''; img.setAttribute('aria-hidden', 'true');
    host.appendChild(img);
    if (s.after) s.after(host);
  };
  probe.src = SN + s.file;
});
// Snoopy "volando" por la pantalla: volando-1.png ... volando-4.png
for (let i = 1; i <= 4; i++) {
  const p = new Image();
  p.onload = () => {
    const el = document.createElement('div');
    el.className = 'fl fl-sn';
    el.style.cssText = `left:${10 + i * 18}%; width:${64 + Math.random() * 30}px; animation-duration:${26 + Math.random() * 10}s; animation-delay:-${i * 6}s; --sway:${(Math.random() - .5) * 70}px; --rot:${(Math.random() - .5) * 24}deg;`;
    p.alt = ''; p.style.width = '100%'; el.appendChild(p);
    $('floaties').appendChild(el);
  };
  p.src = SN + `volando-${i}.png`;
}
