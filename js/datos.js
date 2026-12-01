/* ===== Datos del colectivo ===== */

const CORREO_COLECTIVO = "contacto@ejemplo.com";

const GENEROS = ["Todos", "Ficción", "Documental", "Experimental"];

const ROLES = ["Dirección", "Guión", "Producción", "Arte", "Iluminación", "Edición", "Cámara"];

const drive = (id) => ({ video: `https://drive.google.com/file/d/${id}/preview` });

const CORTOMETRAJES = [
  {
    titulo: "Pulso",
    miniatura: "img/corto-1.webp",
    portadaBloopers: "img/blooper-1.webp",
    anio: 2026,
    duracion: "4 min",
    genero: "Experimental",
    sinopsis: "Una pieza musical contada con luz, ritmo y montaje.",
    ...drive("1EVsSRalbKC5VcJ4S691IdkaTDHyZFziA"),
    bloopers: "",
  },
  {
    titulo: "Sin vuelta atrás",
    miniatura: "img/corto-2.webp",
    portadaBloopers: "img/blooper-2.webp",
    anio: 2026,
    duracion: "10 min",
    genero: "Ficción",
    sinopsis: "Una historia breve sobre las decisiones que no tienen vuelta atrás.",
    ...drive("10z-Ud7vYE4igmvnNN3PQ7vitb_9zW-Sx"),
    bloopers: "",
  },
  {
    titulo: "Lo que nunca pasó",
    miniatura: "img/corto-3.webp",
    portadaBloopers: "img/blooper-3.webp",
    anio: 2026,
    duracion: "12 min",
    genero: "Documental",
    sinopsis: "Un equipo de rodaje sigue una historia que quizá nunca ocurrió.",
    ...drive("1smwBJxze15CnmB7iljLGkjUKs5laj2ub"),
    bloopers: "",
  },
  {
    titulo: "Esto es Cámara 3",
    miniatura: "img/corto-4.webp",
    portadaBloopers: "img/blooper-4.webp",
    anio: 2026,
    duracion: "3 min",
    genero: "Experimental",
    sinopsis: "Quiénes somos y por qué hacemos cine independiente en Puebla.",
    ...drive("15i9mSEW7U6SVW_R3NxZg8L4lHO2h74-B"),
    bloopers: "",
  },
  {
    titulo: "La última función",
    miniatura: "img/corto-5.webp",
    portadaBloopers: "img/blooper-5.webp",
    anio: 2026,
    duracion: "14 min",
    genero: "Ficción",
    sinopsis: "Un proyeccionista se niega a cerrar el último cine de su barrio.",
    video: "",
    detrasDeCamaras: "#detras-de-camaras",
    bloopers: "",
  },
  {
    titulo: "Talavera",
    miniatura: "img/corto-6.webp",
    portadaBloopers: "img/blooper-6.webp",
    anio: 2025,
    duracion: "18 min",
    genero: "Documental",
    sinopsis: "Tres generaciones de artesanas poblanas cuentan cómo sobrevive su oficio.",
    video: "",
    bloopers: "",
  },
  {
    titulo: "Ruido blanco",
    miniatura: "img/corto-7.webp",
    portadaBloopers: "img/blooper-7.webp",
    anio: 2026,
    duracion: "7 min",
    genero: "Experimental",
    sinopsis: "Un ensayo visual hecho solo con la estática de televisores viejos.",
    video: "",
    bloopers: "",
  },
  {
    titulo: "Cuarto oscuro",
    miniatura: "img/corto-8.webp",
    portadaBloopers: "img/blooper-8.webp",
    anio: 2025,
    duracion: "11 min",
    genero: "Ficción",
    sinopsis: "Una fotógrafa descubre en sus negativos a alguien que nunca estuvo ahí.",
    video: "",
    bloopers: "",
  },
  {
    titulo: "Señales",
    miniatura: "img/corto-9.webp",
    portadaBloopers: "img/blooper-9.webp",
    anio: 2025,
    duracion: "16 min",
    genero: "Documental",
    sinopsis: "Personas sordas de Puebla comparten cómo viven la ciudad en lengua de señas.",
    video: "",
    bloopers: "",
  },
];

const EQUIPO = [
  { nombre: "Ana Torres", rol: "Dirección" },
  { nombre: "Renata Morales", rol: "Dirección" },
  { nombre: "Sofía Hernández", rol: "Guión" },
  { nombre: "Valeria Cruz", rol: "Producción" },
  { nombre: "Ximena Ruiz", rol: "Producción" },
  { nombre: "Luis Mendoza", rol: "Arte" },
  { nombre: "Emilio Flores", rol: "Iluminación" },
  { nombre: "Jorge Castillo", rol: "Iluminación" },
  { nombre: "Mateo López", rol: "Edición" },
  { nombre: "Andrés Vázquez", rol: "Edición" },
  { nombre: "Diego Ramírez", rol: "Cámara" },
  { nombre: "Camila Ortiz", rol: "Cámara" },
];

const TEMPORADAS = {
  "OTOÑO ’26": [
    {
      nombre: "Ana Nickole Cisneros Herrera",
      carrera: "Ingeniería en Sistemas Computacionales",
      origen: "Huajuapan, Oaxaca",
      foto: "img/integrante-ana.webp",
      resumen:
        "Ana es una estudiante de Ingeniería en Sistemas Computacionales de 20 años radicada en Puebla; vivió la mayor parte de su niñez en Huajuapan, Oaxaca.",
      bio: [
        "De mente alternativa, disfruta conectar con las personas, escucha música de todo tipo, el cine de autor y los momentos compartidos en torno al arte, el billar o aunque sea una taza de chocolate caliente.",
        "Fun fact: No es ni de acá ni de allá.",
      ],
    },
    {
      nombre: "Arturo",
      carrera: "Diseño Gráfico",
      origen: "Hermosillo, Sonora",
      foto: "img/integrante-1.webp",
      resumen:
        "Nacido en Hermosillo, Sonora, estudia Diseño Gráfico en la Universidad Iberoamericana Puebla. Le interesan el cine experimental y el surrealista, con exponentes como David Lynch, y busca romper las barreras del cine a través de temas impactantes alrededor del país.",
      bio: [],
    },
    {
      nombre: "Carlos Andrés Hernández Díaz",
      carrera: "Ingeniería en Sistemas Computacionales",
      origen: "Tabasco",
      foto: "",
      resumen:
        "Carlos es un estudiante de Sistemas Computacionales, viene de Tabasco y vino a Puebla a estudiar. Claramente es fan de las computadoras, específicamente de la programación; es alguien que, si bien no es muy creativo, le gusta consumir los frutos de la creatividad de otros, especialmente las películas.",
      bio: [
        "Le gusta bastante el arte en general, lo cual engloba muchas cosas que disfruta hacer, como escuchar música o jugar videojuegos (porque él los considera otro medio para crear arte). Es un buen estudiante, o al menos intenta ser lo más riguroso posible, pero deja muchas cosas para el último, lo que usualmente resulta en más trabajo.",
        "Le gustaría ser mejor creando cosas propias, algo de lo que esté orgulloso.",
        "Fun fact: Su banda favorita es Radiohead.",
      ],
    },
    {
      nombre: "Daniela",
      carrera: "Arquitectura",
      origen: "Ciudad de México",
      foto: "img/integrante-2.webp",
      resumen:
        "Chilanga que desde hace 12 años encontró en Puebla un segundo hogar. Creativa, empática y reflexiva, le gusta observar, imaginar y descubrir lo que hay detrás de las cosas.",
      bio: [
        "Dani es estudiante de Arquitectura, es chilanga y desde hace 12 años ha encontrado en Puebla un segundo hogar. Es una chica comprometida, empática, idealista, reflexiva, creativa y de corazón bonito. Tiene una sensibilidad única: le gusta observar, imaginar y descubrir lo que hay detrás de las cosas.",
        "Le apasiona la arquitectura y todo aquello que le permite crear y expresar lo que siente. Es curiosa por naturaleza, le gusta cuestionarse, aprender constantemente y admirar la belleza en lo cotidiano.",
        "Disfruta la fotografía, el diseño, la naturaleza y, especialmente, los viajes; le encanta conocer lugares nuevos, descubrir otras formas de vivir y diferentes maneras de mirar el mundo. Para ella, su familia, sus mascotas y las personas que quiere son una parte muy importante de su vida, y encuentra mucha felicidad en crear momentos especiales a su lado.",
        "Dani es una chica que siente mucho, que a veces piensa de más, pero que nunca deja de buscar aquello que le hace ilusión. Le gusta guardar recuerdos, tomar fotografías, crear cosas con sus propias manos y encontrar formas de hacer sentir especiales a las personas que quiere. Es una persona que está aprendiendo a conocerse, a confiar en sí misma y a descubrir todo lo que es capaz de hacer.",
        "Y agárrrrrrense, porque si hay algo que Dani ama hacer, es dejar algo bonito en el mundo o en las personas que la rodean, y vaya que hará todo lo posible por que así siga siendo :)",
      ],
    },
    {
      nombre: "Dhayana Salinas Padilla",
      carrera: "",
      origen: "",
      foto: "img/integrante-3.webp",
      resumen:
        "Dhay es una soñadora con bastante optimismo y un corazón enormemente sensible, una persona que busca florecer donde sea que esté y llena de amor.",
      bio: [
        "Es un cachito de todo lo que ama, de las personas que han formado parte de su vida y de todos los sueños que todavía está construyendo. Una mezcla de ingeniería, arte, nostalgia y curiosidad.",
        "Fun fact: Es una enciclopedia andante.",
      ],
    },
    {
      nombre: "Leslie Yoselin Sánchez Flores",
      carrera: "Ingeniería en Sistemas Computacionales",
      origen: "Puebla",
      foto: "img/integrante-leslie.webp",
      resumen:
        "Leslie es una estudiante de Ingeniería en Sistemas Computacionales, es poblana y tiene 20 años. Ama a los animales, trata de ver al mundo de forma positiva y procura tener su mente despejada.",
      bio: [
        "Es una persona sumamente sensible y ama con todo su corazón a sus personitas especiales.",
        "Su animal espiritual es el pato 🦆 y, por ende, su alter ego es Pato.",
        "Fun fact: Tiene una cuata (gemela).",
      ],
    },
  ],
};
