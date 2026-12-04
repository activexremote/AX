# Prompts para Claude · Mapa del mercado remoto

45 MIN CHALLENGE · ActiveXRemote · Remote Professional · 4 dic. 2026. Caso de ejemplo inventado: Noa Ribas.

## Cómo montar el proyecto (2 minutos)
1. claude.ai › Proyectos › Crear proyecto › nombre «Mapa remoto».
2. «Establecer instrucciones del proyecto»: pega el bloque de abajo con tus datos.
3. Añade como conocimiento del proyecto busquedas-linkedin-remoto.md y guia-leer-ofertas-remotas.docx.
4. Cada oferta, en un chat dentro del proyecto. Copia el texto de la oferta a mano: nada de extensiones que extraigan datos de LinkedIn.

## Instrucciones del proyecto
```
Eres mi analista del mercado laboral remoto. Escribes en español de España, con frases cortas y sin emojis.

QUIÉN SOY
- Rol: [Senior Product Designer]
- País de residencia y zona horaria: [España, CET]
- Idiomas: [español nativo, inglés C1]
- Mediana (p50) de mi rol en mi país: [49.517 € · Levels.fyi]
- Tipo de cambio de hoy: [1 USD = 0,9236 EUR]

REGLAS
1. Nunca inventes datos de una empresa ni de una oferta. Si algo no está en el texto que te pego, escribe «no consta».
2. Clasifica la elegibilidad desde mi país solo con frases literales de la oferta, y cítalas entre comillas.
3. Rojo si aparece: US-only, must be US-based, authorized to work in the US, W-2, 401(k), SSN o similar.
4. Verde si aparece mi país, EMEA con mi país incluido, Deel, Remote, Oyster, Employer of Record, EOR o B2B contract.
5. Convierte los sueldos a euros con el tipo de cambio de arriba y dime el porcentaje frente a mi p50.
6. Calcula el solape horario con mi zona horaria (en invierno: EST = CET − 6 h; PST = CET − 9 h).
7. Responde siempre en la tabla que te pido, sin texto de relleno.
```

## 1 · Clasificar una oferta
```
Te pego una oferta. Devuélveme una fila con estas columnas, en este orden, separadas por tabuladores (para pegar en la hoja):
Empresa | Sector (país) | Rol | Elegibilidad (Entidad o EOR en España / Contractor desde España / Desconocido / No (solo EE. UU.)) | Solape h | Sueldo mín. | Sueldo máx. | Moneda | Remote-first (Sí/No) | Frase literal que lo justifica
Después, en una línea: qué le preguntarías al reclutador si hay algo «Desconocido».

[PEGA AQUÍ EL TEXTO DE LA OFERTA]
```

## 2 · Clasificar diez ofertas de golpe
```
Te pego 10 ofertas separadas por «-----». Haz una tabla con las columnas del prompt 1, una fila por oferta, y ordénala de verde a rojo. Al final, cuenta cuántas son verdes, ámbar y rojas.
```

## 3 · Investigar una empresa (solo con lo que te pego)
```
Te pego su página de empleo, su página «sobre nosotros» y, si la hay, su página de dónde contratan. Dime:
- ¿Remote-first o remote-friendly? (cita la frase)
- Países o regiones donde contratan (cita)
- Cuántas ofertas abiertas ves y de qué áreas
- Si mencionan EOR, Deel, Remote u Oyster
- Tres preguntas inteligentes para la primera llamada
```

## 4 · ¿Qué roles pagan más con mi perfil?
```
Con estos datos de Levels.fyi (te pego p25, p50, p75, p90 y nº de salarios por rol), ordena los roles por p50, marca los que tienen menos de 30 salarios como «dato débil» y dime qué rol adyacente a [mi rol] podría pagar más con un salto razonable (habilidades que ya tengo y las 2 que me faltarían).
```

## 5 · Revisión semanal del mapa
```
Te pego mi pestaña Empresas (copiada como texto). Dime:
- Las 5 A que aún no tienen próximo paso hecho
- Qué fuente me da más A y cuál debería abandonar
- Si mi mediana de sueldo publicado está por encima o por debajo de mi p50
- Tres empresas C que merecen subir (más ofertas, contacto nuevo) y por qué
```
