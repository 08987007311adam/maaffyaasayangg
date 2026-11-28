const amplop = document.getElementById("amplop");
const lapisan = document.getElementById("lapisan");
const btnTutup = document.getElementById("btnTutup");
const btnNext = document.getElementById("btnNext");
const petunjuk = document.getElementById("petunjuk");
const isi = document.getElementById("layarSurat");
const petunjukAwal = petunjuk.textContent;
let sibuk = false;

document.getElementById("salam").textContent = PENGATURAN.salam;
document.getElementById("ttd").textContent = PENGATURAN.tandaTangan;
const wadah = document.getElementById("paragraf");
PENGATURAN.isiSurat.forEach((teks) => {
  const p = document.createElement("p");
  p.textContent = teks;
  wadah.appendChild(p);
});
// Setiap baris muncul bergantian
document.querySelectorAll("#kertasIsi h2, #kertasIsi p").forEach((el, i) => {
  el.style.animationDelay = 0.35 + i * 0.35 + "s";
});

amplop.addEventListener("click", () => {
  if (sibuk) return;
  sibuk = true;
  amplop.classList.add("buka"); // tutup terbuka, lalu kertas naik

  setTimeout(() => {
    lapisan.hidden = false;
    isi.inert = true;
    document.body.classList.add("terkunci");
    document.getElementById("kertasIsi").scrollTop = 0;
    btnTutup.focus({ preventScroll: true });
  }, 1500);
});

function tutupSurat() {
  if (lapisan.hidden || lapisan.classList.contains("menutup")) return;
  lapisan.classList.add("menutup");

  setTimeout(() => {
    lapisan.hidden = true;
    lapisan.classList.remove("menutup");
    amplop.classList.remove("buka");
    isi.inert = false;
    document.body.classList.remove("terkunci");
    petunjuk.textContent = "udah dibaca? lanjut yaa, atau buka lagi suratnya";
    btnNext.hidden = false;
    btnNext.focus({ preventScroll: true });
    sibuk = false;
  }, 450);
}

btnTutup.addEventListener("click", tutupSurat);
btnNext.addEventListener("click", () => pindahLayar("layarWa"));

function resetSurat() {
  petunjuk.textContent = petunjukAwal;
  btnNext.hidden = true;
}
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") tutupSurat();
});
