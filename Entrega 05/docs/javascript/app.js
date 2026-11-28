/* ==========================================================================
   SALIDA TARDÍA — Lógica interactiva en JavaScript puro (sin React ni servidor)
   ========================================================================== */

(function () {
  'use strict';

  var SVG_NS = 'http://www.w3.org/2000/svg';

  /* --------------------------------------------------------------------------
     1. DATOS DEL REPORTAJE (Olympedia / COI 1900–2024)
     -------------------------------------------------------------------------- */

  var PARIS_EVENTS_COMPARISON = [
    { categoria: 'N°PRUEBAS HOMBRES', cantidad: 157, color: '#0081C8' },
    { categoria: 'N° PRUEBAS MUJERES', cantidad: 152, color: '#EE334E' },
  ];

  var SPORTS_WAIT_DATA = [
    {
      rank: 1,
      sport: 'Boxeo',
      firstMenYear: 1904,
      firstWomenYear: 2012,
      waitYears: 108,
      category: 'combate',
      categoryLabel: 'Combate',
      sportFact:
        'Mayor espera de la muestra: tras su debut masculino en San Luis 1904, abrió pruebas femeninas en Londres 2012.',
      gapNote: 'En París 2024 compitieron 7 divisiones masculinas frente a 6 femeninas.',
    },
    {
      rank: 2,
      sport: 'Lucha',
      firstMenYear: 1904,
      firstWomenYear: 2004,
      waitYears: 100,
      category: 'combate',
      categoryLabel: 'Combate',
      sportFact:
        'Alcanzó un siglo exacto de diferencia entre su estreno masculino en San Luis 1904 y su debut femenino en Atenas 2004.',
      gapNote: 'La lucha grecorromana sigue siendo exclusivamente masculina en el programa olímpico.',
    },
    {
      rank: 3,
      sport: 'Fútbol',
      firstMenYear: 1900,
      firstWomenYear: 1996,
      waitYears: 96,
      category: 'resistencia-equipo',
      categoryLabel: 'Equipo y resistencia',
      sportFact:
        'Presente en rama masculina desde París 1900; su primer torneo olímpico femenino se disputó en Atlanta 1996.',
      gapNote:
        'El cuadro masculino cuenta con 16 selecciones sub-23; el femenino tuvo 12 equipos en París 2024.',
    },
    {
      rank: 4,
      sport: 'Halterofilia',
      firstMenYear: 1904,
      firstWomenYear: 2000,
      waitYears: 96,
      category: 'resistencia-equipo',
      categoryLabel: 'Fuerza y resistencia',
      sportFact:
        'Sumó 96 años de espera entre su registro masculino de San Luis 1904 y su estreno femenino en Sídney 2000.',
      gapNote:
        'París 2024 equilibró 5 categorías masculinas y 5 femeninas mediante reducción del cuadro masculino.',
    },
    {
      rank: 5,
      sport: 'Pentatlón Moderno',
      firstMenYear: 1912,
      firstWomenYear: 2000,
      waitYears: 88,
      category: 'resistencia-equipo',
      categoryLabel: 'Resistencia',
      sportFact:
        'Debutó en rama masculina en Estocolmo 1912 e incorporó la competencia femenina 88 años después, en Sídney 2000.',
      gapNote: 'Actualmente mantiene paridad de una prueba individual masculina y una femenina.',
    },
    {
      rank: 6,
      sport: 'Ciclismo',
      firstMenYear: 1900,
      firstWomenYear: 1984,
      waitYears: 84,
      category: 'resistencia-equipo',
      categoryLabel: 'Resistencia',
      sportFact:
        'Con presencia masculina desde París 1900, abrió su primera prueba olímpica femenina en Los Ángeles 1984.',
      gapNote: 'La distancia en ruta sigue siendo menor para mujeres que para hombres.',
    },
    {
      rank: 7,
      sport: 'Hockey sobre césped',
      firstMenYear: 1908,
      firstWomenYear: 1980,
      waitYears: 72,
      category: 'resistencia-equipo',
      categoryLabel: 'Equipo',
      sportFact:
        'Transcurrieron 72 años entre su estreno masculino en Londres 1908 y su debut femenino en Moscú 1980.',
      gapNote: 'Paridad plena de formato e igualdad de 12 selecciones por rama.',
    },
    {
      rank: 8,
      sport: 'Baloncesto',
      firstMenYear: 1936,
      firstWomenYear: 1976,
      waitYears: 40,
      category: 'resistencia-equipo',
      categoryLabel: 'Equipo',
      sportFact:
        'Debutó en rama masculina en Berlín 1936 y abrió su torneo femenino 40 años después, en Montreal 1976.',
      gapNote: 'Incluye modalidad 3x3 paritaria desde Tokio 2020.',
    },
    {
      rank: 9,
      sport: 'Balonmano',
      firstMenYear: 1936,
      firstWomenYear: 1976,
      waitYears: 40,
      category: 'resistencia-equipo',
      categoryLabel: 'Equipo',
      sportFact:
        'Comparte calendario con baloncesto: estreno masculino en Berlín 1936 y apertura femenina en Montreal 1976.',
      gapNote: 'Paridad de 12 selecciones masculinas y 12 femeninas.',
    },
    {
      rank: 10,
      sport: 'Atletismo',
      firstMenYear: 1900,
      firstWomenYear: 1928,
      waitYears: 28,
      category: 'tempranas',
      categoryLabel: 'Históricas',
      sportFact:
        'Tras iniciar su programa masculino en París 1900, incorporó pruebas femeninas oficiales en Ámsterdam 1928.',
      gapNote: 'El decatlón sigue siendo exclusivo masculino y el heptatlón exclusivo femenino.',
    },
    {
      rank: 11,
      sport: 'Gimnasia',
      firstMenYear: 1900,
      firstWomenYear: 1928,
      waitYears: 28,
      category: 'tempranas',
      categoryLabel: 'Históricas',
      sportFact:
        'Al igual que atletismo, pasó de su estreno masculino en París 1900 a su debut femenino en Ámsterdam 1928.',
      gapNote:
        'En artística persisten 8 pruebas masculinas frente a 6 femeninas, compensadas por rítmica.',
    },
    {
      rank: 12,
      sport: 'Judo',
      firstMenYear: 1964,
      firstWomenYear: 1992,
      waitYears: 28,
      category: 'combate',
      categoryLabel: 'Combate',
      sportFact:
        'Acumuló 28 años de espera en la segunda mitad del siglo XX: debut masculino en Tokio 1964 y femenino en Barcelona 1992.',
      gapNote: 'Logró paridad exacta de 7 categorías por rama más equipo mixto.',
    },
    {
      rank: 13,
      sport: 'Esgrima',
      firstMenYear: 1900,
      firstWomenYear: 1924,
      waitYears: 24,
      category: 'combate',
      categoryLabel: 'Combate',
      sportFact:
        'Abrió pruebas femeninas en París 1924, 24 años después de su primer registro masculino en París 1900.',
      gapNote: 'Hoy ofrece 6 pruebas masculinas y 6 femeninas entre las tres armas.',
    },
    {
      rank: 14,
      sport: 'Deportes Acuáticos',
      firstMenYear: 1900,
      firstWomenYear: 1912,
      waitYears: 12,
      category: 'tempranas',
      categoryLabel: 'Históricas',
      sportFact:
        'Segunda espera más breve del grupo: 12 años entre París 1900 y el debut femenino en Estocolmo 1912.',
      gapNote:
        'El waterpolo femenino tardó hasta Sídney 2000; los 1500 m libres femeninos hasta Tokio 2020.',
    },
    {
      rank: 15,
      sport: 'Tiro',
      firstMenYear: 1900,
      firstWomenYear: 1904,
      waitYears: 4,
      category: 'tempranas',
      categoryLabel: 'Históricas',
      sportFact:
        'Espera más corta de las 15 disciplinas: solo 4 años entre París 1900 y su registro femenino de San Luis 1904.',
      gapNote: 'Paridad actual de 6 pruebas masculinas, 6 femeninas y 3 mixtas.',
    },
  ];

  var OLYMPIC_EVENTS_EVOLUTION = [
    { year: 1900, hombres: 71, mujeres: 2, mixtas: 1, abiertas: 21 },
    { year: 1904, hombres: 92, mujeres: 3, mixtas: 0, abiertas: 0 },
    { year: 1908, hombres: 98, mujeres: 4, mixtas: 1, abiertas: 7 },
    { year: 1912, hombres: 91, mujeres: 5, mixtas: 2, abiertas: 4 },
    { year: 1920, hombres: 133, mujeres: 8, mixtas: 2, abiertas: 14 },
    { year: 1924, hombres: 112, mujeres: 10, mixtas: 1, abiertas: 3 },
    { year: 1928, hombres: 92, mujeres: 14, mixtas: 0, abiertas: 3 },
    { year: 1932, hombres: 99, mujeres: 14, mixtas: 0, abiertas: 4 },
    { year: 1936, hombres: 110, mujeres: 15, mixtas: 0, abiertas: 4 },
    { year: 1948, hombres: 112, mujeres: 19, mixtas: 0, abiertas: 5 },
    { year: 1952, hombres: 117, mujeres: 25, mixtas: 0, abiertas: 7 },
    { year: 1956, hombres: 116, mujeres: 26, mixtas: 0, abiertas: 9 },
    { year: 1960, hombres: 113, mujeres: 29, mixtas: 0, abiertas: 8 },
    { year: 1964, hombres: 119, mujeres: 33, mixtas: 0, abiertas: 11 },
    { year: 1968, hombres: 108, mujeres: 39, mixtas: 0, abiertas: 18 },
    { year: 1972, hombres: 129, mujeres: 42, mixtas: 0, abiertas: 20 },
    { year: 1976, hombres: 123, mujeres: 49, mixtas: 0, abiertas: 13 },
    { year: 1980, hombres: 134, mujeres: 50, mixtas: 0, abiertas: 19 },
    { year: 1984, hombres: 144, mujeres: 61, mixtas: 0, abiertas: 14 },
    { year: 1988, hombres: 151, mujeres: 72, mixtas: 0, abiertas: 14 },
    { year: 1992, hombres: 159, mujeres: 86, mixtas: 0, abiertas: 12 },
    { year: 1996, hombres: 163, mujeres: 97, mixtas: 1, abiertas: 10 },
    { year: 2000, hombres: 168, mujeres: 120, mixtas: 1, abiertas: 11 },
    { year: 2004, hombres: 166, mujeres: 125, mixtas: 1, abiertas: 9 },
    { year: 2008, hombres: 165, mujeres: 127, mixtas: 1, abiertas: 9 },
    { year: 2012, hombres: 163, mujeres: 133, mixtas: 8, abiertas: 0 },
    { year: 2016, hombres: 161, mujeres: 136, mixtas: 9, abiertas: 0 },
    { year: 2020, hombres: 165, mujeres: 155, mixtas: 12, abiertas: 6 },
    { year: 2024, hombres: 157, mujeres: 152, mixtas: 14, abiertas: 6 },
  ];

  var EVOLUTION_SERIES = [
    { key: 'hombres', label: 'N°PRUEBAS HOMBRES', color: '#0081C8' },
    { key: 'mujeres', label: 'N° PRUEBAS MUJERES', color: '#DC1E1E' },
    { key: 'mixtas', label: 'N° PRUEBAS MIXTAS', color: '#FCB131' },
    { key: 'abiertas', label: 'N° PRUEBAS ABIERTAS', color: '#00A651' },
  ];

  var LIMIT_GROWTH_DATA = [
    { year: 1900, city: 'París', hombres: 75, mujeres: 2, mixtas: 0, abiertas: 18, total: 95, womenPct: 2.2, menPct: 97.8 },
    { year: 1904, city: 'San Luis', hombres: 92, mujeres: 3, mixtas: 0, abiertas: 0, total: 95, womenPct: 0.9, menPct: 99.1 },
    { year: 1908, city: 'Londres', hombres: 98, mujeres: 4, mixtas: 1, abiertas: 7, total: 110, womenPct: 1.8, menPct: 98.2 },
    { year: 1912, city: 'Estocolmo', hombres: 91, mujeres: 5, mixtas: 2, abiertas: 4, total: 102, womenPct: 2.0, menPct: 98.0 },
    { year: 1920, city: 'Amberes', hombres: 133, mujeres: 8, mixtas: 2, abiertas: 14, total: 157, womenPct: 2.4, menPct: 97.6 },
    { year: 1924, city: 'París', hombres: 112, mujeres: 10, mixtas: 1, abiertas: 3, total: 126, womenPct: 4.4, menPct: 95.6 },
    { year: 1928, city: 'Ámsterdam', hombres: 92, mujeres: 14, mixtas: 0, abiertas: 3, total: 109, womenPct: 9.6, menPct: 90.4 },
    { year: 1932, city: 'Los Ángeles', hombres: 99, mujeres: 14, mixtas: 0, abiertas: 4, total: 117, womenPct: 9.0, menPct: 91.0 },
    { year: 1936, city: 'Berlín', hombres: 110, mujeres: 15, mixtas: 0, abiertas: 4, total: 129, womenPct: 8.3, menPct: 91.7 },
    { year: 1948, city: 'Londres', hombres: 112, mujeres: 19, mixtas: 0, abiertas: 5, total: 136, womenPct: 9.5, menPct: 90.5 },
    { year: 1952, city: 'Helsinki', hombres: 117, mujeres: 25, mixtas: 0, abiertas: 7, total: 149, womenPct: 10.5, menPct: 89.5 },
    { year: 1956, city: 'Melbourne', hombres: 116, mujeres: 26, mixtas: 0, abiertas: 9, total: 151, womenPct: 13.3, menPct: 86.7 },
    { year: 1960, city: 'Roma', hombres: 113, mujeres: 29, mixtas: 0, abiertas: 8, total: 150, womenPct: 11.4, menPct: 88.6 },
    { year: 1964, city: 'Tokio', hombres: 119, mujeres: 33, mixtas: 0, abiertas: 11, total: 163, womenPct: 13.2, menPct: 86.8 },
    { year: 1968, city: 'México', hombres: 108, mujeres: 39, mixtas: 0, abiertas: 18, total: 165, womenPct: 13.8, menPct: 86.2 },
    { year: 1972, city: 'Múnich', hombres: 129, mujeres: 42, mixtas: 0, abiertas: 20, total: 191, womenPct: 14.8, menPct: 85.2 },
    { year: 1976, city: 'Montreal', hombres: 123, mujeres: 49, mixtas: 0, abiertas: 13, total: 185, womenPct: 20.7, menPct: 79.3 },
    { year: 1980, city: 'Moscú', hombres: 134, mujeres: 50, mixtas: 0, abiertas: 19, total: 203, womenPct: 21.5, menPct: 78.5 },
    { year: 1984, city: 'Los Ángeles', hombres: 144, mujeres: 61, mixtas: 0, abiertas: 14, total: 219, womenPct: 23.0, menPct: 77.0 },
    { year: 1988, city: 'Seúl', hombres: 151, mujeres: 72, mixtas: 0, abiertas: 14, total: 237, womenPct: 26.1, menPct: 73.9 },
    { year: 1992, city: 'Barcelona', hombres: 159, mujeres: 86, mixtas: 0, abiertas: 12, total: 257, womenPct: 28.8, menPct: 71.2 },
    { year: 1996, city: 'Atlanta', hombres: 163, mujeres: 97, mixtas: 0, abiertas: 11, total: 271, womenPct: 34.0, menPct: 66.0 },
    { year: 2000, city: 'Sídney', hombres: 169, mujeres: 120, mixtas: 0, abiertas: 11, total: 300, womenPct: 38.2, menPct: 61.8 },
    { year: 2004, city: 'Atenas', hombres: 166, mujeres: 125, mixtas: 0, abiertas: 10, total: 301, womenPct: 40.7, menPct: 59.3 },
    { year: 2008, city: 'Pekín', hombres: 166, mujeres: 127, mixtas: 0, abiertas: 9, total: 302, womenPct: 42.4, menPct: 57.6 },
    { year: 2012, city: 'Londres', hombres: 162, mujeres: 132, mixtas: 8, abiertas: 0, total: 302, womenPct: 44.2, menPct: 55.8 },
    { year: 2016, city: 'Río', hombres: 161, mujeres: 136, mixtas: 9, abiertas: 0, total: 306, womenPct: 45.0, menPct: 55.0 },
    { year: 2020, city: 'Tokio', hombres: 165, mujeres: 156, mixtas: 18, abiertas: 0, total: 339, womenPct: 48.8, menPct: 51.2 },
    { year: 2024, city: 'París', hombres: 157, mujeres: 152, mixtas: 20, abiertas: 0, total: 329, womenPct: 50.0, menPct: 50.0 },
  ];

  var MILESTONES = {
    expansion: {
      key: 'expansion',
      title: '1900–1988 · Expansión sin techo',
      range: [1900, 1988],
      accent: '#0081C8',
      summary:
        'Durante casi nueve décadas, el programa masculino creció agregando nuevas pruebas sin retirar las anteriores (de 75 en París 1900 a 151 en Seúl 1988). Las pruebas femeninas avanzaron detrás (de 2 a 72), ampliando el tamaño total de los Juegos sin un límite operativo.',
      preferredView: 'events',
    },
    sydney: {
      key: 'sydney',
      title: '2000 · Freno al gigantismo en Sídney',
      range: [2000, 2008],
      accent: '#FCB131',
      summary:
        'En Sídney 2000 el programa alcanzó la frontera exacta de 300 pruebas y más de 10.600 atletas. Para contener el «gigantismo olímpico», el COI impuso un techo cercano a 10.500 deportistas y congeló la expansión masculina (169 pruebas en 2000; 166 en 2008).',
      preferredView: 'events',
    },
    agenda2020: {
      key: 'agenda2020',
      title: '2012–2024 · Cuota normativa y Agenda Olímpica 2020',
      range: [2012, 2024],
      accent: '#00A651',
      summary:
        'Aprobada en 2014, la Agenda 2020 aceleró la paridad bajo un cupo fijo: eliminó las pruebas abiertas (de 11 a 0), multiplicó los eventos mixtos (de 0 en 2008 a 20 en 2024), recortó 12 pruebas masculinas respecto a Sídney (169 → 157) y llevó la cuota femenina del 44,2% al 50,0%.',
      preferredView: 'athletes',
    },
  };

  var RUNNER_PALETTES = [
    {
      skin: '#F4C28C',
      hair: '#2B1B17',
      tie: '#FCB131',
      torso: '#FFFFFF',
      frontLimb: '#F4C28C',
      backLimb: '#D9A36C',
      shorts: '#0081C8',
      pole: '#F4EFE6',
    },
    {
      skin: '#D69463',
      hair: '#1A1110',
      tie: '#EE334E',
      torso: '#FCB131',
      frontLimb: '#D69463',
      backLimb: '#B57749',
      shorts: '#000000',
      pole: '#F4EFE6',
    },
    {
      skin: '#F7D0A8',
      hair: '#9C3D18',
      tie: '#00A651',
      torso: '#EE334E',
      frontLimb: '#F7D0A8',
      backLimb: '#DDA97B',
      shorts: '#14213D',
      pole: '#F4EFE6',
    },
    {
      skin: '#8D5524',
      hair: '#1B120F',
      tie: '#FCB131',
      torso: '#0081C8',
      frontLimb: '#8D5524',
      backLimb: '#6E4018',
      shorts: '#FFFFFF',
      pole: '#F4EFE6',
    },
    {
      skin: '#EAC096',
      hair: '#4A2C1D',
      tie: '#EE334E',
      torso: '#FFFFFF',
      frontLimb: '#EAC096',
      backLimb: '#C99B6E',
      shorts: '#EE334E',
      pole: '#F4EFE6',
    },
  ];

  var MAX_WAIT_YEARS = 108;
  var RACE_SPEED_MULTIPLIER = 1.2;

  /* --------------------------------------------------------------------------
     2. UTILIDADES DOM / SVG / TEXTO
     -------------------------------------------------------------------------- */

  function svgEl(tag, attrs, textContent) {
    var el = document.createElementNS(SVG_NS, tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        if (attrs[k] !== undefined && attrs[k] !== null) {
          el.setAttribute(k, String(attrs[k]));
        }
      });
    }
    if (textContent !== undefined && textContent !== null) {
      el.textContent = String(textContent);
    }
    return el;
  }

  function htmlEl(tag, className, textContent) {
    var el = document.createElement(tag);
    if (className) {
      el.className = className;
    }
    if (textContent !== undefined && textContent !== null) {
      el.textContent = String(textContent);
    }
    return el;
  }

  /* --------------------------------------------------------------------------
     3. CABECERA PRINCIPAL (Scroll-spy y navegación suave)
     -------------------------------------------------------------------------- */

  function initMasthead() {
    var chapterIds = ['apertura', 'datos-duros', 'punto-de-giro', 'cierre-final'];
    var navButtons = Array.prototype.slice.call(document.querySelectorAll('.nav-chapter-btn[data-chapter]'));
    var scrollTriggers = Array.prototype.slice.call(document.querySelectorAll('[data-scroll-target]'));

    function setActiveChapter(activeId) {
      navButtons.forEach(function (btn) {
        var isMatch = btn.getAttribute('data-chapter') === activeId;
        btn.classList.toggle('is-active', isMatch);
        if (isMatch) {
          btn.setAttribute('aria-current', 'location');
        } else {
          btn.removeAttribute('aria-current');
        }
      });
    }

    function scrollToChapter(id) {
      setActiveChapter(id);
      var target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }

    navButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.getAttribute('data-chapter');
        if (id) {
          scrollToChapter(id);
        }
      });
    });

    scrollTriggers.forEach(function (el) {
      el.addEventListener('click', function (e) {
        e.preventDefault();
        var id = el.getAttribute('data-scroll-target');
        if (id) {
          scrollToChapter(id);
        }
      });
    });

    function handleScroll() {
      var offset = window.scrollY + 140;
      var current = 'apertura';
      chapterIds.forEach(function (id) {
        var el = document.getElementById(id);
        if (el && el.offsetTop <= offset) {
          current = id;
        }
      });
      setActiveChapter(current);
    }

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
  }

  /* --------------------------------------------------------------------------
     4. PARTE 1 — GRÁFICO DE BARRAS (157 vs 152)
     -------------------------------------------------------------------------- */

  function initPart1BarChart() {
    var container = document.getElementById('part1-bar-chart');
    if (!container) return;

    var width = 480;
    var height = 296;
    var margin = { top: 20, right: 24, bottom: 34, left: 64 };
    var plotW = width - margin.left - margin.right;
    var plotH = height - margin.top - margin.bottom;
    var yMax = 160;
    var ticks = [0, 20, 40, 60, 80, 100, 120, 140, 160];

    function yScale(val) {
      return margin.top + plotH - (val / yMax) * plotH;
    }

    var bandWidth = plotW / PARIS_EVENTS_COMPARISON.length;
    var barWidth = Math.min(114, bandWidth * 0.62);

    var svg = svgEl('svg', {
      class: 'part1-bar-svg',
      viewBox: '0 0 ' + width + ' ' + height,
      role: 'img',
      'aria-label':
        'Gráfico de barras: Total de Pruebas por Categoría de Género. N°PRUEBAS HOMBRES: 157, N° PRUEBAS MUJERES: 152.',
    });

    ticks.forEach(function (t) {
      var y = yScale(t);
      svg.appendChild(
        svgEl('line', {
          x1: margin.left,
          x2: width - margin.right,
          y1: y,
          y2: y,
          stroke: t === 0 ? '#000000' : 'rgba(0,0,0,0.14)',
          'stroke-width': t === 0 ? 2 : 1,
          'stroke-dasharray': t > 0 ? '3 3' : undefined,
        }),
      );
      svg.appendChild(
        svgEl(
          'text',
          {
            x: margin.left - 10,
            y: y + 4,
            'text-anchor': 'end',
            fill: '#000000',
            'font-family': 'Space Mono, monospace',
            'font-size': '11',
          },
          t,
        ),
      );
    });

    svg.appendChild(
      svgEl('line', {
        x1: margin.left,
        x2: margin.left,
        y1: margin.top,
        y2: margin.top + plotH,
        stroke: '#000000',
        'stroke-width': 2,
      }),
    );

    svg.appendChild(
      svgEl(
        'text',
        {
          transform: 'rotate(-90)',
          x: -(margin.top + plotH / 2),
          y: 18,
          'text-anchor': 'middle',
          fill: '#000000',
          'font-family': 'DM Sans, sans-serif',
          'font-size': '12',
          'font-weight': '700',
        },
        'Total de Pruebas',
      ),
    );

    PARIS_EVENTS_COMPARISON.forEach(function (d, index) {
      var cx = margin.left + bandWidth * (index + 0.5);
      var barX = cx - barWidth / 2;
      var barY = yScale(d.cantidad);
      var barH = margin.top + plotH - barY;

      var group = svgEl('g', {
        class: 'part1-bar-group',
        tabindex: '0',
        'aria-label': d.categoria + ': ' + d.cantidad + ' pruebas',
      });

      group.appendChild(
        svgEl('rect', {
          class: 'part1-bar-rect',
          x: barX,
          y: barY,
          width: barWidth,
          height: barH,
          fill: d.color,
          stroke: '#000000',
          'stroke-width': 2,
        }),
      );

      group.appendChild(
        svgEl(
          'text',
          {
            x: cx,
            y: barY + 24,
            'text-anchor': 'middle',
            fill: '#FFFFFF',
            'font-family': 'Anton, sans-serif',
            'font-size': '23',
            'letter-spacing': '0.03em',
          },
          d.cantidad,
        ),
      );

      group.appendChild(
        svgEl(
          'text',
          {
            x: cx,
            y: margin.top + plotH + 22,
            'text-anchor': 'middle',
            fill: '#000000',
            'font-family': 'Space Mono, monospace',
            'font-size': '10.5',
            'font-weight': '700',
          },
          d.categoria,
        ),
      );

      svg.appendChild(group);
    });

    container.innerHTML = '';
    container.appendChild(svg);
  }

  /* --------------------------------------------------------------------------
     5. DATOS DUROS — CARRERA INTERACTIVA DE 15 CARRILES
     -------------------------------------------------------------------------- */

  function createRunnerSvg(laneIndex, state, phase) {
    var palette = RUNNER_PALETTES[laneIndex % RUNNER_PALETTES.length];
    var svg = svgEl('svg', {
      viewBox: '0 0 44 44',
      width: 28,
      height: 28,
      'aria-hidden': 'true',
    });

    function add(tag, attrs) {
      svg.appendChild(svgEl(tag, attrs));
    }

    if (state === 'waiting') {
      add('ellipse', { cx: 21, cy: 40.5, rx: 10, ry: 2.2, fill: 'rgba(0,0,0,0.45)' });
      add('line', { x1: 18, y1: 29, x2: 13, y2: 34, stroke: palette.backLimb, 'stroke-width': 3.8, 'stroke-linecap': 'round' });
      add('line', { x1: 13, y1: 34, x2: 9, y2: 39, stroke: palette.backLimb, 'stroke-width': 3.1, 'stroke-linecap': 'round' });
      add('line', { x1: 25, y1: 23, x2: 17, y2: 26, stroke: palette.backLimb, 'stroke-width': 2.8, 'stroke-linecap': 'round' });
      add('polygon', { points: '17.5,27 23.5,21 27.5,23 21.2,29', fill: palette.torso });
      add('polygon', { points: '16.5,26.5 21.8,28.5 20.5,31.8 15.5,29.5', fill: palette.shorts });
      add('line', { x1: 20, y1: 29, x2: 25.5, y2: 33, stroke: palette.frontLimb, 'stroke-width': 3.8, 'stroke-linecap': 'round' });
      add('line', { x1: 25.5, y1: 33, x2: 22.5, y2: 39, stroke: palette.frontLimb, 'stroke-width': 3.1, 'stroke-linecap': 'round' });
      add('path', {
        d: 'M22.2,17.2 Q16,14.5 13.5,19.5 Q17.8,19.8 22,18.4 Z',
        fill: palette.hair,
        stroke: 'rgba(244,239,230,0.5)',
        'stroke-width': 0.5,
      });
      add('circle', { cx: 22.2, cy: 17.8, r: 1.4, fill: palette.tie });
      add('circle', { cx: 26, cy: 18.6, r: 4.1, fill: palette.skin });
      add('path', { d: 'M22.6,17.2 A4.1,4.1 0 0,1 29.6,16.8 Q26.5,14.4 22.6,17.2 Z', fill: palette.hair });
      add('line', { x1: 26, y1: 23, x2: 30, y2: 37.5, stroke: palette.frontLimb, 'stroke-width': 3, 'stroke-linecap': 'round' });
      return svg;
    }

    if (state === 'finished') {
      var bob = Math.sin(phase * 0.4) * 0.6;
      add('ellipse', { cx: 18.5, cy: 40.5, rx: 9, ry: 2.2, fill: 'rgba(0,0,0,0.45)' });
      add('line', { x1: 16.5, y1: 27.5 + bob, x2: 14, y2: 33.5, stroke: palette.backLimb, 'stroke-width': 3.8, 'stroke-linecap': 'round' });
      add('line', { x1: 14, y1: 33.5, x2: 14, y2: 39.2, stroke: palette.backLimb, 'stroke-width': 3.1, 'stroke-linecap': 'round' });
      add('line', { x1: 16.5, y1: 17.5 + bob, x2: 11, y2: 11 + bob, stroke: palette.backLimb, 'stroke-width': 2.8, 'stroke-linecap': 'round' });
      add('polygon', {
        points: '15.8,' + (25 + bob) + ' 16.8,' + (16.5 + bob) + ' 21.5,' + (16.5 + bob) + ' 20.6,' + (25 + bob),
        fill: palette.torso,
      });
      add('polygon', {
        points: '15,' + (24.6 + bob) + ' 21.2,' + (24.6 + bob) + ' 21.6,' + (28.4 + bob) + ' 14.6,' + (28.4 + bob),
        fill: palette.shorts,
      });
      add('line', { x1: 19.5, y1: 27.5 + bob, x2: 22, y2: 33.5, stroke: palette.frontLimb, 'stroke-width': 3.8, 'stroke-linecap': 'round' });
      add('line', { x1: 22, y1: 33.5, x2: 22, y2: 39.2, stroke: palette.frontLimb, 'stroke-width': 3.1, 'stroke-linecap': 'round' });
      add('path', {
        d: 'M14.5,' + (11.5 + bob) + ' Q8.5,' + (9.5 + bob) + ' 6.8,' + (14.8 + bob) + ' Q11.5,' + (14.5 + bob) + ' 14.8,' + (12.8 + bob) + ' Z',
        fill: palette.hair,
        stroke: 'rgba(244,239,230,0.5)',
        'stroke-width': 0.5,
      });
      add('circle', { cx: 14.7, cy: 12 + bob, r: 1.4, fill: palette.tie });
      add('circle', { cx: 18.5, cy: 12.4 + bob, r: 4.1, fill: palette.skin });
      add('path', {
        d: 'M14.8,' + (11.4 + bob) + ' A4.1,4.1 0 0,1 22.3,' + (11 + bob) + ' Q18.5,' + (8 + bob) + ' 14.8,' + (11.4 + bob) + ' Z',
        fill: palette.hair,
      });
      var flagGroup = svgEl('g', { transform: 'translate(0, ' + bob.toFixed(2) + ')' });
      flagGroup.appendChild(
        svgEl('line', { x1: 27, y1: 20, x2: 27, y2: 4.2, stroke: palette.pole, 'stroke-width': 1.8, 'stroke-linecap': 'round' }),
      );
      flagGroup.appendChild(
        svgEl('path', {
          d: 'M27.6,4.6 Q32,3.4 35.4,4.7 Q38.5,5.8 41.6,4.6 L41.6,12.2 Q38.5,13.4 35.4,12.3 Q32,11.1 27.6,12.2 Z',
          fill: '#9333EA',
          stroke: '#FFFFFF',
          'stroke-width': 0.85,
          'stroke-linejoin': 'round',
        }),
      );
      svg.appendChild(flagGroup);
      add('line', { x1: 20.8, y1: 17.5 + bob, x2: 27, y2: 14 + bob, stroke: palette.frontLimb, 'stroke-width': 3, 'stroke-linecap': 'round' });
      return svg;
    }

    var s1 = Math.sin(phase);
    var s2 = Math.sin(phase + Math.PI);
    var bounce = Math.abs(Math.cos(phase)) * -1.4;
    var hipY = 26 + bounce;
    var shoulderY = 16.5 + bounce;

    var frontKneeX = 19 + s1 * 6.2 + 1.5;
    var frontKneeY = hipY + 6 - Math.max(0, s1) * 2.3;
    var frontFootX = frontKneeX + Math.sin(phase - 0.8) * 4.8 - 1;
    var frontFootY = Math.min(39.2, frontKneeY + 6.8 - Math.max(0, -s1) * 1.8);

    var backKneeX = 19 + s2 * 6.2 + 1.5;
    var backKneeY = hipY + 6 - Math.max(0, s2) * 2.3;
    var backFootX = backKneeX + Math.sin(phase + Math.PI - 0.8) * 4.8 - 1;
    var backFootY = Math.min(39.2, backKneeY + 6.8 - Math.max(0, -s2) * 1.8);

    add('ellipse', { cx: 20, cy: 40.5, rx: 9, ry: 2.2, fill: 'rgba(0,0,0,0.45)' });
    add('line', { x1: 19, y1: hipY, x2: backKneeX, y2: backKneeY, stroke: palette.backLimb, 'stroke-width': 3.8, 'stroke-linecap': 'round' });
    add('line', { x1: backKneeX, y1: backKneeY, x2: backFootX, y2: backFootY, stroke: palette.backLimb, 'stroke-width': 3.1, 'stroke-linecap': 'round' });
    add('line', {
      x1: 23,
      y1: shoulderY,
      x2: 23 + s1 * 5.8 + 1,
      y2: shoulderY + 5.8 - s1 * 2.3,
      stroke: palette.backLimb,
      'stroke-width': 2.8,
      'stroke-linecap': 'round',
    });
    add('polygon', {
      points: '16.9,' + (hipY - 1.4) + ' 20.7,' + shoulderY + ' 25.4,' + shoulderY + ' 21.1,' + (hipY - 1.4),
      fill: palette.torso,
    });
    add('polygon', {
      points: '16.4,' + (hipY - 1.5) + ' 21.6,' + (hipY - 1.5) + ' 21.9,' + (hipY + 2.4) + ' 16.5,' + (hipY + 2.4),
      fill: palette.shorts,
    });
    add('line', { x1: 19, y1: hipY, x2: frontKneeX, y2: frontKneeY, stroke: palette.frontLimb, 'stroke-width': 3.8, 'stroke-linecap': 'round' });
    add('line', { x1: frontKneeX, y1: frontKneeY, x2: frontFootX, y2: frontFootY, stroke: palette.frontLimb, 'stroke-width': 3.1, 'stroke-linecap': 'round' });
    add('path', {
      d: 'M20.6,' + (11 + bounce) + ' Q13.2,' + (8.5 + bounce - s1 * 1.6) + ' 10.2,' + (13.2 + bounce + s1 * 1.6) + ' Q15.8,' + (14 + bounce) + ' 20.8,' + (12.6 + bounce) + ' Z',
      fill: palette.hair,
      stroke: 'rgba(244,239,230,0.5)',
      'stroke-width': 0.5,
    });
    add('circle', { cx: 20.8, cy: 11.8 + bounce, r: 1.4, fill: palette.tie });
    add('circle', { cx: 24.6, cy: 11.8 + bounce, r: 4.1, fill: palette.skin });
    add('path', {
      d: 'M21,' + (10.6 + bounce) + ' A4.1,4.1 0 0,1 28.4,' + (10.4 + bounce) + ' Q24.8,' + (7.4 + bounce) + ' 21,' + (10.6 + bounce) + ' Z',
      fill: palette.hair,
    });
    add('line', {
      x1: 23,
      y1: shoulderY,
      x2: 23 + s2 * 5.8 + 1.8,
      y2: shoulderY + 5.8 - s2 * 2.3,
      stroke: palette.frontLimb,
      'stroke-width': 3,
      'stroke-linecap': 'round',
    });

    return svg;
  }

  function initRace() {
    var lanesContainer = document.getElementById('race-lanes');
    var inspector = document.getElementById('race-inspector');
    var playBtn = document.getElementById('btn-race-play');
    var playIcon = document.getElementById('race-play-icon');
    var playLabelEl = document.getElementById('race-play-label');
    var resetBtn = document.getElementById('btn-race-reset');
    var yearDisplay = document.getElementById('race-year-display');
    var filterBtns = Array.prototype.slice.call(document.querySelectorAll('.race-filter-btn[data-race-filter]'));

    if (!lanesContainer || !inspector || !playBtn || !resetBtn || !yearDisplay) return;

    var isPlaying = false;
    var elapsedYears = 0;
    var clockSec = 0;
    var selectedRank = 1;
    var raceFilter = 'all';
    var laneWidth = 500;
    var lastFrameTime = null;
    var laneEls = [];

    var prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function renderInspector() {
      var sport =
        SPORTS_WAIT_DATA.find(function (item) {
          return item.rank === selectedRank;
        }) || SPORTS_WAIT_DATA[0];

      inspector.innerHTML = '';

      var topPart = htmlEl('div');
      var catRow = htmlEl('div', 'inspector-category-row');
      catRow.appendChild(htmlEl('span', 'inspector-category', sport.categoryLabel));
      topPart.appendChild(catRow);

      var titleBar = htmlEl('div', 'inspector-title-bar');
      titleBar.appendChild(htmlEl('h3', '', sport.sport));
      topPart.appendChild(titleBar);

      var statsGrid = htmlEl('div', 'inspector-stats-grid');

      var sMen = htmlEl('div');
      var lMen = htmlEl('div', 'inspector-stat-label text-blue', 'Hombres');
      var vMen = htmlEl('div', 'inspector-stat-val tabular-nums', sport.firstMenYear);
      sMen.appendChild(lMen);
      sMen.appendChild(vMen);

      var sWomen = htmlEl('div');
      var lWomen = htmlEl('div', 'inspector-stat-label text-red', 'Mujeres');
      var vWomen = htmlEl('div', 'inspector-stat-val tabular-nums', sport.firstWomenYear);
      sWomen.appendChild(lWomen);
      sWomen.appendChild(vWomen);

      var sWait = htmlEl('div');
      var lWait = htmlEl('div', 'inspector-stat-label', 'Espera');
      lWait.style.color = 'rgba(0,0,0,0.7)';
      var vWait = htmlEl('div', 'inspector-stat-val text-red tabular-nums', sport.waitYears + 'a');
      sWait.appendChild(lWait);
      sWait.appendChild(vWait);

      statsGrid.appendChild(sMen);
      statsGrid.appendChild(sWomen);
      statsGrid.appendChild(sWait);
      topPart.appendChild(statsGrid);

      var notes = htmlEl('div', 'inspector-notes');
      var p1 = htmlEl('p');
      var b1 = htmlEl('strong', '', 'Hito histórico: ');
      p1.appendChild(b1);
      p1.appendChild(document.createTextNode(sport.sportFact));

      var p2 = htmlEl('p');
      p2.style.color = 'rgba(20, 33, 61, 0.85)';
      var b2 = htmlEl('strong', '', 'Estado actual: ');
      p2.appendChild(b2);
      p2.appendChild(document.createTextNode(sport.gapNote));

      notes.appendChild(p1);
      notes.appendChild(p2);
      topPart.appendChild(notes);

      inspector.appendChild(topPart);
    }

    function updateControlsUI() {
      var currentCalendarYear = Math.round(1904 + elapsedYears);
      yearDisplay.textContent = String(currentCalendarYear);
      yearDisplay.setAttribute('aria-label', 'Año en curso: ' + currentCalendarYear);

      var label = isPlaying
        ? 'Pausar'
        : elapsedYears >= 107.95
          ? 'Repetir carrera'
          : elapsedYears <= 0.01
            ? 'Iniciar'
            : 'Reanudar';
      if (playLabelEl) {
        playLabelEl.textContent = label;
      }
      if (playIcon) {
        playIcon.innerHTML = isPlaying
          ? '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16" /><rect x="14" y="4" width="4" height="16" /></svg>'
          : '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><polygon points="6,4 20,12 6,20" /></svg>';
      }
    }

    function updateLanePositions() {
      var clampedElapsed = Math.max(0, Math.min(MAX_WAIT_YEARS, elapsedYears));
      var trackEnd = Math.max(52, laneWidth - 40);

      laneEls.forEach(function (entry) {
        var item = entry.item;
        var ratio = Math.min(1, clampedElapsed / item.waitYears);
        var isFinished = clampedElapsed >= item.waitYears;
        var xPx = 12 + ratio * (trackEnd - 12);
        var runnerState = isFinished
          ? 'finished'
          : clampedElapsed <= 0.01 && !isPlaying
            ? 'waiting'
            : 'running';

        var phaseOffset = entry.idx * 0.75;
        var runnerPhase =
          runnerState === 'finished'
            ? clockSec * 4 + phaseOffset
            : clockSec * 12 * RACE_SPEED_MULTIPLIER + phaseOffset;

        entry.runnerWrap.style.transform = 'translate3d(' + xPx.toFixed(1) + 'px, -50%, 0)';
        entry.finishLine.classList.toggle('is-finished', isFinished);

        entry.runnerWrap.innerHTML = '';
        entry.runnerWrap.appendChild(createRunnerSvg(entry.idx, runnerState, runnerPhase));

        entry.metaEl.classList.remove('is-finished', 'is-running');
        if (isFinished) {
          entry.metaEl.classList.add('is-finished');
          entry.metaEl.textContent = item.waitYears + ' años (' + item.firstWomenYear + ')';
        } else if (clampedElapsed <= 0.01 && !isPlaying) {
          entry.metaEl.textContent = item.waitYears + ' años';
        } else {
          entry.metaEl.classList.add('is-running');
          entry.metaEl.textContent = Math.min(item.waitYears, Math.floor(clampedElapsed)) + ' años';
        }
      });
    }

    function measureLaneWidth() {
      if (laneEls.length > 0 && laneEls[0].trackEl) {
        laneWidth = laneEls[0].trackEl.clientWidth || 500;
      }
    }

    function buildLanes() {
      lanesContainer.innerHTML = '';
      laneEls = [];

      var visible =
        raceFilter === 'all'
          ? SPORTS_WAIT_DATA
          : SPORTS_WAIT_DATA.filter(function (item) {
              return item.category === raceFilter;
            });

      visible.forEach(function (item, idx) {
        var isSelected = selectedRank === item.rank;
        var row = htmlEl('div', 'race-lane-row' + (isSelected ? ' is-selected' : ''));
        row.setAttribute('role', 'listitem');
        row.setAttribute('tabindex', '0');
        row.setAttribute(
          'aria-label',
          item.sport + ': ' + item.waitYears + ' años de espera (' + item.firstMenYear + ' a ' + item.firstWomenYear + ')',
        );

        function selectThis() {
          selectedRank = item.rank;
          laneEls.forEach(function (entry) {
            entry.row.classList.toggle('is-selected', entry.item.rank === selectedRank);
          });
          renderInspector();
        }

        row.addEventListener('click', selectThis);
        row.addEventListener('keydown', function (e) {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            selectThis();
          }
        });

        var nameEl = htmlEl('div', 'race-lane-name', item.sport);

        var trackEl = htmlEl('div', 'race-lane-track');
        var dashEl = htmlEl('div', 'race-lane-dash');
        dashEl.setAttribute('aria-hidden', 'true');
        var startLine = htmlEl('div', 'race-lane-start');
        startLine.setAttribute('aria-hidden', 'true');
        var finishLine = htmlEl('div', 'race-lane-finish');
        finishLine.setAttribute('aria-hidden', 'true');
        var runnerWrap = htmlEl('div', 'race-runner-wrap');

        trackEl.appendChild(dashEl);
        trackEl.appendChild(startLine);
        trackEl.appendChild(finishLine);
        trackEl.appendChild(runnerWrap);

        var metaEl = htmlEl('div', 'race-lane-meta tabular-nums', item.waitYears + ' años');

        row.appendChild(nameEl);
        row.appendChild(trackEl);
        row.appendChild(metaEl);
        lanesContainer.appendChild(row);

        laneEls.push({
          idx: idx,
          item: item,
          row: row,
          trackEl: trackEl,
          finishLine: finishLine,
          runnerWrap: runnerWrap,
          metaEl: metaEl,
        });
      });

      measureLaneWidth();
      updateLanePositions();
    }

    function tick(now) {
      if (lastFrameTime === null) {
        lastFrameTime = now;
      }
      var dt = Math.min(0.1, (now - lastFrameTime) / 1000);
      lastFrameTime = now;
      clockSec = now * 0.001;

      if (isPlaying) {
        var next = elapsedYears + (prefersReducedMotion ? 16 : 6) * RACE_SPEED_MULTIPLIER * dt;
        if (next >= MAX_WAIT_YEARS) {
          elapsedYears = MAX_WAIT_YEARS;
          isPlaying = false;
        } else {
          elapsedYears = next;
        }
        updateControlsUI();
      }

      updateLanePositions();
      window.requestAnimationFrame(tick);
    }

    playBtn.addEventListener('click', function () {
      if (elapsedYears >= 107.95) {
        elapsedYears = 0;
        isPlaying = true;
      } else {
        isPlaying = !isPlaying;
      }
      updateControlsUI();
    });

    resetBtn.addEventListener('click', function () {
      elapsedYears = 0;
      isPlaying = false;
      updateControlsUI();
      updateLanePositions();
    });

    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        raceFilter = btn.getAttribute('data-race-filter') || 'all';
        filterBtns.forEach(function (b) {
          b.classList.toggle('is-active', b === btn);
        });
        buildLanes();
      });
    });

    window.addEventListener('resize', function () {
      measureLaneWidth();
      updateLanePositions();
    });

    renderInspector();
    updateControlsUI();
    buildLanes();
    window.requestAnimationFrame(tick);
  }

  /* --------------------------------------------------------------------------
     7. PARTE 3 — HITO DE 1981 (PESTAÑAS + RETRATOS + GRÁFICO OSCURO)
     -------------------------------------------------------------------------- */

  function initPart3Disclosure() {
    var btnPioneras = document.getElementById('btn-pioneras');
    var btnImpacto = document.getElementById('btn-impacto');
    var wrap = document.getElementById('part3-disclosure-wrap');
    var panelPioneras = document.getElementById('panel-pioneras');
    var panelImpacto = document.getElementById('panel-impacto');

    if (!btnPioneras || !btnImpacto || !wrap || !panelPioneras || !panelImpacto) return;

    var activeTab = null;

    function syncTabs() {
      var hasOpen = activeTab !== null;
      wrap.hidden = !hasOpen;
      panelPioneras.hidden = activeTab !== 'pioneras';
      panelImpacto.hidden = activeTab !== 'impacto';

      btnPioneras.classList.toggle('is-active', activeTab === 'pioneras');
      btnPioneras.setAttribute('aria-expanded', activeTab === 'pioneras' ? 'true' : 'false');

      btnImpacto.classList.toggle('is-active', activeTab === 'impacto');
      btnImpacto.setAttribute('aria-expanded', activeTab === 'impacto' ? 'true' : 'false');
    }

    btnPioneras.addEventListener('click', function () {
      activeTab = activeTab === 'pioneras' ? null : 'pioneras';
      syncTabs();
    });

    btnImpacto.addEventListener('click', function () {
      activeTab = activeTab === 'impacto' ? null : 'impacto';
      syncTabs();
    });

    syncTabs();
  }

  function initPart3Chart() {
    var legendWrap = document.getElementById('part3-legend');
    var chartWrap = document.getElementById('part3-chart-wrap');
    if (!legendWrap || !chartWrap) return;

    var activeSeries = null;
    var hoveredPoint = null;
    var hoveredMilestone = false;

    var width = 960;
    var height = 370;
    var margin = { top: 24, right: 24, bottom: 48, left: 58 };
    var plotW = width - margin.left - margin.right;
    var plotH = height - margin.top - margin.bottom;

    var minYear = 1900;
    var maxYear = 2024;
    var yMax = 185;
    var yTicks = [0, 50, 100, 150];
    var xTicks = [1900, 1920, 1940, 1960, 1980, 2000, 2020];

    function xScale(year) {
      return margin.left + ((year - minYear) / (maxYear - minYear)) * plotW;
    }

    function yScale(val) {
      return margin.top + plotH - (val / yMax) * plotH;
    }

    var x1981 = xScale(1981);
    var y1981 = yScale(53);

    var legendButtons = [];
    var seriesGroups = {};

    EVOLUTION_SERIES.forEach(function (series) {
      var btn = htmlEl('button', 'part3-legend-btn');
      btn.setAttribute('type', 'button');

      var swatch = htmlEl('span', 'part3-legend-swatch');
      swatch.style.backgroundColor = series.color;
      btn.appendChild(swatch);
      btn.appendChild(htmlEl('span', '', series.label));

      btn.addEventListener('mouseenter', function () {
        activeSeries = series.key;
        syncSeriesOpacity();
      });
      btn.addEventListener('mouseleave', function () {
        activeSeries = null;
        syncSeriesOpacity();
      });
      btn.addEventListener('click', function () {
        activeSeries = activeSeries === series.key ? null : series.key;
        syncSeriesOpacity();
      });

      legendWrap.appendChild(btn);
      legendButtons.push({ key: series.key, btn: btn });
    });

    function syncSeriesOpacity() {
      legendButtons.forEach(function (entry) {
        var isDimmed = activeSeries !== null && activeSeries !== entry.key;
        entry.btn.classList.toggle('is-dimmed', isDimmed);
      });
      EVOLUTION_SERIES.forEach(function (series) {
        var g = seriesGroups[series.key];
        if (!g) return;
        var isDimmed = activeSeries !== null && activeSeries !== series.key;
        g.setAttribute('opacity', isDimmed ? '0.2' : '1');
      });
    }

    var svg = svgEl('svg', {
      viewBox: '0 0 ' + width + ' ' + height,
      role: 'img',
      'aria-label':
        'Gráfico de líneas: Evolución histórica de las pruebas olímpicas por tipo de prueba entre 1900 y 2024, destacando el hito de 1981.',
      style: 'width:100%;height:auto;display:block;overflow:visible;',
    });

    yTicks.forEach(function (tick) {
      var y = yScale(tick);
      svg.appendChild(
        svgEl('line', {
          x1: margin.left,
          x2: width - margin.right,
          y1: y,
          y2: y,
          stroke: tick === 0 ? '#FFFFFF' : '#333333',
          'stroke-width': tick === 0 ? 1.5 : 1,
          'stroke-dasharray': tick > 0 ? '2 2' : undefined,
        }),
      );
      svg.appendChild(
        svgEl(
          'text',
          {
            x: margin.left - 10,
            y: y + 4,
            'text-anchor': 'end',
            fill: '#FFFFFF',
            'font-family': 'Space Mono, monospace',
            'font-size': '11',
          },
          tick,
        ),
      );
    });

    svg.appendChild(
      svgEl('line', {
        x1: margin.left,
        x2: margin.left,
        y1: margin.top,
        y2: margin.top + plotH,
        stroke: '#FFFFFF',
        'stroke-width': 1.5,
      }),
    );

    svg.appendChild(
      svgEl(
        'text',
        {
          transform: 'rotate(-90)',
          x: -(margin.top + plotH / 2),
          y: 16,
          'text-anchor': 'middle',
          fill: '#FFFFFF',
          'font-family': 'Space Mono, monospace',
          'font-size': '11',
        },
        'Total de Pruebas',
      ),
    );

    xTicks.forEach(function (year) {
      var x = xScale(year);
      svg.appendChild(
        svgEl('line', {
          x1: x,
          x2: x,
          y1: margin.top,
          y2: margin.top + plotH,
          stroke: '#333333',
          'stroke-width': 1,
          'stroke-dasharray': '2 2',
        }),
      );
      svg.appendChild(
        svgEl('line', {
          x1: x,
          x2: x,
          y1: margin.top + plotH,
          y2: margin.top + plotH + 5,
          stroke: '#FFFFFF',
          'stroke-width': 1.5,
        }),
      );
      svg.appendChild(
        svgEl(
          'text',
          {
            x: x,
            y: margin.top + plotH + 20,
            'text-anchor': 'middle',
            fill: '#FFFFFF',
            'font-family': 'Space Mono, monospace',
            'font-size': '11',
          },
          year,
        ),
      );
    });

    svg.appendChild(
      svgEl(
        'text',
        {
          x: margin.left + plotW / 2,
          y: height - 6,
          'text-anchor': 'middle',
          fill: '#FFFFFF',
          'font-family': 'Space Mono, monospace',
          'font-size': '11',
        },
        'Año',
      ),
    );

    // Línea vertical 1981
    svg.appendChild(
      svgEl('line', {
        x1: x1981,
        x2: x1981,
        y1: margin.top,
        y2: margin.top + plotH,
        stroke: '#DC1E1E',
        'stroke-width': 2.4,
        'stroke-dasharray': '6 4',
      }),
    );

    var tooltipEl = htmlEl('div', 'chart-tooltip-light');
    tooltipEl.setAttribute('role', 'tooltip');
    tooltipEl.hidden = true;

    function updateTooltip() {
      var anchor = hoveredMilestone
        ? { cx: x1981, cy: y1981 }
        : hoveredPoint
          ? { cx: hoveredPoint.cx, cy: hoveredPoint.cy }
          : null;

      if (!anchor || (!hoveredMilestone && !hoveredPoint)) {
        tooltipEl.hidden = true;
        return;
      }

      var placeOnLeft = anchor.cx > width * 0.66;
      var verticalTranslate =
        anchor.cy < 58 ? '0%' : anchor.cy > height - 80 ? '-90%' : '-50%';

      tooltipEl.style.left = ((anchor.cx / width) * 100) + '%';
      tooltipEl.style.top = ((anchor.cy / height) * 100) + '%';
      tooltipEl.style.transform = placeOnLeft
        ? 'translate(calc(-100% - 14px), ' + verticalTranslate + ')'
        : 'translate(14px, ' + verticalTranslate + ')';

      tooltipEl.innerHTML = '';

      if (hoveredMilestone) {
        var mHead = htmlEl('div', 'tooltip-head-light');
        mHead.appendChild(htmlEl('span', 'tooltip-tag-crimson', 'Hito COI'));
        mHead.appendChild(htmlEl('span', 'tooltip-year-dark tabular-nums', '1981'));
        tooltipEl.appendChild(mHead);
        tooltipEl.appendChild(
          htmlEl('p', 'tooltip-bold-title', 'Primeras miembras del COI'),
        );
      } else if (hoveredPoint) {
        var pHead = htmlEl('div', 'tooltip-head-light tooltip-head-light--series');
        var sw = htmlEl('span', 'tooltip-swatch-bordered');
        sw.style.backgroundColor = hoveredPoint.color;
        pHead.appendChild(sw);
        pHead.appendChild(htmlEl('span', 'tooltip-series-name', hoveredPoint.label));
        tooltipEl.appendChild(pHead);

        var rowYear = htmlEl('div', 'tooltip-kv-row tabular-nums');
        rowYear.appendChild(htmlEl('span', 'tooltip-kv-key', 'Año'));
        rowYear.appendChild(htmlEl('strong', '', hoveredPoint.row.year));
        tooltipEl.appendChild(rowYear);

        var rowVal = htmlEl('div', 'tooltip-kv-row tabular-nums');
        rowVal.appendChild(htmlEl('span', 'tooltip-kv-key', 'Pruebas'));
        rowVal.appendChild(htmlEl('strong', 'tooltip-kv-big', hoveredPoint.value));
        tooltipEl.appendChild(rowVal);
      }

      tooltipEl.hidden = false;
    }

    var allDots = [];

    function syncPointHighlight() {
      allDots.forEach(function (d) {
        var isHovered =
          hoveredPoint &&
          hoveredPoint.row.year === d.year &&
          hoveredPoint.seriesKey === d.seriesKey;
        d.circle.setAttribute('r', isHovered ? '5.8' : '3.4');
        d.circle.setAttribute('stroke', isHovered ? '#FFFFFF' : 'none');
        d.circle.setAttribute('stroke-width', isHovered ? '2' : '0');
      });
    }

    EVOLUTION_SERIES.forEach(function (series) {
      var group = svgEl('g', {
        opacity: '1',
        style: 'transition: opacity 0.15s ease;',
      });
      seriesGroups[series.key] = group;

      var pathD = OLYMPIC_EVENTS_EVOLUTION.map(function (row, idx) {
        var px = xScale(row.year).toFixed(1);
        var py = yScale(row[series.key]).toFixed(1);
        return (idx === 0 ? 'M ' : 'L ') + px + ' ' + py;
      }).join(' ');

      group.appendChild(
        svgEl('path', {
          d: pathD,
          fill: 'none',
          stroke: series.color,
          'stroke-width': 2.6,
          'stroke-linejoin': 'round',
        }),
      );

      OLYMPIC_EVENTS_EVOLUTION.forEach(function (row) {
        var cx = xScale(row.year);
        var cy = yScale(row[series.key]);
        var value = row[series.key];

        var ptGroup = svgEl('g');
        var dot = svgEl('circle', {
          cx: cx,
          cy: cy,
          r: 3.4,
          fill: series.color,
          stroke: 'none',
          'stroke-width': 0,
        });
        allDots.push({ circle: dot, year: row.year, seriesKey: series.key });

        var hit = svgEl('circle', {
          cx: cx,
          cy: cy,
          r: 11,
          fill: 'transparent',
          style: 'cursor:pointer;',
          tabindex: '0',
          'aria-label': series.label + ' en ' + row.year + ': ' + value + ' pruebas',
        });

        function showThis() {
          hoveredMilestone = false;
          hoveredPoint = {
            row: row,
            seriesKey: series.key,
            label: series.label,
            color: series.color,
            value: value,
            cx: cx,
            cy: cy,
          };
          syncPointHighlight();
          updateTooltip();
        }

        function hideThis() {
          hoveredPoint = null;
          syncPointHighlight();
          updateTooltip();
        }

        hit.addEventListener('mouseenter', showThis);
        hit.addEventListener('mouseleave', hideThis);
        hit.addEventListener('focus', showThis);
        hit.addEventListener('blur', hideThis);

        ptGroup.appendChild(dot);
        ptGroup.appendChild(hit);
        group.appendChild(ptGroup);
      });

      svg.appendChild(group);
    });

    // Marcador especial 1981
    var milestoneGroup = svgEl('g', {
      style: 'cursor:pointer;',
      tabindex: '0',
      'aria-label': 'Hito 1981: Primeras miembras del COI',
    });
    milestoneGroup.appendChild(svgEl('circle', { cx: x1981, cy: y1981, r: 18, fill: 'transparent' }));
    milestoneGroup.appendChild(
      svgEl('circle', { cx: x1981, cy: y1981, r: 14, fill: 'none', stroke: '#DC1E1E', 'stroke-width': 2.6 }),
    );
    milestoneGroup.appendChild(
      svgEl('circle', { cx: x1981, cy: y1981, r: 8.5, fill: '#FCB131', stroke: '#FFFFFF', 'stroke-width': 2.5 }),
    );
    milestoneGroup.appendChild(
      svgEl(
        'text',
        {
          x: x1981 + 16,
          y: y1981 + 12,
          fill: '#DC1E1E',
          'font-family': 'Space Mono, monospace',
          'font-size': '13',
          'font-weight': '700',
        },
        '1981',
      ),
    );

    function showMilestone() {
      hoveredMilestone = true;
      hoveredPoint = null;
      syncPointHighlight();
      updateTooltip();
    }
    function hideMilestone() {
      hoveredMilestone = false;
      updateTooltip();
    }

    milestoneGroup.addEventListener('mouseenter', showMilestone);
    milestoneGroup.addEventListener('mouseleave', hideMilestone);
    milestoneGroup.addEventListener('focus', showMilestone);
    milestoneGroup.addEventListener('blur', hideMilestone);

    svg.appendChild(milestoneGroup);

    chartWrap.innerHTML = '';
    chartWrap.appendChild(svg);
    chartWrap.appendChild(tooltipEl);
  }

  /* --------------------------------------------------------------------------
     8. PARTE 4 — GRÁFICO DE ÁREAS APILADAS (1900–2024) + HITOS
     -------------------------------------------------------------------------- */

  function initPart4GrowthChart() {
    var btnEvents = document.getElementById('btn-vista-pruebas');
    var btnAthletes = document.getElementById('btn-vista-atletas');
    var legendWrap = document.getElementById('part4-legend');
    var chartWrap = document.getElementById('part4-chart-wrap');
    var clearBtn = document.getElementById('btn-clear-milestone');
    var milestoneBtns = Array.prototype.slice.call(
      document.querySelectorAll('.milestone-btn[data-milestone]'),
    );
    var detailBox = document.getElementById('milestone-detail');
    var detailTitle = document.getElementById('milestone-detail-title');
    var detailText = document.getElementById('milestone-detail-text');
    var jumpBtns = Array.prototype.slice.call(
      document.querySelectorAll('[data-jump-milestone]'),
    );

    if (!btnEvents || !btnAthletes || !legendWrap || !chartWrap) return;

    var EVENT_LINES = [
      { key: 'hombres', label: 'Pruebas masculinas', color: '#0081C8' },
      { key: 'mujeres', label: 'Pruebas femeninas', color: '#EE334E' },
      { key: 'mixtas', label: 'Pruebas mixtas', color: '#FCB131' },
      { key: 'abiertas', label: 'Pruebas abiertas', color: '#00A651' },
    ];

    var ATHLETE_LINES = [
      { key: 'womenPct', label: '% Mujeres atletas', color: '#EE334E' },
      { key: 'menPct', label: '% Hombres atletas', color: '#0081C8' },
    ];

    var view = 'events';
    var activeMilestone = null;
    var hiddenSeries = {};
    var hoveredEdition = null;

    var width = 960;
    var height = 400;
    var margin = { top: 28, right: 26, bottom: 52, left: 60 };
    var plotW = width - margin.left - margin.right;
    var plotH = height - margin.top - margin.bottom;
    var minYear = 1900;
    var maxYear = 2024;
    var xTicks = [1900, 1920, 1936, 1956, 1976, 1988, 2000, 2012, 2024];

    function xScale(year) {
      return margin.left + ((year - minYear) / (maxYear - minYear)) * plotW;
    }

    function syncMilestoneUI() {
      milestoneBtns.forEach(function (btn) {
        var key = btn.getAttribute('data-milestone');
        btn.classList.toggle('is-active', key === activeMilestone);
      });

      if (clearBtn) {
        clearBtn.hidden = !activeMilestone;
      }

      if (detailBox && detailTitle && detailText) {
        if (activeMilestone && MILESTONES[activeMilestone]) {
          var m = MILESTONES[activeMilestone];
          detailTitle.textContent = m.title;
          detailText.textContent = m.summary;
          detailBox.style.borderLeftColor = m.accent;
          detailBox.hidden = false;
        } else {
          detailBox.hidden = true;
        }
      }
    }

    function syncViewButtons() {
      btnEvents.classList.toggle('is-active', view === 'events');
      btnEvents.setAttribute('aria-selected', view === 'events' ? 'true' : 'false');
      btnAthletes.classList.toggle('is-active', view === 'athletes');
      btnAthletes.setAttribute('aria-selected', view === 'athletes' ? 'true' : 'false');
    }

    function renderLegend() {
      legendWrap.innerHTML = '';
      var lines = view === 'events' ? EVENT_LINES : ATHLETE_LINES;

      lines.forEach(function (item) {
        var isHidden = !!hiddenSeries[item.key];
        var btn = htmlEl('button', 'part4-legend-btn' + (isHidden ? ' is-hidden' : ''));
        btn.setAttribute('type', 'button');

        var sw = htmlEl('span', 'part4-legend-swatch');
        sw.style.backgroundColor = item.color;
        btn.appendChild(sw);
        btn.appendChild(htmlEl('span', '', item.label));

        btn.addEventListener('click', function () {
          hiddenSeries[item.key] = !hiddenSeries[item.key];
          renderLegend();
          renderChart();
        });

        legendWrap.appendChild(btn);
      });
    }

    function renderChart() {
      var yMax = view === 'events' ? 370 : 108;
      var yTicks = view === 'events' ? [0, 100, 200, 300, 350] : [0, 25, 50, 75, 100];

      function yScale(val) {
        return margin.top + plotH - (val / yMax) * plotH;
      }

      var activeLines = view === 'events' ? EVENT_LINES : ATHLETE_LINES;
      var visibleLines = activeLines.filter(function (s) {
        return !hiddenSeries[s.key];
      });

      var runningTotals = LIMIT_GROWTH_DATA.map(function () {
        return 0;
      });

      var stackedLayers = visibleLines.map(function (series) {
        var points = LIMIT_GROWTH_DATA.map(function (row, idx) {
          var val = row[series.key];
          var y0 = runningTotals[idx];
          var y1 = y0 + val;
          runningTotals[idx] = y1;
          return {
            year: row.year,
            x: xScale(row.year),
            y0Px: yScale(y0),
            y1Px: yScale(y1),
            val: val,
            y1: y1,
          };
        });

        var topPath = points
          .map(function (pt, i) {
            return (i === 0 ? 'M ' : 'L ') + pt.x.toFixed(1) + ' ' + pt.y1Px.toFixed(1);
          })
          .join(' ');

        var bottomPath = points
          .slice()
          .reverse()
          .map(function (pt) {
            return 'L ' + pt.x.toFixed(1) + ' ' + pt.y0Px.toFixed(1);
          })
          .join(' ');

        var areaPath = points.length > 0 ? topPath + ' ' + bottomPath + ' Z' : '';

        return {
          series: series,
          points: points,
          topPath: topPath,
          areaPath: areaPath,
        };
      });

      var svg = svgEl('svg', {
        viewBox: '0 0 ' + width + ' ' + height,
        role: 'img',
        'aria-label':
          'Gráfico de áreas apiladas sobre la evolución de pruebas y participación femenina olímpica de 1900 a 2024',
        style: 'width:100%;height:auto;display:block;overflow:visible;',
      });

      // Grid horizontal + Y ticks
      yTicks.forEach(function (tick) {
        var y = yScale(tick);
        svg.appendChild(
          svgEl('line', {
            x1: margin.left,
            x2: width - margin.right,
            y1: y,
            y2: y,
            stroke: tick === 0 ? '#000000' : '#d6cebe',
            'stroke-width': tick === 0 ? 1.8 : 1,
            'stroke-dasharray': tick > 0 ? '3 3' : undefined,
          }),
        );
        svg.appendChild(
          svgEl(
            'text',
            {
              x: margin.left - 10,
              y: y + 4,
              'text-anchor': 'end',
              fill: '#000000',
              'font-family': 'Space Mono, monospace',
              'font-size': '11',
            },
            view === 'athletes' ? tick + '%' : tick,
          ),
        );
      });

      // Eje X grid + ticks
      xTicks.forEach(function (year) {
        var x = xScale(year);
        svg.appendChild(
          svgEl('line', {
            x1: x,
            x2: x,
            y1: margin.top,
            y2: margin.top + plotH,
            stroke: '#e2dacb',
            'stroke-width': 1,
          }),
        );
        svg.appendChild(
          svgEl('line', {
            x1: x,
            x2: x,
            y1: margin.top + plotH,
            y2: margin.top + plotH + 5,
            stroke: '#000000',
            'stroke-width': 1.6,
          }),
        );
        svg.appendChild(
          svgEl(
            'text',
            {
              x: x,
              y: margin.top + plotH + 20,
              'text-anchor': 'middle',
              fill: '#000000',
              'font-family': 'Space Mono, monospace',
              'font-size': '11',
              'font-weight': year === 2000 || year === 2024 ? '700' : '400',
            },
            year,
          ),
        );
      });

      // Áreas apiladas
      stackedLayers.forEach(function (layer) {
        var g = svgEl('g');
        g.appendChild(
          svgEl('path', {
            d: layer.areaPath,
            fill: layer.series.color,
            'fill-opacity': 0.88,
          }),
        );
        g.appendChild(
          svgEl('path', {
            d: layer.topPath,
            fill: 'none',
            stroke: '#000000',
            'stroke-width': 1.6,
            'stroke-linejoin': 'round',
          }),
        );
        svg.appendChild(g);
      });

      // Banda de hito activo
      if (activeMilestone && MILESTONES[activeMilestone]) {
        var meta = MILESTONES[activeMilestone];
        var hsX = xScale(meta.range[0]);
        var heX = xScale(meta.range[1]);
        var rectX = Math.max(margin.left, hsX - 8);
        var rectW = Math.max(20, heX - hsX + 16);

        var bandG = svgEl('g', { 'pointer-events': 'none' });
        bandG.appendChild(
          svgEl('rect', {
            x: rectX,
            y: margin.top,
            width: rectW,
            height: plotH,
            fill: meta.accent,
            'fill-opacity': 0.18,
            stroke: '#000000',
            'stroke-width': 1.8,
            'stroke-dasharray': '5 4',
          }),
        );
        bandG.appendChild(
          svgEl('rect', {
            x: rectX + rectW / 2 - 44,
            y: margin.top + 4,
            width: 88,
            height: 16,
            fill: '#000000',
          }),
        );
        bandG.appendChild(
          svgEl(
            'text',
            {
              x: rectX + rectW / 2,
              y: margin.top + 15.5,
              'text-anchor': 'middle',
              fill: '#FCB131',
              'font-family': 'Space Mono, monospace',
              'font-size': '9.5',
              'font-weight': '700',
            },
            meta.range[0] === meta.range[1]
              ? meta.range[0]
              : meta.range[0] + '–' + meta.range[1],
          ),
        );
        svg.appendChild(bandG);
      }

      // Línea de referencia (300 pruebas o 50% paridad)
      var refG = svgEl('g', { 'pointer-events': 'none' });
      if (view === 'events') {
        var y300 = yScale(300);
        refG.appendChild(
          svgEl('line', {
            x1: margin.left,
            x2: width - margin.right,
            y1: y300,
            y2: y300,
            stroke: '#000000',
            'stroke-width': 1.6,
            'stroke-dasharray': '6 4',
          }),
        );
        refG.appendChild(
          svgEl('rect', {
            x: margin.left + 8,
            y: y300 - 18,
            width: 172,
            height: 16,
            fill: '#FCB131',
            stroke: '#000000',
            'stroke-width': 1.2,
          }),
        );
        refG.appendChild(
          svgEl(
            'text',
            {
              x: margin.left + 94,
              y: y300 - 6.5,
              'text-anchor': 'middle',
              fill: '#000000',
              'font-family': 'Space Mono, monospace',
              'font-size': '9.5',
              'font-weight': '700',
            },
            'TECHO OPERATIVO · 300',
          ),
        );
      } else {
        var y50 = yScale(50);
        refG.appendChild(
          svgEl('line', {
            x1: margin.left,
            x2: width - margin.right,
            y1: y50,
            y2: y50,
            stroke: '#000000',
            'stroke-width': 1.6,
            'stroke-dasharray': '6 4',
          }),
        );
        refG.appendChild(
          svgEl('rect', {
            x: margin.left + 8,
            y: y50 - 18,
            width: 126,
            height: 16,
            fill: '#FCB131',
            stroke: '#000000',
            'stroke-width': 1.2,
          }),
        );
        refG.appendChild(
          svgEl(
            'text',
            {
              x: margin.left + 71,
              y: y50 - 6.5,
              'text-anchor': 'middle',
              fill: '#000000',
              'font-family': 'Space Mono, monospace',
              'font-size': '9.5',
              'font-weight': '700',
            },
            'PARIDAD 50,0%',
          ),
        );
      }
      svg.appendChild(refG);

      // Ejes principales y etiquetas
      svg.appendChild(
        svgEl('line', {
          x1: margin.left,
          x2: margin.left,
          y1: margin.top,
          y2: margin.top + plotH,
          stroke: '#000000',
          'stroke-width': 1.8,
        }),
      );
      svg.appendChild(
        svgEl('line', {
          x1: margin.left,
          x2: width - margin.right,
          y1: margin.top + plotH,
          y2: margin.top + plotH,
          stroke: '#000000',
          'stroke-width': 1.8,
        }),
      );
      svg.appendChild(
        svgEl(
          'text',
          {
            transform: 'rotate(-90)',
            x: -(margin.top + plotH / 2),
            y: 16,
            'text-anchor': 'middle',
            fill: '#000000',
            'font-family': 'Space Mono, monospace',
            'font-size': '11',
            'font-weight': '700',
          },
          view === 'events' ? 'Total acumulado de pruebas' : '% de atletas acreditados',
        ),
      );
      svg.appendChild(
        svgEl(
          'text',
          {
            x: margin.left + plotW / 2,
            y: height - 8,
            'text-anchor': 'middle',
            fill: '#000000',
            'font-family': 'Space Mono, monospace',
            'font-size': '11',
            'font-weight': '700',
          },
          'Edición olímpica (1900–2024)',
        ),
      );

      // Marcador vertical Sídney 2000
      var x2000 = xScale(2000);
      var sydneyG = svgEl('g', { 'pointer-events': 'none' });
      sydneyG.appendChild(
        svgEl('line', {
          x1: x2000,
          x2: x2000,
          y1: margin.top,
          y2: margin.top + plotH,
          stroke: '#000000',
          'stroke-width': 1.8,
          'stroke-dasharray': '4 4',
        }),
      );
      sydneyG.appendChild(
        svgEl('rect', {
          x: x2000 - 56,
          y: margin.top + 4,
          width: 112,
          height: 17,
          fill: '#FCB131',
          stroke: '#000000',
          'stroke-width': 1.4,
        }),
      );
      sydneyG.appendChild(
        svgEl(
          'text',
          {
            x: x2000,
            y: margin.top + 16,
            'text-anchor': 'middle',
            fill: '#000000',
            'font-family': 'Space Mono, monospace',
            'font-size': '9.5',
            'font-weight': '700',
          },
          'SÍDNEY 2000 · TECHO',
        ),
      );
      svg.appendChild(sydneyG);

      // Grupo de guía al hacer hover
      var hoverGuideG = svgEl('g', { 'pointer-events': 'none' });
      svg.appendChild(hoverGuideG);

      // Tooltip flotante oscuro
      var tooltipEl = htmlEl('div', 'chart-tooltip-dark');
      tooltipEl.setAttribute('role', 'tooltip');
      tooltipEl.hidden = true;

      function updateHoverUI() {
        hoverGuideG.innerHTML = '';
        if (!hoveredEdition) {
          tooltipEl.hidden = true;
          return;
        }

        hoverGuideG.appendChild(
          svgEl('line', {
            x1: hoveredEdition.cx,
            x2: hoveredEdition.cx,
            y1: margin.top,
            y2: margin.top + plotH,
            stroke: '#000000',
            'stroke-width': 1.6,
            'stroke-dasharray': '3 2',
          }),
        );

        stackedLayers.forEach(function (layer) {
          var pt = layer.points.find(function (p) {
            return p.year === hoveredEdition.row.year;
          });
          if (!pt) return;
          hoverGuideG.appendChild(
            svgEl('circle', {
              cx: pt.x,
              cy: pt.y1Px,
              r: 4.8,
              fill: layer.series.color,
              stroke: '#000000',
              'stroke-width': 2,
            }),
          );
        });

        var placeTooltipLeft = hoveredEdition.cx > width * 0.62;
        var verticalTranslate =
          hoveredEdition.cy < 90
            ? '0%'
            : hoveredEdition.cy > height - 110
              ? '-90%'
              : '-50%';

        tooltipEl.style.left = ((hoveredEdition.cx / width) * 100) + '%';
        tooltipEl.style.top = ((hoveredEdition.cy / height) * 100) + '%';
        tooltipEl.style.transform = placeTooltipLeft
          ? 'translate(calc(-100% - 14px), ' + verticalTranslate + ')'
          : 'translate(14px, ' + verticalTranslate + ')';

        tooltipEl.innerHTML = '';

        var head = htmlEl('div', 'tooltip-head-dark');
        head.appendChild(htmlEl('span', 'tooltip-city-yellow', hoveredEdition.row.city));
        head.appendChild(htmlEl('span', 'tooltip-year-white tabular-nums', hoveredEdition.row.year));
        tooltipEl.appendChild(head);

        var rows = htmlEl('div', 'tooltip-dark-rows tabular-nums');

        function addRow(color, text, value) {
          var r = htmlEl('div', 'tooltip-dark-row');
          var lbl = htmlEl('span', 'tooltip-dark-label');
          var sw = htmlEl('span', 'tooltip-dark-swatch');
          sw.style.backgroundColor = color;
          lbl.appendChild(sw);
          lbl.appendChild(document.createTextNode(text));
          r.appendChild(lbl);
          r.appendChild(htmlEl('strong', '', value));
          rows.appendChild(r);
        }

        if (view === 'events') {
          addRow('#0081C8', 'Masculinas', hoveredEdition.row.hombres);
          addRow('#EE334E', 'Femeninas', hoveredEdition.row.mujeres);
          addRow('#FCB131', 'Mixtas', hoveredEdition.row.mixtas);
          addRow('#00A651', 'Abiertas', hoveredEdition.row.abiertas);

          var tot = htmlEl('div', 'tooltip-dark-total');
          tot.appendChild(htmlEl('span', 'tooltip-dark-total-label', 'Total pruebas'));
          tot.appendChild(htmlEl('strong', '', hoveredEdition.row.total));
          rows.appendChild(tot);
        } else {
          addRow('#EE334E', 'Mujeres', hoveredEdition.row.womenPct.toFixed(1).replace('.', ',') + '%');
          addRow('#0081C8', 'Hombres', hoveredEdition.row.menPct.toFixed(1).replace('.', ',') + '%');
        }

        tooltipEl.appendChild(rows);
        tooltipEl.hidden = false;
      }

      // Rectángulos interactivos por edición olímpica
      LIMIT_GROWTH_DATA.forEach(function (row, idx) {
        var cx = xScale(row.year);
        var prevX = idx > 0 ? xScale(LIMIT_GROWTH_DATA[idx - 1].year) : margin.left;
        var nextX =
          idx < LIMIT_GROWTH_DATA.length - 1
            ? xScale(LIMIT_GROWTH_DATA[idx + 1].year)
            : width - margin.right;
        var leftBound = idx === 0 ? margin.left : (prevX + cx) / 2;
        var rightBound =
          idx === LIMIT_GROWTH_DATA.length - 1 ? width - margin.right : (cx + nextX) / 2;

        var anchorValue = view === 'events' ? runningTotals[idx] : row.womenPct;
        var cy = yScale(anchorValue);

        var hit = svgEl('rect', {
          x: leftBound,
          y: margin.top,
          width: Math.max(8, rightBound - leftBound),
          height: plotH,
          fill: 'transparent',
          style: 'cursor:pointer;',
          tabindex: '0',
          'aria-label':
            row.city +
            ' ' +
            row.year +
            ': ' +
            (view === 'events'
              ? row.hombres +
                ' masculinas, ' +
                row.mujeres +
                ' femeninas, ' +
                row.mixtas +
                ' mixtas, ' +
                row.abiertas +
                ' abiertas (total ' +
                row.total +
                ')'
              : row.womenPct + '% mujeres, ' + row.menPct + '% hombres'),
        });

        function onEnter() {
          hoveredEdition = { row: row, cx: cx, cy: cy };
          updateHoverUI();
        }

        function onLeave() {
          hoveredEdition = null;
          updateHoverUI();
        }

        hit.addEventListener('mouseenter', onEnter);
        hit.addEventListener('mouseleave', onLeave);
        hit.addEventListener('focus', onEnter);
        hit.addEventListener('blur', onLeave);

        svg.appendChild(hit);
      });

      chartWrap.innerHTML = '';
      chartWrap.appendChild(svg);
      chartWrap.appendChild(tooltipEl);
    }

    function selectMilestone(key, jumpToChart) {
      if (!jumpToChart && activeMilestone === key) {
        activeMilestone = null;
      } else {
        activeMilestone = key;
        if (MILESTONES[key] && MILESTONES[key].preferredView) {
          view = MILESTONES[key].preferredView;
          syncViewButtons();
          renderLegend();
        }
      }

      syncMilestoneUI();
      renderChart();

      if (jumpToChart) {
        var chartSection = document.getElementById('visualizacion');
        if (chartSection) {
          chartSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    }

    btnEvents.addEventListener('click', function () {
      if (view === 'events') return;
      view = 'events';
      hoveredEdition = null;
      syncViewButtons();
      renderLegend();
      renderChart();
    });

    btnAthletes.addEventListener('click', function () {
      if (view === 'athletes') return;
      view = 'athletes';
      hoveredEdition = null;
      syncViewButtons();
      renderLegend();
      renderChart();
    });

    if (clearBtn) {
      clearBtn.addEventListener('click', function () {
        activeMilestone = null;
        syncMilestoneUI();
        renderChart();
      });
    }

    milestoneBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var key = btn.getAttribute('data-milestone');
        if (key) {
          selectMilestone(key, false);
        }
      });
    });

    jumpBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var key = btn.getAttribute('data-jump-milestone');
        if (key) {
          selectMilestone(key, true);
        }
      });
    });

    syncViewButtons();
    syncMilestoneUI();
    renderLegend();
    renderChart();
  }

  /* --------------------------------------------------------------------------
     9. INICIALIZACIÓN GLOBAL
     -------------------------------------------------------------------------- */

  document.addEventListener('DOMContentLoaded', function () {
    initMasthead();
    initPart1BarChart();
    initRace();
    initPart3Disclosure();
    initPart3Chart();
    initPart4GrowthChart();
  });
})();
