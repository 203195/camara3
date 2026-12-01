/* ===== Arranque ===== */

aplicarPreferencias(false);
aplicarIdioma(false);
iniciarIntro();

pintarFiltros();
pintarCortos();
pintarTemporadas();
navegar();

ajustarAlto();
addEventListener("resize", () => {
  ajustarAlto();
  reiniciarIndicador();
});
addEventListener("load", ajustarAlto);
addEventListener("hashchange", navegar);
document.fonts.ready.then(() => {
  ajustarAlto();
  reiniciarIndicador();
});
