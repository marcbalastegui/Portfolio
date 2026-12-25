// Aldea en miniatura de Busy Business: la misma aldea en tres modos.
// Cada vecino es una lista de paradas [momento de 0 a 1, x, y, lleva algo].
(() => {
  const caja = document.getElementById("aldea");
  if (!caja) return;
  const $ = s => caja.querySelector(s), quieto = matchMedia("(prefers-reduced-motion: reduce)");
  const texto = $(".red-texto"), capa = $(".vecinos"), botones = [...caja.querySelectorAll("[data-modo]")];
  const CASA = i => [548 + i % 3 * 24, 122], COLA = i => [70 + i * 28, 302], FUEGO = i => { const a = i * Math.PI / 4 + .3; return [350 + Math.cos(a) * 46, 236 + Math.sin(a) * 38]; };
  const BAR = i => [500 + i * 26, 288];
  const calle = (t, x) => [t, x, 152];

  // Con el mod: granjero, panadera, tendero y cinco vecinos
  const mod = [
    [[0, ...CASA(0)], calle(.03, 548), calle(.11, 95), [.13, 95, 96], [.16, 95, 96, 1], calle(.18, 95, 1).concat(1), calle(.22, 265).concat(1), [.23, 265, 124], calle(.25, 265), calle(.32, 95), [.34, 95, 96], [.44, 95, 96], calle(.46, 95), calle(.5, 250), [.54, 250, 302], [.58, 182, 302], [.62, 182, 302, 1], [.7, ...FUEGO(0)], [.84, ...FUEGO(0)], [.9, ...BAR(0)], [1, ...BAR(0)]],
    [[0, ...CASA(1)], calle(.03, 572), calle(.09, 420), [.1, 420, 124], [.23, 420, 124], calle(.24, 420), calle(.28, 290), [.29, 290, 124], [.3, 290, 124, 1], calle(.31, 290).concat(1), calle(.35, 420).concat(1), [.36, 420, 124], [.41, 420, 124, 1], calle(.42, 420).concat(1), calle(.47, 250).concat(1), [.51, 232, 236, 1], [.52, 232, 236], [.62, 232, 236], [.7, ...FUEGO(1)], [.84, ...FUEGO(1)], calle(.9, 430), calle(.94, 572), [.96, ...CASA(1)], [1, ...CASA(1)]],
    [[0, ...CASA(2)], calle(.03, 596), calle(.14, 250), [.18, 170, 236], [.64, 170, 236], [.71, ...FUEGO(2)], [.84, ...FUEGO(2)], [.9, ...BAR(1)], [1, ...BAR(1)]],
    ...[3, 4, 5, 6, 7].map((n, i) => {
      const sitio = [[330, 152], [470, 302], [400, 302], [250, 210], [300, 302]][i], d = i * .012, bar = i < 2;
      return [[0, ...CASA(i)], calle(.05 + d, CASA(i)[0]), calle(.12 + d, 430), [.17 + d, ...sitio], [.42 + d, ...sitio], [.5 + d, ...COLA(i)], [.57 + d, ...COLA(i)], [.59 + d, ...COLA(i), 1], [.68 + d, ...FUEGO(n), 1], [.7 + d, ...FUEGO(n)], [.84, ...FUEGO(n)],
        ...(bar ? [[.9 + d, ...BAR(i + 2)], [1, ...BAR(i + 2)]] : [calle(.9 + d, 430), calle(.95 + d, CASA(i)[0]), [.97 + d / 2, ...CASA(i)], [1, ...CASA(i)]])];
    }),
  ];
  // Sin granjero: el primero no existe y, al final, todos se van en fila con la mochila
  const fila = i => [[.6, 250 + i * 6, 330], [.68, 330 - i * 34, 384, 2], [.72, 330 - i * 34, 384, 2], [1, 930 - i * 34, 384, 2]];
  const sin = [null,
    [[0, ...CASA(1)], calle(.03, 572), calle(.08, 290), [.1, 290, 124], [.2, 290, 124], calle(.22, 290), calle(.28, 420), [.3, 420, 124], [.42, 420, 124], calle(.44, 420), calle(.5, 250), ...fila(0)],
    [[0, ...CASA(2)], calle(.03, 596), calle(.14, 250), [.18, 170, 236], [.5, 170, 236], [.56, 250, 260], ...fila(1)],
    ...[0, 1, 2, 3, 4].map(i => [[0, ...CASA(i)], calle(.05 + i * .01, CASA(i)[0]), calle(.16 + i * .01, 430), [.24, 300 + i * 40, 302], [.32, 300 + i * 40, 302], [.42, ...COLA(i)], [.56, ...COLA(i)], ...fila(i + 2)])];

  const MODOS = {
    siempre: { dura: 7000, gente: null, dice: [[0, "Cada uno va a lo suyo. Si mañana falta el granjero, nadie lo nota."]] },
    mod: { dura: 17000, gente: mod, dice: [[0, "Por la mañana, el granjero cosecha y lleva el trigo al molino."], [.23, "La panadera recoge la harina y hace el pan."], [.41, "El pan llega al mercado y los vecinos hacen cola."], [.65, "Al caer la tarde, todos se juntan alrededor de la fogata."], [.86, "Y de noche, unos a la taberna y otros a casa."]] },
    sin: { dura: 16000, gente: sin, dice: [[0, "Falta el granjero: no hay trigo y el molino se para."], [.21, "Sin harina, la panadera no puede hacer pan."], [.4, "El mercado está vacío y los vecinos pasan hambre."], [.6, "Hacen la mochila y se van en fila a otra aldea."]] },
  };
  const ORDEN = ["siempre", "mod", "sin"];
  const gente = Array.from({ length: 8 }, (_, i) => {
    const g = document.createElementNS("http://www.w3.org/2000/svg", "g");
    g.innerHTML = '<path d="M-9 14C-9 3 -5 0 0 0S9 3 9 14Z"/><circle cy="-6" r="7"/><rect class="lleva" x="5" y="1" width="11" height="10" rx="2"/><rect class="mochila" x="-15" y="-1" width="9" height="14" rx="3"/>';
    if (i === 0) g.classList.add("granjero");
    capa.append(g);
    return g;
  });
  let modo = "siempre", auto = true, visible = false, cuadro = 0, inicio = 0, pasado = 0, dicho = "";

  function donde(paradas, t) {
    let a = paradas[0];
    for (const b of paradas) {
      if (t <= b[0]) { const k = b[0] > a[0] ? (t - a[0]) / (b[0] - a[0]) : 1; return [a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k, a[3] || 0, a[1] !== b[1] || a[2] !== b[2]]; }
      a = b;
    }
    return [a[1], a[2], a[3] || 0, false];
  }
  const BASE = [[95, 160], [215, 165], [160, 330], [300, 170], [270, 320], [430, 320], [390, 165], [545, 330]];
  function pintar(t) {
    const m = MODOS[modo], ms = t * m.dura;
    gente.forEach((g, i) => {
      const p = m.gente ? m.gente[i] : null;
      g.style.display = m.gente && !p ? "none" : "";
      if (m.gente && !p) return;
      const [x, y, lleva, anda] = p ? donde(p, t) : [BASE[i][0] + Math.sin(ms / 1100 + i * 2.1) * 26, BASE[i][1] + Math.cos(ms / 1500 + i * 1.3) * 12, 0, true];
      g.setAttribute("transform", `translate(${x.toFixed(1)} ${(y - (anda ? Math.abs(Math.sin(ms / 130 + i)) * 2.5 : 0)).toFixed(1)}) scale(1.2)`);
      g.dataset.lleva = lleva;
    });
    let i = m.dice.length - 1;
    while (m.dice[i][0] > t) i--;
    if (dicho !== modo + i) { dicho = modo + i; texto.textContent = m.dice[i][1]; caja.dataset.paso = i; }
  }
  function marcar() {
    caja.dataset.aldea = modo;
    botones.forEach(b => b.setAttribute("aria-pressed", b.dataset.modo === modo));
  }
  function poner(n) {
    modo = n; pasado = 0; inicio = performance.now(); dicho = "";
    marcar();
    if (quieto.matches) return pintar(n === "mod" ? .57 : n === "sin" ? .82 : 0);
    pintar(0); andar();
  }
  function andar() {
    cancelAnimationFrame(cuadro);
    if (!visible || quieto.matches) return;
    inicio = performance.now() - pasado;
    (function paso(ahora) {
      pasado = Math.max(0, ahora - inicio);
      if (pasado >= MODOS[modo].dura) return poner(auto ? ORDEN[(ORDEN.indexOf(modo) + 1) % 3] : modo);
      pintar(pasado / MODOS[modo].dura);
      cuadro = requestAnimationFrame(paso);
    })(performance.now());
  }
  botones.forEach(b => b.addEventListener("click", () => { auto = false; poner(b.dataset.modo); }));
  // Solo se mueve cuando se ve
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) andar(); else cancelAnimationFrame(cuadro); }, { threshold: .25 }).observe(caja);
  poner("siempre");
})();
