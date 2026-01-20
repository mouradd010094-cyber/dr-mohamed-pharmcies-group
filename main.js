function gopage(){
    window.location.href="prdoucts.html";
}
function go(){
    window.location.href="p.html";
}
function GO(){
    window.location.href="prdouct.html";
}

function gopage(){
    window.location.href="prdoucts.html";
}
document.querySelectorAll("nav button").forEach(btn => {
  btn.addEventListener("click", () => {
    window.scrollTo({
      top: 600, // تقدر تغير الرقم عشان ينزل لمكان معين
      behavior: "smooth"
    });
  });
});

// رسالة ترحيب بسيطة
window.onload = () => {
  alert("مرحباً بك في مجموعة صيدليات د. محمد 👨‍⚕️");
};