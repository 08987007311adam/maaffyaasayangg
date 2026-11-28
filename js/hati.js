// Hati melayang di latar dan percikan hati saat layar disentuh.
(function () {
  const warna = ["#ff5c93", "#e8407a", "#ff8fb3", "#ffffff", "#c9265f"];
  const hemat = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const latar = document.createElement("div");
  latar.className = "latar-hati";
  latar.setAttribute("aria-hidden", "true");
  document.body.prepend(latar);

  const acak = (min, maks) => Math.random() * (maks - min) + min;

  function buatHati(kelas) {
    const el = document.createElement("span");
    el.className = kelas;
    el.textContent = "♥";
    el.style.color = warna[Math.floor(Math.random() * warna.length)];
    return el;
  }

  if (!hemat) {
    for (let i = 0; i < 22; i++) {
      const h = buatHati("hati-layang");
      h.style.left = acak(0, 96) + "%";
      h.style.fontSize = acak(14, 38) + "px";
      h.style.animationDuration = acak(8, 17) + "s";
      h.style.animationDelay = -acak(0, 17) + "s";
      latar.appendChild(h);
    }
  }

  window.ledakanHati = function (x, y, jumlah = 8) {
    if (hemat) return;
    for (let i = 0; i < jumlah; i++) {
      const h = buatHati("hati-percik");
      h.style.left = x + "px";
      h.style.top = y + "px";
      h.style.fontSize = acak(14, 30) + "px";
      h.style.setProperty("--dx", acak(-160, 160) + "px");
      h.style.setProperty("--dy", acak(-190, 90) + "px");
      document.body.appendChild(h);
      setTimeout(() => h.remove(), 1000);
    }
  };

  document.addEventListener("pointerdown", (e) => window.ledakanHati(e.clientX, e.clientY, 5));
})();
