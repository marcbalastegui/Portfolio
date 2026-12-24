// Pestañas de la página de un proyecto: "Sobre el proyecto" y "Próximos cambios" (dirección: pagina.html#proximos)
(() => {
  const tabs = [...document.querySelectorAll('.subtabs [role="tab"]')];
  if (!tabs.length) return;
  function abrir(t, foco) {
    tabs.forEach(x => {
      const on = x === t;
      x.setAttribute("aria-selected", on);
      x.tabIndex = on ? 0 : -1;
      document.getElementById(x.getAttribute("aria-controls")).hidden = !on;
    });
    if (foco) t.focus();
  }
  const guardar = t => history.replaceState(null, "", t.dataset.ruta ? "#" + t.dataset.ruta : location.pathname + location.search);
  tabs.forEach((t, i) => {
    t.addEventListener("click", () => { abrir(t); guardar(t); });
    t.addEventListener("keydown", e => {
      const paso = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (!paso) return;
      e.preventDefault();
      const n = tabs[(i + paso + tabs.length) % tabs.length];
      abrir(n, true); guardar(n);
    });
  });
  const segunHash = () => abrir(tabs.find(t => t.dataset.ruta === location.hash.slice(1)) || tabs[0]);
  addEventListener("hashchange", segunHash);
  segunHash();
})();
