/**
 * TEST CASE : TC-LOGIN-001
 * Fitur     : Validasi input form Login
 * SUT       : APP-Pumeow (web) — https://app-pumeow.vercel.app
 *
 * Skenario  :
 *   Seorang pengunjung membuka halaman login dan mengirim email/password
 *   tidak valid, lalu melihat pesan error validasi yang tepat.
 *
 * Prekondisi: halaman login terbuka (#/login) dan pengguna belum login.
 * Data uji  : validasi dilakukan seluruhnya di sisi klien (tanpa Firebase),
 *             sehingga deterministik dan dapat diulang.
 * Expected  : setiap langkah menampilkan pesan error yang sesuai dengan masukan.
 */

describe("TC-LOGIN-001 — Validasi input form Login", () => {
  beforeEach(() => {
    cy.openLoginPage();
  });

  it("1. menampilkan 'Email wajib diisi' ketika email kosong", () => {
    // Password diisi valid agar satu-satunya error berasal dari email.
    cy.get("#loginPassword").type("user123");
    cy.get('#loginForm button[type="submit"]').click();

    cy.get("#loginEmailError").should("contain.text", "Email wajib diisi");
  });

  it("2. menampilkan 'Format email tidak valid' ketika format email salah", () => {
    cy.get("#loginEmail").type("bukan.email");
    cy.get("#loginPassword").type("user123");
    cy.get('#loginForm button[type="submit"]').click();

    cy.get("#loginEmailError").should("contain.text", "Format email tidak valid");
  });

  it("3. menampilkan 'Password minimal 6 karakter' ketika password kurang dari 6 karakter", () => {
    cy.get("#loginEmail").type("user@gmail.com");
    cy.get("#loginPassword").type("123");
    cy.get('#loginForm button[type="submit"]').click();

    cy.get("#loginPasswordError").should("contain.text", "Password minimal 6 karakter");
  });
});