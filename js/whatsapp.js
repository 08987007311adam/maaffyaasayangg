document.getElementById("linkWa").href =
  "https://wa.me/" + PENGATURAN.nomorWa + "?text=" + encodeURIComponent(PENGATURAN.pesanWa);

const teksNomor = document.getElementById("teksNomor");
const btnSalin = document.getElementById("btnSalin");
teksNomor.textContent = PENGATURAN.nomorTampil;

function pilihNomor() {
  window.getSelection().selectAllChildren(teksNomor);
  btnSalin.textContent = "tekan & salin";
}

btnSalin.addEventListener("click", () => {
  if (!navigator.clipboard) return pilihNomor();
  navigator.clipboard.writeText(PENGATURAN.nomorTampil)
    .then(() => { btnSalin.textContent = "tersalin ♥"; })
    .catch(pilihNomor);
});
