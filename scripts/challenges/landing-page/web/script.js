/* ════════════════════════════════════════════════════════════
   script.js · landing de 7 bloques (ejemplo «Órbita»)
   1. Banner de cookies con Google Consent Mode v2.
   2. Copia los UTM de la URL a campos ocultos del formulario.
   3. Empuja eventos al dataLayer para GTM: cta_click y form_submit.
      El LEAD de verdad se mide en gracias.html (más fiable que el clic).
   ════════════════════════════════════════════════════════════ */
(function () {
  var KEY = "orbita_consent"; // CAMBIA si quieres otro nombre de clave
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }

  // ── 1. Consentimiento ──────────────────────────────────────
  function apply(granted) {
    var v = granted ? "granted" : "denied";
    gtag("consent", "update", { ad_storage: v, ad_user_data: v, ad_personalization: v, analytics_storage: v });
    window.dataLayer.push({ event: "consent_" + v });
  }
  var banner = document.getElementById("cookies");
  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}
  if (saved) apply(saved === "granted");
  else if (banner) banner.hidden = false;
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-consent]");
    if (b) {
      var ok = b.getAttribute("data-consent") === "grant";
      try { localStorage.setItem(KEY, ok ? "granted" : "denied"); } catch (err) {}
      apply(ok);
      if (banner) banner.hidden = true;
    }
    if (e.target.closest("[data-cookies]")) { e.preventDefault(); if (banner) banner.hidden = false; }
    var cta = e.target.closest("[data-cta]");
    if (cta) window.dataLayer.push({ event: "cta_click", cta_position: cta.getAttribute("data-cta") });
  });

  // ── 2. UTM → campos ocultos ────────────────────────────────
  var params = new URLSearchParams(location.search);
  ["utm_source", "utm_medium", "utm_campaign", "utm_content"].forEach(function (k) {
    var v = params.get(k);
    if (v) { try { sessionStorage.setItem(k, v); } catch (e) {} }
    var stored = v; if (!stored) { try { stored = sessionStorage.getItem(k); } catch (e) {} }
    var input = document.querySelector('input[name="' + k + '"]');
    if (input && stored) input.value = stored;
  });

  // ── 3. Envío del formulario ────────────────────────────────
  var form = document.getElementById("form-diagnostico");
  if (form) form.addEventListener("submit", function () {
    window.dataLayer.push({ event: "form_submit", form_name: "diagnostico" });
  });
})();
