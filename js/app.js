/* ===== Utilidades ===== */

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

const raiz = document.documentElement;

const PAGINAS = ["inicio", "cortometrajes", "colectivo", "contacto"];
const TODAS_LAS_PAGINAS = [...PAGINAS, "error"];

let generoActivo = "Todos";
let temporadaActiva = Object.keys(TEMPORADAS)[0];
let cortoAbierto = null;
let paginaActual = null;
let turnoDeCambio = 0;
let temporizadorAviso;

function ajustarAlto() {
  const alto = $(".top").offsetHeight + $("footer").offsetHeight;
  raiz.style.setProperty("--chrome", alto + "px");
  const hero = $(".hero");
  hero.classList.toggle("fade", hero.offsetWidth < innerWidth - 2);
}

function mostrarAviso(mensaje) {
  const aviso = $("#toast");
  aviso.textContent = mensaje;
  aviso.classList.add("on");
  clearTimeout(temporizadorAviso);
  temporizadorAviso = setTimeout(() => aviso.classList.remove("on"), 3400);
}

function prepararMenu(idContenedor, idBoton, alAbrir) {
  const contenedor = $(idContenedor);
  const boton = $(idBoton);
  const menu = {
    abierto: () => contenedor.classList.contains("open"),
    poner(abrir) {
      contenedor.classList.toggle("open", abrir);
      boton.setAttribute("aria-expanded", String(abrir));
      if (abrir && alAbrir) alAbrir();
    },
  };
  boton.addEventListener("click", () => menu.poner(!menu.abierto()));
  document.addEventListener("pointerdown", (e) => {
    if (menu.abierto() && !contenedor.contains(e.target)) menu.poner(false);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.abierto()) {
      menu.poner(false);
      boton.focus();
    }
  });
  return menu;
}

/* ===== Navegación entre páginas ===== */

const duracionSalida = () => (raiz.classList.contains("m-off") ? 0 : 180);

function mostrarPagina(nombre) {
  const turno = ++turnoDeCambio;
  const siguiente = $("#p-" + nombre);
  const anterior = paginaActual ? $("#p-" + paginaActual) : null;
  const haciaAtras = anterior && PAGINAS.indexOf(nombre) < PAGINAS.indexOf(paginaActual);
  const desplazamiento = !anterior ? "0px" : haciaAtras ? "-48px" : "48px";
  paginaActual = nombre;

  const entrar = () => {
    if (turno !== turnoDeCambio) return;
    TODAS_LAS_PAGINAS.forEach((p) => {
      if (p !== nombre) $("#p-" + p).classList.remove("on", "in", "out");
    });
    if (nombre !== "cortometrajes") cerrarCorto();
    siguiente.classList.remove("on", "in", "out");
    void siguiente.offsetWidth;
    siguiente.style.setProperty("--dx", desplazamiento);
    siguiente.classList.add("on", "in");
    scrollTo(0, 0);
  };

  if (anterior && anterior !== siguiente) {
    anterior.style.setProperty("--dx", desplazamiento);
    anterior.classList.remove("in");
    anterior.classList.add("out");
    setTimeout(entrar, duracionSalida());
  } else {
    entrar();
  }
}

function moverIndicador() {
  const enlace = $(".nav a.on");
  const indicador = $(".ind");
  if (!enlace) {
    indicador.style.width = "0px";
    return;
  }
  indicador.style.width = enlace.offsetWidth + "px";
  indicador.style.height = enlace.offsetHeight + "px";
  indicador.style.transform = `translate(${enlace.offsetLeft}px, ${enlace.offsetTop}px)`;
  requestAnimationFrame(() => requestAnimationFrame(() => indicador.classList.add("ready")));
}

function reiniciarIndicador() {
  $(".ind").classList.remove("ready");
  moverIndicador();
}

function navegar() {
  const destino = decodeURIComponent(location.hash.slice(1));
  const pagina = !destino ? "inicio" : PAGINAS.includes(destino) ? destino : "error";
  mostrarPagina(pagina);
  $$(".nav a").forEach((enlace) => {
    const activo = enlace.dataset.p === pagina;
    enlace.classList.toggle("on", activo);
    if (activo) enlace.setAttribute("aria-current", "page");
    else enlace.removeAttribute("aria-current");
  });
  moverIndicador();
}

/* ===== Cortometrajes ===== */

function pintarFiltros() {
  $("#genres").innerHTML =
    "<b>FILTRAR POR:</b>" +
    GENEROS.map(
      (g) => `<button class="pill" data-genero="${g}" aria-pressed="${g === generoActivo}">${g}</button>`,
    ).join("");
}

const datosDe = (corto, ...extra) => [corto.anio, corto.duracion, ...extra].filter(Boolean).join(" · ");

const miniatura = (corto) =>
  `<img src="${corto.miniatura || "img/miniatura-corto.webp"}" alt="" onerror="this.onerror=null;this.src='img/miniatura-corto.webp'">`;

function pintarCortos() {
  const visibles = CORTOMETRAJES.map((corto, indice) => ({ corto, indice })).filter(
    ({ corto }) => generoActivo === "Todos" || corto.genero === generoActivo,
  );
  $("#grid").innerHTML = visibles
    .map(
      ({ corto, indice }) => `
      <article class="card">
        <button class="thumb" data-abrir="${indice}" aria-label="Ver ${corto.titulo}">${miniatura(corto)}</button>
        <h3>${corto.titulo}</h3>
        <p>${datosDe(corto)}</p>
        <div class="pop" aria-hidden="true">
          <button class="pimg" tabindex="-1" data-abrir="${indice}">${miniatura(corto)}</button>
          <div class="pbody">
            <div class="row">
              <button class="ic p" tabindex="-1" data-abrir="${indice}" title="Ver corto">▶</button>
              <button class="ic" tabindex="-1" data-abrir="${indice}" title="Más información">⌄</button>
            </div>
            <h4>${corto.titulo}</h4>
            <div class="meta"><span>${corto.anio}</span>${corto.duracion ? `<span>${corto.duracion}</span>` : ""}<span class="tag">${corto.genero}</span></div>
            ${corto.sinopsis ? `<p class="ds">${corto.sinopsis}</p>` : ""}
          </div>
        </div>
      </article>`,
    )
    .join("");
}

function creditosDe(indiceCorto) {
  return ROLES.map((rol) => {
    const candidatos = EQUIPO.filter((persona) => persona.rol === rol);
    const nombre = candidatos.length ? candidatos[indiceCorto % candidatos.length].nombre : "—";
    return { rol, nombre };
  });
}

function abrirCorto(indice) {
  const corto = CORTOMETRAJES[indice];
  cortoAbierto = indice;
  $("#det").innerHTML = `
    <button class="back" data-volver>← Volver a cortometrajes</button>
    <div class="det">
      <div>
        <h2>${corto.titulo}</h2>
        <p>${datosDe(corto, corto.genero)}</p>
        ${corto.sinopsis ? `<p>${corto.sinopsis}</p>` : ""}
        <div class="btns">
          <button class="btn p" data-reproducir="principal">▶ Ver corto</button>
          <button class="btn" data-compartir>➤ Compartir</button>
          ${corto.detrasDeCamaras ? `<a class="btn" href="${corto.detrasDeCamaras}">🎬 Detrás de cámaras</a>` : ""}
        </div>
      </div>
      <div class="media" id="m-principal">
        ${miniatura(corto)}
        <button class="playbtn" data-reproducir="principal" aria-label="Reproducir corto"></button>
      </div>
    </div>
    <div class="lower">
      <div>
        <h3>Créditos</h3>
        <div class="cred">${creditosDe(indice)
          .map((c) => `<div><span>${c.rol}</span><b>${c.nombre}</b></div>`)
          .join("")}</div>
      </div>
      <div>
        <h3>Bloopers</h3>
        <div class="media" id="m-bloopers">
          <img src="${corto.portadaBloopers || "img/miniatura-corto.webp"}" alt="">
          <button class="playbtn" data-reproducir="bloopers" aria-label="Reproducir bloopers"></button>
        </div>
      </div>
    </div>`;
  $("#list").hidden = true;
  $("#det").hidden = false;
  scrollTo(0, 0);
}

function cerrarCorto() {
  cortoAbierto = null;
  $("#det").hidden = true;
  $("#list").hidden = false;
}

function reproducir(tipo) {
  const corto = CORTOMETRAJES[cortoAbierto];
  const enlace = tipo === "principal" ? corto.video : corto.bloopers;
  if (!enlace) {
    mostrarAviso("Este video estará disponible pronto.");
    return;
  }
  $("#m-" + tipo).innerHTML =
    `<iframe src="${enlace}" title="Video" allow="autoplay; fullscreen" allowfullscreen></iframe>`;
}

async function compartir() {
  const datos = { title: CORTOMETRAJES[cortoAbierto].titulo, url: location.href };
  try {
    if (navigator.share) {
      await navigator.share(datos);
      return;
    }
    await navigator.clipboard.writeText(datos.url);
    mostrarAviso("Enlace copiado");
  } catch (error) {
    if (error.name !== "AbortError") mostrarAviso("No se pudo compartir. Copia el enlace de la barra de direcciones.");
  }
}

/* ===== El Colectivo ===== */

function pintarTemporadas() {
  $("#seasons").innerHTML =
    "<b>TEMPORADA:</b>" +
    Object.keys(TEMPORADAS)
      .map((t) => `<button class="pill" data-temporada="${t}" aria-pressed="${t === temporadaActiva}">${t}</button>`)
      .join("");

  pintarMiembros();
}

function pintarMiembros() {
  $("#members").innerHTML = TEMPORADAS[temporadaActiva]
    .map(
      (m) => `
      <article class="member">
        <div class="frame" role="img" aria-label="${m.foto ? "Foto de " + m.nombre : "Espacio para la foto de " + m.nombre}">
          <img class="f" src="img/marco-miembro.webp" alt="">
          ${m.foto ? `<img class="ph" src="${m.foto}" alt="">` : ""}
        </div>
        <div class="m-txt">
          <h3 class="nm">${m.nombre}</h3>
          ${m.carrera || m.origen ? `<p class="m-meta">${[m.carrera, m.origen].filter(Boolean).join(" · ")}</p>` : ""}
          <p>${m.resumen}</p>
          ${
            m.bio.length
              ? `<details class="m-bio"><summary>Leer más</summary>${m.bio.map((p) => `<p>${p}</p>`).join("")}</details>`
              : ""
          }
        </div>
      </article>`,
    )
    .join("");
}

document.addEventListener(
  "toggle",
  (e) => {
    if (e.target.matches(".m-bio"))
      e.target.querySelector("summary").textContent = e.target.open ? "Leer menos" : "Leer más";
  },
  true,
);

/* ===== Clics en botones de las páginas ===== */

function marcarActivo(selector, dato, valor) {
  $$(selector).forEach((b) => b.setAttribute("aria-pressed", String(b.dataset[dato] === valor)));
}

document.addEventListener("click", (e) => {
  const boton = e.target.closest("button");
  if (!boton) return;
  const d = boton.dataset;
  if (d.abrir !== undefined) abrirCorto(Number(d.abrir));
  else if ("volver" in d) cerrarCorto();
  else if (d.reproducir) reproducir(d.reproducir);
  else if ("compartir" in d) compartir();
  else if (d.genero) {
    generoActivo = d.genero;
    marcarActivo("#genres .pill", "genero", generoActivo);
    pintarCortos();
  } else if (d.temporada) {
    temporadaActiva = d.temporada;
    marcarActivo("#seasons .pill", "temporada", temporadaActiva);
    pintarMiembros();
  }
});

/* ===== Formulario de contacto ===== */

const REGLAS = {
  nombre(valor) {
    if (valor.length < 2 || !/^[\p{L} .'-]+$/u.test(valor)) return "Escribe tu nombre (mínimo 2 letras, sin números).";
    return "";
  },
  presupuesto(valor) {
    if (valor && !/^\$?\s?\d[\d,]*(\.\d{1,2})?$/.test(valor))
      return "El presupuesto solo puede llevar números, por ejemplo: 5000";
    return "";
  },
  correo(valor) {
    if (!valor) return "Escribe tu correo electrónico.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(valor)) return "Revisa tu correo, por ejemplo: nombre@correo.com";
    return "";
  },
  mensaje(valor) {
    if (valor.length < 10) return "Cuéntanos un poco más (mínimo 10 caracteres).";
    return "";
  },
};

function validarCampo(campo) {
  const mensaje = REGLAS[campo.name](campo.value.trim());
  campo.setAttribute("aria-invalid", String(Boolean(mensaje)));
  $("#error-" + campo.name).textContent = mensaje;
  return !mensaje;
}

const formulario = $("#formulario");
const campos = Object.keys(REGLAS).map((nombre) => formulario.elements[nombre]);

campos.forEach((campo) => {
  campo.addEventListener("blur", () => {
    if (campo.value.trim() || campo.getAttribute("aria-invalid") === "true") validarCampo(campo);
  });
  campo.addEventListener("input", () => {
    if (campo.getAttribute("aria-invalid") === "true") validarCampo(campo);
  });
});

formulario.addEventListener("submit", (e) => {
  e.preventDefault();
  const invalidos = campos.filter((campo) => !validarCampo(campo));
  if (invalidos.length) {
    invalidos[0].focus();
    mostrarAviso("Revisa los campos marcados.");
    return;
  }
  const d = new FormData(formulario);
  const cuerpo = `Nombre: ${d.get("nombre")}\nPresupuesto: ${d.get("presupuesto")}\nCorreo: ${d.get("correo")}\n\n${d.get("mensaje")}`;
  location.href =
    "mailto:" +
    CORREO_COLECTIVO +
    "?subject=" +
    encodeURIComponent("Contacto desde el sitio") +
    "&body=" +
    encodeURIComponent(cuerpo);
  formulario.reset();
  campos.forEach((campo) => campo.removeAttribute("aria-invalid"));
  mostrarAviso("Listo: se abrió tu app de correo para enviar el mensaje.");
});
