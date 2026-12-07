document.addEventListener("DOMContentLoaded", function () {
const form = document.getElementById("basvuru");
const ileti = document.getElementById("basvuru-ileti");
if (form) {
    form.addEventListener("submit", function (e){
        e.preventDefault(); // sayfanın yenilenmesini engeller
        //başarı mesajını yerleştir
        if (ileti){
        ileti.textContent = "Başvurunuz alındı.";
        }
        //Formu temizle
        form.reset();

    });

   }
}),