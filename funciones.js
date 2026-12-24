// Animación de la página de BitRevs: cinco funciones en bucle. Al pulsar una, se queda en ella.
(() => {
  const caja = document.getElementById("funciones");
  if (!caja) return;
  const $ = s => caja.querySelector(s), $$ = s => [...caja.querySelectorAll(s)];
  const escenas = $$(".fn"), botones = $$("[data-fn]"), pie = $(".fn-pie");
  const quieto = matchMedia("(prefers-reduced-motion: reduce)");
  const DURA = 6500;
  let actual = 0, visible = false, parado = false, reloj = 0, tareas = [];
  const luego = (f, ms) => tareas.push(setTimeout(f, ms));

  const PIES = [
    "Pon nota a cada canción y la del disco sale sola.",
    "Escribe sobre lo que quieras, con tus portadas y notas dentro.",
    "Cambia el fondo, la letra y el sitio de cada cosa.",
    "Descubre a qué hora escuchas más y cuál es tu disco de noche.",
    "Mira qué puntúan tus amigos, entra en su perfil y comparad gustos.",
  ];
  const TEMAS = [["disco", "El disco que pongo de noche"], ["peli", "La escena que no olvido"], ["serie", "Un final que lo cambia todo"]];

  function puntuar(ya) {
    const notas = [9.5, 8, 10, 7.5], total = $(".fn-media");
    const pon = n => { total.textContent = (Math.round(notas.slice(0, n).reduce((a, b) => a + b, 0) / n * 10) / 10).toFixed(1); };
    $$(".fn-pista b").forEach((f, i) => { f.textContent = notas[i]; });
    if (ya) return pon(4);
    total.textContent = "0.0";
    notas.forEach((_, i) => luego(() => pon(i + 1), 650 + i * 550));
  }
  function escribir(ya) {
    const t = $(".fn-titulo"), hoja = $(".fn-2");
    const tema = (n, entero) => {
      const [tipo, frase] = TEMAS[n];
      hoja.dataset.tema = tipo;
      $$(".fn-temas span").forEach((s, i) => s.classList.toggle("es", i === n));
      if (entero) { t.textContent = frase; return; }
      t.textContent = "";
      [...frase].forEach((_, i) => luego(() => { t.textContent = frase.slice(0, i + 1); }, 150 + i * 32));
    };
    tema(0, ya);
    if (!ya) { luego(() => tema(1), 2150); luego(() => tema(2), 4300); }
  }
  function personalizar(ya) {
    const p = $(".fn-3");
    p.dataset.paso = ya ? 3 : 0;
    if (!ya) [900, 2400, 3900].forEach((ms, i) => luego(() => { p.dataset.paso = i + 1; }, ms));
  }
  function contar(sel, fin, ya, desde) {
    const el = $(sel);
    if (ya) { el.textContent = fin; return; }
    el.textContent = 0;
    for (let i = 1; i <= 20; i++) luego(() => { el.textContent = Math.round(fin * i / 20); }, desde + i * 40);
  }

  function ver(n) {
    tareas.forEach(clearTimeout); tareas = []; clearTimeout(reloj);
    actual = n;
    const ya = quieto.matches;
    escenas.forEach((e, i) => e.classList.toggle("fn--on", i === n));
    botones.forEach((b, i) => b.setAttribute("aria-pressed", i === n));
    pie.textContent = PIES[n];
    [() => puntuar(ya), () => escribir(ya), () => personalizar(ya), () => contar(".fn-hora", 22, ya, 900), () => contar(".fn-afin", 87, ya, 2700)][n]();
    if (!parado && visible && !ya && !document.hidden) reloj = setTimeout(() => ver((n + 1) % escenas.length), DURA);
  }
  botones.forEach((b, i) => b.addEventListener("click", () => { parado = true; caja.classList.add("parado"); ver(i); }));
  // Solo se mueve cuando se ve
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) ver(actual); else clearTimeout(reloj); }, { threshold: .3 }).observe(caja);
  document.addEventListener("visibilitychange", () => { if (!document.hidden && visible) ver(actual); });
  ver(0);
})();
