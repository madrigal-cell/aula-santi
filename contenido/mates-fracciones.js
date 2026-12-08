// ===== MATEMÁTICAS · Fracciones — "Aprendo fracciones" (págs. 56-57) y "Fracción de una cantidad" (examen 09/12/2026) =====

// Dibujito de barra dividida en partes (n = partes, k = coloreadas)
function barraFraccion(k, n, color) {
  var w = 26, s = '<svg width="' + (n * w + 2) + '" height="30" viewBox="0 0 ' + (n * w + 2) + ' 30" style="vertical-align:middle">';
  for (var i = 0; i < n; i++) s += '<rect x="' + (1 + i * w) + '" y="1" width="' + w + '" height="26" fill="' + (i < k ? (color || '#f4c430') : '#fff') + '" stroke="#333" stroke-width="1.5"/>';
  return s + '</svg>';
}

AULA.tema('mates', {
  id: 'mates-fracciones', num: 5, trimestre: 1, origen: 'libro', paginas: 'págs. 56-57',
  titulo: 'Aprendo fracciones',
  resumen: 'Qué es una fracción · numerador y denominador · cómo se leen · dibujarlas · recta numérica · completar la unidad',
  aprende: [
    { t: '¿Qué es una fracción?', h: '<p>Usamos las <b>fracciones</b> para indicar <b>partes iguales de la unidad</b>.</p><p>Imagina una pizza cortada en <b>6 trozos iguales</b>. Si te comes <b>2</b>, te has comido <b>2/6</b> de la pizza.</p><div class="ej">' + barraFraccion(2, 6) + ' &nbsp; → &nbsp; <b>2/6</b></div><div class="ojo">Las partes tienen que ser <b>iguales</b>. Si los trozos son de distinto tamaño, no es una fracción.</div>' },
    { t: 'Numerador y denominador', h: '<table><tr><th>Arriba: <b>numerador</b></th><td>Cuántas partes <b>cogemos</b> (las coloreadas).</td></tr><tr><th>Abajo: <b>denominador</b></th><td>En cuántas partes <b>iguales</b> se divide la unidad (todas).</td></tr></table><div class="ej"><b>3</b> ← numerador (cojo 3)<br>—<br><b>5</b> ← denominador (hay 5 en total)</div><div class="ojo">Truco: el <b>D</b>enominador está <b>D</b>ebajo y dice cuántas partes hay en total.</div>' },
    { t: 'Cómo se leen las fracciones', h: '<p>Primero se dice el <b>numerador</b> (uno, dos, tres…) y después el <b>denominador</b>:</p><table><tr><th>Denominador</th><th>Se lee</th><th>Ejemplo</th></tr><tr><td>2</td><td>medios</td><td>1/2 → un medio</td></tr><tr><td>3</td><td>tercios</td><td>2/3 → dos tercios</td></tr><tr><td>4</td><td>cuartos</td><td>3/4 → tres cuartos</td></tr><tr><td>5</td><td>quintos</td><td>3/5 → tres quintos</td></tr><tr><td>6</td><td>sextos</td><td>5/6 → cinco sextos</td></tr><tr><td>7</td><td>séptimos</td><td>4/7 → cuatro séptimos</td></tr><tr><td>8</td><td>octavos</td><td>4/8 → cuatro octavos</td></tr><tr><td>9</td><td>novenos</td><td>7/9 → siete novenos</td></tr><tr><td>10</td><td>décimos</td><td>3/10 → tres décimos</td></tr></table><p>Si el denominador es <b>mayor que 10</b>, se añade <b>-avos</b> al número:</p><div class="ej">7/12 → siete <b>doce</b>avos · 9/15 → nueve <b>quince</b>avos · 10/25 → diez <b>veinticinco</b>avos · 8/12 → ocho <b>doce</b>avos</div><div class="ojo">Ojo: 1/2 es “un medio”, no “un dosavo”. Y 1/3 es “un tercio”.</div>' },
    { t: 'Escribir la fracción de un dibujo', h: '<ol><li>Cuenta <b>todas</b> las partes iguales → eso va <b>abajo</b>.</li><li>Cuenta las partes <b>coloreadas</b> → eso va <b>arriba</b>.</li></ol><div class="ej">' + barraFraccion(3, 8, '#5aa9e6') + ' &nbsp; 3 coloreadas de 8 → <b>3/8</b></div><div class="ej">' + barraFraccion(5, 6, '#7cb342') + ' &nbsp; 5 coloreadas de 6 → <b>5/6</b></div><p>Para <b>dibujar</b> una fracción se hace al revés: divido en tantas partes como dice el denominador y coloreo las que dice el numerador.</p>' },
    { t: 'Fracciones en problemas', h: '<p>Muchas veces la fracción sale de una frase:</p><div class="ej">Uso <b>2</b> calles de una piscina que tiene <b>6</b> calles → <b>2/6</b></div><div class="ej">Coloco <b>9</b> piezas de un puzle de <b>12</b> → <b>9/12</b></div><p><b>Unir trozos para formar unidades:</b></p><ul><li>2 medios = 1 entera · 4 cuartos = 1 entera · 3 tercios = 1 entera</li><li>6 medias galletas = 3 galletas enteras (cada 2 medias hacen 1)</li><li>1 media + 2 cuartos = 1 galleta entera (porque 2 cuartos = 1 media)</li></ul><div class="ojo">Cuando numerador y denominador son <b>iguales</b> (2/2, 4/4, 6/6) la fracción vale <b>una unidad entera</b>.</div>' },
    { t: 'Fracciones en la recta numérica', h: '<ol><li>Dibuja una recta del <b>0</b> al <b>1</b>.</li><li>Divide ese trozo en tantas partes iguales como indica el <b>denominador</b>.</li><li>Cuenta desde el 0 tantas partes como dice el <b>numerador</b> y marca el punto.</li></ol><div class="ej"><svg width="260" height="46" viewBox="0 0 260 46"><line x1="10" y1="20" x2="250" y2="20" stroke="#333" stroke-width="2"/><g stroke="#333" stroke-width="2"><line x1="10" y1="12" x2="10" y2="28"/><line x1="70" y1="14" x2="70" y2="26"/><line x1="130" y1="14" x2="130" y2="26"/><line x1="190" y1="14" x2="190" y2="26"/><line x1="250" y1="12" x2="250" y2="28"/></g><circle cx="190" cy="20" r="6" fill="#e4572e"/><text x="6" y="42" font-size="12">0</text><text x="180" y="42" font-size="12" fill="#e4572e">3/4</text><text x="246" y="42" font-size="12">1</text></svg><br>3/4: divido en 4 partes y cuento 3.</div><div class="ojo">1/2 está justo en la mitad. 2/2 está en el 1.</div>' },
    { t: '¿Qué falta para completar la unidad?', h: '<p>Cuenta las partes que <b>no</b> están coloreadas. El denominador no cambia.</p><div class="ej">' + barraFraccion(3, 8) + ' &nbsp; hay 3/8 coloreado → faltan <b>5/8</b> (porque 3 + 5 = 8)</div><div class="ej">Si una figura de 6 triángulos tiene 3 coloreados → faltan <b>3/6</b></div><p><b>Problema del circuito:</b> si uno recorre 2/4 y otro 1/4 en direcciones opuestas, entre los dos llevan 3/4 → <b>no se han encontrado</b>: aún falta 1/4 de circuito entre ellos.</p>' },
    { t: 'Comparar trozos', h: '<p>Si dividimos tiras <b>del mismo tamaño</b>, cuantas <b>más partes</b>, más <b>pequeño</b> es cada trozo:</p><div class="ej">' + barraFraccion(1, 2, '#f08a24') + ' 1/2<br>' + barraFraccion(1, 3, '#f08a24') + ' 1/3<br>' + barraFraccion(1, 4, '#f08a24') + ' 1/4</div><p>1/2 es mayor que 1/3, y 1/3 es mayor que 1/4. Dos trozos de 1/4 ocupan lo mismo que uno de 1/2.</p>' }
  ],
  chuleta: [
    'Fracción = partes <b>iguales</b> de la unidad.',
    '<b>Numerador</b> (arriba) = partes que cojo · <b>Denominador</b> (abajo) = partes en total.',
    'Se lee: numerador + medios, tercios, cuartos, quintos, sextos, séptimos, octavos, novenos, décimos.',
    'Denominador mayor que 10 → <b>-avos</b>: 7/12 siete doceavos, 9/15 nueve quinceavos.',
    'Si numerador = denominador (4/4, 6/6) → <b>1 unidad entera</b>.',
    'Recta: divido del 0 al 1 en tantas partes como el denominador y cuento las del numerador.',
    'Lo que falta para la unidad: denominador − numerador (3/8 → faltan 5/8).',
    '2 medios = 1 · 4 cuartos = 1 · 2 cuartos = 1 medio.'
  ],
  fichas: [
    ['¿Para qué sirven las fracciones?', 'Para indicar partes iguales de la unidad'],
    ['<b>Numerador</b>', 'Número de partes que se toman (arriba)'],
    ['<b>Denominador</b>', 'Número de partes iguales en que se divide la unidad (abajo)'],
    ['¿Cómo se lee 1/2?', 'Un medio'],
    ['¿Cómo se lee 2/3?', 'Dos tercios'],
    ['¿Cómo se lee 7/9?', 'Siete novenos'],
    ['¿Cómo se lee 8/12?', 'Ocho doceavos'],
    ['¿Cómo se lee 10/25?', 'Diez veinticincoavos'],
    ['¿Cuándo se usa <b>-avos</b>?', 'Cuando el denominador es mayor que 10'],
    ['¿Cuánto vale 4/4?', 'Una unidad entera'],
    ['¿Cuántas medias galletas hacen 3 galletas?', '6 medias galletas'],
    ['Hay 3/8 coloreado. ¿Qué falta?', '5/8'],
    ['¿Qué es más grande, 1/3 o 1/4?', '1/3 (cuantas más partes, más pequeñas)']
  ],
  preguntas: [
    { p: 'En la fracción 5/8, el <b>numerador</b> es…', o: ['5', '8', '13'], c: 0, e: 'El numerador va arriba: 5.' },
    { p: 'En la fracción 5/8, el <b>denominador</b> indica…', o: ['las partes que cogemos', 'las partes iguales en que se divide la unidad', 'cuánto sobra'], c: 1, e: 'El denominador dice en cuántas partes iguales está dividida la unidad.' },
    { p: 'Una tableta dividida en 6 partes iguales; coloreo 2. ¿Qué fracción es? (escribe así: 2/6)', r: ['2/6'], e: '2 coloreadas de 6 → 2/6.' },
    { p: barraFraccion(3, 8, '#5aa9e6') + '<br>¿Qué fracción está coloreada?', r: ['3/8'], e: '3 partes coloreadas de 8.' },
    { p: barraFraccion(3, 5) + '<br>¿Qué fracción está coloreada?', r: ['3/5'], e: '3 de 5 → tres quintos.' },
    { p: '¿Cómo se lee 1/2?', r: ['un medio', 'medio', 'una mitad'], e: 'Un medio.' },
    { p: '¿Cómo se lee 2/3?', r: ['dos tercios'], e: 'Denominador 3 → tercios.' },
    { p: '¿Cómo se lee 7/9?', r: ['siete novenos'], e: 'Denominador 9 → novenos.' },
    { p: '¿Cómo se lee 10/25?', r: ['diez veinticincoavos'], e: 'Mayor que 10 → veinticinco + avos.' },
    { p: '¿Cómo se lee 8/12?', r: ['ocho doceavos', 'ocho dozavos'], e: 'Doce + avos.' },
    { p: '“Cuatro octavos” se escribe…', o: ['4/8', '8/4', '4/80'], c: 0, e: 'Cuatro arriba, ocho abajo.' },
    { p: '“Nueve quinceavos” se escribe… (así: 9/15)', r: ['9/15'], e: 'Nueve arriba, quince abajo.' },
    { p: 'La terminación -avos se usa cuando el denominador es mayor que 10.', vf: true, e: 'Por ejemplo 7/12, siete doceavos.' },
    { p: '3/4 se lee “tres cuartos”.', vf: true, e: 'Denominador 4 → cuartos.' },
    { p: 'Uso 2 calles de una piscina que tiene 6. ¿Qué fracción uso?', r: ['2/6'], e: '2 de 6 calles.' },
    { p: 'Coloco 9 piezas de un puzle de 12. ¿Qué fracción he colocado?', r: ['9/12'], e: '9 de 12 piezas.' },
    { p: '¿Cuántas galletas enteras forman 4 cuartos de galleta?', r: ['1', 'una'], e: '4/4 = 1 entera.' },
    { p: '¿Cuántas galletas enteras forman 6 medias galletas?', r: ['3', 'tres'], e: 'Cada 2 medias hacen 1: 6 medias = 3 galletas.' },
    { p: 'Media galleta y dos cuartos de galleta forman…', o: ['media galleta', 'una galleta entera', 'dos galletas'], c: 1, e: '2 cuartos = 1 media; 1 media + 1 media = 1 entera.' },
    { p: '6/6 es igual a una unidad entera.', vf: true, e: 'Numerador = denominador → 1 entera.' },
    { p: barraFraccion(3, 8) + '<br>¿Qué fracción falta colorear para completar la unidad?', r: ['5/8'], e: 'Hay 8 partes y 3 coloreadas: faltan 5 → 5/8.' },
    { p: 'Una figura de 6 triángulos iguales tiene 3 coloreados. ¿Qué fracción falta?', r: ['3/6'], e: '6 − 3 = 3 → 3/6.' },
    { p: 'Para dibujar 2/3 en una recta numérica, divido del 0 al 1 en…', o: ['2 partes', '3 partes', '5 partes'], c: 1, e: 'Tantas partes como el denominador: 3. Luego cuento 2.' },
    { p: 'En la recta numérica, 2/2 está en el mismo sitio que el…', r: ['1', 'uno'], e: '2/2 es una unidad entera.' },
    { p: '¿Qué trozo es más grande?', o: ['1/2', '1/3', '1/4'], c: 0, e: 'Cuantas menos partes, más grande es cada una.' },
    { p: 'Dos trozos de 1/4 ocupan lo mismo que…', o: ['1/2', '1/3', '1/8'], c: 0, e: '2/4 = 1/2.' },
    { p: 'Verónica recorre 2/4 de un circuito y Fran 1/4, en direcciones opuestas. ¿Se han encontrado?', o: ['Sí', 'No, entre los dos llevan 3/4 y falta 1/4', 'No se puede saber'], c: 1, e: '2/4 + 1/4 = 3/4: para encontrarse tendrían que sumar 4/4.' }
  ]
});

AULA.tema('mates', {
  id: 'mates-fraccion-cantidad', num: 6, trimestre: 1, origen: 'libro', paginas: 'Fracción de una cantidad',
  titulo: 'Fracción de una cantidad',
  resumen: 'Calcular cuántos elementos son una parte de un conjunto: dividir entre el denominador y multiplicar por el numerador',
  aprende: [
    { t: '¿Para qué sirve?', h: '<p>La <b>fracción de una cantidad</b> nos dice <b>cuántos elementos</b> hay en una parte de un conjunto.</p><div class="ej">Tienes 12 rotuladores y vas a usar 2/3. ¿Cuántos usas?</div>' },
    { t: 'Los dos pasos', h: '<ol><li><b>Divido</b> la cantidad entre el <b>denominador</b> (hago grupos iguales).</li><li><b>Multiplico</b> el resultado por el <b>numerador</b> (cojo esos grupos).</li></ol><div class="ej"><b>2/3 de 12</b><br>1.º 12 : 3 = 4 → hay 3 grupos de 4<br>2.º 4 × 2 = 8 → cojo 2 grupos<br>➜ <b>8 rotuladores</b></div><div class="ojo">Truco: <b>abajo divido, arriba multiplico</b>. “Dividir primero y luego multiplicar”.</div>' },
    { t: 'Más ejemplos', h: '<div class="ej"><b>3/5 de 25</b> → 25 : 5 = 5 → 5 × 3 = <b>15</b></div><div class="ej"><b>6/10 de 70</b> → 70 : 10 = 7 → 7 × 6 = <b>42</b></div><div class="ej"><b>1/9 de 81</b> → 81 : 9 = 9 → 9 × 1 = <b>9</b></div><div class="ej"><b>2/3 de 150 €</b> → 150 : 3 = 50 → 50 × 2 = <b>100 €</b></div><div class="ej"><b>4/6 de 120 €</b> → 120 : 6 = 20 → 20 × 4 = <b>80 €</b></div><div class="ojo">Cuando el numerador es 1, solo hay que dividir: 1/4 de 20 = 20 : 4 = 5.</div>' },
    { t: 'Ordenar fracciones de cantidades', h: '<p>Si la fracción es la misma, es más grande la que se hace de la cantidad <b>mayor</b>:</p><div class="ej">2/6 de 54 = 18 · 2/6 de 60 = 20 · 2/6 de 36 = 12<br>De mayor a menor: <b>2/6 de 60 &gt; 2/6 de 54 &gt; 2/6 de 36</b></div><p>Se observa que, con la misma fracción, el orden es el mismo que el de las cantidades.</p>' },
    { t: 'Problemas', h: '<p>Lee bien qué te preguntan:</p><div class="ej">En el equipo de rugby hay 24 niños. 3/4 han venido al entrenamiento. ¿Cuántos han venido?<br>24 : 4 = 6 → 6 × 3 = <b>18 niños</b></div><div class="ej">Y si te preguntan cuántos <b>NO</b> han venido: 24 − 18 = <b>6 niños</b> (o 1/4 de 24 = 6).</div>' }
  ],
  chuleta: [
    'Fracción de una cantidad = cuántos elementos son una parte del conjunto.',
    '<b>1.º</b> Cantidad : denominador · <b>2.º</b> × numerador.',
    'Ejemplo: 2/3 de 12 = (12 : 3) × 2 = 8.',
    'Si el numerador es 1, solo se divide: 1/9 de 81 = 9.',
    'Misma fracción → es mayor la de la cantidad más grande.',
    'Para saber “cuántos quedan”: total − lo calculado.'
  ],
  fichas: [
    ['¿Cómo se calcula la fracción de una cantidad?', 'Se divide la cantidad entre el denominador y el resultado se multiplica por el numerador'],
    ['2/3 de 12', '12 : 3 = 4 → 4 × 2 = 8'],
    ['3/5 de 25', '25 : 5 = 5 → 5 × 3 = 15'],
    ['6/10 de 70', '70 : 10 = 7 → 7 × 6 = 42'],
    ['1/9 de 81', '81 : 9 = 9'],
    ['2/3 de 150 €', '100 €'],
    ['4/6 de 120 €', '80 €'],
    ['1/2 de 30', '15'],
    ['3/4 de 40', '30']
  ],
  preguntas: [
    { p: 'Para calcular la fracción de una cantidad, primero…', o: ['divido entre el denominador', 'multiplico por el denominador', 'sumo numerador y denominador'], c: 0, e: 'Primero divido entre el denominador y luego multiplico por el numerador.' },
    { p: 'Calcula 2/3 de 12.', r: ['8'], e: '12 : 3 = 4 → 4 × 2 = 8.' },
    { p: 'Calcula 3/5 de 25.', r: ['15'], e: '25 : 5 = 5 → 5 × 3 = 15.' },
    { p: 'Calcula 6/10 de 70.', r: ['42'], e: '70 : 10 = 7 → 7 × 6 = 42.' },
    { p: 'Calcula 1/9 de 81.', r: ['9'], e: '81 : 9 = 9.' },
    { p: 'Calcula 1/4 de 20.', r: ['5'], e: '20 : 4 = 5.' },
    { p: 'Calcula 3/4 de 40.', r: ['30'], e: '40 : 4 = 10 → 10 × 3 = 30.' },
    { p: 'Calcula 2/5 de 35.', r: ['14'], e: '35 : 5 = 7 → 7 × 2 = 14.' },
    { p: 'Calcula 5/6 de 48.', r: ['40'], e: '48 : 6 = 8 → 8 × 5 = 40.' },
    { p: 'Calcula 2/6 de 54.', r: ['18'], e: '54 : 6 = 9 → 9 × 2 = 18.' },
    { p: 'Calcula 2/6 de 60.', r: ['20'], e: '60 : 6 = 10 → 10 × 2 = 20.' },
    { p: 'Calcula 2/6 de 36.', r: ['12'], e: '36 : 6 = 6 → 6 × 2 = 12.' },
    { p: '¿Cuántos euros son 2/3 de 150 €?', r: ['100', '100 €', '100€'], e: '150 : 3 = 50 → 50 × 2 = 100 €.' },
    { p: '¿Cuántos euros son 4/6 de 120 €?', r: ['80', '80 €', '80€'], e: '120 : 6 = 20 → 20 × 4 = 80 €.' },
    { p: '¿Qué es mayor?', o: ['2/6 de 36', '2/6 de 60', '2/6 de 54'], c: 1, e: '2/6 de 60 = 20, el mayor.' },
    { p: 'Con la misma fracción, es mayor la que se calcula de la cantidad más grande.', vf: true, e: '2/6 de 60 > 2/6 de 54 > 2/6 de 36.' },
    { p: 'En el equipo de rugby hay 24 niños y han venido 3/4. ¿Cuántos han venido?', r: ['18'], e: '24 : 4 = 6 → 6 × 3 = 18.' },
    { p: 'Santi tiene 30 cromos y regala 1/5. ¿Cuántos cromos le quedan?', r: ['24'], e: '1/5 de 30 = 6 regalados → 30 − 6 = 24.' },
    { p: 'Un libro tiene 90 páginas. Mario ha leído 2/3. ¿Cuántas páginas ha leído?', r: ['60'], e: '90 : 3 = 30 → 30 × 2 = 60.' },
    { p: 'En una clase de 28 alumnos, 3/7 son chicas. ¿Cuántas chicas hay?', r: ['12'], e: '28 : 7 = 4 → 4 × 3 = 12.' }
  ]
});

// ===== Deberes y examen de fracciones =====
// Este archivo se carga DESPUÉS de deberes.js (ver cargador.js), por eso añade con unshift.
AULA.deberes.unshift(
  { id: 'mates-fracciones-examen-1', materia: 'mates', para: '2026-12-08', titulo: '📝 Examen tipo cole 1 · Fracciones',
    enunciado: '<div class="aprende">' +
      '<div class="ojo">✏️ Hazlo en una hoja, <b>con lápiz y sin mirar el libro</b>. Escribe el número de cada pregunta y tu nombre arriba. Tiempo: unos 45 minutos. Cuando acabes, dale la hoja a papá para que la corrija.</div>' +
      '<ol>' +
      '<li><b>(1 punto)</b> ¿Qué indica el <b>numerador</b> de una fracción? ¿Y el <b>denominador</b>?</li>' +
      '<li><b>(1,5 puntos)</b> Escribe cómo se leen: a) 1/2 &nbsp; b) 3/4 &nbsp; c) 5/7 &nbsp; d) 2/9 &nbsp; e) 11/20 &nbsp; f) 6/14</li>' +
      '<li><b>(1 punto)</b> Escribe con números: a) tres octavos &nbsp; b) cuatro décimos &nbsp; c) nueve treceavos</li>' +
      '<li><b>(1,5 puntos)</b> Dibuja un rectángulo para cada fracción y colorea: a) 2/5 &nbsp; b) 3/6 &nbsp; c) 7/10</li>' +
      '<li><b>(1 punto)</b> Lee y escribe la fracción: a) Han jugado 5 minutos de un partido de 60. &nbsp; b) He comido 3 trozos de una tarta de 8 trozos.</li>' +
      '<li><b>(1 punto)</b> ¿Cuántas galletas enteras se forman con: a) ocho cuartos &nbsp; b) cuatro medias &nbsp; c) una media y dos cuartos?</li>' +
      '<li><b>(1,5 puntos)</b> Calcula: a) 2/3 de 18 &nbsp; b) 3/5 de 40 &nbsp; c) 1/8 de 64</li>' +
      '<li><b>(1,5 puntos)</b> Problema: Santi tiene 36 euros y se gasta 3/4 en unas botas de rugby. ¿Cuánto cuestan las botas? ¿Cuánto dinero le queda?</li>' +
      '</ol></div>',
    solucion: '<ol><li>Numerador: las partes que se cogen. Denominador: las partes iguales en que se divide la unidad.</li><li>a) un medio b) tres cuartos c) cinco séptimos d) dos novenos e) once veinteavos f) seis catorceavos</li><li>a) 3/8 b) 4/10 c) 9/13</li><li>a) 5 partes, 2 coloreadas b) 6 partes, 3 coloreadas c) 10 partes, 7 coloreadas</li><li>a) 5/60 b) 3/8</li><li>a) 2 galletas b) 2 galletas c) 1 galleta</li><li>a) 18 : 3 = 6 → 6 × 2 = 12 b) 40 : 5 = 8 → 8 × 3 = 24 c) 64 : 8 = 8</li><li>36 : 4 = 9 → 9 × 3 = 27 € las botas. Le quedan 36 − 27 = 9 €.</li></ol>'
  },
  { id: 'mates-fracciones-examen-2', materia: 'mates', para: '2026-12-08', titulo: '📝 Examen tipo cole 2 · Fracciones',
    enunciado: '<div class="aprende">' +
      '<div class="ojo">✏️ Hazlo en una hoja, <b>con lápiz y sin mirar el libro</b>. Escribe el número de cada pregunta y tu nombre arriba. Tiempo: unos 45 minutos. Cuando acabes, dale la hoja a papá para que la corrija.</div>' +
      '<ol>' +
      '<li><b>(1 punto)</b> ¿Para qué usamos las fracciones? ¿Cuándo se añade la terminación <b>-avos</b>?</li>' +
      '<li><b>(1,5 puntos)</b> Escribe la fracción coloreada y cómo se lee:<br>a) '+barraFraccion(4,7)+'<br>b) '+barraFraccion(2,10,'#5aa9e6')+'<br>c) '+barraFraccion(5,12,'#7cb342')+'</li>' +
      '<li><b>(1 punto)</b> En cada dibujo del ejercicio 2, ¿qué fracción falta colorear para completar la unidad?</li>' +
      '<li><b>(1,5 puntos)</b> Dibuja tres rectas numéricas iguales del 0 al 1 y representa: a) 1/2 &nbsp; b) 2/5 &nbsp; c) 3/3</li>' +
      '<li><b>(1 punto)</b> Ordena de mayor a menor estos trozos de tiras iguales: 1/4, 1/2, 1/3. ¿Qué observas?</li>' +
      '<li><b>(1 punto)</b> Ana recorre 1/4 de un circuito y Luis 2/4 en direcciones opuestas. ¿Se han encontrado? Explícalo.</li>' +
      '<li><b>(1,5 puntos)</b> Calcula y ordena de mayor a menor: 3/4 de 20 · 3/4 de 32 · 3/4 de 12</li>' +
      '<li><b>(1,5 puntos)</b> Problema: en el colegio hay 120 alumnos y 5/6 van al comedor. ¿Cuántos van al comedor? ¿Cuántos no van?</li>' +
      '</ol></div>',
    solucion: '<ol><li>Para indicar partes iguales de la unidad. Cuando el denominador es mayor que 10.</li><li>a) 4/7 cuatro séptimos b) 2/10 dos décimos c) 5/12 cinco doceavos</li><li>a) 3/7 b) 8/10 c) 7/12</li><li>a) dividir en 2 y marcar la mitad b) dividir en 5 y contar 2 c) dividir en 3 y contar 3: cae en el 1</li><li>1/2 > 1/3 > 1/4. Cuantas más partes, más pequeño es cada trozo.</li><li>No: entre los dos han recorrido 3/4; les falta 1/4 para encontrarse.</li><li>15, 24 y 9 → 3/4 de 32 > 3/4 de 20 > 3/4 de 12</li><li>120 : 6 = 20 → 20 × 5 = 100 van al comedor. No van 120 − 100 = 20.</li></ol>'
  }
);

AULA.examenes.unshift(
  { id: 'mates-fracciones', materia: 'mates', fecha: '2026-12-09', titulo: 'Fracciones',
    temas: ['mates-fracciones', 'mates-fraccion-cantidad'],
    notas: 'Entran “Aprendo fracciones” (págs. 56-57) y “Fracción de una cantidad”: numerador y denominador, cómo se leen (también con -avos), escribir la fracción de un dibujo, recta numérica, lo que falta para la unidad y calcular la fracción de una cantidad (divido entre el denominador y multiplico por el numerador). En Deberes tienes 2 exámenes tipo cole para hacer en papel.' }
);
