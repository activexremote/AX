# Chuleta de búsquedas X-ray en los ATS (45 MIN CHALLENGE · PRO)

ActiveXRemote · Remote Professional · comprobado el 4 dic. 2026. Una búsqueda por ATS: Google recorta las búsquedas muy largas (el límite conocido es de 32 palabras, operadores incluidos).

## 1. Operadores que funcionan en Google

| Operador | Ejemplo | Qué hace |
|---|---|---|
| `site:` | `site:jobs.ashbyhq.com` | Solo ese dominio. Sin espacio después de los dos puntos. |
| `"…"` | `"customer success manager"` | Frase exacta. |
| `OR` | `(EMEA OR Europe)` | Una u otra. En mayúsculas. Agrupa con paréntesis. |
| `-` | `-"US only"` | Excluye. Pegado a la palabra. |
| `after:` | `after:2026-11-27` | Páginas actualizadas después de esa fecha (documentado por Google). |
| `before:` | `before:2026-12-01` | Antes de esa fecha. Combínalo con after: para un intervalo. |
| Menú de fecha | Herramientas › Cualquier fecha › Última semana | Lo mismo sin escribirlo (no viaja en el enlace). |

## 2. Los dominios de los ATS

| ATS | site: | Notas |
|---|---|---|
| Greenhouse | `(site:job-boards.greenhouse.io OR site:boards.greenhouse.io)` | Muy usado por scale-ups tecnológicas de EE. UU. y Europa. |
| Lever | `(site:jobs.lever.co OR site:jobs.eu.lever.co)` | jobs.eu.lever.co = empresas con datos en la UE. |
| Ashby | `site:jobs.ashbyhq.com` | Startups jóvenes; cada oferta marca si es remota. |
| Workable | `site:apply.workable.com` | Pymes y empresas europeas. |
| SmartRecruiters | `site:jobs.smartrecruiters.com` | Empresas medianas y grandes, muchas europeas. |
| Teamtailor | `site:teamtailor.com` | Muy usado en el norte de Europa (subdominio por empresa). |
| Personio | `(site:jobs.personio.com OR site:jobs.personio.de)` | Pymes de Alemania, España y resto de Europa. |
| Recruitee | `site:recruitee.com` | Pymes europeas (subdominio por empresa). |
| Breezy | `site:breezy.hr` | Pymes y startups (subdominio por empresa). |
| Workday | `site:myworkdayjobs.com` | Grandes empresas; muchas ofertas no son remotas. |
| Jobvite | `site:jobs.jobvite.com` | Empresas medianas de EE. UU. |
| BambooHR | `site:bamboohr.com/careers` | Pymes (subdominio por empresa). |

## 3. 24 búsquedas listas (8 perfiles × Greenhouse, Lever, Ashby)

Región usada: `remote (EMEA OR Europe OR Spain OR CET)` · Exclusiones: `-"US only" -"United States only" -hybrid`. Cambia los títulos y la región por los tuyos y añade `after:AAAA-MM-DD`.

### Customer Success

```
(site:job-boards.greenhouse.io OR site:boards.greenhouse.io) ("customer success manager" OR "customer success lead" OR "CSM") remote (EMEA OR Europe OR Spain OR CET) -"US only" -"United States only" -hybrid
```
```
(site:jobs.lever.co OR site:jobs.eu.lever.co) ("customer success manager" OR "customer success lead" OR "CSM") remote (EMEA OR Europe OR Spain OR CET) -"US only" -"United States only" -hybrid
```
```
site:jobs.ashbyhq.com ("customer success manager" OR "customer success lead" OR "CSM") remote (EMEA OR Europe OR Spain OR CET) -"US only" -"United States only" -hybrid
```

### Ventas

```
(site:job-boards.greenhouse.io OR site:boards.greenhouse.io) ("account executive" OR "sales development representative" OR SDR) remote (EMEA OR Europe OR Spain OR CET) -"US only" -"United States only" -hybrid
```
```
(site:jobs.lever.co OR site:jobs.eu.lever.co) ("account executive" OR "sales development representative" OR SDR) remote (EMEA OR Europe OR Spain OR CET) -"US only" -"United States only" -hybrid
```
```
site:jobs.ashbyhq.com ("account executive" OR "sales development representative" OR SDR) remote (EMEA OR Europe OR Spain OR CET) -"US only" -"United States only" -hybrid
```

### Marketing

```
(site:job-boards.greenhouse.io OR site:boards.greenhouse.io) ("growth marketing manager" OR "content marketing manager" OR "product marketing manager") remote (EMEA OR Europe OR Spain OR CET) -"US only" -"United States only" -hybrid
```
```
(site:jobs.lever.co OR site:jobs.eu.lever.co) ("growth marketing manager" OR "content marketing manager" OR "product marketing manager") remote (EMEA OR Europe OR Spain OR CET) -"US only" -"United States only" -hybrid
```
```
site:jobs.ashbyhq.com ("growth marketing manager" OR "content marketing manager" OR "product marketing manager") remote (EMEA OR Europe OR Spain OR CET) -"US only" -"United States only" -hybrid
```

### Producto

```
(site:job-boards.greenhouse.io OR site:boards.greenhouse.io) ("product manager" OR "senior product manager" OR "product owner") remote (EMEA OR Europe OR Spain OR CET) -"US only" -"United States only" -hybrid
```
```
(site:jobs.lever.co OR site:jobs.eu.lever.co) ("product manager" OR "senior product manager" OR "product owner") remote (EMEA OR Europe OR Spain OR CET) -"US only" -"United States only" -hybrid
```
```
site:jobs.ashbyhq.com ("product manager" OR "senior product manager" OR "product owner") remote (EMEA OR Europe OR Spain OR CET) -"US only" -"United States only" -hybrid
```

### Desarrollo

```
(site:job-boards.greenhouse.io OR site:boards.greenhouse.io) ("backend engineer" OR "frontend engineer" OR "full stack engineer") remote (EMEA OR Europe OR Spain OR CET) -"US only" -"United States only" -hybrid
```
```
(site:jobs.lever.co OR site:jobs.eu.lever.co) ("backend engineer" OR "frontend engineer" OR "full stack engineer") remote (EMEA OR Europe OR Spain OR CET) -"US only" -"United States only" -hybrid
```
```
site:jobs.ashbyhq.com ("backend engineer" OR "frontend engineer" OR "full stack engineer") remote (EMEA OR Europe OR Spain OR CET) -"US only" -"United States only" -hybrid
```

### Datos

```
(site:job-boards.greenhouse.io OR site:boards.greenhouse.io) ("data analyst" OR "analytics engineer" OR "data scientist") remote (EMEA OR Europe OR Spain OR CET) -"US only" -"United States only" -hybrid
```
```
(site:jobs.lever.co OR site:jobs.eu.lever.co) ("data analyst" OR "analytics engineer" OR "data scientist") remote (EMEA OR Europe OR Spain OR CET) -"US only" -"United States only" -hybrid
```
```
site:jobs.ashbyhq.com ("data analyst" OR "analytics engineer" OR "data scientist") remote (EMEA OR Europe OR Spain OR CET) -"US only" -"United States only" -hybrid
```

### Diseño

```
(site:job-boards.greenhouse.io OR site:boards.greenhouse.io) ("product designer" OR "UX designer" OR "UI designer") remote (EMEA OR Europe OR Spain OR CET) -"US only" -"United States only" -hybrid
```
```
(site:jobs.lever.co OR site:jobs.eu.lever.co) ("product designer" OR "UX designer" OR "UI designer") remote (EMEA OR Europe OR Spain OR CET) -"US only" -"United States only" -hybrid
```
```
site:jobs.ashbyhq.com ("product designer" OR "UX designer" OR "UI designer") remote (EMEA OR Europe OR Spain OR CET) -"US only" -"United States only" -hybrid
```

### Operaciones

```
(site:job-boards.greenhouse.io OR site:boards.greenhouse.io) ("operations manager" OR "business operations" OR "revenue operations") remote (EMEA OR Europe OR Spain OR CET) -"US only" -"United States only" -hybrid
```
```
(site:jobs.lever.co OR site:jobs.eu.lever.co) ("operations manager" OR "business operations" OR "revenue operations") remote (EMEA OR Europe OR Spain OR CET) -"US only" -"United States only" -hybrid
```
```
site:jobs.ashbyhq.com ("operations manager" OR "business operations" OR "revenue operations") remote (EMEA OR Europe OR Spain OR CET) -"US only" -"United States only" -hybrid
```

## 4. Enlaces públicos (JSON) de cada empresa

Ábrelos en el navegador y busca con Ctrl/Cmd + F (Remote, Spain, EMEA). Son públicos y están pensados para mostrar ofertas; no hace falta ningún robot.

```
Greenhouse  https://boards-api.greenhouse.io/v1/boards/NOMBRE/jobs
Lever       https://api.lever.co/v0/postings/NOMBRE?mode=json
Lever (UE)  https://api.eu.lever.co/v0/postings/NOMBRE?mode=json
Ashby       https://api.ashbyhq.com/posting-api/job-board/NOMBRE   (incluye isRemote y workplaceType)
```

NOMBRE es lo que va detrás del dominio en cualquier oferta de esa empresa: job-boards.greenhouse.io/**nuboanalytics**/jobs/4810235 (empresa ficticia).

## 5. Cómo descubrir el ATS de una empresa

1. Abre su web › Careers / Jobs / Trabaja con nosotros › pulsa una oferta.
2. Mira la dirección: si cambia a job-boards.greenhouse.io, jobs.lever.co, jobs.ashbyhq.com, apply.workable.com… ese es su ATS.
3. Si la oferta se abre dentro de su web, mira el botón «Apply»: suele apuntar al ATS. O busca en el pie «Powered by…».
4. Apúntalo en tu lista de 10 empresas objetivo con su enlace JSON (plan-mercado-oculto.md, sección 5).

## 6. Añadidos que filtran mejor

- Contratación internacional: `("employer of record" OR EOR OR contractor) Spain`
- Solo las que nombran tu país: `("Spain" OR "España")`
- Con sueldo publicado: `("salary range" OR "€" OR EUR)`
- Fuera híbridos y presenciales: `-hybrid -"on-site" -onsite`
- No excluyas `-"United States"` a secas: muchas ofertas abiertas a Europa nombran también EE. UU.

## 7. Alertas de Google

google.com/alerts › pega la búsqueda (sin after:) › Mostrar opciones › Frecuencia: Como máximo una vez al día · Idioma: Inglés · Cantidad: Todos los resultados · Enviar a: tu correo o Feed RSS › Crear alerta. Una por ATS. Las alertas indexan menos que la búsqueda manual: son una red de seguridad.
