import API from "./api.js";
import UI from "./ui.js";

// API class'ının bir örneğini al
const api = new API();

// UI class'ının bir örneğini al
const ui = new UI();

// ! Sayfa yüklendiğinde
document.addEventListener("DOMContentLoaded", async () => {
  // Loader'ı render et
  ui.renderLoader();

  // API' ya istek at ve popüler müzikleri al
  const songs = await api.getPopularMusics();

  // API'dan alınan şarkı verileri için birer kart card render edecek fonksiyon
  ui.renderCard(songs);
});

// ! Form gönderildiğinde
ui.form.addEventListener("submit", async (e) => {
  // Sayfa yenilemeyi engelle
  e.preventDefault();

  // Input'un değerine eriş ve erişilen değerin başında ve sonundaki boşlukları kaldır
  const query = e.target[0].value.trim();

  // eğer query değeri yoksa kullanıcıyı uyar
  if (!query) {
    alert("Lütfen geçerli bir arama işlemi gerçekleştiriniz !!");

    return;
  }

  // Ekrana loader bas
  ui.renderLoader();

  // Sayfa başllığını güncelle
  ui.musicTitle.textContent = `${query} sonuçlar`;

  // Formun gönderilmesi sonucunda elde edilen query değeriyle api'a istek at
  const songs = await api.getSearchMusic(query);

  //API'dan gelen verileri ekrana bas
  ui.renderCard(songs);
});

// ! Oynat Butonuna tıklandığında
ui.musicList.addEventListener("click", (e) => {
  if (e.target.className === "play") {
    // oynatılan şarkının ID'sine eriş
    const id = e.target.dataset.id;

    // oynatılacak şarkının bütün verilere eriş
    const music = api.musics.find((music) => music.key == id);

    // Player arayüzünü güncelle
    ui.renderPlayer(music);
  }
});
