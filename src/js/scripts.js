
/* ═══════════════════════════════════════════
   CONFETTI
═══════════════════════════════════════════ */
const cvs = document.getElementById('cvs');
const ctx = cvs.getContext('2d');
function resizeCvs() { cvs.width = innerWidth; cvs.height = innerHeight; }
resizeCvs();
window.addEventListener('resize', resizeCvs);

const PALETTE = ['#4b84c4','#3e79ba','#f5c218','#d4a800','#e8437a','#2ba87a','#ffffff','#0d1f3c'];
const pieces = [];

function mkPiece(x, y, burst = false) {
  const angle = burst ? Math.random() * Math.PI * 2 : (Math.random() * .7 - .35);
  const speed = burst ? Math.random() * 9 + 4 : Math.random() * 3 + 1.2;
  return {
    x: x ?? Math.random() * cvs.width,
    y: y ?? -14,
    w: Math.random() * 10 + 4,
    h: Math.random() * 6 + 2,
    color: PALETTE[Math.random() * PALETTE.length | 0],
    vx: burst ? Math.cos(angle) * speed : (Math.random() * 3 - 1.5),
    vy: burst ? Math.sin(angle) * speed : speed,
    rot: Math.random() * 360,
    rs: Math.random() * 7 - 3.5,
    g: .13, life: 1,
    decay: burst ? .02 : .006,
    circle: Math.random() > .5
  };
}

function shoot(n = 80, x, y, burst = false) {
  for (let i = 0; i < n; i++) pieces.push(mkPiece(x, y, burst));
}

(function loop() {
  ctx.clearRect(0, 0, cvs.width, cvs.height);
  for (let i = pieces.length - 1; i >= 0; i--) {
    const p = pieces[i];
    p.x += p.vx; p.y += p.vy; p.vy += p.g;
    p.rot += p.rs; p.life -= p.decay;
    if (p.life <= 0 || p.y > cvs.height + 20) { pieces.splice(i, 1); continue; }
    ctx.save();
    ctx.globalAlpha = p.life;
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot * Math.PI / 180);
    ctx.fillStyle = p.color;
    if (p.circle) { ctx.beginPath(); ctx.arc(0, 0, p.w / 2, 0, Math.PI * 2); ctx.fill(); }
    else ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
    ctx.restore();
  }
  requestAnimationFrame(loop);
})();

// Welcome burst
setTimeout(() => shoot(160), 800);
setInterval(() => { if (Math.random() > .68) shoot(20); }, 3500);

/* ═══════════════════════════════════════════
   MUSIC — Web Audio API (Happy Birthday)
═══════════════════════════════════════════ */
let playing = false;
const audio = document.getElementById('bgMusic');
const player = document.getElementById('musicPlayer');
const label = document.getElementById('musicLabel');
const musicIcon = document.getElementById('musicIcon');
// audio.volume = 0.35;

function toggleMusic() {
  if (playing) {
    audio.pause();
    playing = false;
    player.classList.remove('playing');
    label.textContent = 'Lire la musique';
    musicIcon.innerHTML = '<i class="fas fa-music"></i>';
  } else {
    audio.play().catch(() => {});
    playing = true;
    player.classList.add('playing');
    label.textContent = 'En cours...';
    musicIcon.innerHTML = '<i class="fas fa-pause"></i>';
  }
}
/* ═══════════════════════════════════════════
   NAVBAR
═══════════════════════════════════════════ */
// Scroll shadow
window.addEventListener('scroll', () => {
  document.getElementById('nav').classList.toggle('scrolled', window.scrollY > 10);
});

// Mobile menu
const toggle = document.getElementById('nav-toggle');
const drawer = document.getElementById('nav-drawer');
toggle.addEventListener('click', () => {
  const open = toggle.classList.toggle('open');
  toggle.setAttribute('aria-expanded', open);
  if (open) { drawer.removeAttribute('hidden'); drawer.classList.add('open'); }
  else { drawer.setAttribute('hidden', ''); drawer.classList.remove('open'); }
});

// Close drawer on link click
drawer.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    toggle.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    drawer.setAttribute('hidden', '');
    drawer.classList.remove('open');
  });
});

/* ═══════════════════════════════════════════
   SCROLL REVEAL
═══════════════════════════════════════════ */
const revealIO = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('visible'); revealIO.unobserve(e.target); }
  });
}, { threshold: .12 });
document.querySelectorAll('.reveal').forEach(el => revealIO.observe(el));

/* ═══════════════════════════════════════════
   MODALS
═══════════════════════════════════════════ */
function openModal(id) {
  const el = document.getElementById(id);
  el.removeAttribute('hidden');
  requestAnimationFrame(() => el.classList.add('open'));
  el.querySelector('.modal-close')?.focus();
}
function closeModal(id) {
  const el = document.getElementById(id);
  el.classList.remove('open');
  setTimeout(() => el.setAttribute('hidden', ''), 350);
}

// Close on backdrop click
document.querySelectorAll('.modal-bg').forEach(m => {
  m.addEventListener('click', e => { if (e.target === m) closeModal(m.id); });
});

// ESC key
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    document.querySelectorAll('.modal-bg.open').forEach(m => closeModal(m.id));
  }
});

/* ═══════════════════════════════════════════
   MEMORIES GRID
═══════════════════════════════════════════ */
const MEM_ICONS = {
  'mem-1': 'fa-desktop', 'mem-2': 'fa-mug-hot',
  'mem-3': 'fa-trophy',  'mem-4': 'fa-people-arrows',
  'mem-5': 'fa-mobile-screen', 'mem-6': 'fa-chalkboard-user'
};
const MEM_COLORS = {
  'mem-1': 'linear-gradient(145deg,#0d1f3c,#1a3f7a)',
  'mem-2': 'linear-gradient(145deg,#163a6b,#3e79ba)',
  'mem-3': 'linear-gradient(145deg,#0e3d2d,#1b7a56)',
  'mem-4': 'linear-gradient(145deg,#2a1a5e,#5a3ab5)',
  'mem-5': 'linear-gradient(145deg,#5e1a1a,#b53a3a)',
  'mem-6': 'linear-gradient(145deg,#1a3fbe,#4b84c4)'
};

document.querySelectorAll('.mem-item').forEach(item => {
  item.addEventListener('click', e => {
    const title  = item.dataset.title;
    const tag    = item.dataset.tag;
    const msg    = item.dataset.msg;
    const color  = item.dataset.color;
    const icon   = MEM_ICONS[color] || 'fa-image';
    const bg     = MEM_COLORS[color] || 'var(--c-blue)';

    document.getElementById('mem-modal-title').textContent = title;
    document.getElementById('mem-modal-body').textContent  = msg;
    const thumb = document.getElementById('mem-modal-thumb');
    thumb.style.background = bg;
    thumb.innerHTML = `<i class="fa-solid ${icon}" style="font-size:3rem;opacity:.6;color:rgba(255,255,255,.8);"></i><span style="font-size:.8rem;font-weight:500;color:rgba(255,255,255,.6);margin-top:8px;">${tag}</span>`;

    openModal('mem-modal');
    shoot(50, e.clientX, e.clientY, true);
  });
});

/* ═══════════════════════════════════════════
   COUNTDOWN + MESSAGES
═══════════════════════════════════════════ */
const MSGS = [
 { text: "Joyeux anniversaire Mr Bernard. Que ton talent de développeur continue d’inspirer et de faire avancer nos projets.", author: "Mr Samuel", role: "Dev Web", color: "#3a86ff", icon: "fa-code" },

{ text: "Très heureux anniversaire Mr Bernard. Merci pour ton professionnalisme et ta contribution précieuse à l’équipe.", author: "Miss Chrisvalène", role: "Dev Web", color: "#ff6b6b", icon: "fa-laptop-code" },

{ text: "Joyeux anniversaire Mr Bernard. Que cette nouvelle année t’apporte encore plus de réussite et d’innovation dans le code.", author: "Mr Raoul", role: "Dev Web", color: "#2ec4b6", icon: "fa-code" },

{ text: "Bon anniversaire Mr Bernard. Ton engagement et ta rigueur font toute la différence dans nos réalisations.", author: "Mr Lauriano", role: "Dev Web", color: "#8338ec", icon: "fa-code-branch" },

{ text: "Joyeux anniversaire Mr Bernard. Que ta journée soit aussi solide et stable que les réseaux que nous maintenons.", author: "Mr Bill", role: "Admin Réseau", color: "#ff9f1c", icon: "fa-network-wired" },

{ text: "Très bon anniversaire Mr Bernard. Merci pour ton esprit collaboratif et ta passion pour la technologie.", author: "Mr Rodrigue", role: "Admin Réseau", color: "#06d6a0", icon: "fa-server" },

{ text: "Joyeux anniversaire Mr Bernard. Continue à transformer les idées en solutions digitales efficaces.", author: "Miss Rouka", role: "Dev Web", color: "#ef476f", icon: "fa-code" },

{ text: "Bon anniversaire Mr Bernard. Ta précision et ton sens du détail rendent chaque projet meilleur.", author: "Mr Renaud", role: "Dev Web", color: "#118ab2", icon: "fa-laptop-code" },

{ text: "Joyeux anniversaire Mr Bernard. Travailler à tes côtés est une véritable source d’apprentissage.", author: "Mr Hercule", role: "Dev Web", color: "#ffd166", icon: "fa-code" },

{ text: "Très heureux anniversaire Mr Bernard. Merci pour ton soutien technique et ton expertise constante.", author: "Mr Mouhid", role: "Dev Web", color: "#8ac926", icon: "fa-microchip" },

{ text: "Bon anniversaire Mr Bernard. Que cette nouvelle année soit remplie de succès professionnels et personnels.", author: "Mr Anthony", role: "Comptable", color: "#ff595e", icon: "fa-chart-line" },

{ text: "Joyeux anniversaire Mr Bernard. Ton travail et ta passion contribuent grandement au succès de l’équipe.", author: "Miss Paloma", role: "Dev Web", color: "#6a4c93", icon: "fa-code" },

{ text: "Très bon anniversaire Mr Bernard. Continue à coder l’avenir avec autant de talent.", author: "Miss Serena", role: "Dev Web", color: "#00afb9", icon: "fa-laptop-code" },

{ text: "Joyeux anniversaire Mr Bernard. Ton expertise technique est un véritable atout pour notre environnement digital.", author: "Mr Etienne", role: "Dev Web", color: "#f15bb5", icon: "fa-code" },

{ text: "Bon anniversaire Mr Bernard. Merci pour l’énergie et le professionnalisme que tu apportes à chaque projet.", author: "Miss Laëla", role: "CM", color: "#00bbf9", icon: "fa-comments" },

{ text: "Joyeux anniversaire Mr Bernard. Ta maîtrise du développement inspire confiance et respect.", author: "Mr Angelo", role: "Dev Web", color: "#9b5de5", icon: "fa-code" },

{ text: "Très heureux anniversaire Mr Bernard. Que ta créativité continue de faire évoluer nos solutions digitales.", author: "Mr Magloire", role: "Dev Web", color: "#00f5d4", icon: "fa-code-branch" },

{ text: "Bon anniversaire Mr Bernard. Merci pour ta rigueur et ta constance dans l’excellence technique.", author: "Mr Emery", role: "Dev Web", color: "#ff7b00", icon: "fa-code" },

{ text: "Joyeux anniversaire Mr Bernard. Nous te souhaitons une année pleine de succès et de belles réalisations.", author: "Mme TOSSAVI", role: "Gérante", color: "#c1121f", icon: "fa-star" },

{ text: "Très bon anniversaire Mr Bernard. Que ton talent continue de contribuer au développement et au rayonnement de DigiWeb.", author: "Mr TOSSAVI", role: "Promoteur", color: "#003049", icon: "fa-trophy" }
];

let cdVal = 5, cdStarted = false;
const cdWrap = document.getElementById('cd-wrap');
const cdIO = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting && !cdStarted) { cdStarted = true; startCd(); cdIO.unobserve(e.target); }
  });
}, { threshold: .4 });
cdIO.observe(cdWrap);

function startCd() {
  const el = document.getElementById('cd-num');
  const iv = setInterval(() => {
    cdVal--;
    el.style.transform = 'scale(1.3)';
    el.style.color = cdVal <= 2 ? '#e8437a' : 'var(--c-gold)';
    setTimeout(() => el.style.transform = 'scale(1)', 350);
    el.textContent = cdVal;
    if (cdVal <= 0) {
      clearInterval(iv);
      cdWrap.style.display = 'none';
      revealMessages();
    }
  }, 1000);
}

function typewrite(el, text, done) {
  el.textContent = ''; let i = 0;
  el.style.borderRight = '2px solid var(--c-blue)';
  const iv = setInterval(() => {
    el.textContent += text[i++];
    if (i >= text.length) { clearInterval(iv); el.style.borderRight = 'none'; done?.(); }
  }, 24);
}

function revealMessages() {
  const list = document.getElementById('messages-list');
  list.style.display = 'flex';
  MSGS.forEach((m, i) => {
    setTimeout(() => {
      const card = document.createElement('article');
      card.className = 'msg-card';
      card.setAttribute('tabindex', '0');
      card.setAttribute('aria-label', `Message de ${m.author}`);
      card.innerHTML = `
        <p class="msg-text" aria-live="polite"></p>
        <div class="msg-footer">
          <div class="msg-avatar" style="background:${m.color}18;color:${m.color};" aria-hidden="true">
            <i class="fa-solid ${m.icon}"></i>
          </div>
          <div class="msg-author">
            <strong>${m.author}</strong>
            <span>${m.role} · DigiWeb SARL</span>
          </div>
        </div>`;
      list.appendChild(card);
      requestAnimationFrame(() => card.classList.add('show'));
      setTimeout(() => typewrite(card.querySelector('.msg-text'), m.text), 200);
      card.addEventListener('click', () => shoot(40));
      card.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') shoot(40); });
    }, i * 900);
  });
}

/* ═══════════════════════════════════════════
   SURPRISE
═══════════════════════════════════════════ */
document.getElementById('surprise-btn').addEventListener('click', e => {
  shoot(200, e.clientX, e.clientY, true);
  setTimeout(() => shoot(120), 320);
  setTimeout(() => shoot(80), 640);
  setTimeout(() => openModal('surprise-modal'), 650);
});

/* ═══════════════════════════════════════════
   DOWNLOAD BADGE
═══════════════════════════════════════════ */
function downloadBadge() {
  const c = document.createElement('canvas');
  c.width = 700; c.height = 420;
  const ctx = c.getContext('2d');
  // bg
  const g = ctx.createLinearGradient(0, 0, 700, 420);
  g.addColorStop(0, '#0d1f3c'); g.addColorStop(1, '#1a3f7a');
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.roundRect(0, 0, 700, 420, 20); ctx.fill();
  // glow
  ctx.fillStyle = 'rgba(245,194,24,.1)';
  ctx.beginPath(); ctx.arc(570, 90, 190, 0, Math.PI * 2); ctx.fill();
  // border
  ctx.strokeStyle = '#f5c218'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.roundRect(8, 8, 684, 404, 14); ctx.stroke();
  // texts
  ctx.textAlign = 'center';
  ctx.fillStyle = 'rgba(255,255,255,.4)';
  ctx.font = '500 13px IBM Plex Sans,sans-serif';
  ctx.fillText('CERTIFICAT D\'EXCELLENCE  ·  DIGIWEB SARL  ·  2026', 350, 78);
  ctx.fillStyle = '#f5c218';
  ctx.font = '700 22px IBM Plex Sans,sans-serif';
  ctx.fillText('★  CODE MASTER  ★', 350, 128);
  ctx.fillStyle = '#fff';
  ctx.font = '700 45px IBM Plex Sans,sans-serif';
  ctx.fillText('BERNARD KOUDEMEDO', 350, 232);
  ctx.fillStyle = '#f5c218';
  ctx.font = '500 17px IBM Plex Sans,sans-serif';
  ctx.fillText('Développeur Exceptionnel  ·  DigiWeb SARL', 350, 278);
  ctx.font = '500 13px IBM Plex Sans,sans-serif';
  ctx.fillStyle = 'rgba(255,255,255,.35)';
  ctx.fillText('Joyeux Anniversaire  —  Toute l\'équipe DigiWeb vous salue', 350, 372);
  const link = document.createElement('a');
  link.download = 'Bernard_CodeMaster_Badge.png';
  link.href = c.toDataURL();
  link.click();
  shoot(100);
}



  const items = document.querySelectorAll(".mem-item");

items.forEach(item => {

  item.addEventListener("click", function(){

    const img = this.dataset.img;
    const title = this.dataset.title;
    const message = this.dataset.message;

    document.getElementById("mem-modal-img").src = img;
    document.getElementById("mem-modal-title").textContent = title;
    document.getElementById("mem-modal-body").textContent = message;

    document.getElementById("mem-modal").hidden = false;

  });

});

function closeModal(){
  document.getElementById("mem-modal").hidden = true;
}

