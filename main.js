    // ===== Smooth reveal on scroll =====
    const reveals = Array.from(document.querySelectorAll(".reveal"));
    const io = new IntersectionObserver((entries)=>{
      for (const e of entries){
        if (e.isIntersecting) e.target.classList.add("in");
      }
    }, {threshold: 0.12});
    reveals.forEach(el=>io.observe(el));

    // ===== Countdown to Pemberkatan (Sabtu, 17 Januari 2026, 10:00 WIB) =====
    // WIB = UTC+7. We'll compute using UTC time to avoid timezone differences.
    // 10:00 WIB = 03:00 UTC.
    const targetUTC = Date.UTC(2026, 0, 17, 3, 0, 0); // month is 0-indexed
    const dd = document.getElementById("dd");
    const hh = document.getElementById("hh");
    const mm = document.getElementById("mm");
    const ss = document.getElementById("ss");

    function pad(n){ return String(n).padStart(2,"0"); }

    function tick(){
      const now = Date.now();
      let diff = Math.max(0, targetUTC - now);

      const days = Math.floor(diff / (1000*60*60*24));
      diff -= days * (1000*60*60*24);

      const hours = Math.floor(diff / (1000*60*60));
      diff -= hours * (1000*60*60);

      const mins = Math.floor(diff / (1000*60));
      diff -= mins * (1000*60);

      const secs = Math.floor(diff / 1000);

      dd.textContent = pad(days);
      hh.textContent = pad(hours);
      mm.textContent = pad(mins);
      ss.textContent = pad(secs);
    }
    if (dd && hh && mm && ss) {
      tick();
      setInterval(tick, 1000);
    }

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
      // format simpel: 15 Jan 2026, 18:02
      const opts = { day:"2-digit", month:"short", year:"numeric", hour:"2-digit", minute:"2-digit" };
      return d.toLocaleString("id-ID", opts).replace(".", ":");
    }
    function render(){
      const items = loadWishes().sort((a,b)=>b.ts-a.ts);
      wishList.innerHTML = "";
      emptyState.style.display = items.length ? "none" : "block";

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

        // micro feedback
        const btn = form.querySelector("button[type=submit]");
        const prev = btn.innerHTML;
        btn.innerHTML = `<i class="ri-check-line"></i> Terkirim`;
        setTimeout(()=>btn.innerHTML = prev, 900);
      });

      if (clearLocal) {
        clearLocal.addEventListener("click", ()=>{
          localStorage.removeItem(KEY);
          render();
        });
      }

      render();
    }

    // ===== Copy account text =====
    const acctText = document.getElementById("acctText");
    const copyBtn = document.getElementById("copyAcct");
    if (acctText && copyBtn) copyBtn.addEventListener("click", async ()=>{
      try{
        await navigator.clipboard.writeText(acctText.textContent.trim());
        const prev = copyBtn.innerHTML;
        copyBtn.innerHTML = `<i class="ri-check-line"></i> Tersalin`;
        setTimeout(()=>copyBtn.innerHTML = prev, 900);
      }catch(e){
        alert("Gagal menyalin. Silakan salin manual ya.");
      }
    });

    // ===== Music toggle (optional) =====
    const bgm = document.getElementById("bgm");
    const btnMusic = document.getElementById("btnMusic");
    let musicOn = false;

    if (btnMusic) btnMusic.addEventListener("click", async ()=>{
      // Kalau kamu mau pakai musik: taruh file 'bg.mp3' di folder yang sama,
      // lalu buka baris di bawah ini:
      // if (!bgm.src) bgm.src = "bg.mp3";

      if(!bgm.src){
        // biar tidak error, tetap toggle label saja
        musicOn = !musicOn;
        btnMusic.innerHTML = musicOn
          ? `<i class="ri-music-2-line"></i> Musik: On`
          : `<i class="ri-music-2-line"></i> Musik: Off`;
        return;
      }

      try{
        if(!musicOn){
          await bgm.play();
          musicOn = true;
        }else{
          bgm.pause();
          musicOn = false;
        }
        btnMusic.innerHTML = musicOn
          ? `<i class="ri-music-2-line"></i> Musik: On`
          : `<i class="ri-music-2-line"></i> Musik: Off`;
      }catch(err){
        alert("Browser memblokir autoplay. Coba klik sekali lagi ya.");
      }
    });
