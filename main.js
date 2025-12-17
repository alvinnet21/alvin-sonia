// ===== Smooth reveal on scroll =====
const reveals = Array.from(document.querySelectorAll(".reveal"));
const io = new IntersectionObserver((entries)=>{
  for (const e of entries){
    if (e.isIntersecting) e.target.classList.add("in");
  }
}, {threshold: 0.12});
reveals.forEach(el=>io.observe(el));

// ===== Wishes (Nama + Ucapan) using localStorage =====
const KEY = "wishes_alvin_sonia_v1";
const form = document.getElementById("wishForm");
const wishList = document.getElementById("wishList");
const emptyState = document.getElementById("emptyState");
const clearLocal = document.getElementById("clearLocal");

function loadWishes(){
  try{
    return JSON.parse(localStorage.getItem(KEY) || "[]");
  }catch(e){
    return [];
  }
}
function saveWishes(items){
  localStorage.setItem(KEY, JSON.stringify(items));
}
function fmtTime(ts){
  const d = new Date(ts);
  const opts = { day:"2-digit", month:"short", year:"numeric", hour:"2-digit", minute:"2-digit" };
  return d.toLocaleString("id-ID", opts).replace(".", ":");
}
function render(){
  const items = loadWishes().sort((a,b)=>b.ts-a.ts);
  if(!wishList) return;
  wishList.innerHTML = "";
  if(emptyState) emptyState.style.display = items.length ? "none" : "block";

  for(const it of items){
    const div = document.createElement("div");
    div.className = "wishitem";
    div.innerHTML = `
      <div class="top">
        <div class="name">${escapeHtml(it.name)}</div>
        <div class="time">${fmtTime(it.ts)}</div>
      </div>
      <div class="msg">${escapeHtml(it.msg)}</div>
    `;
    wishList.appendChild(div);
  }
}

function escapeHtml(s){
  return String(s)
    .replaceAll("&","&amp;")
    .replaceAll("<","&lt;")
    .replaceAll(">","&gt;")
    .replaceAll('"',"&quot;")
    .replaceAll("'","&#039;");
}

if (form && wishList && emptyState) {
  form.addEventListener("submit", (e)=>{
    e.preventDefault();
    const name = document.getElementById("nama").value.trim();
    const msg = document.getElementById("pesan").value.trim();
    if(!name || !msg) return;

    const items = loadWishes();
    items.push({name, msg, ts: Date.now()});
    saveWishes(items);

    form.reset();
    render();

    const btn = form.querySelector("button[type=submit]");
    const prev = btn.innerHTML;
    btn.innerHTML = `<i class="ri-check-line"></i> Terkirim`;
    setTimeout(()=>btn.innerHTML = prev, 900);
  });

  if (clearLocal) {
    clearLocal.addEventListener("click", ()=>{
      if(confirm("Yakin ingin menghapus semua ucapan dari perangkat ini?")) {
        localStorage.removeItem(KEY);
        render();
      }
    });
  }

  render();
}

// ===== Copy Account Numbers =====
const copyBtns = document.querySelectorAll('.copy-btn');
copyBtns.forEach(btn => {
  btn.addEventListener('click', async () => {
    const textToCopy = btn.getAttribute('data-copy');
    try {
      await navigator.clipboard.writeText(textToCopy);
      const prevHTML = btn.innerHTML;
      btn.innerHTML = '<i class="bi bi-check2"></i> Tersalin!';
      btn.classList.add('btn-success');
      setTimeout(() => {
        btn.innerHTML = prevHTML;
        btn.classList.remove('btn-success');
      }, 2000);
    } catch (err) {
      alert('Gagal menyalin. Silakan salin manual.');
    }
  });
});

// ===== Music Toggle =====
const musicToggle = document.getElementById('musicToggle');
const bgMusic = document.getElementById('bgMusic');
let musicPlaying = false;

if (musicToggle && bgMusic) {
  musicToggle.addEventListener('click', () => {
    if (!musicPlaying) {
      bgMusic.play().then(() => {
        musicPlaying = true;
        musicToggle.classList.add('playing');
      }).catch(err => {
        console.log('Music autoplay blocked:', err);
      });
    } else {
      bgMusic.pause();
      musicPlaying = false;
      musicToggle.classList.remove('playing');
    }
  });
}

// ===== Lightbox for Gallery =====
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxClose = document.getElementById('lightboxClose');
const galleryLinks = document.querySelectorAll('.gallery-link');

galleryLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const imgSrc = link.getAttribute('href');
    if (lightbox && lightboxImg) {
      lightboxImg.src = imgSrc;
      lightbox.style.display = 'flex';
      document.body.style.overflow = 'hidden';
    }
  });
});

if (lightboxClose) {
  lightboxClose.addEventListener('click', () => {
    if (lightbox) {
      lightbox.style.display = 'none';
      document.body.style.overflow = '';
    }
  });
}

if (lightbox) {
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
      lightbox.style.display = 'none';
      document.body.style.overflow = '';
    }
  });
}

// ===== RSVP Button =====
const rsvpBtn = document.getElementById('rsvpBtn');
if (rsvpBtn) {
  rsvpBtn.addEventListener('click', () => {
    const message = encodeURIComponent('Halo! Saya ingin konfirmasi kehadiran untuk pernikahan Alvin & Sonia');
    window.open(`https://wa.me/628123456789?text=${message}`, '_blank');
  });
}

// ===== Calendar Buttons =====
const calendarBtns = document.querySelectorAll('.btn-calendar');
calendarBtns.forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    const event = btn.getAttribute('data-event');

    let title, details, location, startDate, endDate;

    if (event === 'pemberkatan') {
      title = 'Pemberkatan Alvin & Sonia';
      details = 'Pemberkatan Pernikahan Alvin & Sonia';
      location = 'HKBP Palembang';
      startDate = '20260117T030000Z';
      endDate = '20260117T040000Z';
    } else if (event === 'resepsi') {
      title = 'Resepsi Alvin & Sonia';
      details = 'Resepsi Pernikahan Alvin & Sonia';
      location = 'Gedung Serbaguna Sukaria, Jl. Perwari No.2 Palembang';
      startDate = '20260118T110000Z';
      endDate = '20260118T140000Z';
    }

    const googleCalendarUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(title)}&details=${encodeURIComponent(details)}&location=${encodeURIComponent(location)}&dates=${startDate}/${endDate}`;

    window.open(googleCalendarUrl, '_blank');
  });
});

// ===== Download IG Story Template =====
const downloadIGBtn = document.getElementById('downloadIGBtn');
if (downloadIGBtn) {
  downloadIGBtn.addEventListener('click', () => {
    alert('Fitur download template Instagram Story akan segera tersedia!');
  });
}

// ===== Active Navigation Highlighting =====
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section[id]');

function highlightNav() {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    if (window.pageYOffset >= sectionTop - 100) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
}

window.addEventListener('scroll', highlightNav);
window.addEventListener('load', highlightNav);

// ===== Smooth Scroll for Nav Links =====
navLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const targetId = link.getAttribute('href');
    const targetSection = document.querySelector(targetId);
    if (targetSection) {
      targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ===== Update invitee name from URL parameter =====
const urlParams = new URLSearchParams(window.location.search);
const inviteeName = urlParams.get('to');
if (inviteeName) {
  const inviteeEl = document.getElementById('invitee');
  const gateInviteeEl = document.getElementById('gate-invitee');
  if (inviteeEl) inviteeEl.textContent = inviteeName;
  if (gateInviteeEl) gateInviteeEl.textContent = inviteeName;
}
