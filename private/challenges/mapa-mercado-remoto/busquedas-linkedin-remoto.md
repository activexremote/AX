# Búsquedas para el mapa del mercado remoto

45 MIN CHALLENGE · ActiveXRemote · Remote Professional. Comprobado el 4 dic. 2026.
Caso de ejemplo inventado: Noa Ribas, Senior Product Designer en Valencia. Cambia las palabras clave por las de tu rol.

## 1. La URL de LinkedIn Empleos, parámetro a parámetro

`https://www.linkedin.com/jobs/search/?keywords=…&geoId=…&f_WT=2&f_TPR=…&sortBy=DD`

| Parámetro | Valor | Qué hace |
|---|---|---|
| `keywords` | tu búsqueda booleana (codificada) | Admite comillas, `AND`, `OR`, `NOT` en mayúsculas y paréntesis. |
| `f_WT` | `1` presencial · `2` remoto · `3` híbrido | `2` deja solo las ofertas marcadas como remotas. Puedes combinar: `2%2C3`. |
| `geoId` | `105646813` España · `91000000` Unión Europea · `92000000` todo el mundo | Con tu país, LinkedIn enseña ofertas remotas cuya ubicación incluye tu país: la señal más fuerte de que te pueden contratar. |
| `f_TPR` | `r86400` 24 h · `r604800` 7 días · `r2592000` 30 días | Es «r» + segundos. `r3600` = última hora. |
| `sortBy` | `DD` | Más recientes primero (por defecto ordena por relevancia). |
| `f_E` | `1` prácticas · `2` sin experiencia · `3` asociado · `4` intermedio-senior · `5` director · `6` ejecutivo | Separa varios con `%2C`. |
| `f_JT` | `F` jornada completa · `C` contrato · `P` parcial | `C` saca muchas ofertas de contractor. |

Truco: LinkedIn trata algunos parámetros como sugerencias. Comprueba siempre que el chip de ubicación dice lo que quieres (España, Unión Europea o «En todo el mundo») y la casilla «En remoto» está marcada.

## 2. Búsqueda booleana del ejemplo

```
("product designer" OR "UX designer" OR "UI/UX designer") NOT (intern OR junior OR "graphic designer")
```

## 3. Seis URLs listas (cámbiales las palabras clave)

1. **España + remoto, última semana, más recientes**  
   https://www.linkedin.com/jobs/search/?keywords=%28%22product%20designer%22%20OR%20%22UX%20designer%22%20OR%20%22UI/UX%20designer%22%29%20NOT%20%28intern%20OR%20junior%20OR%20%22graphic%20designer%22%29&geoId=105646813&f_WT=2&f_TPR=r604800&sortBy=DD
2. **España + remoto, últimas 24 h (aplica en 48 h)**  
   https://www.linkedin.com/jobs/search/?keywords=%28%22product%20designer%22%20OR%20%22UX%20designer%22%20OR%20%22UI/UX%20designer%22%29%20NOT%20%28intern%20OR%20junior%20OR%20%22graphic%20designer%22%29&geoId=105646813&f_WT=2&f_TPR=r86400&sortBy=DD
3. **España + remoto, nivel Mid-Senior y Director**  
   https://www.linkedin.com/jobs/search/?keywords=%28%22product%20designer%22%20OR%20%22UX%20designer%22%20OR%20%22UI/UX%20designer%22%29%20NOT%20%28intern%20OR%20junior%20OR%20%22graphic%20designer%22%29&geoId=105646813&f_WT=2&f_E=4%2C5&sortBy=DD
4. **Todo el mundo + remoto + Europa/EMEA/CET en el texto**  
   https://www.linkedin.com/jobs/search/?keywords=%28%22product%20designer%22%20OR%20%22UX%20designer%22%20OR%20%22UI/UX%20designer%22%29%20NOT%20%28intern%20OR%20junior%20OR%20%22graphic%20designer%22%29%20AND%20%28EMEA%20OR%20Europe%20OR%20CET%20OR%20%22European%20time%22%29&geoId=92000000&f_WT=2&f_TPR=r604800&sortBy=DD
5. **Todo el mundo + remoto + contratación vía EOR o contractor**  
   https://www.linkedin.com/jobs/search/?keywords=%28%22product%20designer%22%20OR%20%22UX%20designer%22%20OR%20%22UI/UX%20designer%22%29%20NOT%20%28intern%20OR%20junior%20OR%20%22graphic%20designer%22%29%20AND%20%28Deel%20OR%20%22employer%20of%20record%22%20OR%20EOR%20OR%20contractor%29&geoId=92000000&f_WT=2&f_TPR=r604800
6. **Unión Europea + remoto**  
   https://www.linkedin.com/jobs/search/?keywords=%28%22product%20designer%22%20OR%20%22UX%20designer%22%20OR%20%22UI/UX%20designer%22%29%20NOT%20%28intern%20OR%20junior%20OR%20%22graphic%20designer%22%29&geoId=91000000&f_WT=2&f_TPR=r604800&sortBy=DD

Guarda cada una con «Activar alerta» (interruptor «Configurar alerta» encima de los resultados): te llega un correo o una notificación con las ofertas nuevas, a diario o semanalmente.

## 4. Búsquedas X-ray en Google (los ATS que usan las empresas remotas)

Muchas empresas publican primero en su ATS y días después en LinkedIn. Pega estas búsquedas en Google y filtra por «Última semana» en Herramientas.

- **Greenhouse (dominio nuevo y antiguo)**  
  `(site:job-boards.greenhouse.io OR site:boards.greenhouse.io) "product designer" (Spain OR EMEA OR Europe) remote`
- **Lever**  
  `site:jobs.lever.co "product designer" ("Remote - Spain" OR "Remote - EMEA" OR "Remote, Europe")`
- **Ashby**  
  `site:jobs.ashbyhq.com "product designer" (Spain OR EMEA OR Europe) remote`
- **Workable**  
  `site:apply.workable.com "product designer" remote (Spain OR Europe)`
- **Cualquier ATS, con rango publicado**  
  `"product designer" remote (Spain OR EMEA) ("€" OR "EUR") ("salary range" OR "compensation")`
- **Páginas de «dónde contratamos»**  
  `("countries we hire in" OR "where we hire" OR "locations we can hire") remote "Spain"`

## 5. Cómo leer la ubicación de una oferta en 10 segundos

| Lo que pone | Lo que suele significar | Semáforo |
|---|---|---|
| «Spain (Remote)», «Remote - Spain», «España (En remoto)» | Contratan en España (entidad o EOR) | Verde |
| «Remote - EMEA», «Europe», «CET ± 2» | Probable, pero confírmalo: a veces son solo algunos países | Ámbar |
| «Remote» sin más, ubicación «United States» | Casi siempre EE. UU. | Ámbar → pregunta |
| «US-only», «must be US-based», «authorized to work in the US», «W-2», «401(k)», «SSN» | Solo residentes en EE. UU. | Rojo |
| «we hire through Deel / Remote / Oyster», «Employer of Record», «B2B contract» | Contratan fuera de su país | Verde |

Más en guia-leer-ofertas-remotas.docx.

## Normas
Todo a mano. Nada de extensiones, bots ni scripts que extraigan datos de LinkedIn: lo prohíben sus Condiciones de uso. Copia el texto de las ofertas que te interesen y pégalo tú en Claude.
