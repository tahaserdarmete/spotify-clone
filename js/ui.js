// Ui işlemleri için UI için oluşturulan class'ı
class UI {
  // Kurucu Metot
  constructor() {
    // HTML'den JS'e elemanları çekelim
    this.musicList = document.querySelector(".music-list");
    this.form = document.querySelector("form");
    this.musicTitle = document.querySelector("#music-title");
    this.player = document.querySelector(".player");
  }

  // Şarkı kartlarını renderlayacak fonksiyon
  renderCard(songs) {
    // Bu fonksiyondan beklentimiz API'dan alınan her şarkı elemanı için arayüze bir şarkı kartı render etmesi

    // musicList'in html içeriğini sıfırla
    this.musicList.innerHTML = "";

    // parametre olarak verilen songs u dön ve içerisindeki herbir eleman için kart html i oluştur
    songs.forEach((song) => {
      // Bir tane card elemanı oluştur
      const card = document.createElement("div");

      // Oluşturulan elemana card class ı ekle
      card.className = "card";

      // Oluşturulan class'ı belirlenen card elemanının html içeriğini belirle
      card.innerHTML = `
        <figure>
                <img
                  src="${song.images.coverarthq}"
                  alt="music-image"
                />

                <div class="play" data-id=${song.key}>
                  <i class="bi bi-play-fill"></i>
                </div>
              </figure>

              <div class="music-info">
                <h4>${song.title}</h4>
                <h4>${song.subtitle}</h4>
              </div>
      `;

      // Oluşturulan ve class eklemesi yapılan ve html içeriği belirlenen card'ları arayüze ekle

      this.musicList.appendChild(card);
    });
  }

  // Loader render edecek fonksiyon
  renderLoader() {
    // Bu fonksiyondan beklentimiz music list kısmında bir loader render etmesi

    // musicList kısmında loader render et
    this.musicList.innerHTML = `
    <div class="loader-wrapper">
<div class="loader">
  <div class="cell d-0"></div>
  <div class="cell d-1"></div>
  <div class="cell d-2"></div>

  <div class="cell d-1"></div>
  <div class="cell d-2"></div>
  
  
  <div class="cell d-2"></div>
  <div class="cell d-3"></div>
  
  
  <div class="cell d-3"></div>
  <div class="cell d-4"></div>
  
  
</div>
</div>
`;
  }

  // Player'ı dinamik olarak ekrana basacak fonksiyon
  renderPlayer(music) {
    // player arayüzünü ekrana bas
    this.player.innerHTML = `
      <div class="info">
        <img
          id="music-image"
          src="${music.images.coverart}"
          alt="music-image"
        />
        <div>
          <h5 title="${music.title}">${music.title}</h5>
          <p>${music.subtitle}</p>
        </div>
      </div>

      <div class="audio-wrapper">
      <audio
        src="${music.hub.actions[1].uri}"
        controls
      ></audio>
       </div>

      <div class="icons">
        <i class="bi bi-apple-music"></i>
        <i class="bi bi-music-note-list"></i>
        <i class="bi bi-pc-display"></i>
      </div>
    `;

    // audio elementine eriş
    const audioElement = document.querySelector("audio");

    // ses seviyesini düşür
    audioElement.volume = 0.05;
    audioElement.autoplay = true;

    // müzik oynatıldığında animasyonu çalıştır
    audioElement.addEventListener("play", () => {
      // player'daki resme eriş
      const image = document.querySelector("#music-image");

      // resime animasyonu ekleyen class'ı ekle
      image.classList.add("animate");
    });

    // müzik durduğunda animasyonu durdur
    audioElement.addEventListener("pause", () => {
      // player'daki resme eriş
      const image = document.querySelector("#music-image");

      //resimden animasyonu başlatan class ı kaldır
      image.classList.remove("animate");
    });
  }
}

export default UI;
