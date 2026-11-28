## Especificación breve de la webstory
Esta webstory busca desenmascarar la idea perfecta de una paridad de 50/50 de cupos para atletas alcanzada en París 2024 al evidenciar que el cierre de la brecha no fue lineal ni continuo desde 1900, sino que fue resultado de un punto de inflexión en los años 80, sumado al desaceleramiento en el crecimiento de las pruebas masculinas. En cuanto a su comportamiento, la página articula textos periodísticos breves con visualizaciones interactivas que permiten filtrar deportes, girar tarjetas informativas, consultar ediciones específicas entre 1900 y 2024 y desplegar perfiles biográficos sin saturar la lectura. 
## Relación entre la hipótesis, los datos, las visualizaciones, los textos, el wireframe y la implementación web
#### Hipótesis y datos
La pregunta sobre si el cierre de la brecha fue tardío y no lineal orientó la recolección de 824 registros históricos en Olympedia (1900–2024), desagregando pruebas masculinas, femeninas y mixtas. 
#### Datos y visualizaciones
Las bases en CSV alimentaron tanto las visualizaciones de evolución histórica y espera por disciplina. 
#### Wireframe, textos e implementación web
El boceto inicial de estructura narrativa en tarjetas editoriales se tradujo a código web (HTML, CSS y JavaScript/React) alojado en la carpeta docs/ para su publicación en GitHub Pages, integrando cada crónica junto a su visualización correspondiente. 
## Utilización de IA
### Prompts utilizados en un inicio: 
1. Implementa mi historia sobre la paridad de género en las olimpiadas con el boceto adjunto. Sigue su orden. Usa el título "¿Qué cambio en los 80´?", el SUBTÍTULO: "1981 – El salto hacia la paridad olímpica", y la bajada "Durante décadas, el Comité Olímpico Internacional (COI) fue exclusivamente conformado por hombres. Pero, en 1981 cambió el rumbo de la historia.". En la sección de el Hito en la parte inferior izquierda, que el TÍTULO sea "El hito de 1981" con el texto "Por primera vez, luego de 87 años de historia de los Juegos Olímpicos, bajo la presidencia de Juan Antonio Samaranch, dos mujeres fueron integradas como miembros oficiales del COI, lo que marcó el inicio de una transformación en la toma de decisiones y el espacio de las mujeres dentro del movimiento olímpico". Que esta misma sección tenga 2 botones: "Las Pioneras" que al apretarlo salen dos textos:
FLOR ISAVA – FONSECA (FOTO): Deportista (practicó equitación, natación, tenis y golf, y aspiró a clasificar a los Juegos de 1956 antes de sufrir una fractura de fémur), periodista/columnista y dirigente deportiva vinculada a la organización deportiva en su país. Permaneció en el COI hasta 2001 y en 1990 se convirtió en la primera mujer electa a la Junta Ejecutiva (Executive Board) del organismo.
PIRJO HÄGGMAN (FOTO): Exatleta olímpica finlandesa y dirigente vinculada a la administración deportiva. Integró el COI desde 1981 hasta su renuncia en 1999.
Y otro botón de "Su impacto", que al apretarlo salgan estos puntos:
Rompieron la exclusión: Al entrar en 1981, dejaron de ser observadoras externas para participar desde adentro en la toma de decisiones del COI, modificando el clima institucional.
Ganaron peso: Isava-Fonseca avanzó hasta la Junta Ejecutiva en 1990, consolidando representación femenina en espacios de dirección y abriendo camino para que otras mujeres ingresaran en los años siguientes (como Nora de Liechtenstein, Anita DeFrantz y la Princesa Ana).
Impulsaron agenda y perspectiva: Desde sus roles dirigenciales, sostuvieron la defensa de mayor participación y visibilidad femenina en el deporte, en un proceso gradual que tomó años y requirió alianzas dentro del movimiento olímpico. En la sección del gráfico, utilizaremos un gráfico que cree con Altair Vega. Su HTML lo adjunté. Me gustaría poder destacar el año 1981 en el gráfico, y que al ponerse encima con el mouse salga "Primeras miembras del COI". Conserva los valores, las etiquetas y las unidades. Pregúntame si falta un dato. Aplica mi guía de marca adjunta como pdf con sus colores, tipografías y estilo de los gráficos. Entrega un index.html que abra por sí solo, con CSS y JavaScript integrados, sin React, servidor ni claves de API. Con el JavaScript, crea movimiento de las mujeres en el dibujo, para que corran por la pista.

2. Crea una webstory interactiva de periodismo de datos titulada "SALIDA TARDÍA — Los años de espera detrás de la paridad en París 2024", construida únicamente con HTML, CSS y JavaScript puro, separados y simples (sin React, sin TypeScript, sin Tailwind, sin servidor backend, sin claves de API y sin código minificado).

1. ESTRUCTURA DE ARCHIVOS
- index.html (estructura semántica completa)
- css/styles.css (hoja de estilos pura, responsive)
- js/data.js (arreglo de datos de los 15 deportes e ilustraciones SVG personalizadas por deporte)
- js/app.js (lógica de tarjetas 3D, filtros, ordenamientos, simulación animada de carrera e inspector)
- assets/hero.jpg (imagen editorial panorámica 16:9 de corredoras olímpicas saliendo desde tacos escalonados sobre carriles de colores hacia una meta compartida)

2. IDENTIDAD VISUAL Y PALETA OLÍMPICA
- Fondo general de página: verde olímpico (#00A651) con líneas sutiles horizontales simulando carriles de pista atlética.
- Cajas de título principales y tablero de carrera: azul marino oscuro (#14213D) con tipografía titular en verde olímpico (#00A651).
- Tarjetas editoriales: papel crema/hueso (#F4EFE6) con bordes nítidos negros (#000000) o azul marino (#14213D).
- Acentos olímpicos: azul (#0081C8) para debut masculino y espera breve; rojo (#EE334E) para debut femenino y espera media; amarillo (#FCB131) para botones de acción principales y reloj; negro (#000000) para espera larga y bordes; morado (#9333EA) para las banderas ondeantes al llegar a la meta.
- Tipografías (Google Fonts): Anton (titulares y cifras en mayúsculas), DM Sans (cuerpo de texto), Space Mono (etiquetas técnicas y años tabulares).

3. SECCIONES DEL REPORTAJE (SOLO 4 BLOQUES, SIN ELEMENTOS EXTRA)
No incluyas barra superior fija, menú de navegación, pie de página, franja de KPIs, barra de logos/hitos, botones en la apertura ni gráfico de barras apiladas. Incluye únicamente:

A) Apertura (#apertura)
- Caja de título: "Los años de espera detrás del equilibrio 50/50 de París 2024".
- Imagen hero (assets/hero.jpg) inmediatamente debajo del título.
- Texto introductorio en dos columnas explicando que París 2024 alcanzó la paridad numérica el 26 de julio de 2024, y definiendo el indicador único "años de espera" (diferencia entre el primer año olímpico masculino y el femenino en 15 deportes según Olympedia 1900–2024).

B) Fichas de los 15 deportes (#flashcards)
- Título: "¿Cuánto esperó cada deporte y cuándo se abrió?".
- Párrafo introductorio breve.
- Controles: filtros por tramo ("Todos (15)", "Espera breve (4–28 años)", "Espera media (40–72 años)", "Espera larga (84–108 años)"), botón "Voltear todas ↻" y 3 modos de orden ("Más años de espera (108 → 4)", "Menos años de espera (4 → 108)", "Ingreso femenino en el tiempo (1904 → 2012)").
- Cuadrícula de 15 tarjetas con giro 3D al hacer clic (anverso con categoría, ilustración SVG geométrica del deporte, nombre y tag de tramo sin etiquetas repetitivas de fuente ni badges numéricos de ranking; reverso con año debut H, año debut M, total de años de espera, barra de progreso y dato histórico).

C) La carrera que empezó tarde (#carrera)
- Tarjeta narrativa con título "La carrera que empezó tarde", 3 párrafos editoriales y un bloque lateral (aside) que contenga únicamente la cita destacada (sin título de instrucciones ni texto explicativo adicional).
- Tablero interactivo de 15 carriles sobre fondo azul marino (#14213D):
  - Botones "Iniciar / Pausar", "Completar carrera" y "Reiniciar".
  - Marcador reloj "Contador de espera: 1904 → 2012 (108 años)".
  - Filtros de carriles por categoría y leyenda (Partida H azul, Meta M rojo, Completado verde).
  - 15 carriles animados con requestAnimationFrame donde cada corredora es un SVG femenino (silueta con coleta/moño) centrado verticalmente dentro de carriles suficientemente altos (44px) para que nunca se recorten las cabezas; al cruzar la meta muestra una bandera morada (#9333EA) ondeando.
  - Al hacer clic en cualquier carril se actualiza el panel inspector lateral con categoría, nombre, años H/M/espera, dato histórico y brecha reglamentaria actual.

D) Cierre (#cierre)
- Tarjeta compacta "Lo que deja la carrera" con 2 columnas breves explicando el crecimiento del programa femenino (de 2 pruebas en 1900 a 152 en 2024) junto con la contención masculina (de 168 en Sídney 2000 a 157 en París 2024) y las brechas pendientes en combate y resistencia.

4. DATOS VERIFICADOS DE LOS 15 DEPORTES (OLUMPEDIA 1900–2024)
5. Boxeo (Combate): H 1904, M 2012, 108 años
6. Lucha (Combate): H 1904, M 2004, 100 años
7. Fútbol (Equipo y resistencia): H 1900, M 1996, 96 años
8. Halterofilia (Fuerza y resistencia): H 1904, M 2000, 96 años
9. Pentatlón Moderno (Resistencia): H 1912, M 2000, 88 años
10. Ciclismo (Resistencia): H 1900, M 1984, 84 años
11. Hockey sobre césped (Equipo): H 1908, M 1980, 72 años
12. Baloncesto (Equipo): H 1936, M 1976, 40 años
13. Balonmano (Equipo): H 1936, M 1976, 40 años
14. Atletismo (Históricas): H 1900, M 1928, 28 años
15. Gimnasia (Históricas): H 1900, M 1928, 28 años
16. Judo (Combate): H 1964, M 1992, 28 años
17. Esgrima (Combate): H 1900, M 1924, 24 años
18. Deportes Acuáticos (Históricas): H 1900, M 1912, 12 años
19. Tiro (Históricas): H 1900, M 1904, 4 años
    
3. Necesito desarrollar el Acto III (sección final y cierre narrativo) de una webstory periodística llamada "EN PRUEBA", sobre los 124 años de desigualdad de género en los Juegos Olímpicos (1900–2024) usando datos de Olympedia.
CONTEXTO NARRATIVO Y CONEXIÓN CON EL REPORTAJE GRUPAL:
Esta sección cierra el reportaje después de analizar la brecha histórica y los años de espera por disciplina (como el boxeo o la lucha).
Tesis de esta sección: "El límite del crecimiento: Cómo Sídney 2000 frenó el programa masculino para lograr la paridad".
Hallazgo central (respondiendo a feedback editorial): La paridad en París 2024 no se logró expandiendo el programa olímpico indefinidamente, sino imponiendo un techo por el "gigantismo olímpico". Desde Sídney 2000, las pruebas masculinas se estancaron/redujeron para redistribuir cupos hacia pruebas femeninas y mixtas. Además, la subida final entre 2012 y 2024 responde a políticas explícitas del COI (Agenda Olímpica 2020) que forzaron cuotas de participación femenina bajo un límite máximo de ~10.500 atletas.
REQUISITOS DE IDENTIDAD VISUAL (PALETA DE LOS JUEGOS OLÍMPICOS):
Estética editorial deportiva limpia, de alto contraste y rigor de datos (inspirada en marcadores olímpicos y cuadrículas técnicas).
Fondo principal: Blanco editorial (#FFFFFF) y Gris muy claro (#F5F6F8) para tarjetas de datos, con texto en Negro Olímpico (#111111).
Colores semánticos estrictos basados en los 5 anillos olímpicos:
Azul Olímpico (#0081C8): Pruebas / Atletas Masculinos.
Rojo Olímpico (#EE334E): Pruebas / Atletas Femeninos.
Verde Olímpico (#00A651): Pruebas Mixtas.
Amarillo Olímpico (#FCB131): Pruebas Abiertas y elementos de acento/destacados.
Negro (#000000): Líneas de techo, bordes técnicos (2px) y cifras clave.
Tipografía (importar de Google Fonts): 'Anton' para titulares de impacto y grandes cifras estadísticas; 'DM Sans' para el cuerpo de la crónica periodística (interlineado 1.6); 'Space Mono' para etiquetas de datos, años, ejes de gráficos y notas metodológicas.
Usa una barra superior o divisor sutil con los 5 colores olímpicos como hilo conductor visual.
ESTRUCTURA Y FUNCIONALIDADES REQUERIDAS EN LA PÁGINA:
Transición y Encabezado de Sección (Acto III):
Etiqueta en Space Mono: ACTO III · EL TECHO DEL PROGRAMA (2000–2024)
Titular en Anton: "EL LÍMITE DEL CRECIMIENTO: CÓMO SÍDNEY 2000 FRENÓ EL PROGRAMA MASCULINO PARA LOGRAR LA PARIDAD"
Bajada periodística contundente conectando la espera histórica de las mujeres con el problema logístico del gigantismo olímpico.
Módulo de Cifras Clave (KPI Cards con borde técnico negro):
3 tarjetas comparativas que "estrujan" el dato:
1900–1996: Crecimiento expansivo dominado por pruebas masculinas (de 75 a 163 pruebas masculinas).
SÍDNEY 2000: Punto de inflexión. El programa alcanza ~300 pruebas y el COI frena la expansión masculina (se estanca entre 166 y 178).
PARÍS 2024: 329 pruebas totales (157 masculinas, 152 femeninas, 20 mixtas) y 50% de participación femenina de atletas bajo un techo estricto de cupos.
Visualización Interactiva Principal (Chart.js o D3/SVG responsivo, SIN librerías rotas):
Título del gráfico: "El techo del programa olímpico: Contención y redistribución (1900–2024)"
Interactivo clave (Toggle / Pestañas): Permite al usuario alternar entre dos vistas de los datos históricos (1900, 1904, 1908, 1912, 1920, 1924, 1928, 1932, 1936, 1948, 1952, 1956, 1960, 1964, 1968, 1972, 1976, 1980, 1984, 1988, 1992, 1996, 2000, 2004, 2008, 2012, 2016, 2020, 2024):
Vista A: Número Absoluto de Pruebas (Área Apilada): Muestra Masculinas (#0081C8), Femeninas (#EE334E), Mixtas (#00A651) y Abiertas (#FCB131) replicando exactamente esta evolución:
1900: Masc 75, Fem 2, Mix 0, Abiertas 18
1920: Masc 136, Fem 6, Mix 2, Abiertas 12
1952: Masc 117, Fem 25, Mix 0, Abiertas 7
1972: Masc 130, Fem 41, Mix 1, Abiertas 19
1984: Masc 144, Fem 62, Mix 0, Abiertas 15
1996: Masc 163, Fem 97, Mix 0, Abiertas 11
2000: Masc 169, Fem 120, Mix 0, Abiertas 11
2008: Masc 166, Fem 127, Mix 0, Abiertas 9
2012: Masc 162, Fem 132, Mix 8, Abiertas 0
2016: Masc 161, Fem 136, Mix 9, Abiertas 0
2020: Masc 165, Fem 156, Mix 18, Abiertas 0
2024: Masc 157, Fem 152, Mix 20, Abiertas 0
(Interpola coherente y fielmente los años intermedios).
Vista B: Participación de Atletas (% Hombres vs % Mujeres): Gráfico de líneas comparativas mostrando cómo el % de mujeres pasa de 2.2% (1900) -> 10.5% (1952) -> 23.0% (1984) -> 34.0% (1996) -> 38.2% (2000) -> 44.2% (2012) -> 48.8% (2020) -> 50.0% (2024), demostrando el efecto de la orden del COI y el empujón final.
Botones de Hitos Narrativos debajo del gráfico (al hacer clic resaltan el año en el gráfico y despliegan una ficha analítica):
1900–1988: Expansión sin techo
2000: Freno al gigantismo (Sídney)
2012–2024: Cuota normativa y subida final (Agenda 2020)
Tooltips detallados al pasar el cursor con cifras exactas y porcentajes por edición.
Crónica Periodística Integrada (Scrollytelling ligero / Lectura editorial):
Integra mi texto periodístico enriquecido con los nuevos hallazgos sobre el porcentaje de atletas y la subida final:
Párrafo 1: La expansión histórica masculina durante el siglo XX y el punto de quiebre en Sídney 2000.
Párrafo 2: El concepto de "gigantismo olímpico" (costos, infraestructura, límite de ~10.500 atletas) y la decisión del COI de poner un techo al programa.
Párrafo 3: Qué pasó en la subida final (2012–2024): cómo la Agenda Olímpica 2020 aceleró las pruebas femeninas y mixtas (pasando de 0 a 20 pruebas mixtas entre 2008 y 2024) a costa de recortar pruebas masculinas (que bajaron de 169 en Sídney 2000 a 157 en París 2024).
Párrafo 4 (Cierre del reportaje completo): Reflexión final para cerrar la webstory "EN PRUEBA": París 2024 alcanzó el 50% de atletas mediante redistribución forzada, pero las huellas de 124 años de exclusión persisten en la estructura de las disciplinas.
Pie de página / Ficha Metodológica y Navegación:
Nota técnica en Space Mono citando la base de datos de Olympedia (1900–2024), criterios de conteo por prueba y enlace de regreso al índice/repositorio del proyecto grupal.
REQUISITOS TÉCNICOS ESTRICTOS (PARA GITHUB PAGES):
Entrégame el código completamente separado en tres bloques claramente identificados para guardar en una carpeta /docs:
index.html (estructura semántica limpia, accesible, con enlaces a style.css, script.js y CDN de Chart.js).
style.css (variables CSS con los colores olímpicos, diseño responsive mobile-first, sin frameworks pesados externos).
script.js (lógica limpia en JavaScript vanilla para el cambio entre vista de Pruebas y % de Atletas, interactividad de hitos y tooltips).
Asegúrate de que no haya errores de consola y que el gráfico se adapte perfectamente a pantallas móviles y de escritorio.

4. Me puedes unir estos tres index, tomando en consideración que el orden de ellos es: más arriba index (4), luego el de salida tardía, y por último el index margarita. 

## Principales cambios realizados por el equipo sobre el código generado
En las solicitudes originales, cada integrante tenía una propuesta por separado, y en la versión definitiva se eliminó esa fragmentación para adoptar una única voz periodística articulada en torno a la metáfora atlética de la salida escalonada. A nivel visual y estructural, también se unificaron los criterios dispersos, como el fondo verde olímpico sin menú de navegación del segundo prompt frente al esquema blanco editorial con actos del tercero, consolidando una identidad común con tipografías Anton, DM Sans y Space Mono, paleta olímpica y una barra superior fija dividida en cuatro estaciones narrativas: Apertura, Datos duros, Punto de giro y Desenlace.

En cuanto al orden y la profundidad del relato, se introdujeron diversos ajustes. En lugar de abrir directamente con los 15 deportes o anteponer el bloque de los años 80, la entrega final comienza con una sección de contraste ("50/50 en París 2024") que cuestiona el titular oficial al enfrentar los 5.250 cupos asignados por sexo con la proporción real en cancha (51% hombres frente a 49% mujeres) y las 329 pruebas oficiales. Recién después de exponer los tiempos de espera por disciplina se da paso al Punto de giro de los años 80, conservando las biografías de Flor Isava-Fonseca y Pirjo Häggman junto a los botones desplegables de «Las Pioneras» y «Su impacto», pero ampliando el arco histórico hasta la elección de Kirsty Coventry como primera presidenta del COI en 2025. Del mismo modo, el análisis sobre el límite al "gigantismo olímpico" fijado en Sídney 2000 (aprox. 10.500 atletas) mantuvo el gráfico interactivo con pestañas (Pruebas por categoría y % Participación atletas) y filtros por hitos, y se complementó con una galería ilustrada que detalla las 8 pruebas masculinas recortadas entre Tokio 2020 y París 2024 (como los 50 km marcha, categorías de boxeo y halterofilia, clases de vela o el karate) y un bloque dedicado a la aceleración paralela del calendario femenino.

Finalmente, las 15 tarjetas giratorias 3D pedidas en un inicio se reorganizaron en tres tramos de espera (breve, media y larga) y se integraron directamente dentro de la simulación animada de carriles («La carrera por el ingreso femenino»), permitiendo filtrar por categoría y revisar el historial al seleccionar cada pista. A su vez, el cierre dejó de ser un texto breve para convertirse en un balance comparativo entre la cancha y los escritorios, respaldado por tres tarjetas de síntesis y datos concretos sobre las brechas reglamentarias que aún persisten, como las 157 pruebas masculinas frente a 152 femeninas o las diferencias vigentes en boxeo, fútbol y lucha grecorromana.

## Problemas encontrados y soluciones aplicadas
Durante el desarrollo de la webstory, uno de los principales obstáculos fue el funcionamiento inconsistente de los elementos interactivos y el exceso de ruido visual y estructural generado por las primeras iteraciones con inteligencia artificial. Al trasladar nuestros bocetos (wireframes) iniciales a Google AI Studio (especialmente en el gráfico sobre los años de espera por disciplina), el código resultante solía incluir etiquetas redundantes, insignias numéricas y textos accesorios que no aportaban valor periodístico y ensuciaban la lectura de los datos, además de presentar imprecisiones en las cifras. A esto se sumó que varios botones e interacciones (como los filtros, el despliegue de información o los controles de la simulación) no respondían como esperábamos o ejecutaban acciones distintas a las especificadas. Para resolverlo, realizamos un proceso de ajuste de prompts, eliminando todo elemento decorativo innecesario, verificando los datos en Olympedia y probando cada botón por separado hasta asegurar que la interactividad estuviera al servicio de la claridad narrativa.

Otro desafío importante surgió al momento de unificar las tres secciones desarrolladas por separado en un único archivo continuo. Dado que cada bloque tenía su propia estructura HTML, estilos CSS y lógica en JavaScript, al integrarlos se produjeron conflictos de código que alteraban el diseño, desconfiguraban componentes o hacían desaparecer elementos que ya funcionaban de manera individual. Solucionamos este problema estandarizando la arquitectura del sitio bajo una misma hoja de estilos y un hilo narrativo común: reordenamos las secciones según una progresión lógica de causa y efecto, limpiamos los scripts duplicados, y ajustamos la jerarquía visual para que la transición entre los gráficos, las tarjetas y la crónica se percibiera como una sola pieza editorial cohesionada.

## Pruebas realizadas para verificar el contenido, el diseño, la interacción y la lectura en distintos tamaños de pantalla

La página en su versión final fue revisada, gracias a las mismas herramientas de las que dispone AI Studio, en los formatos de pantalla de computador y celular para verificar la apta visualización de las secciones, los gráficos y el contenido general. A grandes rasgos, consideramos que el despliegue de la página web en ambas versiones era óptima para su comprensión. Si bien en la versión móvil se condensaban los gráficos, aún eran perfectamente inteligibles. 
