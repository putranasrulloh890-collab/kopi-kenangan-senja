// Ambil elemen navbar
const navbarNav = document.querySelector(".navbar-nav");

// Ambil tombol hamburger
const hamburgerMenu = document.querySelector("#hamburger-menu");

// Periksa apakah elemen ditemukan
console.log(navbarNav);
console.log(hamburgerMenu);

// Ketika hamburger diklik
hamburgerMenu.addEventListener("click", function (e) {
  e.preventDefault();

  navbarNav.classList.toggle("active");

  console.log(navbarNav.className);
});

// Klik di luar sidebar untuk menghilangkan nav
const hamburger = document.querySelector("#hamburger-menu");

document.addEventListener("click", function (e) {
  if (!hamburger.contains(e.target) && !navbarNav.contains(e.target)) {
    navbarNav.classList.remove("active");
  }
});
