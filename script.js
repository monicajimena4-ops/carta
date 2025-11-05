const sobre = document.querySelector(".sobre");

document.addEventListener("click", (e) => {
  if (
    e.target.matches(".envoltura-sobre") ||
    e.target.matches(".solapa-derecha") ||
    e.target.matches(".solapa-izquierda") ||
    e.target.matches(".corazon")
  ) {
    sobre.classList.toggle("abierto");
  }
});
