/* ============================================================
   Pausa · formulario de cita → Supabase (45 MIN CHALLENGE)

   CAMBIA estas dos constantes con los datos de TU proyecto:
   Supabase > Project Settings > API Keys (clave «publishable», empieza por sb_publishable_)
   y la URL del proyecto (https://<ref>.supabase.co).

   La clave publishable se puede publicar: la seguridad la ponen las
   políticas RLS de supabase-solicitudes.sql (el público sólo puede INSERTAR).
   NUNCA pongas aquí la clave secreta (sb_secret_...) ni la legacy service_role.
   ============================================================ */
const SUPABASE_URL = "https://TU-REF.supabase.co";
const SUPABASE_KEY = "sb_publishable_PEGA_AQUI_TU_CLAVE";

// Menú móvil
const toggle = document.querySelector(".nav__toggle");
const menu = document.getElementById("menu");
toggle?.addEventListener("click", () => {
  const open = menu.classList.toggle("is-open");
  toggle.setAttribute("aria-expanded", String(open));
});
menu?.addEventListener("click", (e) => {
  if (e.target.closest("a")) { menu.classList.remove("is-open"); toggle.setAttribute("aria-expanded", "false"); }
});

// Origen de la visita (utm_source, utm_campaign…), para saber qué canal trae solicitudes.
const params = new URLSearchParams(location.search);
const origen = ["utm_source", "utm_medium", "utm_campaign"].map((k) => params.get(k)).filter(Boolean).join(" / ") || document.referrer || "directo";

const form = document.getElementById("form-cita");
const estado = document.getElementById("form-estado");

function marcar(campo, ok) { campo.setAttribute("aria-invalid", ok ? "false" : "true"); return ok; }

form?.addEventListener("submit", async (e) => {
  e.preventDefault();
  const f = form.elements;

  // Trampa anti-spam: si el campo oculto viene relleno, fingimos éxito y no guardamos nada.
  if (f.web.value) { estado.textContent = "Solicitud recibida."; return; }

  const valido = [
    marcar(f.nombre, f.nombre.value.trim().length >= 2),
    marcar(f.email, /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.email.value.trim())),
    marcar(f.consentimiento, f.consentimiento.checked),
  ].every(Boolean);
  if (!valido) {
    estado.className = "estado error field--wide";
    estado.textContent = "Revisa los campos marcados y acepta la política de privacidad.";
    return;
  }

  const boton = form.querySelector("button[type=submit]");
  boton.disabled = true;
  boton.textContent = "Enviando…";

  const fila = {
    nombre: f.nombre.value.trim(),
    email: f.email.value.trim().toLowerCase(),
    telefono: f.telefono.value.trim() || null,
    servicio: f.servicio.value,
    motivo: f.motivo.value.trim() || null,
    preferencia: form.querySelector("input[name=preferencia]:checked")?.value ?? "indiferente",
    consentimiento: true,
    origen: origen.slice(0, 200),
  };

  try {
    // POST a la API REST de Supabase. «return=minimal»: no pedimos la fila de vuelta,
    // porque el público NO tiene permiso de lectura (y así debe seguir).
    const res = await fetch(`${SUPABASE_URL}/rest/v1/solicitudes`, {
      method: "POST",
      headers: { apikey: SUPABASE_KEY, "Content-Type": "application/json", Prefer: "return=minimal" },
      body: JSON.stringify(fila),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    form.reset();
    estado.className = "estado ok field--wide";
    estado.textContent = "Solicitud recibida. Te escribimos en 24 horas laborables.";
    // Evento de conversión en Umami (si has pegado su script en <head>).
    window.umami?.track("solicitud_enviada", { servicio: fila.servicio });
  } catch (err) {
    console.error(err);
    estado.className = "estado error field--wide";
    estado.textContent = "No se ha podido enviar. Escríbenos a [PENDIENTE: tu email] y te respondemos igual.";
  } finally {
    boton.disabled = false;
    boton.textContent = "Enviar solicitud";
  }
});
