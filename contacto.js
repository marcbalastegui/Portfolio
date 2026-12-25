// Tus enlaces, para todas las páginas. Lo que dejes vacío ("") no se ve.
const CONTACTO = {
  email: "",      // tu@correo.com
  github: "https://github.com/marcbalastegui",
  linkedin: "https://www.linkedin.com/in/marc-balastegui/"
};
// Enlaces de arriba a la derecha
document.querySelectorAll("[data-enlace]").forEach(a => {
  const url = CONTACTO[a.dataset.enlace];
  a.hidden = !url;
  if (url) a.href = url;
});
