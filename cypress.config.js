const { defineConfig } = require("cypress");

/**
 * Konfigurasi Cypress untuk pengujian end-to-end APP-Pumeow (web).
 *
 * SUT diakses pada URL produksi (lihat baseUrl). baseUrl tidak menyertakan
 * hash route karena setiap spec mengunjungi route-nya sendiri, mis. "/#/login".
 */
module.exports = defineConfig({
  e2e: {
    baseUrl: "https://app-pumeow.vercel.app",
    specPattern: "cypress/e2e/**/*.cy.js",
    supportFile: "cypress/support/e2e.js",

    // Viewport dipilih cukup luas agar bingkai `.mobile-viewport` (375x740)
    // terlihat utuh di tengah halaman.
    viewportWidth: 1280,
    viewportHeight: 800,

    // Waktu tunggu default untuk query dan assertion elemen.
    defaultCommandTimeout: 15000,
    requestTimeout: 15000,

    // Halaman pertama kali bisa lambat dimuat (CDN Firebase + koneksi cold
    // start), sehingga pageLoadTimeout dinaikkan agar `load` punya waktu cukup.
    pageLoadTimeout: 120000,

    // Rekaman bukti eksekusi (video + screenshot saat gagal).
    video: true,
    screenshotOnRunFailure: true,
    videosFolder: "cypress/videos",
    screenshotsFolder: "cypress/screenshots",
    downloadsFolder: "cypress/downloads",

    // Tidak memantau perubahan file saat dijalankan via CLI (headless).
    watchForFileChanges: false,
  },
});