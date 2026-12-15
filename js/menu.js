// Abre y cierra el menú en pantallas pequeñas.

const botonMenu = document.getElementById("boton-menu");
const menuPrincipal = document.getElementById("menu-principal");

botonMenu.addEventListener("click", () => {
  const estaAbierto = botonMenu.getAttribute("aria-expanded") === "true";

  botonMenu.setAttribute("aria-expanded", String(!estaAbierto));
  menuPrincipal.classList.toggle("hidden", estaAbierto);
  menuPrincipal.classList.toggle("flex", !estaAbierto);
});