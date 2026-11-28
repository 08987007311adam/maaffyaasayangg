// Lagu mulai pada sentuhan pertama (browser tidak mengizinkan suara otomatis).
(function () {
  const btn = document.getElementById("btnMusik");
  const kotak = document.getElementById("kotakLagu");
  const audio = new Audio(PENGATURAN.fileLagu);
  audio.loop = true;
  audio.preload = "auto";
  let pakaiCadangan = false;

  function tandai() {
    const main = !audio.paused;
    btn.classList.toggle("main", main);
    btn.setAttribute("aria-label", (main ? "Jeda " : "Putar ") + PENGATURAN.judulLagu);
    btn.title = PENGATURAN.judulLagu;
  }

  // Kalau file lagu belum ada, pakai YouTube
  function cadangan() {
    if (pakaiCadangan) return;
    pakaiCadangan = true;
    btn.hidden = true;
    kotak.hidden = false;

    const judul = document.createElement("p");
    judul.textContent = "♪ " + PENGATURAN.judulLagu;
    kotak.appendChild(judul);

    // YouTube hanya bisa diputar di dalam halaman kalau web sudah di-hosting
    if (PENGATURAN.putarDiHalaman && location.protocol.startsWith("http")) {
      const video = document.createElement("iframe");
      const id = PENGATURAN.idYoutube;
      video.src = "https://www.youtube.com/embed/" + id + "?autoplay=1&playsinline=1&loop=1&playlist=" + id;
      video.title = PENGATURAN.judulLagu;
      video.allow = "autoplay; encrypted-media";
      video.referrerPolicy = "strict-origin-when-cross-origin";
      kotak.appendChild(video);
    } else {
      const link = document.createElement("a");
      link.href = "https://www.youtube.com/watch?v=" + PENGATURAN.idYoutube;
      link.target = "_blank";
      link.rel = "noopener";
      link.textContent = "putar di YouTube ▶";
      kotak.appendChild(link);
    }
  }

  function putar() {
    audio.play().then(tandai).catch((e) => {
      if (e.name === "NotSupportedError") cadangan();
      else tandai();
    });
  }

  document.addEventListener("click", () => {
    btn.hidden = false;
    tandai();
    if (audio.error) cadangan();
    else putar();
  }, { once: true, capture: true });

  btn.addEventListener("click", () => (audio.paused ? putar() : audio.pause()));
  audio.addEventListener("play", tandai);
  audio.addEventListener("pause", tandai);
})();
