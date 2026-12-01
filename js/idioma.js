/* ===== Traducción de la página ===== */

const CLAVE_IDIOMA = "camara3-idioma";
const ATRIBUTOS_TRADUCIBLES = ["aria-label", "title", "alt", "placeholder"];

let idiomaActual = "es";
try {
  const guardado = localStorage.getItem(CLAVE_IDIOMA);
  if (IDIOMAS.includes(guardado)) idiomaActual = guardado;
} catch (error) {}

function traducir(texto) {
  if (idiomaActual === "es" || !texto) return texto;
  const columna = IDIOMAS.indexOf(idiomaActual) - 1;
  if (TRADUCCIONES[texto]) return TRADUCCIONES[texto][columna];
  if (texto.includes(" · ")) return texto.split(" · ").map(traducir).join(" · ");
  for (const [patron, plantillas] of PATRONES) {
    const coincidencia = texto.match(patron);
    if (coincidencia) return plantillas[columna].replace("$1", traducir(coincidencia[1]));
  }
  return texto;
}

function traducirConEspacios(texto) {
  const partes = texto.match(/^(\s*)([\s\S]*?)(\s*)$/);
  return partes[1] + traducir(partes[2]) + partes[3];
}

const textoOriginal = new WeakMap();
const textoMostrado = new WeakMap();

function traducirNodoDeTexto(nodo) {
  const actual = nodo.data;
  let original = textoOriginal.get(nodo);
  if (original === undefined || actual !== textoMostrado.get(nodo)) {
    original = actual;
    textoOriginal.set(nodo, original);
  }
  const traducido = traducirConEspacios(original);
  textoMostrado.set(nodo, traducido);
  if (traducido !== actual) nodo.data = traducido;
}

function traducirAtributos(elemento) {
  const memoria = elemento.__traduccion || (elemento.__traduccion = {});
  for (const atributo of ATRIBUTOS_TRADUCIBLES) {
    if (!elemento.hasAttribute(atributo)) continue;
    const actual = elemento.getAttribute(atributo);
    const previo = memoria[atributo];
    const original = previo && actual === previo.mostrado ? previo.original : actual;
    const traducido = traducirConEspacios(original);
    memoria[atributo] = { original, mostrado: traducido };
    if (traducido !== actual) elemento.setAttribute(atributo, traducido);
  }
}

const seOmite = (elemento) => !elemento || elemento.closest("script, style, [translate=no]");

function traducirBloque(nodo) {
  if (nodo.nodeType === Node.TEXT_NODE) {
    if (!seOmite(nodo.parentElement) && nodo.data.trim()) traducirNodoDeTexto(nodo);
    return;
  }
  if (nodo.nodeType !== Node.ELEMENT_NODE || seOmite(nodo)) return;
  traducirAtributos(nodo);
  nodo.querySelectorAll("*").forEach((hijo) => {
    if (!seOmite(hijo)) traducirAtributos(hijo);
  });
  const recorrido = document.createTreeWalker(nodo, NodeFilter.SHOW_TEXT);
  let texto;
  while ((texto = recorrido.nextNode())) {
    if (texto.data.trim() && !seOmite(texto.parentElement)) traducirNodoDeTexto(texto);
  }
}

const tituloOriginal = document.title;

function aplicarIdioma(guardar) {
  raiz.lang = idiomaActual === "zh" ? "zh-Hans" : idiomaActual;
  traducirBloque(document.body);
  const etiqueta = traducir("Cambiar idioma");
  $("#lang-btn").setAttribute("aria-label", etiqueta);
  $("#lang-btn").title = etiqueta;
  $("#lang-title").textContent = traducir("Idioma");
  document.title = traducirConEspacios(tituloOriginal);
  $$(".l-opt").forEach((boton) => boton.setAttribute("aria-pressed", String(boton.dataset.lang === idiomaActual)));
  if (guardar) {
    try {
      localStorage.setItem(CLAVE_IDIOMA, idiomaActual);
    } catch (error) {}
  }
  requestAnimationFrame(() => {
    ajustarAlto();
    reiniciarIndicador();
  });
}

new MutationObserver((cambios) => {
  for (const cambio of cambios) {
    if (cambio.type === "childList") cambio.addedNodes.forEach(traducirBloque);
    else if (cambio.type === "characterData") {
      if (!seOmite(cambio.target.parentElement)) traducirNodoDeTexto(cambio.target);
    } else if (cambio.type === "attributes" && !seOmite(cambio.target)) traducirAtributos(cambio.target);
  }
}).observe(document.body, {
  subtree: true,
  childList: true,
  characterData: true,
  attributes: true,
  attributeFilter: ATRIBUTOS_TRADUCIBLES,
});

/* ===== Menú de idioma ===== */

const menuIdioma = prepararMenu("#lang", "#lang-btn", () => menuAccesibilidad.poner(false));

$("#lang-panel").addEventListener("click", (e) => {
  const opcion = e.target.closest(".l-opt");
  if (!opcion) return;
  idiomaActual = opcion.dataset.lang;
  aplicarIdioma(true);
  setTimeout(() => menuIdioma.poner(false), 220);
});
