/**
 * TEST CASE : TC-CART-001
 * Fitur     : Menambahkan produk ke keranjang
 * SUT       : APP-Pumeow (web) — https://app-pumeow.vercel.app
 *
 * Skenario  :
 *   Seorang pengguna yang sudah login menambah satu produk ke keranjang
 *   lalu melihat produk itu muncul di halaman Keranjang.
 *
 * Prekondisi: pengguna berhasil login (akun test dari env) dan berada di Beranda.
 * Data uji  : produk pertama pada katalog yang tersedia.
 * Expected  : halaman Keranjang (#/cart) menampilkan item sesuai produk
 *             yang ditambahkan (bukan "Keranjang kosong").
 */

describe("TC-CART-001 — Menambahkan produk ke keranjang", () => {
  beforeEach(() => {
    cy.login();
  });

  it("1. menambahkan produk pertama ke keranjang lalu melihatnya tampil di Keranjang", () => {
    // Katalog produk bisa datang sedikit terlambat (render ulang setelah data
    // Firestore termuat), jadi tunggu sampai kartu produk benar-benar tampil.
    cy.get(".product-card", { timeout: 25000 }).should("have.length.at.least", 1);

    // Rekam nama produk pertama (teks) untuk dibandingkan di halaman keranjang.
    let expectedName;
    cy.get(".product-card").first().find("img").invoke("attr", "alt").then((alt) => {
      expectedName = alt;
    });

    // Tambahkan produk pertama ke keranjang (query ulang agar elemen segar).
    cy.get(".product-card").first().find('[data-action="add-cart"]').click();

    // Buka halaman Keranjang lewat navigasi bawah.
    cy.get('[data-action="go"][data-route="/cart"]').click();
    cy.location("hash").should("eq", "#/cart");

    // Expected result: keranjang tidak kosong dan memuat produk yang ditambahkan.
    cy.get(".list-item", { timeout: 20000 }).should("have.length.at.least", 1);
    cy.then(() => {
      cy.contains(".list-item", expectedName).should("exist");
    });
    cy.screenshot("TC-CART-001-keranjang");
  });
});