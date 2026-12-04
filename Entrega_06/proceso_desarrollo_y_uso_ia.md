## 1. Síntesis del proceso completo de desarrollo

El desarrollo de **Salida Tardía** partió de una pregunta periodística concreta: qué hay realmente detrás del anuncio histórico del 50/50 de París 2024. Mientras las cifras oficiales celebraban los 5.250 cupos para hombres y 5.250 para mujeres en la inauguración, el cruce de registros históricos entre 1900 y 2024 mostraba otra historia: cinco pruebas femeninas menos en el calendario (152 frente a 157 masculinas), décadas de espera para entrar a las disciplinas tradicionales y un equilibrio reciente logrado en parte gracias a recortes en eventos masculinos tras fijar un techo de atletas en Sídney 2000.

A partir de esa hipótesis editorial se estructuró el trabajo en cuatro etapas conectadas:

* **Investigación y limpieza de datos:** Se reconstruyó la serie de pruebas olímpicas por categoría (masculinas, femeninas, mixtas y abiertas) desde París 1900 hasta París 2024, y se aislaron 15 deportes presentes de forma continua donde los hombres debutaron antes que las mujeres para medir sin distorsiones cuántos años tardó la apertura (con una mediana de 40 años y un máximo de 108 en el boxeo).
* **Escritura y guion narrativo:** El texto se organizó como una crónica de periodismo de datos dividida en bloques progresivos —*Apertura*, *La brecha*, *El giro de 1981*, *El límite del crecimiento*, *Paridad pendiente* y *Desenlace*—, intercalando pausas editoriales breves para conectar una escena con la siguiente y evitando que el lector se perdiera entre cifras sueltas.
* **Diseño visual e identidad olímpica:** Se optó por una estética editorial de alto contraste inspirada en los cinco colores olímpicos (azul, rojo, amarillo, verde y negro) sobre fondos crema y blanco cálido, tipografía condensada para titulares (`Anton`), lectura limpia (`DM Sans`) y datos tabulares (`Space Mono`), con transiciones degradadas entre pistas de colores en lugar de cortes bruscos.
* **Implementación web:** La *webstory* se construyó en React con TypeScript, Vite y Tailwind CSS, programando gráficos SVG a medida (explorador de intervalos de 15 deportes, serie histórica 1900–2024, gráfico *scrollytelling* de áreas apiladas y comparador de asimetrías vigentes) sin depender de librerías pesadas de gráficos, lo que permitió controlar cada etiqueta, interacción y adaptación a pantalla móvil.

---

## 2. Especificación breve: qué debía comunicar la webstory y cómo debía comportarse

### Qué debía comunicar

La pieza buscaba desmontar la idea de que la paridad olímpica de París 2024 fue un proceso lineal o completo. Tenía que demostrar con datos y contexto histórico tres ideas clave:

1. **La igualdad de cupos en la foto inaugural no equivale a igualdad total en las canchas** (persisten brechas de pruebas, categorías, modalidades y distancias).
2. **El desbloqueo real del calendario recién se aceleró después de 1981**, cuando las primeras mujeres —Pirjo Häggman y Flor Isava-Fonseca— ingresaron como miembros al Comité Olímpico Internacional (COI).
3. **Al llegar al límite logístico de ~10.500 atletas en Sídney 2000**, igualar el programa obligó a frenar y recortar pruebas masculinas históricas, mientras hoy siguen pendientes tanto cuatro asimetrías reglamentarias concretas (lucha, ciclismo en ruta, fútbol y boxeo) como exclusiones en sentido inverso (la ausencia de hombres en gimnasia rítmica y de pruebas propias en natación artística).

### Cómo debía comportarse

* **Portada inmersiva:** Abrir con una portada de archivo fotográfico histórico (collage de 12 hitos entre 1900 y 2024, identificados por año, sede y deporte) que diera paso a la lectura mediante una transición animada al presionar los aros olímpicos.
* **Navegación guiada:** Ofrecer lectura continua por *scroll* con barra de progreso y navegación fija por capítulos en la parte superior.
* **Integración narrativa y gráfica:** Combinar bloques de crónica con gráficos interactivos claros —filtros por oleadas históricas, activación de series, *tooltips*, paneles desplegables técnicos y tarjetas emergentes de contexto biográfico— sin sobrecargar ni distraer del relato periodístico.
* **Responsividad y accesibilidad:** Funcionar con fluidez y legibilidad tanto en computador como en teléfono móvil, respetando además preferencias de movimiento reducido.

---

## 3. Registro de los principales encargos realizados a herramientas de IA / vibecoding

Durante la implementación se trabajó de manera iterativa mediante encargos puntuales sobre el código y la interfaz. Los principales requerimientos fueron:

* **Construcción del collage inicial:** Integrar las 12 fotografías históricas seleccionadas por el equipo dentro de la portada previa a la *webstory*, añadiendo año, lugar y disciplina en cada imagen y la animación de entrada con la corredora cruzando la pantalla.
* **Unificación visual de las crónicas:** Agrupar secciones que habían quedado visualmente fragmentadas (como la crónica de 1981 en el COI junto a su gráfico histórico, y el bloque de Sídney 2000 junto al *scrollytelling* y la aceleración femenina) dentro de grandes tarjetas editoriales continuas divididas internamente por subtítulos.
* **Puentes narrativos entre bloques:** Incorporar 7 pausas editoriales centradas con líneas delgadas superior e inferior y frases clave destacadas en los colores olímpicos correspondientes para dar ritmo al descenso por la página.
* **Exploración y descarte de interactividad experimental:** Se solicitó una propuesta de mejoras interactivas para romper la monotonía (micro-retos de intuición con deslizadores, pestañas biográficas, saltos rápidos en el gráfico, datos flotantes en el collage y un botón para volver a la versión anterior) con el fin de evaluarla en vivo.
* **Creación de la nueva sección amarilla de paridad pendiente:** Tras descartar las mecánicas experimentales anteriores, se encargó una sección específica después de *El último bastión del combate*, sobre fondo amarillo con el mismo formato y degradados de pista, enfocada en qué falta para lograr paridad en todo sentido —incluyendo hombres en gimnasia rítmica— y un gráfico de las cuatro asimetrías vigentes con sus proyecciones hacia Los Ángeles 2028.

---

## 4. Cambios realizados por el equipo sobre el código generado o sugerido

El equipo ejerció dirección editorial y visual constante sobre cada entrega técnica, corrigiendo o ajustando directamente lo que no respondía al tono del reportaje:

* **Reemplazo de activos y pies de foto.** 
* **Limpieza de ruido visual y metaetiquetas:** Se eliminaron etiquetas y cintillos considerados innecesarios o distractores, como «Reportaje de investigación · 1900–2024» al inicio, las fechas superpuestas sobre los retratos de Juan Antonio Samaranch y Kirsty Coventry, los títulos técnicos sobre los gráficos («VISUALIZACIÓN · INTERVALOS ORDENADOS», «SERIE HISTÓRICA · 1900–2024», «Gráfico · Las 4 asimetrías vigentes»), la instrucción «Explora debajo la distancia...» y el pie final redundante.
* **Rechazo total de la capa lúdica:** Después de revisar la versión con micro-retos numéricos, pestañas y modo dual, el equipo decidió borrar todas esas adiciones porque rompían el registro periodístico del reportaje y recargaban la lectura.
* **Reordenamiento y jerarquía de información:** En la sección amarilla se pidió eliminar subtítulos redundantes («Lo que aún sigue desigual...») y quitar el bloque inferior repetido de *Proyecciones: rumbo a Los Ángeles 2028*, trasladando y agrandando esa proyección directamente en el panel lateral derecho de cada una de las cuatro asimetrías para evitar duplicación y mejorar la lectura comparada.
* **Ajustes tipográficos y espaciales:** Se exigió alinear a la izquierda los títulos de crónicas, mantener en una sola línea los encabezados de las tres oleadas históricas, centrar el texto bajo *50/50 en París 2024*, reducir el espacio entre la foto de París y ese bloque, y añadir los créditos finales de los tres autores junto al enlace al repositorio metodológico.

---

## 5. Problemas encontrados, iteraciones y soluciones aplicadas

| Problema detectado | Causa | Solución aplicada |
| :--- | :--- | :--- |
| **Cortes bruscos entre bandas de color** | Al separar los capítulos con cintas olímpicas horizontales, el cambio de fondo entre crema, blanco, verde, rojo y azul se sentía abrupto. | Se eliminaron las cintas y se aplicaron degradados verticales de transición (`115px` en los extremos superior e inferior de cada pista de color, incluido el nuevo bloque amarillo), logrando un paso continuo entre secciones. |
| **Conflicto entre `overflow: hidden` y el gráfico *sticky*** | Las tarjetas editoriales recortaban el comportamiento fijo del gráfico *scrollytelling* al hacer *scroll*. | Se reemplazó por `overflow: clip` en `.editorial-card`, manteniendo las esquinas redondeadas sin romper el desplazamiento fijo. |
| **Títulos de tarjetas divididos en dos líneas** | En las tres tarjetas de oleadas históricas (*Precisión, agua...*, *La larga espera...*, *Fuerza, combate...*), los títulos saltaban de línea de manera desigual. | Se ajustó el tamaño fluido (`clamp`) y `whitespace-nowrap` para garantizar uniformidad en una sola línea. |
| **Repetición de información en las proyecciones a 2028** | Al presentar el gráfico de las 4 asimetrías vigentes y además un bloque inferior de tarjetas sobre Los Ángeles 2028, el lector encontraba los mismos datos dos veces. | Se eliminó el bloque inferior repetido y se rediseñó el gráfico en dos columnas (las 4 barras seleccionables a la izquierda con resaltado dorado evidente, y el análisis junto a una caja destacada más grande de *Proyección Los Ángeles 2028* a la derecha). |
| **Accesibilidad en portada y *popovers*** | Mientras el collage inicial cubría la pantalla podía capturarse el foco del teclado detrás del telón, y los *popovers* de Samaranch y Coventry competían entre *hover* y *click*. | Se bloqueó el contenido trasero con `inert` y `aria-hidden` hasta completar la transición de entrada, y se separó la interacción táctil/clic de la de escritorio. |

---

## 6. Pruebas finales de contenido, cifras, fuentes, visualizaciones, interacción, lectura móvil y funcionamiento del código

* **Verificación de cifras y fuentes:** Se contrastaron los datos centrales del reportaje (5.250 cupos por sexo y 157/152/20 pruebas en París 2024; los años exactos de debut masculino y femenino de las 15 disciplinas continuas; los 8 recortes masculinos entre Tokio 2020 y París 2024; la asunción de Kirsty Coventry en junio de 2025) y se corroboraron externamente las cifras de la última sección añadida: las distancias oficiales del ciclismo en ruta de París 2024 (273 km hombres frente a 158 km mujeres), la ampliación confirmada del fútbol femenino a 16 selecciones en Los Ángeles 2028 (con 12 en hombres), la paridad de 7 categorías de peso en boxeo para LA 2028 y la vigencia de la exclusión masculina en gimnasia rítmica olímpica.
* **Revisión de visualizaciones e interacción:** Se comprobó el funcionamiento de los filtros por oleada y botones anterior/siguiente en el explorador de 15 deportes; el encendido y apagado de series y *tooltip* en el gráfico 1900–2024; la sincronización de hitos e interruptor *Pruebas / % Atletas* en el *scrollytelling*; los *popovers* biográficos; el acordeón de los 8 recortes; y la selección con cambio de color y despliegue lateral en el comparador de las 4 asimetrías.
* **Lectura en dispositivos móviles:** Se revisó la disposición en cuadrícula adaptativa (`3x4` en móvil y `4x3` en escritorio para el collage; paso automático de dos columnas a una columna apilada en tarjetas, gráficos y comparador de asimetrías; barras con desplazamiento horizontal seguro en SVG anchos y barra de capítulos navegable).
* **Funcionamiento del código:** Tras cada ajuste —y especialmente al cierre de la última edición— se ejecutó validación completa de tipos en TypeScript (`tsc --noEmit`) y compilación de producción con Vite (`vite build`), verificando cero errores de sintaxis, importaciones o tipado.

---

## 7. Decisiones tomadas directamente por los integrantes

Las decisiones editoriales, periodísticas y de criterio estético permanecieron siempre en manos de **Gabriela Cabezas**, **Juan Antonio Gutiérrez** y **Margarita Ortúzar**:

* **Enfoque y tesis del reportaje:** Definir que la historia no celebraría el 50/50 de forma acrítica, sino que investigaría los años de espera histórica, la entrada de mujeres al COI en 1981, los recortes al programa masculino desde Sídney 2000 y las desigualdades reglamentarias aún vigentes.
* **Curaduría fotográfica y tono de los pies de foto:** Seleccionar las 12 fotografías del collage inicial (así como los retratos de archivo internos), redactar sus identificaciones históricas y validar la bajada exacta de París 2024.
* **Redacción y voz de las transiciones:** Escribir los textos exactos de las 7 pausas editoriales y decidir qué fragmentos fusionar (como la unión entre la observación del quiebre de los años 80 y la pregunta «¿Qué hay detrás de la paridad?»).
* **Control estricto del ruido visual:** Ordenar la eliminación de rótulos técnicos, fechas sobre fotos, subtítulos repetitivos y adornos gráficos que competían con la lectura.
* **Criterio de sobriedad interactiva:** Probar y descartar las funciones lúdicas sugeridas por la IA cuando no calzaban con el género periodístico, y definir en su lugar el bloque amarillo final sobre paridad integral (incluyendo la discusión sobre hombres en gimnasia rítmica y las proyecciones hacia Los Ángeles 2028).
