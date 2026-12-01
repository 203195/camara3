/* ===== Sonido de claqueta ===== */

const ContextoDeAudio = window.AudioContext || window.webkitAudioContext;
let audio = null;

function prepararAudio() {
  if (!ContextoDeAudio) return null;
  if (!audio) {
    try {
      audio = new ContextoDeAudio();
    } catch (error) {
      return null;
    }
  }
  if (audio.state === "suspended") audio.resume().catch(() => {});
  return audio;
}

function sonarClaqueta(volumen = 0.8) {
  const ctx = prepararAudio();
  if (!ctx) return;
  const inicio = ctx.currentTime + 0.015;
  const salida = ctx.createGain();
  salida.gain.value = volumen;
  salida.connect(ctx.destination);

  const muestras = Math.floor(ctx.sampleRate * 0.12);
  const ruido = ctx.createBuffer(1, muestras, ctx.sampleRate);
  const canal = ruido.getChannelData(0);
  for (let i = 0; i < muestras; i++) canal[i] = Math.random() * 2 - 1;

  const golpe = (momento, frecuencia, q, fuerza, caida) => {
    const fuente = ctx.createBufferSource();
    const filtro = ctx.createBiquadFilter();
    const volumenGolpe = ctx.createGain();
    fuente.buffer = ruido;
    filtro.type = "bandpass";
    filtro.frequency.value = frecuencia;
    filtro.Q.value = q;
    volumenGolpe.gain.setValueAtTime(0, momento);
    volumenGolpe.gain.linearRampToValueAtTime(fuerza, momento + 0.0015);
    volumenGolpe.gain.exponentialRampToValueAtTime(0.001, momento + caida);
    fuente.connect(filtro).connect(volumenGolpe).connect(salida);
    fuente.start(momento);
    fuente.stop(momento + caida + 0.02);
  };
  golpe(inicio, 1900, 0.8, 1, 0.07);
  golpe(inicio + 0.004, 3600, 1.4, 0.55, 0.045);
  golpe(inicio + 0.011, 1300, 1.1, 0.35, 0.05);

  const grave = ctx.createOscillator();
  const volumenGrave = ctx.createGain();
  grave.type = "sine";
  grave.frequency.setValueAtTime(190, inicio);
  grave.frequency.exponentialRampToValueAtTime(70, inicio + 0.09);
  volumenGrave.gain.setValueAtTime(0.55, inicio);
  volumenGrave.gain.exponentialRampToValueAtTime(0.001, inicio + 0.11);
  grave.connect(volumenGrave).connect(salida);
  grave.start(inicio);
  grave.stop(inicio + 0.13);
}

["pointerdown", "keydown"].forEach((evento) =>
  addEventListener(evento, () => prepararAudio(), { once: true, capture: true }),
);

/* ===== Intro de claqueta ===== */

function iniciarIntro() {
  const intro = $("#intro");
  if (!raiz.classList.contains("intro")) {
    intro.remove();
    return;
  }
  let terminada = false;

  const terminar = () => {
    if (terminada) return;
    terminada = true;
    raiz.classList.remove("intro", "go");
    intro.remove();
    removeEventListener("keydown", saltar);
  };

  function saltar() {
    if (terminada) return;
    intro.style.animation = "introOut .25s ease-in forwards";
    setTimeout(terminar, 320);
  }

  intro.addEventListener("animationend", (e) => {
    if (e.target === intro && e.animationName === "introOut") terminar();
  });
  intro.addEventListener("click", saltar);
  addEventListener("keydown", saltar);

  const imagenes = [...intro.querySelectorAll("img")];
  Promise.all(imagenes.map((img) => img.decode().catch(() => {}))).then(() =>
    requestAnimationFrame(() => {
      raiz.classList.add("go");
      prepararAudio();
      setTimeout(() => {
        if (!terminada) sonarClaqueta(0.9);
      }, 1300);
    }),
  );
  setTimeout(terminar, 6000);
}
