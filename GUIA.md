# Aula de Santi · guía de mantenimiento

Web de estudio para Santi (5º de Primaria, Andalucía). Publicada en GitHub Pages:
**https://madrigal-cell.github.io/aula-santi/** · repo `madrigal-cell/aula-santi` (rama `main`).
Copia de todo en Google Drive: `Mi unidad/CLAUDE/AULA SANTI`.

## Aulas de otros alumnos (misma clase)

- **Mario**: https://madrigal-cell.github.io/aula-mario/ (repo `madrigal-cell/aula-mario`). Su `index.html` solo pone `window.AULA_ALUMNO = 'Mario'` y carga `cargador.js` de este repo: **todo lo que se actualiza aquí le llega a él a la vez**. No hay que tocar su repo.
- Los textos que dicen “Santi” se cambian solos por el nombre del alumno. Su progreso se guarda aparte (clave `aulaMario.v1`) y English Fox se abre con `?nombre=Mario`.
- Para añadir otro alumno: crear repo `aula-<nombre>` copiando el `index.html` de aula-mario y cambiando el nombre.

## Estructura

| Archivo | Qué contiene |
|---|---|
| `index.html`, `styles.css`, `app.js` | La web (no hace falta tocarlos para añadir contenido) |
| `cargador.js` | Carga estilos, contenidos y motor. **Al cambiar cualquier archivo, subir `V` aquí** para que se refresque en todos los dispositivos |
| `config.js` | Asignaturas, alumno y **fecha de actualización** (`actualizado`) |
| `contenido/lengua.js`, `mates.js`, `medio.js`, `frances.js` | Temas de cada asignatura |
| `contenido/medio-u2.js` | Medio · Unidad 2 “La salud” (las unidades nuevas pueden ir en archivo propio; añadirlo a la lista de `cargador.js`) |
| `contenido/medio-poblacion.js` | Medio · “La población” (págs. 52-54 + definiciones del cuaderno en inglés) |
| `contenido/mates-fracciones.js` | Mates · Fracciones (págs. 56-57) y Fracción de una cantidad. Define `barraFraccion(k, n, color)` para dibujar barras y además añade sus deberes y su examen con `unshift`: por eso se carga **después** de `deberes.js` en `cargador.js` |
| `contenido/ingles.js` | Vacío: Inglés se estudia en **English Fox** (repo `madrigal-cell/english-fox`, archivo `content.js`) |
| `deberes.js` | Deberes, exámenes y unidad de inglés que están dando |

## Rutina cuando papá manda fotos

1. **Identificar** asignatura, tema/unidad y páginas del libro.
2. **Contenido del libro** → crear o sustituir el tema en `contenido/<asignatura>.js` con `origen: 'libro'` y `paginas: 'págs. 12-15'`.
   Si sustituye a un tema base equivalente, se reemplaza (mismo `id`) para no duplicar; si no, se añade con id nuevo.
   Cada tema: `aprende` (explicación en bloques), `chuleta`, `fichas` (8-10), `preguntas` (10-15 mezclando opción múltiple, V/F y escribir) y, en Mates, `generar`.
3. **Deberes** (foto de una tarea) → añadir a `AULA.deberes` en `deberes.js`: enunciado, `explica` (teoría breve), `pistas` progresivas que NO den la respuesta, `solucion` (se ve solo después de intentarlo) y `practica` con ejercicios parecidos.
4. **Examen** → añadir a `AULA.examenes` con fecha y los `temas` que entran; el simulacro se genera solo.
5. **Inglés** → la unidad que están dando va en `clase.js` de English Fox (se añade a la lista y se marca sola como “En clase ahora” en todos los dispositivos con `CLASS_UNIT`). Poner también `AULA.inglesUnidad` en `deberes.js` y, si hay examen, un tema corto en `contenido/ingles.js`.
6. Actualizar `AULA.actualizado` en `config.js` y subir `V` en `cargador.js`.
7. Guardar la copia en Drive (`AULA SANTI`).

## Tipos de pregunta

```js
{ p:'Pregunta', o:['A','B','C'], c:0, e:'explicación' }   // opción múltiple (c = índice correcto)
{ p:'Afirmación', vf:true, e:'…' }                         // verdadero / falso
{ p:'Escribe…', r:['respuesta','variante'], e:'…' }        // escribir (ignora mayúsculas y tildes)
{ p:'…', r:['lápices'], estricto:true }                    // escribir respetando tildes (ortografía)
```

Generadores de Mates (`generar: [['nombre', cuántos]]`): valorPosicion, redondeo, comparar, multiplicar, tablaMental, dividir, restoDivision, pruebaDivision, multiplo, divisores.

## Criterios didácticos

- Lenguaje para un niño de 10 años, frases cortas, ejemplos cercanos (Sevilla, Mairena, fútbol, rugby, animales).
- En deberes, ayudar a pensar: pistas de menos a más; nunca la solución directamente.
- Progreso y estrellas se guardan en el navegador (localStorage). Zona de papá: notas, errores frecuentes y pasar progreso a otro dispositivo.

## Historial

- 18/10/2026: web creada. Exámenes de la semana: Francés 20/10 (colores, familia, números 1-20), Medio 22/10 (U1 Nuestro cuerpo, págs. 8, 9, 12, 13), Mates 23/10 (propiedades conmutativa, asociativa, distributiva), Lengua 27/10 (la comunicación + agudas, llanas, esdrújulas, sobresdrújulas y tildes), Inglés (fecha por confirmar: All about me & sports).
- Observado en sus cuadernos: escribe “como suena” (francés: an, tua, cat, quing, veint; inglés: hapi, poteito). Reforzar ortografía con preguntas de escribir.
- 09/11/2026: Medio U2 “La salud” (págs. 16-19) en `contenido/medio-u2.js`, dos temas; examen el 12/11.
- 24/11/2026: Medio “La población” (págs. 52-54 + cuaderno en inglés) en `contenido/medio-poblacion.js`, tres temas; examen sorpresa la semana del 24 al 27/11 (`fecha: null`, ponerle fecha o quitarlo cuando se haga). En el cuaderno, birth rate estaba mal copiado (“being/living” en vez de “born”) y faltas de inglés (mortaliti, peon, palace, diferent, teir). Pendiente: el cuaderno pide “estudiarse cuatro provincias por día”.
- 08/12/2026: Mates “Aprendo fracciones” (págs. 56-57) y “Fracción de una cantidad” en `contenido/mates-fracciones.js`, dos temas; examen el 09/12. Dos exámenes tipo cole en Deberes. En el ej. 1 de la pág. 56 Santi hizo bien 1/4, 3/8 y 5/6.
