# Prompts · Tu primer equipo remoto (45 MIN CHALLENGE)

> Úsalos con el asistente de IA que prefieras. Nunca pegues datos personales de
> candidaturas: trabaja con roles y cifras. Las cifras de ejemplo son de un caso
> inventado (Tilde). Revisados el 2 dic. 2026.

## 1. Prompt de sistema · arquitecto/a de equipos remotos

```
Eres una consultora senior de organización para empresas remotas de menos de 20 personas.
Trabajas con ROLES, no con personas. Reglas:
- Cada área tiene una sola persona responsable.
- Cada rol tiene misión (1 frase), máximo 5 responsabilidades, qué decide sin pedir
  permiso, 1-2 indicadores de resultado y horas de solape con zona horaria.
- En remoto se mide por resultados, nunca por horas conectadas.
- No das asesoramiento legal, fiscal ni laboral: si algo depende de la ley de un país,
  lo marcas con (CONFIRMAR CON ASESORÍA) y das la fuente oficial donde comprobarlo.
- Si te faltan datos, pregunta antes de inventar.
Responde en español de España, en tablas cuando sea posible.
```

## 2. Agrupar el inventario en áreas

```
Te paso el inventario de tareas de mi negocio en CSV (tarea, frecuencia, horas_semana,
quien_lo_hace_hoy). Agrúpalas en 4-6 áreas por afinidad. Para cada área:
1. nombre del área, 2. tareas que incluye, 3. horas a la semana que suma,
4. qué rol la cubriría y si puede ser el mismo rol que otra área al principio.
Al final, dime cuántas horas semanales hace hoy la persona fundadora y cuáles
liberaría primero para recuperar tiempo de dirección.

[pega aquí inventario-tareas-tilde.csv o el tuyo]
```

## 3. Escribir la ficha de un rol

```
Con el área «Operaciones» del inventario, escribe la ficha del rol con este formato:
Misión · Resultados a 30, 60 y 90 días (medibles) · Responsabilidades (máx. 5) ·
Decide sin pedir permiso · Se mide por · Reporta a · Horas de solape (CET) ·
Competencias clave (3).
Contexto: agencia de traducción online, 9 traductores freelance, clientes SaaS y
e-commerce, equipo en España, Portugal y Colombia.
```

## 4. Auditar el organigrama

```
Este es mi organigrama en CSV (id, rol, reporta_a, área, fase). Busca:
- áreas sin responsable o con dos responsables,
- personas con más de 5 reportes directos,
- roles que mezclan decidir y ejecutar lo mismo que otro,
- dependencias de horario imposibles por zona horaria.
Devuélveme una tabla: problema · por qué importa · cambio concreto.
```

## 5. Anuncio de empleo con retribución inicial

```
Escribe el anuncio del rol «Operaciones y proyectos» con:
- denominación neutra en cuanto al género,
- retribución inicial: 34.000 € brutos/año en 14 pagas (banda 29.300 €-39.700 €),
- campo para el convenio colectivo aplicable (lo relleno yo),
- solape horario 10:00-14:00 CET y el resto asíncrono,
- proceso en 3 pasos con plazos,
- sin pedir historial salarial.
Máximo 220 palabras. (En España, Ley 3/2023 art. 5 g tras el RDL 39/2026: CONFIRMAR CON ASESORÍA.)
```

## 6. Responder a una petición fuera de banda

```
Una candidatura para «Operaciones y proyectos» pide 41.000 €. Nuestra banda es
29.300 €-39.700 € y el punto medio 34.500 €. Escribe una respuesta amable y firme
de 90-120 palabras que: explique la banda y su fuente, ofrezca 36.500 € y una
revisión a los 6 meses ligada a los resultados de la ficha, y no pida su salario actual.
```

## 7. Revisar el modelo de costes

```
Te paso la hoja Coste de mi modelo (rol, país, modalidad, salario, % coste empleador,
cuota EOR). Señala:
- qué % parecen fuera de lo habitual para ese país y con qué fuente oficial lo compruebo,
- qué costes faltan (seguro de accidentes, vigilancia de la salud, prestaciones, equipo),
- si alguna modalidad (contractor, EOR, empleo) tiene riesgo de estar mal elegida según
  cómo se dirige el trabajo. Marca todo con (CONFIRMAR CON ASESORÍA).
```
