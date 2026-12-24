// Animación de la página de BitRevs: cuatro funciones en bucle. Al pulsar una, se queda en ella.
(() => {
  const caja = document.getElementById("funciones");
  if (!caja) return;
  const escenas = [...caja.querySelectorAll(".fn")], botones = [...caja.querySelectorAll("[data-fn]")];
  const quieto = matchMedia("(prefers-reduced-motion: reduce)");
  const DURA = 4600;
  let actual = -1, visible = false, parado = false, reloj = 0, tareas = [];
  const luego = (f, ms) => tareas.push(setTimeout(f, ms));

  // Notas de ejemplo: la media cambia con cada canción
  function puntuar(ya) {
    const notas = [9.5, 8, 10, 7.5], total = caja.querySelector(".fn-media"), filas = [...caja.querySelectorAll(".fn-pista b")];
    const pon = n => { total.textContent = (Math.round(notas.slice(0, n).reduce((a, b) => a + b, 0) / n * 10) / 10).toFixed(1); };
    filas.forEach((f, i) => { f.textContent = notas[i]; });
    if (ya) return pon(4);
    total.textContent = "0.0";
    notas.forEach((_, i) => luego(() => pon(i + 1), 650 + i * 550));
  }
  function escribir(ya) {
    const t = caja.querySelector(".fn-titulo"), frase = "No hay normas";
    if (ya) { t.textContent = frase; return; }
    t.textContent = "";
    [...frase].forEach((_, i) => luego(() => { t.textContent = frase.slice(0, i + 1); }, 350 + i * 75));
  }

  function ver(n) {
    tareas.forEach(clearTimeout); tareas = [];
    actual = n;
    escenas.forEach((e, i) => e.classList.toggle("fn--on", i === n));
    botones.forEach((b, i) => b.setAttribute("aria-pressed", i === n));
    if (n === 0) puntuar(quieto.matches);
    if (n === 1) escribir(quieto.matches);
    clearTimeout(reloj);
    if (!parado && visible && !quieto.matches && !document.hidden) reloj = setTimeout(() => ver((n + 1) % escenas.length), DURA);
  }
  botones.forEach((b, i) => b.addEventListener("click", () => { parado = true; caja.classList.add("parado"); ver(i); }));
  // Solo se mueve cuando se ve
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) ver(Math.max(0, actual)); else clearTimeout(reloj); }, { threshold: .3 }).observe(caja);
  document.addEventListener("visibilitychange", () => { if (!document.hidden && visible) ver(actual); });
  ver(0);
})();
