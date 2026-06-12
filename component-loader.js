document.addEventListener("DOMContentLoaded", function () {
  // 1. Panggil dan Masukkan Navbar
  const navbarContainer = document.getElementById("navbar-component");
  if (navbarContainer) {
    fetch("navbar.html")
      .then((response) => response.text())
      .then((data) => {
        // Suntikkan HTML navbar ke dalam wadah
        navbarContainer.innerHTML = data;

        // PENTING: Jalankan fungsi-fungsi ini TEPAT SETELAH HTML navbar terpasang utuh
        tandaiMenuAktif();
        inisialisasiHamburger();
      })
      .catch((err) => console.log("Gagal memuat navbar:", err));
  }

  // 2. Panggil dan Masukkan Footer
  const footerContainer = document.getElementById("footer-component");
  if (footerContainer) {
    fetch("footer.html")
      .then((response) => response.text())
      .then((data) => {
        footerContainer.innerHTML = data;
      })
      .catch((err) => console.log("Gagal memuat footer:", err));
  }
});

// LOGIKA HAMBURGER MENU MOBILE
function inisialisasiHamburger() {
  const hamburgerBtn = document.getElementById("hamburger-btn");
  const navLinksContainer = document.getElementById("nav-links-container");

  // Logika pengecekan (debugging) untuk memastikan elemennya ketemu
  if (!hamburgerBtn || !navLinksContainer) {
    console.log(
      "Eror: Tombol hamburger atau kontainer menu tidak ditemukan di HTML!"
    );
    return;
  }

  // Pasang fungsi klik
  hamburgerBtn.addEventListener("click", function (event) {
    // Mencegah efek lompat halaman jika tombol berupa link
    event.preventDefault();

    // Toggle kelas 'show'
    navLinksContainer.classList.toggle("show");

    // Log pengecekan di console browser
    console.log(
      "Tombol hamburger berhasil diklik! Status kelas 'show':",
      navLinksContainer.classList.contains("show")
    );
  });
}

// LOGIKA MENANDAI MENU AKTIF
function tandaiMenuAktif() {
  // Mengambil jalur path setelah nama domain (contoh: '/katalog.html' atau '/')
  const pathSekarang = window.location.pathname;

  const menuBeranda = document.getElementById("menu-beranda");
  const menuKatalog = document.getElementById("menu-katalog");
  const menuAbout = document.getElementById("menu-about"); // Sudah benar!

  // 1. Reset kelas active terlebih dahulu untuk memastikan tidak ada bentrok
  if (menuBeranda) menuBeranda.classList.remove("active");
  if (menuKatalog) menuKatalog.classList.remove("active"); // Fix: Diubah dari "remove" ke "active"
  if (menuAbout) menuAbout.classList.remove("active"); // Tambahan: Reset untuk menu About

  // 2. JIKA URL berakhiran 'katalog.html' atau 'katalog'
  if (
    pathSekarang.endsWith("katalog.html") ||
    pathSekarang.endsWith("katalog")
  ) {
    if (menuKatalog) menuKatalog.classList.add("active");
  }
  // 3. JIKA URL berakhiran 'about.html' atau 'about' (TAMBAHAN BARU)
  else if (
    pathSekarang.endsWith("about.html") ||
    pathSekarang.endsWith("about")
  ) {
    if (menuAbout) menuAbout.classList.add("active");
  }
  // 4. JIKA URL berakhiran 'index.html', '/' (halaman utama kosong), atau 're-style-web/' (di github)
  else if (
    pathSekarang.endsWith("index.html") ||
    pathSekarang.endsWith("/") ||
    pathSekarang.endsWith("index")
  ) {
    if (menuBeranda) menuBeranda.classList.add("active");
  }
}
