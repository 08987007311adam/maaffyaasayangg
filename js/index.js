const btnYes = document.getElementById("btnYes");
const btnNo = document.getElementById("btnNo");
let jumlahNo = 0;

function aturUkuran() {
  if (jumlahNo === 0) return;
  const lebar = document.querySelector(".pilihan").clientWidth;
  const tinggi = window.innerHeight;
  const besar = 1 + jumlahNo * 0.5;

  // Yes membesar sampai hampir memenuhi layar
  btnYes.style.fontSize = Math.min(22 * besar, lebar * 0.3) + "px";
  btnYes.style.minWidth = Math.min(130 * besar, lebar) + "px";
  btnYes.style.minHeight = Math.min(56 * besar, tinggi * 0.6) + "px";

  // No mengecil, tapi masih kelihatan
  const kecil = Math.max(0.3, Math.pow(0.82, jumlahNo));
  btnNo.style.fontSize = 22 * kecil + "px";
  btnNo.style.minWidth = 130 * kecil + "px";
  btnNo.style.minHeight = 56 * kecil + "px";
}

btnNo.addEventListener("click", () => {
  jumlahNo++;
  aturUkuran();
  btnYes.classList.remove("goyang");
  void btnYes.offsetWidth; // ulang animasi
  btnYes.classList.add("goyang");
});

btnYes.addEventListener("click", () => {
  const r = btnYes.getBoundingClientRect();
  window.ledakanHati(r.left + r.width / 2, r.top + r.height / 2, 40);
  btnYes.disabled = true;
  btnNo.disabled = true;
  document.body.classList.add("keluar");
  setTimeout(() => pindahLayar("layarSurat"), 800);
});

window.addEventListener("resize", aturUkuran);

// Pindah tampilan tanpa memuat ulang, jadi lagunya tetap jalan
function pindahLayar(id) {
  document.body.classList.remove("keluar");
  document.querySelectorAll(".halaman").forEach((el) => { el.hidden = el.id !== id; });
  window.scrollTo(0, 0);
}

function ulangDariAwal() {
  jumlahNo = 0;
  [btnYes, btnNo].forEach((b) => {
    b.disabled = false;
    b.removeAttribute("style");
    b.classList.remove("goyang");
  });
  resetSurat();
  pindahLayar("layarMaaf");
}

document.getElementById("btnUlang").addEventListener("click", ulangDariAwal);
