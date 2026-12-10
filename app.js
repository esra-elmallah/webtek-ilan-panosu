// app.js: ilanlar.json dosyasını okur ve ilanları kart olarak sayfaya basar.
// Sayfayı Live Server ile açın. file:// ile açılan sayfada fetch çalışmaz.

const ADRES = "ilanlar.json";
const $ = (secici) => document.querySelector(secici);

const ALAN_ADI = { "on-yuz": "Ön yüz", "arka-uc": "Arka uç", veri: "Veri", sistem: "Sistem" };

let ilanlar = [];

const ANAHTAR = "basvuracaklarim";

function basvuracaklariOku() {
  try {
    const ham = localStorage.getItem(ANAHTAR);
    const veri = ham ? JSON.parse(ham) : [];
    return Array.isArray(veri) ? veri.map(Number) : [];
  } catch {
    return [];
  }
}

function basvuracaklariYaz(dizi) {
  localStorage.setItem(ANAHTAR, JSON.stringify(dizi));
}

function sayaciGuncelle() {
  const liste = basvuracaklariOku();
  const sayac = $("#liste-sayisi");
  if (sayac) {
    sayac.textContent = `Başvuracaklarım: ${liste.length}`;
  }
}
// Dört durum tek yerden yönetilir: yukleniyor, bos, hata, veri.
function durum(tur, mesaj) {
  $("#durum").dataset.durum = tur;
  $("#durum").textContent = mesaj;
}

// Bir ilan nesnesinden bir kart (<li>) üretir.
function kart(ilan) {
  const li = document.createElement("li");
  li.className = "kart";
  li.dataset.id = ilan.id;

  const baslik = document.createElement("h3");
  baslik.textContent = ilan.pozisyon;

  const firma = document.createElement("p");
  firma.textContent = `${ilan.firma} · ${ilan.sehir}`;

  const bilgi = document.createElement("p");
  bilgi.textContent = `${ALAN_ADI[ilan.alan] ?? ilan.alan} · ` +
    `${ilan.tur === "staj" ? "Staj" : "İş"} · son başvuru ${ilan.sonBasvuru}`;

  const aciklama = document.createElement("p");
  aciklama.textContent = ilan.aciklama;

  const dugme = document.createElement("button");
  dugme.type = "button";
  dugme.className = "basvur";
  dugme.dataset.id = ilan.id;
  dugme.textContent = basvuracaklariOku().includes(Number(ilan.id))
  ? "Listemden çıkar"
  : "Listeme ekle";

  li.append(baslik, firma, bilgi, aciklama, dugme);
  return li;
}

// Verilen listeyi #ilanlar içine çizer ve durumu günceller.
function ciz(liste) {
  $("#ilanlar").replaceChildren(...liste.map(kart));
  if (liste.length === 0) durum("bos", "Gösterilecek ilan yok.");
  else durum("veri", `${liste.length} ilan`);
}

async function baslat() {
  durum("yukleniyor", "İlanlar yükleniyor…");
  try {
    const yanit = await fetch(ADRES);

    // TAMAMLAYIN 1: Yanıt başarılı değilse (örneğin 404) bir hata fırlatın.
    // Hata mesajında yanıtın durum kodu yazsın.
    if (!yanit.ok){
      throw new Error(`HTTP ${yanit.status}`);
    }

    ilanlar = await yanit.json(); // TAMAMLAYIN 2: Yanıtın gövdesini JSON olarak okuyun.

    ciz(ilanlar);
  } catch (hata) {
    durum("hata", "İlanlar yüklenemedi: " + hata.message);
  }
}

baslat();


function filtreleVeCiz() {
  const seciliAlan = $("#alan").value;
  const aranan = $("#arama").value.trim().toLocaleLowerCase("tr");

  const filtrelenen = ilanlar.filter((ilan) => {
    const alanUyuyor = !seciliAlan || ilan.alan === seciliAlan;

    const pozisyon = (ilan.pozisyon ?? "").toLocaleLowerCase("tr");
    const firma = (ilan.firma ?? "").toLocaleLowerCase("tr");
    const aramaUyuyor = !aranan || pozisyon.includes(aranan) || firma.includes(aranan);

    return alanUyuyor && aramaUyuyor;
  });

  ciz(filtrelenen);
}

$("#alan").addEventListener("change", filtreleVeCiz);
$("#arama").addEventListener("input", filtreleVeCiz);

$("#ilanlar").addEventListener("click", (olay) => {
  const dugme = olay.target.closest(".basvur");
  if (!dugme) return;

  const id = Number(dugme.dataset.id);
  let liste = basvuracaklariOku();

  if (liste.includes(id)) {
    liste = liste.filter((x) => x !== id);
    dugme.textContent = "Listeme ekle";
  } else {
    liste.push(id);
    dugme.textContent = "Listemden çıkar";
  }

  basvuracaklariYaz(liste);
  sayaciGuncelle();
});

sayaciGuncelle();
