/**
 * TEST CASE : TC-LOGIN-002
 * Fitur     : Login pengguna (autentikasi Firebase)
 * SUT       : APP-Pumeow (web) — https://app-pumeow.vercel.app
 *
 * Skenario  :
 *   Seorang pengunjung login dengan akun yang terdaftar lalu mendarat di
 *   halaman Beranda.
 *
 * Prekondisi: akun test sudah terdaftar di Firebase (lihat cypress.config.js env).
 * Data uji  : kredensial akun test dari env: TEST_EMAIL / TEST_PASSWORD.
 * Expected  : setelah login, hash berpindah ke #/home dan kotak pencarian
 *             katalog produk (id="searchInput") tampil di Beranda.
 *
 * Catatan   : bergantung pada jaringan dan akun test Firebase (data terkontrol).
 */

describe("TC-LOGIN-002 — Login berhasil dengan akun terdaftar", () => {
  it("1. login dengan akun terdaftar dan mendarat di halaman Beranda", () => {
    // cy.login() mencakup: buka halaman login, isi kredensial, kirim form,
    // lalu menunggu hingga Beranda (id="searchInput") tampil.
    cy.login();

    // Expected result: hash berpindah ke Beranda dan kotak pencarian tampil.
    cy.location("hash").should("eq", "#/home");
    cy.get("#searchInput").should("be.visible");
    cy.screenshot("TC-LOGIN-002-beranda");
  });
});