document.addEventListener("DOMContentLoaded", function () {
const form = document.getElementById("basvuru");

if (form) {
    form.addEventListener("submit", function (e){
        e.preventDefault(); // sayfanın yenilenmesini engeller
        
        // ileti paragrafını her seferinde güvenli bir bulup yazdırıyoruz
        const ileti = document.grtElementById("basvuru-ileti");
        if (ileti){
        ileti.textContent = "Başvurunuz alındı.";
        }
        //Formu temizle
        form.reset();

    });

   }
}),