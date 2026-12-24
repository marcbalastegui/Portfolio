// Mapa de red de Sistema Marc: elige quién quiere hablar con quién y mira qué hace el firewall.
// Las reglas son las reales del laboratorio.
(() => {
  const caja = document.getElementById("red");
  if (!caja) return;
  const $ = s => caja.querySelector(s), quieto = matchMedia("(prefers-reduced-motion: reduce)");
  const FW = [320, 290], CASA = [475, 75];
  const DESDE = { clientes: [[530, 390], [530, 340], [320, 340], FW], servidores: [[320, 390], FW] };
  const HASTA = { servidores: [FW, [320, 390]], internet: [FW, [320, 155], [475, 155], CASA, [290, 75]] };
  const REGLAS = {
    "clientes>servidores": [1, "Pasa. Un ordenador de la empresa necesita llegar al servidor para iniciar sesión."],
    "clientes>internet": [1, "Pasa. Sale por el firewall y cruza el router de casa."],
    "clientes>gestion": [0, "Cortado. Desde un ordenador normal no se llega a donde se administra el firewall."],
    "clientes>casa": [0, "Cortado. El laboratorio no puede entrar en la red de mi casa, ni en Proxmox."],
    "servidores>internet": [1, "Pasa. El servidor sale a internet a través del firewall."],
    "servidores>gestion": [0, "Cortado. Ni siquiera un servidor llega a la red de gestión."],
    "servidores>casa": [0, "Cortado. El laboratorio no puede entrar en la red de mi casa, ni en Proxmox."],
  };
  const vuelta = Object.keys(REGLAS), bola = $(".red-bola"), equis = $(".red-x"), texto = $(".red-texto");
  let origen = "clientes", destino = "servidores", auto = true, visible = false, cuadro = 0, reloj = 0, puesto = 0;

  const medir = pts => pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]));
  function punto(pts, tramos, d) {
    for (let i = 0; i < tramos.length; i++) {
      if (d <= tramos[i]) { const k = d / tramos[i]; return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * k, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * k]; }
      d -= tramos[i];
    }
    return pts[pts.length - 1];
  }
  function fin(pasa, frase) {
    caja.dataset.fin = pasa ? "pasa" : "corta";
    texto.textContent = frase;
    if (auto && visible && !quieto.matches) reloj = setTimeout(() => { puesto = (puesto + 1) % vuelta.length; [origen, destino] = vuelta[puesto].split(">"); lanzar(); }, 3200);
  }
  function lanzar() {
    cancelAnimationFrame(cuadro); clearTimeout(reloj);
    const [pasa, frase] = REGLAS[origen + ">" + destino];
    caja.querySelectorAll("[data-origen]").forEach(b => b.setAttribute("aria-pressed", b.dataset.origen === origen));
    caja.querySelectorAll("[data-destino]").forEach(b => { b.setAttribute("aria-pressed", b.dataset.destino === destino); b.disabled = b.dataset.destino === origen; });
    caja.querySelectorAll("[data-zona]").forEach(z => z.classList.toggle("es", z.dataset.zona === origen || z.dataset.zona === destino));
    caja.dataset.fin = ""; texto.textContent = "El firewall lo está mirando...";
    const pts = pasa ? DESDE[origen].concat(HASTA[destino].slice(1)) : DESDE[origen], tramos = medir(pts), total = tramos.reduce((a, b) => a + b, 0);
    const pon = p => bola.setAttribute("transform", `translate(${p[0]} ${p[1]})`);
    if (quieto.matches) { pon(pts[pts.length - 1]); return fin(pasa, frase); }
    const inicio = performance.now(), dura = total * 3.4;
    (function paso(t) {
      const k = Math.min(1, Math.max(0, t - inicio) / dura);
      pon(punto(pts, tramos, total * k));
      if (k < 1) cuadro = requestAnimationFrame(paso); else fin(pasa, frase);
    })(inicio);
  }
  caja.addEventListener("click", e => {
    const b = e.target.closest("button");
    if (!b) return;
    auto = false; texto.setAttribute("aria-live", "polite");
    if (b.dataset.origen) { origen = b.dataset.origen; if (destino === origen) destino = "internet"; } else destino = b.dataset.destino;
    lanzar();
  });
  // Se mueve solo cuando se ve, hasta que alguien elige
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible && auto) lanzar(); else if (!visible) clearTimeout(reloj); }, { threshold: .3 }).observe(caja);
  lanzar();
})();
