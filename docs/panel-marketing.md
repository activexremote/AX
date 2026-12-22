# Panel de marketing (`/admin/marketing`)

Página aparte dentro de admin, sólo para administración. No toca el panel de
KPIs de ventas (`/admin/comercial/kpis`): reutiliza sus cargadores y gráficas.

## Qué enseña

Últimos 30 días, en cinco pestañas (`?vista=`):

| Vista | Qué responde |
|---|---|
| Resumen | Las cifras clave de cada negocio, la inversión diaria por negocio y los canales agrupados por tipo. |
| Programas | Venta por llamada: inversión, leads, CPL, % llamados, matrículas, CAC; embudo impresiones → matrícula; leads por canal y estado; campañas. |
| Challenges | Venta directa: visitas a `/oferta`, clics en comprar, pagos abiertos, ventas, coste por venta, pases; embudo; ventas por canal; landings; challenges más vendidos; campañas. |
| Canales | Pago (Meta, Google), email (newsletter, ventas, Remote & Talent, otros correos) y orgánico (buscadores, webs, directo), con subtotales; embudo de la newsletter. |
| Web | Sesiones, % con interacción, leads; landings y orígenes. |

Cómo se clasifica cada visita: `src/lib/marketing/canales.ts` (`canalDe`,
por `utm_source` / `utm_medium` o la fuente y el medio de GA4). Una campaña es
de Challenges si su nombre contiene «challenge» o «45 min»; si no, de
Programas.

## De dónde salen los datos

| Fuente | Qué aporta | Cómo se lee |
|---|---|---|
| Hoja «Anuncios · KPIs ActiveXRemote», pestaña `datos` | Meta, Google Ads, GA4 y embudo web por landing/origen | Sheets API con la cuenta de servicio (`src/lib/marketing/hoja.ts`) |
| Zoho CRM | Leads de programas y su estado | Igual que el panel de KPIs |
| Aircall (Supabase) | Llamadas | Igual que el panel de KPIs |
| Campus (Supabase) | Matrículas y pases de challenges | Igual que el panel de KPIs |
| Stripe | Sesiones de pago de challenges (`metadata.origen = challenges`) con sus UTM | `src/lib/marketing/stripe.ts` |
| Newsletter | Envíos, aperturas, clics, compras | `metricasNewsletter` |

Si una fuente falla, el resto se pinta igual y su chip sale en rojo.

## Qué hace falta en Vercel

- `GOOGLE_SA_EMAIL` y `GOOGLE_SA_PRIVATE_KEY` (las mismas que ya usa GA4 en el
  panel de KPIs).
- Compartir la hoja con ese correo de la cuenta de servicio, como lector.
- Opcional: `MARKETING_SHEET_ID` si algún día cambia la hoja.
- Stripe, Zoho y Supabase: las variables que ya existen.

## Caché

15 minutos (`unstable_cache`, etiqueta `panel-marketing`). El botón
«Actualizar» la invalida.

## Ficheros

- `src/app/admin/marketing/` — página, acción de actualizar, estilos.
- `src/components/admin/marketing/` — panel, embudo, barras apiladas, botón.
- `src/lib/marketing/` — tipos, canales, lectura de hoja y Stripe, cálculos, carga.
- `src/lib/i18n/marketing.ts` — textos es/en.
