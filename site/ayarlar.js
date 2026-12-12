// ============================================================
//  Matwork tanıtım sitesi ayarları — sadece bu dosyayı düzenleyin
// ============================================================

// Panelin giriş sayfası (Vercel adresiniz + /login)
const PANEL_URL = "https://PANEL-ADRESIN.vercel.app/login";

// Instagram hesabı açılınca adresini yazın (boşken simge görünür ama tıklanmaz)
const INSTAGRAM_URL = "";

// WhatsApp numarası (ülke koduyla, başında + ve 0 olmadan)
const WHATSAPP = "905414878651";

// ------------------------------------------------------------
document.querySelectorAll("[data-panel]").forEach((a) => (a.href = PANEL_URL));
document.querySelectorAll("[data-instagram]").forEach((a) => {
  if (INSTAGRAM_URL) { a.href = INSTAGRAM_URL; a.target = "_blank"; a.rel = "noopener"; }
  else a.addEventListener("click", (e) => e.preventDefault());
});
const bar = document.getElementById("top");
if (bar) {
  const onScroll = () => bar.classList.toggle("scrolled", window.scrollY > 8);
  addEventListener("scroll", onScroll, { passive: true }); onScroll();
}
