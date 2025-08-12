// API Class

class API {
  // Kurucu Metot
  constructor() {
    // BASE_URL' i class yapısı içerisinde tekrar kullanmak içib tanınlayalım
    this.baseUrl = "https://shazam.p.rapidapi.com";
    // options objesini class  yapısı içerisinde tanımla
    this.options = {
      method: "GET",
      headers: {
        "x-rapidapi-key": "d558ced200msh83331b669df11fap19702ajsnb7449c54e37d",
        "x-rapidapi-host": "shazam.p.rapidapi.com",
      },
    };

    // müzik verisi
    this.musics = [];
  }

  // Popüler Müzikleri alacak fonksiyon
  async getPopularMusics() {
    // API'dan gelen popüler müzkleri alması ve return etmesi

    try {
      // API isteği at
      const response = await fetch(
        `${this.baseUrl}/search?term=inna`,
        this.options
      );

      // API'dan gelen veriyi Js formatına çevir
      const data = await response.json();

      // müzik verisini formatla
      const formatted = data.tracks.hits.map((item) => item.track);

      // class içerisine api dan gelen müzikleri kaydet
      this.musics = formatted;

      // Elde edilen veriyi proje içirisinde kullanacağımız formata getirmek için dönüştür
      return formatted;
    } catch (error) {
      // Eğer API isteği sırasında bir hata oluşursa bu durumda bir uyarı döndür
      alert("Şarkılar yüklenirken hata oluştu!");

      // HAta durumunda boş bir dizi return et
      return [];
    }
  }

  // Aratılan şarkıları alacak fonksiyon
  async getSearchMusic(query) {
    // Bu fonksiyondan beklentimiz aratılan kelimeye göre API'dan şarkı verileri alma

    try {
      // API isteği at
      const response = await fetch(
        `${this.baseUrl}/search?term=${query}`,
        this.options
      );

      // API' dan gelen veriyi json formatında js nesnesine çevir
      const data = await response.json();

      // müzik verisini formatla
      const formatted = data.tracks.hits.map((item) => item.track);

      // class içerisine api dan gelen müzikleri kaydet
      this.musics = formatted;

      // API'dan gelen ve Js içerisinde kullanılabilecek şekilde formatlanan değeri fonksiyon çağırıldığında return et
      return formatted;
    } catch (error) {
      // Kullanıcıya bildirimde bulun
      alert(
        "Arama işlemi sırasında bir hata oluştu. Lütfen daha sonra tekrar deneyiniz."
      );

      // Hata durununda boş dizi return et
      return [];
    }
  }
}

export default API;
