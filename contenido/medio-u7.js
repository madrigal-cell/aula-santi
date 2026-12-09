// ===== CONOCIMIENTO DEL MEDIO · Unidad 7 «¿Cómo organizamos a tanta gente?» — págs. 51, 55, 56 y 57 =====
// (La población, págs. 52-54, está en medio-poblacion.js). Examen el 10/12/2026.
// Para memorizar provincias, comunidades y países de la UE: juegos/mapas.html

var MAPAS_URL = 'https://madrigal-cell.github.io/aula-santi/juegos/mapas.html';

AULA.tema('medio', {
  id: 'medio-u7-territorio', num: 11, trimestre: 1, origen: 'libro', paginas: 'pág. 55',
  titulo: 'La organización del territorio español',
  resumen: 'Municipio y ayuntamiento · provincias y diputación · comunidades autónomas y sus instituciones',
  aprende: [
    { t: 'De lo pequeño a lo grande', h: '<p>España se organiza como una muñeca rusa: unas piezas dentro de otras.</p>' +
      '<div class="ej">🏘️ <b>Municipio</b> → 🗂️ <b>Provincia</b> → 🏛️ <b>Comunidad autónoma</b> → 🇪🇸 <b>España</b></div>' +
      '<p><b>Tu ejemplo</b>: vives en el municipio de <b>Mairena del Aljarafe</b>, que está en la provincia de <b>Sevilla</b>, que está en la comunidad autónoma de <b>Andalucía</b>.</p>' },
    { t: 'El municipio', h: '<ul><li>Es un territorio formado por <b>una o varias localidades</b>.</li><li>Su territorio se llama <b>territorio municipal</b>.</li><li>Sus habitantes forman la <b>población municipal</b>.</li><li>Lo gobierna el <b>ayuntamiento</b>, formado por <b>la alcaldesa o el alcalde</b> y <b>las concejalas y los concejales</b>.</li><li>El ayuntamiento se encarga de los <b>servicios municipales</b>: salud pública, la fuerza policial (policía local), limpieza…</li></ul>' +
      '<div class="ojo">Truco: el ayuntamiento cuida “lo de tu calle”: que esté limpia, la policía local, los parques…</div>' },
    { t: 'Las provincias', h: '<ul><li>Una provincia es el <b>conjunto de municipios relacionados entre sí</b>.</li><li>En España hay <b>50 provincias</b> y cada una tiene una <b>capital</b>.</li><li>La <b>diputación provincial</b> se encarga de <b>gobernar y administrar la provincia</b>.</li><li>El Estado y los gobiernos regionales <b>coordinan los municipios</b> de las provincias.</li></ul>' +
      '<div class="ojo">Ayuntamiento → gobierna el <b>municipio</b>. Diputación → gobierna la <b>provincia</b>. ¡No los confundas!</div>' },
    { t: 'Las comunidades autónomas', h: '<ul><li>Una comunidad autónoma es un territorio formado por <b>una o varias provincias</b>.</li><li>Hay <b>17 comunidades autónomas</b> y <b>2 ciudades autónomas</b> (<b>Ceuta y Melilla</b>).</li><li>Cada comunidad autónoma tiene una <b>capital</b> y un <b>Estatuto de Autonomía</b>.</li></ul>' +
      '<p>Tiene <b>tres instituciones principales</b>:</p><table><tr><th>Institución</th><th>Se encarga de…</th></tr>' +
      '<tr><td>1. <b>Parlamento autonómico</b></td><td>las <b>leyes</b> autonómicas</td></tr>' +
      '<tr><td>2. <b>Consejo de Gobierno</b></td><td>la <b>administración</b> (gobernar)</td></tr>' +
      '<tr><td>3. <b>Tribunal Superior de Justicia</b></td><td>la <b>justicia</b>: es el máximo órgano de justicia en la comunidad</td></tr></table>' +
      '<div class="ojo">Truco: <b>P</b>arlamento = <b>P</b>apeles de leyes · <b>C</b>onsejo de Gobierno = <b>C</b>omanda · <b>T</b>ribunal = <b>T</b>e juzga.</div>' },
    { t: 'Andalucía y sus provincias', h: '<p>Andalucía tiene <b>8 provincias</b>: <b>Almería, Cádiz, Córdoba, Granada, Huelva, Jaén, Málaga y Sevilla</b>. Su capital es <b>Sevilla</b>.</p>' +
      '<div class="ojo">Truco para las 8: “<b>A</b>l <b>Ca</b>bo <b>Co</b>me <b>Gra</b>nos, <b>Hu</b>evos, <b>Ja</b>món, <b>Ma</b>nzanas y <b>Se</b>tas” → Almería, Cádiz, Córdoba, Granada, Huelva, Jaén, Málaga, Sevilla.</div>' +
      '<p>🗺️ Para aprenderte <b>todas</b> las provincias y comunidades, juega en el <a href="' + MAPAS_URL + '" target="_blank"><b>Juego de mapas</b></a>.</p>' }
  ],
  chuleta: [
    'Municipio → provincia → comunidad autónoma → España.',
    '<b>Municipio</b>: una o varias localidades. Lo gobierna el <b>ayuntamiento</b> (alcalde/alcaldesa y concejales/concejalas).',
    'El ayuntamiento da los <b>servicios municipales</b>: salud pública, policía, limpieza…',
    '<b>Provincia</b>: conjunto de municipios. Hay <b>50</b>, cada una con capital. La gobierna la <b>diputación provincial</b>.',
    '<b>Comunidad autónoma</b>: una o varias provincias. Hay <b>17</b> + <b>2 ciudades autónomas</b> (Ceuta y Melilla).',
    'Cada comunidad tiene <b>capital</b> y <b>Estatuto de Autonomía</b>.',
    'Instituciones: <b>Parlamento autonómico</b> (leyes), <b>Consejo de Gobierno</b> (administración), <b>Tribunal Superior de Justicia</b> (justicia).',
    'Mairena del Aljarafe → provincia de Sevilla → Andalucía (8 provincias, capital Sevilla).'
  ],
  fichas: [
    ['¿Qué es un <b>municipio</b>?', 'Un territorio formado por una o varias localidades'],
    ['¿Quién gobierna el municipio?', 'El ayuntamiento: el alcalde o la alcaldesa y los concejales y las concejalas'],
    ['Servicios municipales', 'Salud pública, la fuerza policial, limpieza…'],
    ['¿Qué es una <b>provincia</b>?', 'El conjunto de municipios relacionados entre sí'],
    ['¿Cuántas provincias hay en España?', '50, y cada una tiene una capital'],
    ['¿Quién gobierna la provincia?', 'La diputación provincial'],
    ['¿Qué es una <b>comunidad autónoma</b>?', 'Un territorio formado por una o varias provincias'],
    ['¿Cuántas comunidades autónomas hay?', '17 comunidades autónomas y 2 ciudades autónomas (Ceuta y Melilla)'],
    ['Las 3 instituciones de una comunidad', 'Parlamento autonómico, Consejo de Gobierno y Tribunal Superior de Justicia'],
    ['Tu municipio, provincia y comunidad', 'Mairena del Aljarafe · Sevilla · Andalucía'],
    ['Provincias de Andalucía', 'Almería, Cádiz, Córdoba, Granada, Huelva, Jaén, Málaga y Sevilla']
  ],
  preguntas: [
    { p: 'Un territorio formado por una o varias localidades es un…', o: ['municipio', 'provincia', 'comunidad autónoma'], c: 0, e: 'El municipio es la pieza más pequeña.' },
    { p: '¿Quién forma el ayuntamiento?', o: ['El alcalde o la alcaldesa y los concejales y concejalas', 'Los reyes', 'Los eurodiputados'], c: 0, e: 'Alcalde/alcaldesa + concejales/concejalas.' },
    { p: 'La limpieza de las calles es un servicio del ayuntamiento.', vf: true, e: 'Es un servicio municipal, como la salud pública o la policía.' },
    { p: 'Una provincia es…', o: ['el conjunto de municipios relacionados entre sí', 'una sola localidad', 'un país de Europa'], c: 0, e: 'Varios municipios forman una provincia.' },
    { p: '¿Cuántas provincias hay en España?', r: ['50', 'cincuenta'], e: '50 provincias, cada una con su capital.' },
    { p: '¿Qué institución gobierna y administra la provincia?', o: ['La diputación provincial', 'El ayuntamiento', 'El Senado'], c: 0, e: 'La diputación provincial.' },
    { p: 'Una comunidad autónoma está formada por una o varias…', r: ['provincias'], e: 'Provincias.' },
    { p: '¿Cuántas comunidades autónomas hay en España?', o: ['17', '50', '27'], c: 0, e: '17 comunidades y 2 ciudades autónomas. (50 son las provincias y 27 los países de la UE).' },
    { p: '¿Cuáles son las dos ciudades autónomas?', o: ['Ceuta y Melilla', 'Madrid y Barcelona', 'Sevilla y Cádiz'], c: 0, e: 'Ceuta y Melilla, en el norte de África.' },
    { p: 'Cada comunidad autónoma tiene una capital y un…', r: ['estatuto de autonomía', 'estatuto'], e: 'Un Estatuto de Autonomía.' },
    { p: 'El Parlamento autonómico se encarga de…', o: ['las leyes autonómicas', 'la administración', 'juzgar'], c: 0, e: 'Parlamento = leyes.' },
    { p: 'El máximo órgano de justicia en la comunidad es el…', o: ['Tribunal Superior de Justicia', 'Consejo de Gobierno', 'Ayuntamiento'], c: 0, e: 'Tribunal Superior de Justicia.' },
    { p: 'El Consejo de Gobierno se encarga de la administración de la comunidad.', vf: true, e: 'Sí: gobierna y administra.' },
    { p: 'Mairena del Aljarafe es una provincia.', vf: false, e: 'Es un municipio de la provincia de Sevilla.' },
    { p: '¿Cuántas provincias tiene Andalucía?', o: ['8', '5', '17'], c: 0, e: 'Almería, Cádiz, Córdoba, Granada, Huelva, Jaén, Málaga y Sevilla.' },
    { p: '¿Cuál NO es una provincia de Andalucía?', o: ['Huelva', 'Jaén', 'Murcia', 'Almería'], c: 2, e: 'Murcia es otra comunidad autónoma (Región de Murcia).' }
  ]
});

AULA.tema('medio', {
  id: 'medio-u7-politica', num: 12, trimestre: 1, origen: 'libro', paginas: 'pág. 56',
  titulo: 'La organización política de España',
  resumen: 'La Constitución de 1978 · monarquía parlamentaria · los tres poderes · símbolos del Estado · Estatutos de Autonomía',
  aprende: [
    { t: 'La Constitución española (1978)', h: '<ul><li>Es la <b>ley suprema</b> (la más importante): recoge los <b>derechos y los deberes</b> de la ciudadanía.</li><li>Establece la <b>democracia</b>.</li><li>Establece como forma de gobierno la <b>monarquía parlamentaria</b>, que da la <b>jefatura del Estado a un rey o una reina</b>. Hoy <b>Felipe VI y Letizia</b> son los reyes de España.</li><li><b>Divide España en comunidades autónomas</b>.</li></ul>' +
      '<div class="ojo">Truco: la Constitución se votó el <b>6 de diciembre de 1978</b>. Por eso el <b>6 de diciembre</b> es fiesta: el <b>Día de la Constitución</b>.</div>' },
    { t: 'Los tres poderes', h: '<p>La Constitución establece <b>tres poderes principales</b>. Así nadie tiene todo el poder.</p><table><tr><th>Poder</th><th>¿Qué hace?</th><th>¿Quién lo forma?</th></tr>' +
      '<tr><td>📜 <b>Legislativo</b></td><td><b>Elabora y aprueba las leyes</b> y <b>controla al Gobierno</b></td><td>El <b>Congreso</b> (350 diputadas y diputados) y el <b>Senado</b> (265 senadoras y senadores)</td></tr>' +
      '<tr><td>⚖️ <b>Judicial</b></td><td><b>Juzga</b> a quienes incumplen las leyes</td><td>Sus instituciones más importantes: los <b>Tribunales Superiores de Justicia</b> y el <b>Tribunal Constitucional</b></td></tr>' +
      '<tr><td>🏛️ <b>Ejecutivo</b></td><td><b>Aplica las leyes y gobierna</b> el país</td><td>El <b>presidente o la presidenta</b> (elegido o elegida por la ciudadanía) y <b>los ministros y las ministras</b> (elegidos por el presidente o la presidenta)</td></tr></table>' +
      '<div class="ojo">Trucos:<br>• <b>Legi</b>slativo → <b>ley</b>es (Congreso + Senado).<br>• <b>Judi</b>cial → <b>jue</b>ces, juzgar.<br>• <b>Eje</b>cutivo → <b>eje</b>cuta, hace que se cumplan: el Gobierno.<br>• Congreso <b>350</b> · Senado <b>265</b>.</div>' },
    { t: 'Los símbolos del Estado español', h: '<table><tr><th>Símbolo</th><th>Lo que hay que saber</th></tr>' +
      '<tr><td>🇪🇸 <b>Bandera</b></td><td>La estableció <b>Carlos III en 1785</b></td></tr>' +
      '<tr><td>🛡️ <b>Escudo</b></td><td>Formado por los escudos de los <b>reinos más importantes de la Edad Media</b></td></tr>' +
      '<tr><td>🎵 <b>Himno nacional</b></td><td>Conocido como <b>“Marcha Real”</b>, compuesto en el <b>siglo XVIII</b></td></tr></table>' +
      '<div class="ojo">El himno de España <b>no tiene letra</b>: por eso en los partidos de la selección los jugadores no lo cantan.</div>' },
    { t: 'Los Estatutos de Autonomía', h: '<p>Cada comunidad autónoma tiene un <b>Estatuto de Autonomía</b> que <b>establece su autonomía</b>: es como la “ley más importante” de esa comunidad. Andalucía tiene el suyo.</p>' }
  ],
  chuleta: [
    '<b>Constitución de 1978</b>: ley suprema, derechos y deberes, democracia.',
    '<b>Monarquía parlamentaria</b>: el jefe del Estado es un rey o una reina (hoy Felipe VI y Letizia).',
    'La Constitución divide España en <b>comunidades autónomas</b>.',
    '<b>Legislativo</b>: hace las leyes y controla al Gobierno → Congreso (350) y Senado (265).',
    '<b>Judicial</b>: juzga a quien incumple las leyes → Tribunales Superiores de Justicia y Tribunal Constitucional.',
    '<b>Ejecutivo</b>: aplica las leyes y gobierna → presidente/a y ministros/as.',
    'Símbolos: <b>bandera</b> (Carlos III, 1785), <b>escudo</b> (reinos de la Edad Media), <b>himno</b> (“Marcha Real”, siglo XVIII).',
    'Cada comunidad tiene un <b>Estatuto de Autonomía</b>.'
  ],
  fichas: [
    ['¿Qué es la <b>Constitución</b>?', 'La ley suprema de España, que recoge los derechos y deberes de la ciudadanía'],
    ['¿En qué año se aprobó la Constitución?', 'En 1978'],
    ['Forma de gobierno de España', 'Monarquía parlamentaria: la jefatura del Estado la tiene un rey o una reina'],
    ['Reyes de España actuales', 'Felipe VI y Letizia'],
    ['<b>Poder legislativo</b>', 'Elabora y aprueba las leyes y controla al Gobierno: Congreso y Senado'],
    ['<b>Poder judicial</b>', 'Juzga a quienes incumplen las leyes: Tribunales Superiores de Justicia y Tribunal Constitucional'],
    ['<b>Poder ejecutivo</b>', 'Aplica las leyes y gobierna: presidente o presidenta y ministros y ministras'],
    ['¿Cuántos diputados tiene el Congreso?', '350'],
    ['¿Cuántos senadores tiene el Senado?', '265'],
    ['<b>Bandera</b>', 'La estableció Carlos III en 1785'],
    ['<b>Escudo</b>', 'Formado por los escudos de los reinos más importantes de la Edad Media'],
    ['<b>Himno nacional</b>', 'La “Marcha Real”, compuesta en el siglo XVIII'],
    ['<b>Estatuto de Autonomía</b>', 'Lo tiene cada comunidad autónoma y establece su autonomía']
  ],
  preguntas: [
    { p: 'La ley suprema de España es…', o: ['la Constitución', 'el Estatuto de Autonomía', 'el padrón'], c: 0, e: 'La Constitución española de 1978.' },
    { p: '¿En qué año se aprobó la Constitución española?', r: ['1978'], e: '1978.' },
    { p: 'La Constitución recoge los derechos y los deberes de la ciudadanía.', vf: true, e: 'Sí, y establece la democracia.' },
    { p: 'La forma de gobierno de España es…', o: ['la monarquía parlamentaria', 'la república', 'la dictadura'], c: 0, e: 'Monarquía parlamentaria: jefatura del Estado para un rey o una reina.' },
    { p: '¿Quiénes son los reyes de España actualmente?', o: ['Felipe VI y Letizia', 'Carlos III y Letizia', 'Juan Carlos y Sofía'], c: 0, e: 'Felipe VI y Letizia.' },
    { p: '¿Cuántos poderes principales establece la Constitución?', r: ['3', 'tres'], e: 'Legislativo, judicial y ejecutivo.' },
    { p: 'El poder que elabora y aprueba las leyes es el…', o: ['legislativo', 'ejecutivo', 'judicial'], c: 0, e: 'Legislativo → leyes.' },
    { p: 'El poder que juzga a quienes incumplen las leyes es el…', o: ['legislativo', 'ejecutivo', 'judicial'], c: 2, e: 'Judicial → jueces.' },
    { p: 'El poder que aplica las leyes y gobierna el país es el…', o: ['legislativo', 'ejecutivo', 'judicial'], c: 1, e: 'Ejecutivo → el Gobierno.' },
    { p: 'El poder legislativo lo forman…', o: ['el Congreso y el Senado', 'el presidente y los ministros', 'los Tribunales'], c: 0, e: 'Congreso (350) y Senado (265).' },
    { p: '¿Cuántos diputados y diputadas tiene el Congreso?', r: ['350'], e: '350. (El Senado tiene 265).' },
    { p: 'El Senado tiene 350 senadores.', vf: false, e: 'El Senado tiene 265. Los 350 son del Congreso.' },
    { p: 'Los ministros y las ministras forman parte del poder…', o: ['ejecutivo', 'judicial', 'legislativo'], c: 0, e: 'Con el presidente o la presidenta, forman el Gobierno.' },
    { p: 'El Tribunal Constitucional pertenece al poder judicial.', vf: true, e: 'Junto con los Tribunales Superiores de Justicia.' },
    { p: '¿Quién estableció la bandera de España en 1785?', o: ['Carlos III', 'Felipe VI', 'Los Reyes Católicos'], c: 0, e: 'Carlos III, en 1785.' },
    { p: '¿Cómo se conoce el himno nacional?', r: ['marcha real', 'la marcha real'], e: 'La “Marcha Real”, del siglo XVIII.' },
    { p: 'El escudo está formado por los escudos de los reinos más importantes de la…', o: ['Edad Media', 'Prehistoria', 'Edad Contemporánea'], c: 0, e: 'Edad Media.' },
    { p: 'Cada comunidad autónoma tiene un Estatuto de Autonomía.', vf: true, e: 'Establece su autonomía.' }
  ]
});

AULA.tema('medio', {
  id: 'medio-u7-europa', num: 13, trimestre: 1, origen: 'libro', paginas: 'págs. 51 y 57',
  titulo: 'Europa y la Unión Europea',
  resumen: 'La población de Europa · qué es la UE y sus fines · el euro · los 27 países · las instituciones europeas',
  aprende: [
    { t: 'La población de Europa', h: '<p>Según los datos de <b>2021</b>, Europa tiene <b>750,3 millones de habitantes</b>.</p><p>Sus principales características son:</p><ul><li><b>Elevada inmigración</b> (llega mucha gente de fuera).</li><li><b>Envejecimiento</b> de la población (cada vez hay más personas mayores).</li><li><b>Desigual distribución</b> de la población: las <b>zonas urbanas</b> (ciudades) son las más pobladas.</li></ul>' +
      '<div class="ojo">¡Igual que en España! También está repartida de forma desigual.</div>' },
    { t: '¿Qué es la Unión Europea?', h: '<p>La Unión Europea es el resultado de un <b>modelo de convivencia entre países</b> tras décadas de evolución económica, política, social y cultural. Hoy la forman <b>27 países</b>, y España es uno de ellos.</p>' +
      '<ul><li>Tiene una <b>moneda común: el euro</b> 💶 (no todos los países lo usan; en el mapa del libro los que sí, llevan una moneda amarilla).</li><li>Sus habitantes gozan de la <b>libre circulación de personas</b>: pueden <b>viajar, vivir o trabajar</b> en otro país de la UE.</li><li>Tienen la <b>tarjeta sanitaria europea</b> para cubrir los gastos médicos si se ponen malos en otro país.</li></ul>' },
    { t: 'Los fines de la Unión Europea', h: '<ul><li>Establecer <b>normas y leyes comunes</b>.</li><li>Lograr y mantener una <b>posición importante en el mundo</b>, favoreciendo su <b>desarrollo económico y social</b>.</li></ul>' },
    { t: 'Los 27 países de la UE', h: '<p>Alemania, Austria, Bélgica, Bulgaria, Chipre, Croacia, Dinamarca, Eslovaquia, Eslovenia, <b>España</b>, Estonia, Finlandia, Francia, Grecia, Hungría, Irlanda, Italia, Letonia, Lituania, Luxemburgo, Malta, Países Bajos, Polonia, Portugal, República Checa, Rumanía y Suecia.</p>' +
      '<div class="ojo">¡Ojo! <b>Reino Unido, Suiza y Noruega NO</b> son de la Unión Europea, aunque estén en Europa.</div>' +
      '<p>🗺️ Apréndete dónde está cada uno en el <a href="' + MAPAS_URL + '?mapa=ue" target="_blank"><b>Juego de mapas</b></a>.</p>' },
    { t: 'Las instituciones europeas', h: '<table><tr><th>Institución</th><th>Función</th><th>Composición</th></tr>' +
      '<tr><td>🏛️ <b>Parlamento Europeo</b></td><td><b>Poder legislativo</b></td><td><b>750 eurodiputados</b> y eurodiputadas</td></tr>' +
      '<tr><td>🤝 <b>Consejo de la Unión Europea</b></td><td><b>Representar</b> a los países y <b>coordinar</b> las políticas</td><td><b>Ministros y ministras</b> de cada país de la UE</td></tr>' +
      '<tr><td>📋 <b>Comisión Europea</b></td><td><b>Poder ejecutivo</b></td><td><b>Comisarios y comisarias</b> de los países miembros</td></tr>' +
      '<tr><td>⚖️ <b>Tribunal de Justicia</b></td><td><b>Garantizar la aplicación de las leyes</b></td><td><b>Un juez o una jueza</b> por cada país de la UE</td></tr></table>' +
      '<div class="ojo">Compáralo con España: Parlamento Europeo ≈ Congreso (leyes) · Comisión Europea ≈ Gobierno (ejecutivo) · Tribunal de Justicia ≈ jueces.</div>' }
  ],
  chuleta: [
    'Europa (2021): <b>750,3 millones</b> de habitantes.',
    'Características: <b>elevada inmigración</b>, <b>envejecimiento</b> y <b>desigual distribución</b> (las zonas urbanas, las más pobladas).',
    'La UE: <b>27 países</b>, moneda común (<b>euro</b>), <b>libre circulación</b> de personas, <b>tarjeta sanitaria europea</b>.',
    'Fines: <b>normas y leyes comunes</b> y una <b>posición importante en el mundo</b> (desarrollo económico y social).',
    '<b>Parlamento Europeo</b>: legislativo, 750 eurodiputados.',
    '<b>Consejo de la UE</b>: representa a los países y coordina políticas, ministros de cada país.',
    '<b>Comisión Europea</b>: ejecutivo, comisarios de los países miembros.',
    '<b>Tribunal de Justicia</b>: garantiza que se apliquen las leyes, un juez o jueza por país.'
  ],
  fichas: [
    ['Habitantes de Europa (2021)', '750,3 millones'],
    ['Características de la población europea', 'Elevada inmigración, envejecimiento y desigual distribución'],
    ['Zonas más pobladas de Europa', 'Las zonas urbanas'],
    ['¿Cuántos países forman la UE?', '27'],
    ['Moneda común de la UE', 'El euro'],
    ['<b>Libre circulación</b> de personas', 'Poder viajar, vivir o trabajar en otro país de la UE'],
    ['<b>Tarjeta sanitaria europea</b>', 'Sirve para cubrir los gastos médicos en otro país de la UE'],
    ['Fines de la UE', 'Establecer normas y leyes comunes y mantener una posición importante en el mundo'],
    ['<b>Parlamento Europeo</b>', 'Poder legislativo · 750 eurodiputados y eurodiputadas'],
    ['<b>Consejo de la Unión Europea</b>', 'Representa a los países y coordina las políticas · ministros de cada país'],
    ['<b>Comisión Europea</b>', 'Poder ejecutivo · comisarios y comisarias de los países miembros'],
    ['<b>Tribunal de Justicia</b>', 'Garantiza la aplicación de las leyes · un juez o jueza por país']
  ],
  preguntas: [
    { p: '¿Cuántos habitantes tenía Europa en 2021?', o: ['750,3 millones', '47 millones', '27 millones'], c: 0, e: '750,3 millones. (47 millones es España).' },
    { p: '¿Cuál NO es una característica de la población europea?', o: ['Elevada inmigración', 'Envejecimiento', 'Mucha natalidad y poca gente mayor', 'Desigual distribución'], c: 2, e: 'Al revés: Europa está envejecida (cada vez más mayores).' },
    { p: 'En Europa, las zonas más pobladas son las zonas urbanas.', vf: true, e: 'Las ciudades.' },
    { p: '¿Cuántos países forman la Unión Europea?', r: ['27', 'veintisiete'], e: '27 países.' },
    { p: '¿Cuál es la moneda común de la Unión Europea?', r: ['euro', 'el euro'], e: 'El euro.' },
    { p: 'La libre circulación de personas permite…', o: ['viajar, vivir o trabajar en otro país de la UE', 'no pagar impuestos', 'votar en todos los países'], c: 0, e: 'Viajar, vivir o trabajar.' },
    { p: 'La tarjeta sanitaria europea sirve para cubrir los gastos médicos.', vf: true, e: 'Si te pones malo en otro país de la UE.' },
    { p: 'Uno de los fines de la UE es…', o: ['establecer normas y leyes comunes', 'tener un solo idioma', 'tener un solo rey'], c: 0, e: 'Y mantener una posición importante en el mundo.' },
    { p: 'El poder legislativo de la UE lo tiene el…', o: ['Parlamento Europeo', 'Tribunal de Justicia', 'Consejo de la UE'], c: 0, e: 'Parlamento Europeo, con 750 eurodiputados.' },
    { p: '¿Cuántos eurodiputados y eurodiputadas tiene el Parlamento Europeo?', r: ['750'], e: '750.' },
    { p: 'El poder ejecutivo de la UE lo tiene la…', o: ['Comisión Europea', 'Constitución', 'Diputación'], c: 0, e: 'La Comisión Europea, con comisarios de los países miembros.' },
    { p: '¿Qué institución representa a los países y coordina las políticas?', o: ['El Consejo de la Unión Europea', 'El Tribunal de Justicia', 'El Parlamento Europeo'], c: 0, e: 'Lo forman los ministros y ministras de cada país.' },
    { p: 'El Tribunal de Justicia tiene un juez o una jueza por cada país de la UE.', vf: true, e: 'Y garantiza la aplicación de las leyes.' },
    { p: '¿Cuál de estos países NO es de la Unión Europea?', o: ['Portugal', 'Reino Unido', 'Irlanda', 'Grecia'], c: 1, e: 'Reino Unido no es de la UE.' },
    { p: '¿Cuál de estos países SÍ es de la Unión Europea?', o: ['Suiza', 'Noruega', 'Polonia'], c: 2, e: 'Polonia. Suiza y Noruega no lo son.' },
    { p: 'Malta y Chipre son islas que forman parte de la Unión Europea.', vf: true, e: 'Malta está al sur de Italia y Chipre al este, cerca de Asia.' }
  ]
});
