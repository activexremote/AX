# Panel de marketing (`/admin/marketing`)

Página aparte dentro de admin, sólo para administración. No toca el panel de
KPIs de ventas (`/admin/comercial/kpis`): reutiliza sus cargadores y gráficas.

## Qué enseña

Últimos 30 días, en seis pestañas (`?vista=`):

| Vista | Qué responde |
|---|---|
| Resumen | Las cifras clave de cada negocio, la inversión diaria por negocio y los canales agrupados por tipo. |
| Programas | Venta por llamada: inversión, leads, CPL, % llamados, matrículas, CAC; embudo impresiones → matrícula; leads por canal y estado; campañas. |
| Challenges | Venta directa: visitas a `/oferta`, clics en comprar, pagos abiertos, ventas, coste por venta, pases; embudo; ventas por canal; landings; challenges más vendidos; campañas. |
| Canales | Pago (Meta, Google), email (newsletter, ventas, Remote & Talent, otros correos) y orgánico (buscadores, webs, directo), con subtotales; embudo de la newsletter. |
| Web | Sesiones, % con interacción, leads; landings y orígenes. |
| Usabilidad | Microsoft Clarity: sesiones grabadas, scroll, tiempo activo y señales de frustración (clics de rabia, clics muertos, vuelta atrás rápida, scroll excesivo, errores JS), por día, por página (con enlace a su mapa de calor) y por dispositivo. |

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
| Hoja, pestaña `clarity` | Usabilidad de Microsoft Clarity, un día por fila | `src/lib/marketing/clarity.ts` |

Si una fuente falla, el resto se pinta igual y su chip sale en rojo.

## Acceso a Google sin claves (hoja y GA4)

La web lee la hoja (y GA4 en el panel de KPIs) como una cuenta de servicio de
Google, sin guardar ninguna clave: Vercel firma un token OIDC en cada
petición, Google lo cambia por uno suyo (federación de identidades) y con él
actúa como la cuenta de servicio. Código: `src/lib/kpis/fuentes/google-auth.ts`.

En Vercel sólo hace falta Settings → Security → **OIDC Federation** activado
(modo equipo). Los datos de la federación no son secretos y van en el código
(`WIF` en `google-auth.ts`: proyecto 718268860284, grupo y proveedor `vercel`,
cuenta `panel-web@activexremote-campus.iam.gserviceaccount.com`); las
variables `GCP_*` los cambian si hiciera falta. `MARKETING_SHEET_ID` y
`GA4_PROPERTY_ID` también tienen valor por defecto.

En Google Cloud: un grupo de identidades de carga de trabajo con un proveedor
OIDC (emisor `https://oidc.vercel.com/active-x1`, audiencia
`https://vercel.com/active-x1`, sólo el proyecto `ax`), y la cuenta de
servicio con el rol «Usuario de Workload Identity» para ese grupo. APIs
activas: IAM Service Account Credentials, Security Token Service, Sheets y
Analytics Data.

Y compartir con el correo de la cuenta de servicio, como lector: la hoja
«Anuncios · KPIs ActiveXRemote» y, para GA4, la propiedad 555158490.

Si algún día se prefiere una clave, `GOOGLE_SA_EMAIL` + `GOOGLE_SA_PRIVATE_KEY`
siguen funcionando y tienen prioridad.

## Caché

15 minutos (`unstable_cache`, etiqueta `panel-marketing`). El botón
«Actualizar» la invalida.

## Ficheros

- `src/app/admin/marketing/` — página, acción de actualizar, estilos.
- `src/components/admin/marketing/` — panel, embudo, barras apiladas, botón.
- `src/lib/marketing/` — tipos, canales, lectura de hoja y Stripe, cálculos, carga.
- `src/lib/i18n/marketing.ts` — textos es/en.

## Clarity (usabilidad)

La API de Clarity (Data Export) sólo da las últimas 24, 48 o 72 h y deja 10
llamadas al día por proyecto. Por eso no la llama la web: el script de la hoja
de anuncios la pide una vez al día (la primera pasada después de medianoche;
3 llamadas: total, por URL y por dispositivo) y guarda el día en la pestaña
`clarity`, en formato largo. El histórico empieza el 22 de diciembre de 2026.
El token va en las propiedades del script como `CLARITY_TOKEN` (Clarity →
Settings → Data Export).

## GA4 en el panel de KPIs de ventas

Si la cuenta de servicio no tiene acceso a la propiedad de GA4, el panel de
KPIs lee el resumen de 30 días (total y por canal) de la pestaña `ga4_kpis`,
que deja hecho cada hora el mismo script.
