// Demostración de Gress: llegan cosas de cuatro sitios y solo avisa de las que importan. Todo son ejemplos.
(() => {
  const caja = document.getElementById("filtro");
  if (!caja) return;
  const $ = s => caja.querySelector(s), quieto = matchMedia("(prefers-reduced-motion: reduce)");
  const entra = $(".fi-entra"), avisa = $(".fi-avisa"), nEntra = $(".fi-n"), nAvisa = $(".fi-si"), botones = [...caja.querySelectorAll("[data-fuente]")];
  // [lo que llega, el aviso (si no hay, no molesta)]
  const COSAS = {
    ofertas: [["RAM 8 GB, 60 €"], ["RAM 16 GB, 38 €, como nueva", "RAM de 16 GB a 38 €. Está por debajo de lo normal."], ["Gráfica, 90 €, no enciende"], ["Busco gráfica barata"], ["Portátil sin cargador, 300 €"], ["Gráfica, 150 €, poco uso", "Gráfica a 150 €, y el anuncio dice que funciona bien."]],
    correo: [["Newsletter: novedades de enero"], ["2x1 solo hoy"], ["Factura del servidor", "Mañana te cobran el servidor."], ["Han iniciado sesión en una web"], ["Respuesta del instituto", "Te han contestado del instituto."], ["Encuesta de satisfacción"]],
    calendario: [["Examen, 9:00", "En una hora tienes examen."], ["Festivo la semana que viene"], ["Gimnasio, 19:00", "En una hora, gimnasio."], ["Semana 52 del año"]],
    servidor: [["Procesador al 12 %"], ["Copia de seguridad hecha"], ["Disco al 91 %", "El disco del servidor está al 91 %."], ["Memoria al 40 %"], ["Todo en marcha"]],
  };
  const activas = new Set(Object.keys(COSAS)), puntero = {}, icono = f => `<img src="imagenes/logos/fi-${f}.svg" alt="">`;
  let visible = false, reloj = 0, turno = 0, entrado = 0, avisado = 0;

  function fila(donde, html, clase, max) {
    const li = document.createElement("li");
    li.className = clase; li.innerHTML = html;
    donde.append(li);
    while (donde.children.length > max) donde.firstChild.remove();
    return li;
  }
  function siguiente() {
    const fuentes = Object.keys(COSAS).filter(f => activas.has(f));
    const f = fuentes[turno++ % fuentes.length], i = puntero[f] = ((puntero[f] ?? -1) + 1) % COSAS[f].length;
    const [llega, aviso] = COSAS[f][i];
    const li = fila(entra, `${icono(f)}<span>${llega}</span>`, "", 4);
    nEntra.textContent = ++entrado;
    const decidir = () => {
      li.classList.add(aviso ? "si" : "no");
      if (!aviso) return;
      fila(avisa, `${icono(f)}<span>${aviso}</span>`, "", 2);
      nAvisa.textContent = ++avisado;
    };
    if (quieto.matches) decidir(); else setTimeout(decidir, 750);
  }
  function andar() {
    clearInterval(reloj);
    if (visible && !quieto.matches && !document.hidden) reloj = setInterval(siguiente, 1700);
  }
  botones.forEach(b => b.addEventListener("click", () => {
    const f = b.dataset.fuente;
    if (activas.has(f) && activas.size === 1) return;      // al menos una
    activas.has(f) ? activas.delete(f) : activas.add(f);
    b.setAttribute("aria-pressed", activas.has(f));
    siguiente(); andar();
  }));
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; andar(); }, { threshold: .25 }).observe(caja);
  document.addEventListener("visibilitychange", andar);
  for (let i = 0; i < (quieto.matches ? 10 : 2); i++) siguiente();
})();
