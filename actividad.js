// Actividad de cada proyecto, leída en directo de GitHub: commits totales, último cambio y barras por semana.
// Se pone con <div class="act" data-repo="nombre-del-repositorio"></div>. Sin clave: solo ve repositorios públicos.
(() => {
  const USUARIO = "marcbalastegui", SEMANAS = 26, HORA = 3600e3, DIA = 24 * HORA;
  const api = ruta => fetch(`https://api.github.com/repos/${USUARIO}/${ruta}`);
  const espera = ms => new Promise(r => setTimeout(r, ms));
  // GitHub deja 60 consultas por hora a cada visitante: se guardan una hora en su navegador
  const leer = k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
  const guardar = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* sin guardar */ } };

  async function semanas(repo) {
    for (let i = 0; i < 3; i++) {
      const r = await api(repo + "/stats/participation");
      if (r.status === 200) return (await r.json()).all.slice(-SEMANAS);
      if (r.status !== 202) return null;      // 202: GitHub lo está calculando
      await espera(2000 * (i + 1));
    }
    return null;
  }
  async function pedir(repo) {
    const k = "act:" + repo, antes = leer(k);
    if (antes && Date.now() - antes.t < HORA) return antes;
    try {
      const r = await api(repo + "/commits?per_page=1");
      if (!r.ok) throw r.status;
      const lista = await r.json();
      // Pidiendo de uno en uno, el número de la última página es el total de commits
      const total = Number((r.headers.get("link") || "").match(/[?&]page=(\d+)>; rel="last"/)?.[1] || lista.length);
      const datos = { t: Date.now(), total, ultimo: lista[0].commit.committer.date, barras: await semanas(repo).catch(() => null) || antes?.barras || null };
      guardar(k, datos);
      return datos;
    } catch { return antes; }
  }
  function hace(fecha) {
    const ms = Math.max(0, Date.now() - new Date(fecha)), f = new Intl.RelativeTimeFormat("es", { numeric: "auto" });
    if (ms < HORA) return "hace un momento";
    if (ms < DIA) return f.format(-Math.floor(ms / HORA), "hour");
    const d = Math.floor(ms / DIA);
    return d < 14 ? f.format(-d, "day") : d < 60 ? f.format(-Math.floor(d / 7), "week") : f.format(-Math.floor(d / 30), "month");
  }
  async function pintar(el) {
    const d = await pedir(el.dataset.repo);
    if (!d) { el.remove(); return; }
    const activo = Date.now() - new Date(d.ultimo) < 14 * DIA, max = Math.max(1, ...(d.barras || []));
    const barras = d.barras ? `<span class="act__barras" title="Commits por semana en los últimos seis meses" aria-hidden="true">${d.barras.map(n => `<i${n ? ` class="si" style="height:${Math.round(20 + 80 * Math.sqrt(n / max))}%"` : ""}></i>`).join("")}</span>` : "";
    el.innerHTML = `${barras}<span class="act__txt"><b class="num">${d.total.toLocaleString("es")} ${d.total === 1 ? "commit" : "commits"}</b><span>${activo ? '<i class="act__punto"></i>' : ""}Último cambio ${hace(d.ultimo)}</span></span>`;
    el.classList.add("lista");
  }
  document.querySelectorAll("[data-repo]").forEach(pintar);
})();
