# ANÁLISIS DE VISUALIZACIONES #
## 1. Diseño de la información y diseño de la interacción

La webstory está pensada como un recorrido guiado en cuatro actos —que se reflejan directamente en la barra de navegación superior fija (*Apertura*, *Datos duros*, *Punto de giro* y *Desenlace*)— para llevar al lector desde la foto actual hasta el origen histórico del fenómeno:

* **Apertura:** Parte con el anuncio del empate 50/50 en París 2024 y plantea nuestra tesis principal: esta paridad no ocurrió de forma espontánea, sino que es consecuencia directa de la entrada de mujeres al Comité Olímpico Internacional (COI) en 1981 y del límite de tamaño que se fijó en Sídney 2000.
* **Datos duros:** Contrasta los cupos teóricos de París 2024 (5.250 hombres y 5.250 mujeres) con las cifras reales que compitieron en cancha (51% vs. 49% y 157 vs. 152 pruebas). Además, agrupa en tres tramos de espera (breve, media y larga) los 124 años de rezago que vivieron 15 disciplinas olímpicas.
* **Punto de giro:** Explica lo que pasó detrás de escena en tres pasos consecutivos: primero el cambio dirigencial de 1981, luego el recorte neto de 8 pruebas masculinas tras poner un techo de ~10.500 atletas en Sídney 2000, y finalmente la aceleración paralela de las pruebas femeninas (que subieron de 50 a 152) y mixtas.
* **Desenlace:** Retoma el tono y la estética del inicio con una crónica breve que hace un balance entre lo que ya se consiguió y las desigualdades reglamentarias que todavía quedan pendientes.

### Recorrido e interacción del usuario

Para evitar que el lector se abrumara o abandonara la página frente a demasiadas opciones sueltas, diseñamos una navegación vertical continua apoyada por un menú superior con *scroll-spy* (que marca en qué sección estás) e interacciones progresivas dentro del relato:

* En **Datos duros**, el lector pasa de tarjetas comparativas y un gráfico de barras simple a «La carrera por el ingreso femenino (1904–2012)». Ahí puede darle *play*, pausar o reiniciar la simulación cronológica, filtrar por tipo de deporte y hacer clic en cualquier carril para revisar su hito histórico y su brecha actual.
* En **Punto de giro**, la información se va abriendo a medida que interesa: hay pestañas desplegables (*Las Pioneras* y *Su impacto*), un gráfico lineal oscuro donde se pueden activar o apagar series con marcador en 1981, y una tarjeta emergente con foto al pasar el cursor sobre el nombre de Kirsty Coventry. Por último, en el gráfico de contención y redistribución (1900–2024), se puede alternar entre *Pruebas por categoría* (áreas apiladas) y *% Participación atletas*, activar hitos narrativos que destacan etapas clave y explorar cada edición olímpica paso a paso.

---

## 2. Comentarios sobre la crónica y los textos

El reportaje usa un estilo de periodismo de datos explicativo atravesado por metáforas del atletismo y el deporte. Desde el título *SALIDA TARDÍA* hasta frases como «detrás de la línea de partida», «en la cancha y en los escritorios» o «que todas las líneas de llegada midan exactamente lo mismo», buscamos traducir procesos institucionales y estadísticos a imágenes cotidianas y fáciles de visualizar. El tono es directo y busca ir más allá del titular celebratorio del 50/50, respaldando cada afirmación con cifras concretas (157 vs. 152, −8 pruebas, 108 años en boxeo, 0% → 40%).

Los textos no funcionan aislados, sino que acompañan y aterrizan cada gráfico:

* **Titular y bajada:** Adelantan desde el primer segundo que la historia real está «detrás de las cifras actuales», invitando a buscar las causas del cambio y no solo a quedarse con la foto del empate.
* **Subtítulos y síntesis previas:** Antes de llegar a la carrera animada, los bloques de *Espera breve*, *media* y *larga* resumen el patrón general para que el lector entienda qué mirar antes de ver correr los carriles. Lo mismo pasa con las preguntas guía («¿Qué hay detrás de la paridad?», «¿Qué cambió en los 80´?») y los focos explicativos (como el desglose de las 8 pruebas masculinas eliminadas), que ayudan a leer los gráficos como decisiones políticas y logísticas, y no como simples curvas sueltas.
* **Crónica final:** Cierra la historia conectando lo que pasa en la pista con lo que se decide en las oficinas dirigenciales, rematando con un resumen de tres cifras clave que condensa todo el reportaje.

---

## 3. Decisiones sobre elementos visuales

Para la identidad visual optamos por una estética de neo-brutalismo editorial olímpico —con bordes negros marcados, sombras sólidas desplazadas y fondos en tonos papel (`#FAF7F2` y `#F4EFE6`)—, donde cada recurso cumple una función clara dentro de la lectura:

* **Logotipo:** Junta un ícono de bloques pixelados multicolor (que funciona a la vez como un podio escalonado y como barras estadísticas que suben) con el nombre *SALIDA TARDÍA* y los cinco anillos olímpicos, conectando visualmente los datos con el olimpismo.
* **Paleta de colores:** Asignamos un significado fijo a los cinco colores olímpicos para mantener coherencia en toda la página: el **azul** representa lo masculino y el freno a su crecimiento; el **rojo/carmesí** identifica lo femenino, los recortes y el quiebre de los años 80; el **verde** se usa para la pista de los 15 deportes y la Agenda 2020; el **amarillo** marca alertas, el reloj de carrera y el hito de Sídney 2000; y el **negro** ordena las jerarquías y da contraste al gráfico oscuro de 1981.
* **Tipografías:** Combinamos **Anton** (en mayúsculas y condensada, con aire de marcador deportivo) para titulares y cifras grandes; **DM Sans** para que los párrafos y crónicas se lean sin cansar la vista; y **Space Mono** (con números tabulares) para dar precisión documental a etiquetas, ejes y contadores.
* **Fotografías e ilustraciones:** Decidimos no incluir videos para que el sitio cargue rápido, trabajando con cuatro fotografías y gráficos SVG propios. La foto de portada (corredoras saliendo desde tacos escalonados) ilustra de forma literal la idea de una «salida tardía»; los retratos de Flor Isava-Fonseca y Pirjo Häggman van en blanco y negro como archivo histórico de 1981, contrastando con la foto a color de Kirsty Coventry (2025). Todo esto se complementa con los pictogramas iniciales, las corredoras animadas de la pista y las tres ilustraciones geométricas de *Tres momentos* (el podio desnivelado, el techo de Sídney y el testigo compartido en París 2024).
