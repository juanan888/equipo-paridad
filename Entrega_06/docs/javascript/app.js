import {
  ASYMMETRIES_DATA,
  COLLAGE_TILES,
  CUT_EVENTS_DATA,
  HISTORICAL_SERIES,
  PERSON_PROFILES,
  SCROLLY_MILESTONES,
  SPORTS_DATA,
} from './data.js';
import { ALTAIR_CHARTS } from './altair-charts.js';

const SVG_NS = 'http://www.w3.org/2000/svg';
const PREFERS_REDUCED_MOTION =
  typeof window !== 'undefined' &&
  window.matchMedia &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function loadScript(src) {
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = src;
    script.onload = resolve;
    script.onerror = () => reject(new Error(`No se pudo cargar ${src}`));
    document.head.appendChild(script);
  });
}

async function loadVegaEmbed() {
  if (!window.vega) await loadScript('https://cdn.jsdelivr.net/npm/vega@6');
  if (!window.vegaLite) await loadScript('https://cdn.jsdelivr.net/npm/vega-lite@6.4.1');
  if (!window.vegaEmbed) await loadScript('https://cdn.jsdelivr.net/npm/vega-embed@7');
  if (typeof window.vegaEmbed !== 'function') {
    throw new Error('Vega-Embed no está disponible después de cargar sus dependencias.');
  }
  return window.vegaEmbed;
}

function createParisEventsChartSpec() {
  const spec = JSON.parse(JSON.stringify(ALTAIR_CHARTS.parisEvents));
  const dataset = spec.datasets[spec.data.name];
  const labels = {
    'N°PRUEBAS HOMBRES': 'Masculinas',
    'N° PRUEBAS MUJERES': 'Femeninas',
  };
  const categories = ['Masculinas', 'Femeninas', 'Mixtas'];
  const colors = ['#0081c8', '#ee334e', '#00a651'];

  dataset.forEach((row) => {
    row['Pruebas por género'] = labels[row['Pruebas por género']] || row['Pruebas por género'];
  });
  dataset.push({ 'Pruebas por género': 'Mixtas', 'Cantidad de pruebas': 20 });

  spec.layer[0].encoding.color = {
    field: 'Pruebas por género',
    type: 'nominal',
    scale: { domain: categories, range: colors },
    legend: null,
  };
  spec.layer.forEach((layer) => {
    layer.encoding.x.sort = categories;
    layer.encoding.x.axis = { labelAngle: 0, labelPadding: 8 };
    layer.encoding.x.title = null;
    layer.encoding.y.title = null;
  });
  spec.title = null;
  spec.width = 'container';
  spec.height = 240;
  spec.$schema = 'https://vega.github.io/schema/vega-lite/v6.4.1.json';
  spec.autosize = { type: 'fit', contains: 'padding', resize: true };
  return spec;
}

function initAltairCharts() {
  const charts = [
    { id: 'paris-events-altair-chart', spec: createParisEventsChartSpec() },
  ]
    .map((chart) => ({ ...chart, element: document.getElementById(chart.id) }))
    .filter((chart) => chart.element);

  if (!charts.length) return;

  loadVegaEmbed()
    .then((vegaEmbed) =>
      Promise.all(
        charts.map(({ element, spec }) => {
          const responsiveSpec = JSON.parse(JSON.stringify(spec));
          if (responsiveSpec.width !== 'container') responsiveSpec.width = 'container';
          responsiveSpec.autosize = { type: 'fit', contains: 'padding', resize: true };
          return vegaEmbed(element, responsiveSpec, {
            actions: false,
            renderer: 'svg',
            width: 'container',
          }).catch((error) => {
            console.error('Error al renderizar un gráfico de Altair:', error);
            element.textContent = `No se pudo mostrar el gráfico: ${error.message}`;
            element.classList.add('altair-chart-error');
          });
        })
      )
    )
    .catch((error) => {
      console.error('Error al cargar Altair/Vega:', error);
      charts.forEach(({ element }) => {
        element.textContent = `No se pudo cargar el gráfico: ${error.message}`;
        element.classList.add('altair-chart-error');
      });
    });
}

function createSvgEl(tag, attrs = {}) {
  const el = document.createElementNS(SVG_NS, tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v !== undefined && v !== null) {
      el.setAttribute(k, String(v));
    }
  }
  return el;
}

/* ==========================================================================
   1. PORTADA COLLAGE Y CORREDORA ANIMADA
   ========================================================================== */

const TRAIL_COLORS = ['#0081C8', '#FCB131', '#000000', '#00A651', '#EE334E'];

function renderRunnerSvg(container, phase) {
  const s1 = Math.sin(phase);
  const s2 = Math.sin(phase + Math.PI);
  const bounce = Math.abs(Math.cos(phase)) * -9;

  const hipX = 148;
  const hipY = 186 + bounce;
  const shoulderX = 168;
  const shoulderY = 104 + bounce;

  const bKneeX = hipX + s2 * 44 + 8;
  const bKneeY = hipY + 54 - Math.max(0, s2) * 20;
  const bFootX = bKneeX + Math.sin(phase + Math.PI - 0.85) * 38 - 10;
  const bFootY = Math.min(318, bKneeY + 58 - Math.max(0, -s2) * 16);

  const fKneeX = hipX + s1 * 44 + 10;
  const fKneeY = hipY + 54 - Math.max(0, s1) * 20;
  const fFootX = fKneeX + Math.sin(phase - 0.85) * 38 - 10;
  const fFootY = Math.min(318, fKneeY + 58 - Math.max(0, -s1) * 16);

  const bElbowX = shoulderX + s1 * 34 - 4;
  const bElbowY = shoulderY + 34 - s1 * 10;
  const bHandX = bElbowX + 18 + s1 * 18;
  const bHandY = bElbowY - 14 - s1 * 14;

  const fElbowX = shoulderX + s2 * 34 + 6;
  const fElbowY = shoulderY + 34 - s2 * 10;
  const fHandX = fElbowX + 20 + s2 * 18;
  const fHandY = fElbowY - 16 - s2 * 14;

  const headX = 180;
  const headY = 64 + bounce;

  const trails = TRAIL_COLORS.map((color, i) => {
    const yBase = 62 + i * 54 + bounce * 0.35;
    const wave = Math.sin(phase + i * 0.9) * 8;
    return `<path d="M10,${yBase} Q60,${yBase + wave} 112,${yBase - wave * 0.4}" fill="none" stroke="${color}" stroke-width="6.5" stroke-linecap="round" opacity="0.92" />`;
  }).join('');

  container.innerHTML = `
    <svg viewBox="0 0 280 340" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      ${trails}
      <ellipse cx="152" cy="328" rx="56" ry="8" fill="rgba(0,0,0,0.35)" />
      <polyline points="${shoulderX},${shoulderY} ${bElbowX},${bElbowY} ${bHandX},${bHandY}" fill="none" stroke="#000000" stroke-width="22" stroke-linecap="round" stroke-linejoin="round" />
      <polyline points="${shoulderX},${shoulderY} ${bElbowX},${bElbowY} ${bHandX},${bHandY}" fill="none" stroke="#8E5A3C" stroke-width="15" stroke-linecap="round" stroke-linejoin="round" />
      <polyline points="${hipX},${hipY} ${bKneeX},${bKneeY} ${bFootX},${bFootY}" fill="none" stroke="#000000" stroke-width="28" stroke-linecap="round" stroke-linejoin="round" />
      <polyline points="${hipX},${hipY} ${bKneeX},${bKneeY} ${bFootX},${bFootY}" fill="none" stroke="#8E5A3C" stroke-width="20" stroke-linecap="round" stroke-linejoin="round" />
      <ellipse cx="${bFootX + 8}" cy="${bFootY + 4}" rx="17" ry="8" fill="#0081C8" stroke="#000000" stroke-width="3" />
      <polygon points="${hipX - 18},${hipY - 8} ${shoulderX - 16},${shoulderY - 6} ${shoulderX + 20},${shoulderY - 4} ${hipX + 16},${hipY - 8}" fill="#EE334E" stroke="#000000" stroke-width="3.5" stroke-linejoin="round" />
      <polygon points="${hipX - 12},${hipY - 34} ${hipX + 18},${hipY - 34} ${hipX + 16},${hipY - 22} ${hipX - 14},${hipY - 22}" fill="#FFFFFF" stroke="#000000" stroke-width="2" />
      <polygon points="${hipX - 20},${hipY - 9} ${hipX + 19},${hipY - 9} ${hipX + 22},${hipY + 20} ${hipX - 20},${hipY + 20}" fill="#14213D" stroke="#000000" stroke-width="3.5" stroke-linejoin="round" />
      <polyline points="${hipX},${hipY} ${fKneeX},${fKneeY} ${fFootX},${fFootY}" fill="none" stroke="#000000" stroke-width="30" stroke-linecap="round" stroke-linejoin="round" />
      <polyline points="${hipX},${hipY} ${fKneeX},${fKneeY} ${fFootX},${fFootY}" fill="none" stroke="#C58B65" stroke-width="22" stroke-linecap="round" stroke-linejoin="round" />
      <ellipse cx="${fFootX + 9}" cy="${fFootY + 4}" rx="18" ry="8.5" fill="#FCB131" stroke="#000000" stroke-width="3" />
      <path d="M${headX - 22},${headY - 6} Q${headX - 72},${headY - 26 - s1 * 12} ${headX - 94},${headY + 12 + s1 * 12} Q${headX - 54},${headY + 16} ${headX - 20},${headY + 6} Z" fill="#1B1412" stroke="#000000" stroke-width="3" stroke-linejoin="round" />
      <circle cx="${headX - 22}" cy="${headY - 1}" r="7" fill="#FCB131" stroke="#000000" stroke-width="2.5" />
      <circle cx="${headX}" cy="${headY}" r="25" fill="#C58B65" stroke="#000000" stroke-width="3.5" />
      <path d="M${headX - 24},${headY - 6} A25,25 0 0,1 ${headX + 24},${headY - 8} Q${headX + 2},${headY - 28} ${headX - 24},${headY - 6} Z" fill="#1B1412" stroke="#000000" stroke-width="2.5" />
      <polyline points="${shoulderX},${shoulderY} ${fElbowX},${fElbowY} ${fHandX},${fHandY}" fill="none" stroke="#000000" stroke-width="23" stroke-linecap="round" stroke-linejoin="round" />
      <polyline points="${shoulderX},${shoulderY} ${fElbowX},${fElbowY} ${fHandX},${fHandY}" fill="none" stroke="#C58B65" stroke-width="16" stroke-linecap="round" stroke-linejoin="round" />
    </svg>
  `;
}

function initIntroCollage() {
  const introEl = document.getElementById('intro-collage');
  const mosaicEl = document.getElementById('intro-mosaic');
  const enterBtn = document.getElementById('enter-webstory-btn');
  const runnerStage = document.getElementById('intro-runner-stage');
  const runnerActor = document.getElementById('intro-runner-actor');
  const masthead = document.getElementById('masthead');
  const mainEl = document.getElementById('webstory-main');
  const footerEl = document.getElementById('site-footer');

  if (!introEl || !mosaicEl || !enterBtn) return;

  mosaicEl.innerHTML = COLLAGE_TILES.map((tile) => {
    const transformStyle = tile.scale ? `; transform: scale(${tile.scale});` : '';
    const imageMarkup = tile.src
      ? `<img
          src="${tile.src}"
          alt=""
          referrerpolicy="no-referrer"
          style="object-position: ${tile.objectPosition}${transformStyle}"
        />`
      : '<div class="collage-tile-placeholder" aria-hidden="true">Imagen pendiente</div>';
    return `
      <figure class="collage-tile">
        ${imageMarkup}
        <figcaption class="collage-era">${tile.caption}</figcaption>
      </figure>
    `;
  }).join('');

  let isOpening = false;

  const completeIntro = () => {
    introEl.classList.add('is-hidden');
    document.body.classList.remove('is-intro-locked');
    [masthead, mainEl, footerEl].forEach((el) => {
      if (el) {
        el.removeAttribute('inert');
        el.removeAttribute('aria-hidden');
      }
    });
    window.requestAnimationFrame(() => {
      window.dispatchEvent(new Event('resize'));
      window.dispatchEvent(new Event('scroll'));
      const apertura = document.getElementById('apertura');
      if (apertura) apertura.focus({ preventScroll: true });
    });
  };

  enterBtn.addEventListener('click', () => {
    if (isOpening) return;
    isOpening = true;
    introEl.classList.add('is-opening');
    window.scrollTo({ top: 0, behavior: 'auto' });

    if (PREFERS_REDUCED_MOTION) {
      if (runnerStage && runnerActor) {
        runnerStage.hidden = false;
        runnerActor.style.left = '50%';
        renderRunnerSvg(runnerActor, Math.PI / 4);
      }
      mosaicEl.style.transition = 'opacity 280ms ease';
      mosaicEl.style.opacity = '0';
      window.setTimeout(completeIntro, 1400);
      return;
    }

    if (runnerStage && runnerActor) {
      runnerStage.hidden = false;
      renderRunnerSvg(runnerActor, 0);
    }

    const DURATION = 3000;
    let startTime = null;

    const frame = (now) => {
      if (startTime === null) startTime = now;
      const elapsedMs = now - startTime;
      const p = Math.min(1, elapsedMs / DURATION);
      const smooth = 0.72 * p + 0.28 * (p * p * (3 - 2 * p));

      const runnerLeftPct = -12 + smooth * 124;
      const wipePct = Math.max(0, Math.min(100, runnerLeftPct));
      const clip = `inset(0 0 0 ${wipePct.toFixed(3)}%)`;

      mosaicEl.style.clipPath = clip;
      mosaicEl.style.setProperty('-webkit-clip-path', clip);

      if (runnerActor) {
        runnerActor.style.left = `${runnerLeftPct.toFixed(3)}%`;
        renderRunnerSvg(runnerActor, (elapsedMs / 1000) * 14);
      }

      if (p < 1) {
        window.requestAnimationFrame(frame);
      } else {
        completeIntro();
      }
    };

    window.requestAnimationFrame(frame);
  });
}

/* ==========================================================================
   2. MASTHEAD, BARRA DE PROGRESO Y NAVEGACIÓN SUAVE
   ========================================================================== */

function initMasthead() {
  const progressBar = document.getElementById('read-progress-bar');
  const navButtons = Array.from(document.querySelectorAll('.nav-pill[data-target]'));
  const brandLink = document.querySelector('[data-scroll-to="apertura"]');
  const backToTop = document.getElementById('back-to-top');

  const scrollToId = (id) => {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: PREFERS_REDUCED_MOTION ? 'auto' : 'smooth' });
    }
  };

  navButtons.forEach((btn) => {
    btn.addEventListener('click', () => scrollToId(btn.getAttribute('data-target')));
  });

  if (brandLink) {
    brandLink.addEventListener('click', (e) => {
      e.preventDefault();
      scrollToId('apertura');
    });
  }

  if (backToTop) {
    backToTop.addEventListener('click', (e) => {
      e.preventDefault();
      scrollToId('apertura');
    });
  }

  const updateScrollUI = () => {
    const docH = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docH > 0 ? Math.min(100, Math.max(0, (window.scrollY / docH) * 100)) : 0;
    if (progressBar) {
      progressBar.style.width = `${pct}%`;
    }

    const scrollRef = window.scrollY + 140;
    let current = navButtons[0]?.getAttribute('data-target') || 'apertura';
    for (const btn of navButtons) {
      const id = btn.getAttribute('data-target');
      const el = id ? document.getElementById(id) : null;
      if (el && el.offsetTop <= scrollRef) {
        current = id;
      }
    }

    navButtons.forEach((btn) => {
      btn.classList.toggle('is-active', btn.getAttribute('data-target') === current);
    });
  };

  updateScrollUI();
  window.addEventListener('scroll', updateScrollUI, { passive: true });
}

/* ==========================================================================
   3. REVELACIÓN AL BAJAR, NÚMEROS Y BARRAS ANIMADAS
   ========================================================================== */

function animateCounter(el) {
  if (el.dataset.animated === 'true') return;
  el.dataset.animated = 'true';

  const target = Number(el.dataset.target || '0');
  const format = el.dataset.format || 'int';
  const suffix = el.dataset.suffix || '';
  const duration = 950;

  const formatVal = (val) =>
    (format === 'es-thousands' ? val.toLocaleString('es-ES') : String(val)) + suffix;

  if (PREFERS_REDUCED_MOTION) {
    el.textContent = formatVal(target);
    return;
  }

  const start = performance.now();
  const tick = (now) => {
    const progress = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = formatVal(Math.round(target * eased));
    if (progress < 1) {
      window.requestAnimationFrame(tick);
    } else {
      el.textContent = formatVal(target);
    }
  };
  window.requestAnimationFrame(tick);
}

function initScrollChoreography() {
  const reveals = Array.from(document.querySelectorAll('.scroll-reveal'));
  const counters = Array.from(document.querySelectorAll('[data-animate-number]'));
  const bars = Array.from(document.querySelectorAll('[data-bar-fill]'));

  if (!('IntersectionObserver' in window) || PREFERS_REDUCED_MOTION) {
    reveals.forEach((el) => el.classList.add('is-visible'));
    bars.forEach((el) => el.classList.add('is-visible'));
    counters.forEach((el) => animateCounter(el));
    return;
  }

  const revealObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.12 }
  );
  reveals.forEach((el) => revealObserver.observe(el));

  const metricObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          if (entry.target.hasAttribute('data-animate-number')) {
            animateCounter(entry.target);
          } else {
            entry.target.classList.add('is-visible');
          }
          metricObserver.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.45 }
  );
  counters.forEach((el) => metricObserver.observe(el));
  bars.forEach((el) => metricObserver.observe(el));
}

/* ==========================================================================
   4. RESPALDO SVG PARA LÁMINAS DE ARCHIVO
   ========================================================================== */

function getFallbackSvgMarkup(key) {
  if (key === 'paris') {
    return `
      <svg viewBox="0 0 600 380" class="plate-fallback" preserveAspectRatio="xMidYMid slice" aria-label="Ceremonia de apertura de los Juegos Olímpicos de París 2024 sobre el río Sena">
        <defs>
          <linearGradient id="paris-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#0f172a" />
            <stop offset="58%" stop-color="#1e3a5f" />
            <stop offset="100%" stop-color="#162036" />
          </linearGradient>
        </defs>
        <rect width="600" height="380" fill="url(#paris-sky)" />
        <g transform="translate(300, 32)" opacity="0.24">
          <path d="M0 0 L-6 58 L-20 135 L-46 196 L-24 196 C-16 172 16 172 24 196 L46 196 L20 135 L6 58 Z" fill="#FCB131" />
        </g>
        <path d="M0 245 Q150 225 300 245 T600 240 L600 380 L0 380 Z" fill="#0d1b30" />
        <g transform="translate(300, 178)">
          <circle cx="0" cy="0" r="88" fill="#111111" stroke="#FCB131" stroke-width="3" />
          <path d="M0,-76 A76,76 0 0,0 0,76 Z" fill="#0081C8" opacity="0.9" />
          <path d="M0,-76 A76,76 0 0,1 0,76 Z" fill="#EE334E" opacity="0.9" />
          <line x1="0" y1="-84" x2="0" y2="84" stroke="#FFFFFF" stroke-width="2.5" />
          <text x="-38" y="8" text-anchor="middle" fill="#FFFFFF" font-family="Anton, sans-serif" font-size="30">50%</text>
          <text x="38" y="8" text-anchor="middle" fill="#FFFFFF" font-family="Anton, sans-serif" font-size="30">50%</text>
        </g>
      </svg>`;
  }

  if (key === 'baden') {
    return `
      <svg viewBox="0 0 900 380" class="plate-fallback" preserveAspectRatio="xMidYMid slice" aria-label="XI Congreso Olímpico de 1981 en Baden-Baden">
        <rect width="900" height="380" fill="#182030" />
        <text x="450" y="64" text-anchor="middle" fill="#FCB131" font-family="Space Mono, monospace" font-size="13" font-weight="bold" letter-spacing="3">
          XI CONGRESO OLÍMPICO · KURHAUS BADEN-BADEN · SEPTIEMBRE 1981
        </text>
        <rect x="64" y="280" width="772" height="54" rx="8" fill="#111111" stroke="#FCB131" stroke-width="2" />
        <text x="86" y="303" fill="#FCB131" font-family="Anton, sans-serif" font-size="20">87 AÑOS SIN VOZ FEMENINA EN LA MESA (1894–1981)</text>
        <text x="86" y="322" fill="#E5E7EB" font-family="Space Mono, monospace" font-size="11.5">PRIMERAS MIEMBROS OFICIALES DEL COI: PIRJO HÄGGMAN (FIN) · FLOR ISAVA-FONSECA (VEN)</text>
      </svg>`;
  }

  if (key === 'pirjo') {
    return `
      <svg viewBox="0 0 360 320" class="plate-fallback" preserveAspectRatio="xMidYMid slice" aria-label="Pirjo Häggman">
        <rect width="360" height="320" fill="#162036" />
        <rect x="0" y="0" width="360" height="10" fill="#0081C8" />
        <rect x="0" y="10" width="360" height="4" fill="#FFFFFF" />
        <text x="20" y="42" fill="#FCB131" font-family="Space Mono, monospace" font-size="11" font-weight="bold">FINLANDIA · 400M PLANOS</text>
        <text x="20" y="252" fill="#FFFFFF" font-family="Anton, sans-serif" font-size="28">MÚNICH 72 · MONTREAL 76 · MOSCÚ 80</text>
      </svg>`;
  }

  if (key === 'flor') {
    return `
      <svg viewBox="0 0 360 330" class="plate-fallback" preserveAspectRatio="xMidYMid slice" aria-label="Flor Isava-Fonseca">
        <rect width="360" height="330" fill="#192238" />
        <rect x="0" y="0" width="120" height="10" fill="#FCB131" />
        <rect x="120" y="0" width="120" height="10" fill="#0081C8" />
        <rect x="240" y="0" width="120" height="10" fill="#EE334E" />
        <text x="20" y="42" fill="#FCB131" font-family="Space Mono, monospace" font-size="11" font-weight="bold">VENEZUELA · PRIMERA LATINOAMERICANA</text>
        <text x="20" y="264" fill="#FFFFFF" font-family="Anton, sans-serif" font-size="27">JUNTA EJECUTIVA DEL COI · 1990</text>
      </svg>`;
  }

  if (key === 'joan') {
    return `
      <svg viewBox="0 0 460 250" class="plate-fallback" preserveAspectRatio="xMidYMid slice" aria-label="Joan Benoit Los Ángeles 1984">
        <rect width="460" height="250" fill="#152238" />
        <text x="230" y="112" text-anchor="middle" fill="#FFFFFF" font-family="Anton, sans-serif" font-size="48">2:24:52</text>
        <text x="230" y="136" text-anchor="middle" fill="#FCB131" font-family="Space Mono, monospace" font-size="11.5" font-weight="bold">5 DE AGOSTO DE 1984 · PRIMER MARATÓN FEMENINO</text>
      </svg>`;
  }

  return `
    <svg viewBox="0 0 460 250" class="plate-fallback" preserveAspectRatio="xMidYMid slice" aria-label="Nicola Adams Londres 2012">
      <rect width="460" height="250" fill="#181828" />
      <circle cx="230" cy="95" r="44" fill="#FCB131" stroke="#111111" stroke-width="3" />
      <text x="230" y="106" text-anchor="middle" fill="#111111" font-family="Anton, sans-serif" font-size="34">108a</text>
      <text x="230" y="226" text-anchor="middle" fill="#F4EFE6" font-family="Space Mono, monospace" font-size="11.5" font-weight="bold">SAN LUIS 1904 → LONDRES 2012 · PESO MOSCA FEMENINO</text>
    </svg>`;
}

function initArchivalPlates() {
  const plates = document.querySelectorAll('[data-archival-plate]');
  plates.forEach((plate) => {
    const img = plate.querySelector('img');
    const key = plate.getAttribute('data-archival-plate');
    if (!img || !key) return;
    img.addEventListener('error', () => {
      const badge = plate.querySelector('.plate-badge');
      img.remove();
      plate.insertAdjacentHTML('afterbegin', getFallbackSvgMarkup(key));
      if (badge) plate.appendChild(badge);
    });
  });
}

/* ==========================================================================
   5. EXPLORADOR DE 15 DEPORTES (GRÁFICO DE INTERVALOS)
   ========================================================================== */

function getBarColor(category) {
  if (category === 'tempranas') return '#0081C8';
  if (category === 'colectivos') return '#EE334E';
  return '#FCB131';
}

function initSportWaitExplorer() {
  const filterBtns = Array.from(document.querySelectorAll('[data-wait-filter]'));
  const svg = document.getElementById('sport-explorer-svg');
  const hoverReadout = document.getElementById('sport-hover-readout');
  const bandEl = document.getElementById('sport-band');
  const counterEl = document.getElementById('sport-counter');
  const nameEl = document.getElementById('sport-name');
  const menEl = document.getElementById('sport-men');
  const womenEl = document.getElementById('sport-women');
  const waitEl = document.getElementById('sport-wait');
  const storyEl = document.getElementById('sport-story');
  const prevBtn = document.getElementById('sport-prev-btn');
  const nextBtn = document.getElementById('sport-next-btn');

  if (!svg || !nameEl) return;

  let currentFilter = 'all';
  let selectedSportName = 'Boxeo';
  let hoveredSportName = null;

  const getFilteredList = () => {
    const base =
      currentFilter === 'all'
        ? SPORTS_DATA
        : SPORTS_DATA.filter((d) => d.category === currentFilter);
    return [...base].sort((a, b) => a.wait - b.wait);
  };

  const renderHoverReadout = (filteredList) => {
    if (!hoverReadout) return;
    const entry = hoveredSportName
      ? filteredList.find((d) => d.sport === hoveredSportName)
      : null;
    if (!entry) {
      hoverReadout.hidden = true;
      hoverReadout.innerHTML = '';
      return;
    }
    hoverReadout.hidden = false;
    hoverReadout.innerHTML = `
      <span style="font-weight: 700">${entry.sport}</span>
      <span>Hombres: ${entry.men} · Mujeres: ${entry.women} · Espera: <strong>${entry.wait} años</strong></span>
    `;
  };

  const renderAll = () => {
    const filteredList = getFilteredList();
    let activeIndex = filteredList.findIndex((d) => d.sport === selectedSportName);
    if (activeIndex < 0) {
      activeIndex = 0;
      selectedSportName = filteredList[0].sport;
    }
    const activeSport = filteredList[activeIndex];

    // Update detail card
    if (bandEl) bandEl.textContent = activeSport.band;
    if (counterEl) counterEl.textContent = `${activeIndex + 1} / ${filteredList.length}`;
    nameEl.textContent = activeSport.sport;
    if (menEl) menEl.textContent = String(activeSport.men);
    if (womenEl) womenEl.textContent = String(activeSport.women);
    if (waitEl) waitEl.textContent = `${activeSport.wait}a`;
    if (storyEl) storyEl.textContent = activeSport.story;

    // Update filter buttons
    filterBtns.forEach((btn) => {
      btn.classList.toggle('is-active', btn.getAttribute('data-wait-filter') === currentFilter);
    });

    // Build SVG chart
    const rowH = 28;
    const pad = { top: 14, right: 44, bottom: 38, left: 144 };
    const plotW = 390;
    const plotH = filteredList.length * rowH;
    const svgW = pad.left + plotW + pad.right;
    const svgH = pad.top + plotH + pad.bottom;
    const minYear = 1896;
    const maxYear = 2024;
    const xPos = (year) => pad.left + ((year - minYear) / (maxYear - minYear)) * plotW;
    const yearTicks = [1900, 1928, 1952, 1976, 2000, 2024];

    svg.setAttribute('viewBox', `0 0 ${svgW} ${svgH}`);
    svg.innerHTML = '';

    // Grid lines & ticks
    yearTicks.forEach((yr) => {
      const x = xPos(yr);
      svg.appendChild(
        createSvgEl('line', {
          x1: x,
          y1: pad.top,
          x2: x,
          y2: pad.top + plotH,
          stroke: 'rgba(17,17,17,0.12)',
          'stroke-width': 1,
        })
      );
      svg.appendChild(
        createSvgEl('line', {
          x1: x,
          y1: pad.top + plotH,
          x2: x,
          y2: pad.top + plotH + 5,
          stroke: '#555555',
          'stroke-width': 1,
        })
      );
      const tickLabel = createSvgEl('text', {
        x,
        y: pad.top + plotH + 17,
        'text-anchor': 'middle',
        fill: '#111111',
        'font-family': 'Space Mono, monospace',
        'font-size': 10.5,
      });
      tickLabel.textContent = String(yr);
      svg.appendChild(tickLabel);
    });

    svg.appendChild(
      createSvgEl('line', {
        x1: pad.left,
        y1: pad.top + plotH,
        x2: pad.left + plotW,
        y2: pad.top + plotH,
        stroke: '#888888',
        'stroke-width': 1,
      })
    );

    const axisCaption = createSvgEl('text', {
      x: pad.left + plotW / 2,
      y: svgH - 4,
      'text-anchor': 'middle',
      fill: '#111111',
      'font-family': 'Space Mono, monospace',
      'font-size': 10.5,
      'font-weight': 'bold',
    });
    axisCaption.textContent = 'Año de debut olímpico (1900–2024)';
    svg.appendChild(axisCaption);

    // Rows
    filteredList.forEach((entry, idx) => {
      const cy = pad.top + idx * rowH + rowH / 2;
      const isSelected = entry.sport === activeSport.sport;
      const isHovered = entry.sport === hoveredSportName;
      const xMen = xPos(entry.men);
      const xWomen = xPos(entry.women);

      const g = createSvgEl('g', {
        role: 'button',
        tabindex: '0',
        style: 'cursor: pointer',
        'aria-label': `${entry.sport}: debut masculino ${entry.men}, femenino ${entry.women}, ${entry.wait} años de espera`,
      });

      const bgRect = createSvgEl('rect', {
        x: 4,
        y: pad.top + idx * rowH + 2,
        width: svgW - 8,
        height: rowH - 4,
        rx: 4,
        fill: isSelected
          ? '#FEF3C7'
          : isHovered
          ? 'rgba(254, 243, 199, 0.5)'
          : 'transparent',
        stroke: isSelected ? '#111111' : 'transparent',
        'stroke-width': isSelected ? 1.4 : 0,
      });
      g.appendChild(bgRect);

      const label = createSvgEl('text', {
        x: pad.left - 10,
        y: cy + 4,
        'text-anchor': 'end',
        fill: '#111111',
        'font-family': 'DM Sans, sans-serif',
        'font-size': 12,
        'font-weight': 700,
      });
      label.textContent = entry.sport;
      g.appendChild(label);

      g.appendChild(
        createSvgEl('line', {
          x1: xMen,
          y1: cy,
          x2: xWomen,
          y2: cy,
          stroke: getBarColor(entry.category),
          'stroke-width': 4.5,
          'stroke-linecap': 'round',
        })
      );
      g.appendChild(
        createSvgEl('circle', {
          cx: xMen,
          cy,
          r: 5.5,
          fill: '#0081C8',
          stroke: '#111111',
          'stroke-width': 1.5,
        })
      );
      g.appendChild(
        createSvgEl('circle', {
          cx: xWomen,
          cy,
          r: 5.5,
          fill: '#EE334E',
          stroke: '#111111',
          'stroke-width': 1.5,
        })
      );

      const waitTag = createSvgEl('text', {
        x: xWomen + 9,
        y: cy + 3.5,
        'text-anchor': 'start',
        fill: '#111111',
        'font-family': 'Space Mono, monospace',
        'font-size': 10.5,
        'font-weight': 'bold',
      });
      waitTag.textContent = `+${entry.wait}`;
      g.appendChild(waitTag);

      g.addEventListener('click', () => {
        selectedSportName = entry.sport;
        renderAll();
      });

      g.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          selectedSportName = entry.sport;
          renderAll();
        }
      });

      g.addEventListener('mouseenter', () => {
        hoveredSportName = entry.sport;
        if (!isSelected) {
          bgRect.setAttribute('fill', 'rgba(254, 243, 199, 0.5)');
        }
        renderHoverReadout(filteredList);
      });

      g.addEventListener('mouseleave', () => {
        hoveredSportName = null;
        if (!isSelected) {
          bgRect.setAttribute('fill', 'transparent');
        }
        renderHoverReadout(filteredList);
      });

      svg.appendChild(g);
    });

    renderHoverReadout(filteredList);
  };

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const nextFilter = btn.getAttribute('data-wait-filter') || 'all';
      currentFilter = nextFilter;
      const nextList =
        nextFilter === 'all'
          ? SPORTS_DATA
          : SPORTS_DATA.filter((d) => d.category === nextFilter);
      if (!nextList.some((d) => d.sport === selectedSportName)) {
        selectedSportName = nextList[nextList.length - 1].sport;
      }
      renderAll();
    });
  });

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      const list = getFilteredList();
      const idx = Math.max(0, list.findIndex((d) => d.sport === selectedSportName));
      selectedSportName = list[(idx - 1 + list.length) % list.length].sport;
      renderAll();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      const list = getFilteredList();
      const idx = Math.max(0, list.findIndex((d) => d.sport === selectedSportName));
      selectedSportName = list[(idx + 1) % list.length].sport;
      renderAll();
    });
  }

  renderAll();
}

/* ==========================================================================
   6. GRÁFICO HISTÓRICO DE TIPOS DE PRUEBAS (1900–2024)
   ========================================================================== */

const SERIES_META = [
  { key: 'men', label: 'Masculinas', color: '#0081C8', strokeWidth: 3.5 },
  { key: 'women', label: 'Femeninas', color: '#EE334E', strokeWidth: 3.5 },
  { key: 'mixed', label: 'Mixtas', color: '#00A651', strokeWidth: 2.8 },
  { key: 'open', label: 'Abiertas', color: '#D97706', strokeWidth: 2.4, dashed: true },
];

function initHistoricalEventsChart() {
  const toggleGroup = document.getElementById('series-toggle-group');
  const svg = document.getElementById('historical-svg');
  const tooltip = document.getElementById('history-tooltip');
  const readoutTitle = document.getElementById('history-readout-title');
  const readoutValues = document.getElementById('history-readout-values');

  if (!toggleGroup || !svg) return;

  const visibleSeries = { men: true, women: true, mixed: true, open: true };
  let hoveredIdx = null;
  let pinnedIdx = null;

  const w = 780;
  const h = 270;
  const pad = { top: 28, right: 26, bottom: 34, left: 42 };
  const maxY = 180;
  const xScale = (i) =>
    pad.left + (i / (HISTORICAL_SERIES.length - 1)) * (w - pad.left - pad.right);
  const yScale = (v) =>
    h - pad.bottom - (v / maxY) * (h - pad.top - pad.bottom);

  const renderToggles = () => {
    toggleGroup.innerHTML = SERIES_META.map((s) => {
      const active = visibleSeries[s.key];
      return `
        <button
          type="button"
          class="series-toggle-btn ${active ? '' : 'is-off'}"
          data-series-key="${s.key}"
          aria-pressed="${active}"
        >
          <span
            class="square-legend"
            style="background-color: ${active ? s.color : 'transparent'}"
          ></span>
          <span class="series-label">${s.label}</span>
        </button>
      `;
    }).join('');

    toggleGroup.querySelectorAll('[data-series-key]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-series-key');
        const nextVal = !visibleSeries[key];
        const activeCount = Object.values(visibleSeries).filter(Boolean).length;
        if (!nextVal && activeCount <= 1) return;
        visibleSeries[key] = nextVal;
        renderToggles();
        renderChart();
      });
    });
  };

  const renderTooltipAndReadout = () => {
    const activeIdx = hoveredIdx !== null ? hoveredIdx : pinnedIdx;
    const edition = activeIdx !== null ? HISTORICAL_SERIES[activeIdx] : null;

    if (tooltip) {
      if (edition) {
        const leftPct = (xScale(activeIdx) / w) * 100;
        const alignRight = activeIdx >= HISTORICAL_SERIES.length - 3;
        tooltip.style.left = `${leftPct}%`;
        tooltip.style.transform = alignRight ? 'translate(-105%, 0)' : 'translate(10px, 0)';
        tooltip.classList.add('is-visible');
        tooltip.innerHTML = `
          <p class="history-tooltip-title">${edition.city} ${edition.year}</p>
          <div class="history-tooltip-rows tabular-nums">
            ${SERIES_META.filter((s) => visibleSeries[s.key])
              .map(
                (s) => `
              <div class="history-tooltip-row">
                <span class="history-tooltip-label">
                  <span class="history-tooltip-dot" style="background-color: ${s.color}"></span>
                  ${s.label}
                </span>
                <span style="font-weight: 700; color: #ffffff">${edition[s.key]}</span>
              </div>`
              )
              .join('')}
          </div>
        `;
      } else {
        tooltip.classList.remove('is-visible');
        tooltip.innerHTML = '';
      }
    }

    if (readoutTitle && readoutValues) {
      if (!edition) {
        readoutTitle.textContent = 'Pasa el cursor o toca un año para ver el detalle';
        readoutValues.innerHTML = '';
      } else {
        readoutTitle.textContent = `${edition.city} ${edition.year}`;
        const parts = [];
        if (visibleSeries.men) parts.push(`<strong class="text-blue">H: ${edition.men}</strong>`);
        if (visibleSeries.women) parts.push(`<strong class="text-red">M: ${edition.women}</strong>`);
        if (visibleSeries.mixed)
          parts.push(`<strong class="text-green">Mixtas: ${edition.mixed}</strong>`);
        if (visibleSeries.open)
          parts.push(`<strong class="text-amber">Abiertas: ${edition.open}</strong>`);
        readoutValues.innerHTML = parts.join(' · ');
      }
    }
  };

  const renderChart = () => {
    const activeIdx = hoveredIdx !== null ? hoveredIdx : pinnedIdx;
    svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
    svg.innerHTML = '';

    [0, 60, 120, 180].forEach((v) => {
      svg.appendChild(
        createSvgEl('line', {
          x1: pad.left,
          y1: yScale(v),
          x2: w - pad.right,
          y2: yScale(v),
          stroke: 'rgba(17,17,17,0.14)',
        })
      );
      const t = createSvgEl('text', {
        x: pad.left - 8,
        y: yScale(v) + 4,
        'text-anchor': 'end',
        fill: '#111111',
        'font-family': 'Space Mono, monospace',
        'font-size': 11,
      });
      t.textContent = String(v);
      svg.appendChild(t);
    });

    const x1981 = xScale(3.6);
    svg.appendChild(
      createSvgEl('line', {
        x1: x1981,
        y1: pad.top,
        x2: x1981,
        y2: h - pad.bottom,
        stroke: '#111111',
        'stroke-width': 2,
        'stroke-dasharray': '5 4',
      })
    );
    svg.appendChild(
      createSvgEl('rect', {
        x: x1981 + 5,
        y: pad.top - 4,
        width: 166,
        height: 19,
        rx: 4,
        fill: '#111111',
      })
    );
    const milestoneText = createSvgEl('text', {
      x: x1981 + 11,
      y: pad.top + 9,
      fill: '#FCB131',
      'font-family': 'Space Mono, monospace',
      'font-size': 10.5,
      'font-weight': 'bold',
    });
    milestoneText.textContent = '1981 · Ingreso al COI';
    svg.appendChild(milestoneText);

    SERIES_META.forEach((s) => {
      if (!visibleSeries[s.key]) return;
      const dPath = HISTORICAL_SERIES.map(
        (d, i) => `${i === 0 ? 'M' : 'L'}${xScale(i)},${yScale(d[s.key])}`
      ).join(' ');
      svg.appendChild(
        createSvgEl('path', {
          d: dPath,
          fill: 'none',
          stroke: s.color,
          'stroke-width': s.strokeWidth,
          'stroke-dasharray': s.dashed ? '4 3' : undefined,
        })
      );
    });

    if (activeIdx !== null) {
      svg.appendChild(
        createSvgEl('line', {
          x1: xScale(activeIdx),
          y1: pad.top,
          x2: xScale(activeIdx),
          y2: h - pad.bottom,
          stroke: '#111111',
          'stroke-width': 1.75,
          'stroke-dasharray': '3 3',
          'stroke-opacity': 0.65,
        })
      );
    }

    HISTORICAL_SERIES.forEach((d, i) => {
      const x = xScale(i);
      const isSelected = activeIdx === i;
      const g = createSvgEl('g', {
        role: 'button',
        tabindex: '0',
        style: 'cursor: pointer',
        'aria-label': `${d.city} ${d.year}: Masculinas ${d.men}, Femeninas ${d.women}, Mixtas ${d.mixed}, Abiertas ${d.open}`,
      });

      g.appendChild(
        createSvgEl('rect', {
          x: x - 28,
          y: pad.top,
          width: 56,
          height: h - pad.top - pad.bottom,
          fill: 'transparent',
        })
      );

      SERIES_META.forEach((s) => {
        if (!visibleSeries[s.key]) return;
        g.appendChild(
          createSvgEl('circle', {
            cx: x,
            cy: yScale(d[s.key]),
            r: isSelected ? 6 : 3.8,
            fill: s.color,
            stroke: '#FFFFFF',
            'stroke-width': isSelected ? 2 : 1.5,
          })
        );
      });

      const yrLabel = createSvgEl('text', {
        x,
        y: h - 10,
        'text-anchor': 'middle',
        fill: isSelected ? '#EE334E' : '#111111',
        'font-family': 'Space Mono, monospace',
        'font-size': 11,
        'font-weight': isSelected ? 'bold' : 'normal',
      });
      yrLabel.textContent = String(d.year);
      g.appendChild(yrLabel);

      g.addEventListener('mouseenter', () => {
        hoveredIdx = i;
        renderChart();
      });
      g.addEventListener('focus', () => {
        hoveredIdx = i;
        renderChart();
      });
      g.addEventListener('blur', () => {
        hoveredIdx = null;
        renderChart();
      });
      g.addEventListener('click', () => {
        pinnedIdx = pinnedIdx === i ? null : i;
        renderChart();
      });
      g.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          pinnedIdx = pinnedIdx === i ? null : i;
          renderChart();
        }
      });

      svg.appendChild(g);
    });

    renderTooltipAndReadout();
  };

  svg.addEventListener('mouseleave', () => {
    hoveredIdx = null;
    renderChart();
  });

  renderToggles();
  renderChart();
}

/* ==========================================================================
   7. DESGLOSE VISUAL DE LAS 8 PRUEBAS MASCULINAS RECORTADAS
   ========================================================================== */

function initCutEventsGallery() {
  const grid = document.getElementById('cuts-grid');
  if (!grid) return;

  let activeTitle = null;

  const render = () => {
    grid.innerHTML = CUT_EVENTS_DATA.map((cut) => {
      const isActive = activeTitle === cut.title;
      const imageMarkup = cut.imageSrc
        ? `<img
            src="${cut.imageSrc}"
            alt="${cut.imageAlt}"
            referrerpolicy="no-referrer"
            style="object-position: ${cut.objectPosition || 'center'}"
          />`
        : `<div class="cut-photo-placeholder" role="img" aria-label="Imagen pendiente: ${cut.imageAlt}">
            Imagen pendiente
          </div>`;
      return `
        <button
          type="button"
          class="cut-photo-card ${isActive ? 'is-active' : ''}"
          aria-pressed="${isActive}"
          aria-label="${cut.discipline} (${cut.delta}): ${cut.title}"
          data-cut-title="${cut.title}"
        >
          ${imageMarkup}
          <div class="cut-overlay">
            <div class="cut-overlay-top">
              <span class="cut-overlay-disc">${cut.discipline}</span>
              <span class="cut-overlay-delta">${cut.delta}</span>
            </div>
            <div>
              <p class="cut-overlay-title">${cut.title}</p>
              <p class="cut-overlay-desc">${cut.description}</p>
            </div>
          </div>
        </button>
      `;
    }).join('');

    grid.querySelectorAll('.cut-photo-card').forEach((btn) => {
      btn.addEventListener('click', () => {
        const title = btn.getAttribute('data-cut-title');
        activeTitle = activeTitle === title ? null : title;
        render();
      });
    });
  };

  render();
}

/* ==========================================================================
   8. SCROLLYTELLING: CONTENCIÓN Y REDISTRIBUCIÓN (1900–2024)
   ========================================================================== */

function initScrollytelling() {
  const svg = document.getElementById('scrolly-svg');
  const readoutEl = document.getElementById('scrolly-readout');
  const stepsEl = document.getElementById('scrolly-steps');
  const modeBtns = Array.from(document.querySelectorAll('[data-scrolly-mode]'));

  if (!svg || !stepsEl) return;

  let mode = 'events';
  let activeMilestoneId = 'expansion';
  let hoveredIdx = null;

  const w = 780;
  const h = 300;
  const pad = { top: 30, right: 24, bottom: 34, left: 42 };

  const getDataset = () =>
    HISTORICAL_SERIES.map((d) => {
      if (mode === 'events') {
        return { year: d.year, city: d.city, men: d.men, women: d.women, other: d.open + d.mixed };
      }
      const total = d.men + d.women + d.open + d.mixed;
      const m = Math.round((d.men / total) * 100);
      const f = Math.round((d.women / total) * 100);
      return { year: d.year, city: d.city, men: m, women: f, other: Math.max(0, 100 - m - f) };
    });

  const renderSteps = () => {
    stepsEl.innerHTML = SCROLLY_MILESTONES.map(
      (step) => `
      <article class="scrolly-step-wrap" data-milestone="${step.id}">
        <button
          type="button"
          class="scrolly-step-btn ${step.id === activeMilestoneId ? 'is-active' : ''}"
          data-milestone-btn="${step.id}"
        >
          <span class="scrolly-step-tag">${step.tag}</span>
          <h3>${step.title}</h3>
          <p>${step.text}</p>
        </button>
      </article>`
    ).join('');

    stepsEl.querySelectorAll('[data-milestone-btn]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeMilestoneId = btn.getAttribute('data-milestone-btn');
        updateStepActiveStates();
        renderChart();
      });
    });

    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              const id = entry.target.getAttribute('data-milestone');
              if (id && id !== activeMilestoneId) {
                activeMilestoneId = id;
                updateStepActiveStates();
                renderChart();
              }
            }
          }
        },
        { rootMargin: '-38% 0px -42% 0px' }
      );
      stepsEl.querySelectorAll('[data-milestone]').forEach((el) => observer.observe(el));
    }
  };

  const updateStepActiveStates = () => {
    stepsEl.querySelectorAll('[data-milestone-btn]').forEach((btn) => {
      btn.classList.toggle(
        'is-active',
        btn.getAttribute('data-milestone-btn') === activeMilestoneId
      );
    });
  };

  const renderReadout = (dataset) => {
    if (!readoutEl) return;
    const row = hoveredIdx !== null ? dataset[hoveredIdx] : null;
    if (!row) {
      readoutEl.hidden = true;
      readoutEl.innerHTML = '';
      return;
    }
    const unit = mode === 'athletes' ? '%' : '';
    readoutEl.hidden = false;
    readoutEl.innerHTML = `
      <span style="font-weight: 700">${row.city} ${row.year}</span>
      <span class="tabular-nums">Hombres: ${row.men}${unit} · Mujeres: ${row.women}${unit} · Mixtas/Abiertas: ${row.other}${unit}</span>
    `;
  };

  const renderChart = () => {
    const dataset = getDataset();
    const maxY = mode === 'events' ? 355 : 100;
    const xScale = (i) =>
      pad.left + (i / (dataset.length - 1)) * (w - pad.left - pad.right);
    const yScale = (v) =>
      h - pad.bottom - (v / maxY) * (h - pad.top - pad.bottom);
    const base = yScale(0);

    const menPts = dataset.map((d, i) => `${xScale(i)},${yScale(d.men)}`).join(' ');
    const womenPts = dataset.map((d, i) => `${xScale(i)},${yScale(d.men + d.women)}`).join(' ');
    const womenRev = [...dataset]
      .reverse()
      .map((d, idx) => `${xScale(dataset.length - 1 - idx)},${yScale(d.men + d.women)}`)
      .join(' ');
    const topRev = [...dataset]
      .reverse()
      .map(
        (d, idx) => `${xScale(dataset.length - 1 - idx)},${yScale(d.men + d.women + d.other)}`
      )
      .join(' ');

    const milestone =
      SCROLLY_MILESTONES.find((m) => m.id === activeMilestoneId) || SCROLLY_MILESTONES[0];
    const hlX1 = xScale(milestone.range.startIdx);
    const hlX2 = xScale(milestone.range.endIdx);
    const hlW = Math.max(24, hlX2 - hlX1);
    const labelW = Math.min(350, Math.max(255, hlX2 - hlX1 + 115));
    const labelX = Math.min(hlX1, w - pad.right - labelW);
    const ticks = mode === 'events' ? [0, 100, 200, 300] : [0, 25, 50, 75, 100];

    svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
    svg.innerHTML = '';

    ticks.forEach((v) => {
      svg.appendChild(
        createSvgEl('line', {
          x1: pad.left,
          y1: yScale(v),
          x2: w - pad.right,
          y2: yScale(v),
          stroke: 'rgba(17,17,17,0.14)',
        })
      );
      const t = createSvgEl('text', {
        x: pad.left - 8,
        y: yScale(v) + 4,
        'text-anchor': 'end',
        fill: '#111111',
        'font-family': 'Space Mono, monospace',
        'font-size': 11,
      });
      t.textContent = `${v}${mode === 'athletes' ? '%' : ''}`;
      svg.appendChild(t);
    });

    svg.appendChild(
      createSvgEl('polygon', {
        points: `${pad.left},${base} ${menPts} ${w - pad.right},${base}`,
        fill: '#0081C8',
        opacity: 0.88,
      })
    );
    svg.appendChild(
      createSvgEl('polygon', {
        points: `${menPts} ${womenRev}`,
        fill: '#EE334E',
        opacity: 0.9,
      })
    );
    svg.appendChild(
      createSvgEl('polygon', {
        points: `${womenPts} ${topRev}`,
        fill: '#00A651',
        opacity: 0.92,
      })
    );

    svg.appendChild(
      createSvgEl('rect', {
        x: hlX1,
        y: pad.top,
        width: hlW,
        height: h - pad.top - pad.bottom,
        fill: 'rgba(252,177,49,0.22)',
        stroke: '#111111',
        'stroke-width': 2,
        'stroke-dasharray': '5 4',
      })
    );
    svg.appendChild(
      createSvgEl('rect', {
        x: labelX,
        y: 4,
        width: labelW,
        height: 20,
        rx: 4,
        fill: '#111111',
      })
    );
    const hlText = createSvgEl('text', {
      x: labelX + 8,
      y: 17,
      fill: '#FCB131',
      'font-family': 'Space Mono, monospace',
      'font-size': 10.5,
      'font-weight': 'bold',
    });
    hlText.textContent = milestone.range.label;
    svg.appendChild(hlText);

    dataset.forEach((d, i) => {
      const x = xScale(i);
      const g = createSvgEl('g', { style: 'cursor: pointer' });
      g.appendChild(
        createSvgEl('rect', {
          x: x - 22,
          y: pad.top,
          width: 44,
          height: h - pad.top - pad.bottom,
          fill: 'transparent',
        })
      );
      if (hoveredIdx === i) {
        g.appendChild(
          createSvgEl('line', {
            x1: x,
            y1: pad.top,
            x2: x,
            y2: h - pad.bottom,
            stroke: '#111111',
            'stroke-width': 1.5,
          })
        );
      }
      const yrText = createSvgEl('text', {
        x,
        y: h - 10,
        'text-anchor': 'middle',
        fill: '#111111',
        'font-family': 'Space Mono, monospace',
        'font-size': 11,
        'font-weight': hoveredIdx === i ? 'bold' : 'normal',
      });
      yrText.textContent = String(d.year);
      g.appendChild(yrText);

      g.addEventListener('mouseenter', () => {
        hoveredIdx = i;
        renderChart();
      });
      g.addEventListener('mouseleave', () => {
        hoveredIdx = null;
        renderChart();
      });
      g.addEventListener('click', () => {
        hoveredIdx = hoveredIdx === i ? null : i;
        renderChart();
      });

      svg.appendChild(g);
    });

    renderReadout(dataset);
  };

  modeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      mode = btn.getAttribute('data-scrolly-mode') || 'events';
      modeBtns.forEach((b) =>
        b.classList.toggle('is-active', b.getAttribute('data-scrolly-mode') === mode)
      );
      renderChart();
    });
  });

  renderSteps();
  renderChart();
}

/* ==========================================================================
   9. GRÁFICO DE LAS 4 ASIMETRÍAS VIGENTES Y PROYECCIONES LA 2028
   ========================================================================== */

function initAsymmetriesChart() {
  const listEl = document.getElementById('asymmetries-list');
  const gapEl = document.getElementById('asym-detail-gap');
  const titleEl = document.getElementById('asym-detail-title');
  const unitEl = document.getElementById('asym-detail-unit');
  const menEl = document.getElementById('asym-detail-men');
  const womenEl = document.getElementById('asym-detail-women');
  const descEl = document.getElementById('asym-detail-desc');
  const projEl = document.getElementById('asym-detail-projection');

  if (!listEl || !titleEl) return;

  let selectedId = 'lucha';

  const render = () => {
    const active =
      ASYMMETRIES_DATA.find((item) => item.id === selectedId) || ASYMMETRIES_DATA[0];

    listEl.innerHTML = ASYMMETRIES_DATA.map((item) => {
      const isSelected = item.id === active.id;
      return `
        <button
          type="button"
          class="asymmetry-btn ${isSelected ? 'is-selected' : ''}"
          data-asym-id="${item.id}"
          aria-pressed="${isSelected}"
        >
          <div class="asymmetry-btn-head">
            <div class="asymmetry-title-group">
              <span class="asymmetry-name">${item.discipline}</span>
              <span class="asymmetry-unit">· ${item.metricUnit}</span>
            </div>
            <span class="asymmetry-badge">${item.gapBadge}</span>
          </div>
          <div class="asymmetry-bars">
            <div class="asymmetry-bar-row">
              <span class="asymmetry-sex-label text-blue">Hombres</span>
              <div class="asymmetry-meter-track">
                <div class="asymmetry-meter-fill" style="width: ${item.menPct}%; background-color: #0081c8"></div>
              </div>
              <span class="asymmetry-val-label">${item.menLabel}</span>
            </div>
            <div class="asymmetry-bar-row">
              <span class="asymmetry-sex-label text-red">Mujeres</span>
              <div class="asymmetry-meter-track">
                <div class="asymmetry-meter-fill" style="width: ${item.womenPct}%; background-color: #ee334e"></div>
              </div>
              <span class="asymmetry-val-label">${item.womenLabel}</span>
            </div>
          </div>
        </button>
      `;
    }).join('');

    listEl.querySelectorAll('[data-asym-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedId = btn.getAttribute('data-asym-id');
        render();
      });
    });

    if (gapEl) gapEl.textContent = active.gapBadge;
    titleEl.textContent = active.discipline;
    if (unitEl) unitEl.textContent = active.metricUnit;
    if (menEl) menEl.textContent = active.menLabel;
    if (womenEl) womenEl.textContent = active.womenLabel;
    if (descEl) descEl.textContent = active.detail;
    if (projEl) projEl.textContent = active.projection2028;
  };

  render();
}

/* ==========================================================================
   10. POPOVERS FLOTANTES DE PERFILES (SAMARANCH Y KIRSTY COVENTRY)
   ========================================================================== */

function initPersonPopovers() {
  const popoverEl = document.getElementById('person-popover');
  const mediaEl = document.getElementById('person-popover-media');
  const captionEl = document.getElementById('person-popover-caption');
  const triggers = Array.from(document.querySelectorAll('[data-person-trigger]'));

  if (!popoverEl || !mediaEl || !captionEl || triggers.length === 0) return;

  let activePerson = null;
  let isPinned = false;

  const hidePopover = (force = false) => {
    if (!force && isPinned) return;
    activePerson = null;
    isPinned = false;
    popoverEl.hidden = true;
  };

  const showPopover = (personKey, el, pinned) => {
    const profile = PERSON_PROFILES[personKey];
    if (!profile) return;

    const rect = el.getBoundingClientRect();
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const width = Math.min(290, vw - 24);
    const placeBelow = rect.top - 70 < 270 && vh - rect.bottom - 12 > rect.top - 70;
    const left = Math.max(
      12,
      Math.min(vw - width - 12, rect.left + rect.width / 2 - width / 2)
    );
    const top = placeBelow ? rect.bottom + 10 : rect.top - 10;

    if (activePerson !== personKey) {
      mediaEl.innerHTML = '';
      const img = document.createElement('img');
      img.src = profile.imageSrc;
      img.alt = profile.imageAlt;
      img.referrerPolicy = 'no-referrer';
      img.addEventListener('error', () => {
        const isSamaranch = personKey === 'samaranch';
        mediaEl.innerHTML = `
          <svg viewBox="0 0 290 190" style="width:100%;height:180px;display:block;background:#162036" aria-hidden="true">
            <rect width="290" height="190" fill="${isSamaranch ? '#192236' : '#132a3e'}" />
            <circle cx="145" cy="86" r="54" fill="${isSamaranch ? '#273552' : '#1b3e5b'}" stroke="#FCB131" stroke-width="2.5" />
            <circle cx="145" cy="70" r="16" fill="#F4EFE6" />
            <path d="M112 128 C115 98 128 90 145 90 C162 90 175 98 178 128 Z" fill="${isSamaranch ? '#0081C8' : '#EE334E'}" />
            <text x="145" y="168" text-anchor="middle" fill="#FCB131" font-family="Space Mono, monospace" font-size="11" font-weight="bold">
              ${isSamaranch ? 'PRESIDENCIA COI · 1980–2001' : 'PRIMERA PRESIDENTA COI · 2025'}
            </text>
          </svg>
        `;
      });
      mediaEl.appendChild(img);
      captionEl.textContent = profile.caption;
    }

    activePerson = personKey;
    isPinned = pinned;
    popoverEl.style.width = `${width}px`;
    popoverEl.style.left = `${left}px`;
    popoverEl.style.top = `${top}px`;
    popoverEl.style.transform = placeBelow ? 'none' : 'translateY(-100%)';
    popoverEl.hidden = false;
  };

  triggers.forEach((btn) => {
    const personKey = btn.getAttribute('data-person');
    btn.addEventListener('mouseenter', () => {
      if (isPinned && activePerson === personKey) return;
      showPopover(personKey, btn, false);
    });
    btn.addEventListener('focus', () => {
      if (isPinned && activePerson === personKey) return;
      showPopover(personKey, btn, false);
    });
    btn.addEventListener('mouseleave', () => hidePopover(false));
    btn.addEventListener('blur', () => hidePopover(false));
    btn.addEventListener('click', () => {
      if (isPinned && activePerson === personKey) {
        hidePopover(true);
      } else {
        showPopover(personKey, btn, true);
      }
    });
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') hidePopover(true);
  });
  window.addEventListener('scroll', () => hidePopover(true), { passive: true });
  window.addEventListener('pointerdown', (e) => {
    const target = e.target;
    if (
      target instanceof Element &&
      !target.closest('[data-person-trigger]') &&
      !target.closest('#person-popover')
    ) {
      hidePopover(true);
    }
  });
}

/* ==========================================================================
   INICIALIZACIÓN GENERAL
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initAltairCharts();
  initIntroCollage();
  initMasthead();
  initScrollChoreography();
  initArchivalPlates();
  initSportWaitExplorer();
  initHistoricalEventsChart();
  initCutEventsGallery();
  initScrollytelling();
  initAsymmetriesChart();
  initPersonPopovers();
});
