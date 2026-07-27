document.addEventListener("DOMContentLoaded", () => {
     const dropdown = document.querySelector(".dropdown");
     const btn = dropdown.querySelector(".btn1-8");
     const menu = dropdown.querySelector(".dropdown-content");

     btn.addEventListener("click", (e) => {
          e.stopPropagation(); // جلوگیری از بسته شدن منو
          menu.classList.toggle("show"); // باز/بسته کردن
     });

     // بستن منو وقتی بیرون کلیک شد
     window.addEventListener("click", () => {
          menu.classList.remove("show");
     });
});
// script.js
window.addEventListener("load", () => {
     setTimeout(() => {
          document.getElementById("loading").style.display = "none";
          document.getElementById("content").style.display = "block";
     }, 500);
});
//00000//
// ====== منوی همبرگری ======



