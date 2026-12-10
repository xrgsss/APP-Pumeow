/**
 * Custom commands APP-Pumeow (web).
 *
 * Perintah di sini merangkum langkah-langkah umum agar spec tetap pendek,
 * terbaca, dan mudah dirawat. Setiap perintah hanya melakukan satu hal.
 *
 * Prioritas locator mengikuti panduan modul: id elemen dan atribut data-*,
 * karena aplikasi tidak menyediakan data-testid.
 */

// Kredensial akun test khusus (data terkontrol) untuk pengujian login.
// Dibuat via Firebase Auth (REST signUp) karena akun demo yang tertulis di
// README/popup (user@gmail.com / user123) ternyata tidak terdaftar di Firebase.
const TEST_ACCOUNT = {
  email: "sqa.pumeow.test@gmail.com",
  password: "PumeowTest123",
};

// Menutup popup "Akun Demo" yang tampil saat halaman pertama kali dibuka.
// Dicek dulu apakah popup masih terlihat agar aman dipanggil berulang.
Cypress.Commands.add("dismissStartupPopup", () => {
  cy.get("#startupPopup").then(($popup) => {
    if (!$popup.hasClass("hidden")) {
      cy.get("#startupClose").click();
    }
  });
});

// Membuka halaman login dan menunggu aplikasi selesai dirender penuh.
//
// Catatan stabilitas: aplikasi memanggil render() dua kali saat dibuka —
// pertama sinkron saat script dimuat, kedua asinkron setelah data produk dari
// Firestore selesai diambil (lihat app.js: firebaseFetchProducts().then(render)).
// Render ulang ini menghasilkan DOM yang identik sehingga tidak bisa diamati
// lewat selector; jeda singkat dipakai agar form tidak sempat terganti di tengah
// interaksi. Ini adalah fixed wait untuk kondisi eksternal yang terdokumentasi.
Cypress.Commands.add("openLoginPage", () => {
  cy.visit("/#/login");
  cy.get("#loginForm", { timeout: 20000 }).should("be.visible");
  cy.dismissStartupPopup();

  cy.wait(5000); // biarkan render asinkron (pengambilan produk) selesai
  cy.get("#loginForm").should("be.visible");
});

// Login lewat UI menggunakan akun test, lalu menunggu sampai mendarat di Beranda.
Cypress.Commands.add(
  "login",
  (email = TEST_ACCOUNT.email, password = TEST_ACCOUNT.password) => {
    cy.openLoginPage();

    cy.get("#loginEmail").type(email);
    cy.get("#loginPassword").type(password);
    cy.get('#loginForm button[type="submit"]').click();

    // Expected result: berpindah ke Beranda yang memuat kotak pencarian produk.
    cy.get("#searchInput", { timeout: 20000 }).should("be.visible");
  }
);