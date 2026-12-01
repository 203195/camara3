/* ===== Preferencias guardadas ===== */

(function () {
  const raiz = document.documentElement;
  const escalas = [1, 1.15, 1.3, 1.5];
  try {
    const guardado = JSON.parse(localStorage.getItem("camara3-preferencias") || "{}");
    const sistemaReduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const movimiento = guardado.movimiento || (sistemaReduce ? "ninguna" : "normales");
    raiz.style.setProperty("--ts", escalas[guardado.texto] || 1);
    if (guardado.contraste) raiz.classList.add("hc");
    if (guardado.claro) raiz.classList.add("light");
    if (movimiento === "reducidas") raiz.classList.add("m-reduce");
    if (movimiento === "ninguna") raiz.classList.add("m-off");
    if (movimiento === "normales") raiz.classList.add("intro");
    const idioma = localStorage.getItem("camara3-idioma");
    if (idioma && idioma !== "es") raiz.lang = idioma === "zh" ? "zh-Hans" : idioma;
  } catch (error) {
    raiz.classList.add("intro");
  }
})();
