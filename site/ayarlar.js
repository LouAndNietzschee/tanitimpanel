// ============================================================
//  Matwork tanıtım sitesi ayarları — sadece bu dosyayı düzenleyin
// ============================================================

// Panelin giriş sayfası (Vercel adresiniz + /login)
const PANEL_URL = "https://panel.matwork.tr/login";

// Instagram hesabı açılınca adresini yazın (boşken simge gizlenir)
const INSTAGRAM_URL = "";

// WhatsApp numarası (ülke koduyla, başında + ve 0 olmadan)
const WHATSAPP = "905414878651";

// ------------------------------------------------------------
document.querySelectorAll("[data-panel]").forEach((a) => (a.href = PANEL_URL));
document.querySelectorAll("[data-instagram]").forEach((a) => {
  if (INSTAGRAM_URL) { a.href = INSTAGRAM_URL; a.target = "_blank"; a.rel = "noopener"; }
  else a.hidden = true; // adres girilene kadar simge gösterilmez (boş bağlantı olmasın)
});
const bar = document.getElementById("top");
if (bar) {
  const onScroll = () => bar.classList.toggle("scrolled", window.scrollY > 8);
  addEventListener("scroll", onScroll, { passive: true }); onScroll();
}
