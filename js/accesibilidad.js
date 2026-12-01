/* ===== Preferencias de accesibilidad ===== */

const CLAVE_PREFERENCIAS = "camara3-preferencias";
const ESCALAS_TEXTO = [1, 1.15, 1.3, 1.5];
const SISTEMA_REDUCE_MOVIMIENTO = matchMedia("(prefers-reduced-motion: reduce)").matches;

const preferenciasIniciales = () => ({
  texto: 0,
  movimiento: SISTEMA_REDUCE_MOVIMIENTO ? "ninguna" : "normales",
  contraste: false,
  claro: false,
});

let preferencias = preferenciasIniciales();
try {
  Object.assign(preferencias, JSON.parse(localStorage.getItem(CLAVE_PREFERENCIAS) || "{}"));
} catch (error) {}

function aplicarPreferencias(guardar) {
  raiz.style.setProperty("--ts", ESCALAS_TEXTO[preferencias.texto]);
  raiz.classList.toggle("hc", preferencias.contraste);
  raiz.classList.toggle("light", preferencias.claro);
  raiz.classList.toggle("m-reduce", preferencias.movimiento === "reducidas");
  raiz.classList.toggle("m-off", preferencias.movimiento === "ninguna");

  $("#ts-val").textContent = Math.round(ESCALAS_TEXTO[preferencias.texto] * 100) + "%";
  $$("[data-texto]").forEach((boton) => {
    const siguiente = preferencias.texto + Number(boton.dataset.texto);
    boton.setAttribute("aria-disabled", String(siguiente < 0 || siguiente >= ESCALAS_TEXTO.length));
  });
  $$("[data-opcion]").forEach((boton) => {
    boton.setAttribute("aria-checked", String(preferencias[boton.dataset.opcion]));
  });
  $$('input[name="movimiento"]').forEach((radio) => {
    radio.checked = radio.value === preferencias.movimiento;
  });

  if (guardar) {
    try {
      localStorage.setItem(CLAVE_PREFERENCIAS, JSON.stringify(preferencias));
    } catch (error) {}
  }
  requestAnimationFrame(() => {
    ajustarAlto();
    reiniciarIndicador();
  });
}

const menuAccesibilidad = prepararMenu("#a11y", "#a11y-btn", () => menuIdioma.poner(false));

$("#a11y-panel").addEventListener("click", (e) => {
  const boton = e.target.closest("button");
  if (!boton) return;
  if (boton.dataset.texto) {
    if (boton.getAttribute("aria-disabled") === "true") return;
    preferencias.texto += Number(boton.dataset.texto);
  } else if (boton.dataset.opcion) {
    preferencias[boton.dataset.opcion] = !preferencias[boton.dataset.opcion];
  } else if (boton.id === "a-reset") {
    detenerLectura();
    preferencias = preferenciasIniciales();
    try {
      localStorage.removeItem(CLAVE_PREFERENCIAS);
    } catch (error) {}
    aplicarPreferencias(false);
    return;
  } else {
    return;
  }
  aplicarPreferencias(true);
});

$$('input[name="movimiento"]').forEach((radio) => {
  radio.addEventListener("change", () => {
    preferencias.movimiento = radio.value;
    aplicarPreferencias(true);
  });
});

if (window.ResizeObserver) {
  let cuadro;
  const observador = new ResizeObserver(() => {
    cancelAnimationFrame(cuadro);
    cuadro = requestAnimationFrame(() => {
      ajustarAlto();
      reiniciarIndicador();
    });
  });
  [$(".top"), $("footer"), $(".nav")].forEach((elemento) => observador.observe(elemento));
}

/* ===== Lectura en voz alta ===== */

const VOCES = { es: "es-MX", en: "en-US", de: "de-DE", fr: "fr-FR", zh: "zh-CN" };
const botonVoz = $("#a-voz");

function textoDeLaPagina() {
  const pagina = $(".page.on");
  const imagen = pagina.querySelector(".hero > img");
  const texto = (imagen ? imagen.alt + "\n" : "") + pagina.innerText;
  return texto
    .split("\n")
    .map((linea) => linea.trim())
    .filter((linea) => linea && !/^[▶⌄➤←]$/.test(linea));
}

function marcarBotonVoz(leyendo) {
  botonVoz.setAttribute("aria-pressed", String(leyendo));
  botonVoz.textContent = leyendo ? "■ Detener" : "▶ Leer página";
}

function leerPagina() {
  const lineas = textoDeLaPagina();
  speechSynthesis.cancel();
  lineas.forEach((linea, i) => {
    const frase = new SpeechSynthesisUtterance(linea);
    frase.lang = VOCES[idiomaActual] || "es-MX";
    frase.rate = 0.95;
    if (i === lineas.length - 1) frase.onend = () => marcarBotonVoz(false);
    speechSynthesis.speak(frase);
  });
  marcarBotonVoz(true);
}

function detenerLectura() {
  if ("speechSynthesis" in window) speechSynthesis.cancel();
  marcarBotonVoz(false);
}

botonVoz.addEventListener("click", () => {
  if (!("speechSynthesis" in window)) {
    mostrarAviso("Tu navegador no tiene lectura en voz alta.");
    return;
  }
  if (botonVoz.getAttribute("aria-pressed") === "true") detenerLectura();
  else leerPagina();
});

addEventListener("hashchange", detenerLectura);
