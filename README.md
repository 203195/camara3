# Cámara 3 · Cine independiente · Puebla

Sitio web del colectivo de cine independiente **Cámara 3**, hecho como proyecto final de *Interacción Persona–Máquina* (IBERO Puebla, 2026).

**Problemática:** el cine independiente local suele difundirse en sitios poco accesibles. Las personas con baja visión, los adultos mayores, quienes son sensibles al movimiento en pantalla y quienes no hablan español quedan fuera de esa oferta cultural.

**Solución:** un sitio con cuatro secciones navegables que cualquiera puede adaptar a sus necesidades: tamaño de texto, alto contraste, modo claro, menos animación, lectura en voz alta y cinco idiomas.

---

## Cómo ejecutarlo

No necesita instalar nada.

1. Descomprime la carpeta `camara3`.
2. Abre `index.html` con doble clic en Chrome, Edge, Firefox o Safari (versión reciente).

Opcional: servidor local, por ejemplo para probar en el celular dentro de la misma red.

```bash
cd camara3
python3 -m http.server 8000
```

Luego abre <http://localhost:8000>. En VS Code también funciona la extensión **Live Server**.

### Dependencias

| Qué | Para qué | Dónde está |
|---|---|---|
| Navegador moderno | Ejecutar HTML, CSS y JavaScript | — |
| Fuente Open Sans (400, 600, 700, 800) | Tipografía | `fonts/` (incluida, funciona sin internet) |
| Web Speech API | Lectura en voz alta | Integrada en el navegador |
| Web Audio API | Sonido de la claqueta | Integrada en el navegador |

No usa frameworks, librerías externas ni compilación. El proyecto es web, así que no tiene archivos `.ui` de Qt: la interfaz está en `index.html` y `css/estilos.css`.

---

## Estructura del proyecto

```
camara3/
├── index.html              Estructura de todas las páginas y menús
├── css/
│   └── estilos.css         Todos los estilos, divididos por secciones
├── js/
│   ├── preferencias.js     Aplica tema/tamaño guardados antes de mostrar la página
│   ├── datos.js            Cortometrajes, integrantes, géneros, roles y correo
│   ├── traducciones.js     Diccionario español → inglés, alemán, francés y chino
│   ├── app.js              Navegación, cortometrajes, colectivo, formulario y avisos
│   ├── accesibilidad.js    Menú de accesibilidad y lectura en voz alta
│   ├── idioma.js           Motor de traducción y menú de idioma
│   ├── intro.js            Intro de la claqueta y su sonido
│   └── main.js             Arranque: llama a las funciones en orden
├── img/                    Imágenes, íconos, banderas y cintas de película
├── fonts/                  Open Sans en local
├── og-image.png            Imagen de vista previa al compartir el enlace
├── PRUEBAS_USABILIDAD.md   Guion y registro de las pruebas con usuarios
└── README.md
```

Los scripts se cargan en este orden: `datos → traducciones → app → accesibilidad → idioma → intro → main`.

---

## Guía rápida para modificar en vivo

| Quiero… | Archivo | Qué cambiar |
|---|---|---|
| Cambiar un color del tema oscuro | `css/estilos.css` → *Paleta de colores y modos* | Variables de `:root` (`--acc` es el lima, `--red` el carmesí, `--bg` el fondo) |
| Cambiar colores del modo claro / alto contraste | `css/estilos.css` → *Paleta de colores y modos* | Bloques `html.light`, `html.hc`, `html.light.hc` |
| Agregar un cortometraje | `js/datos.js` | Nuevo objeto en `CORTOMETRAJES` (`titulo`, `miniatura`, `portadaBloopers`, `anio`, `duracion`, `genero`, `sinopsis`, `video`, `bloopers`) |
| Poner el video real de un corto | `js/datos.js` | Campo `video` con el enlace *embed* de YouTube o Vimeo |
| Agregar un género al filtro | `js/datos.js` | Agregarlo a `GENEROS` (y su traducción en `traducciones.js`) |
| Agregar un integrante o una temporada | `js/datos.js` | Objeto en `TEMPORADAS` (`nombre`, `carrera`, `origen`, `foto`, `resumen`, `bio`); la foto va en `img/` |
| Mostrar la página 404 en la demo | `js/datos.js` | *La última función* tiene `detrasDeCamaras: "#detras-de-camaras"`, un enlace a una página que no existe; cualquier corto con ese campo muestra el botón *Detrás de cámaras* |
| Cambiar el correo que recibe los mensajes | `js/datos.js` | `CORREO_COLECTIVO` |
| Cambiar una regla del formulario | `js/app.js` → *Formulario de contacto* | Objeto `REGLAS` (una función por campo que regresa el mensaje de error) |
| Cambiar cuánto tarda en ocultarse un aviso | `js/app.js` → `mostrarAviso` | `3400` milisegundos |
| Cambiar los tamaños de texto disponibles | `js/accesibilidad.js` y `js/preferencias.js` | `ESCALAS_TEXTO` / `escalas` |
| Cambiar la velocidad de la voz | `js/accesibilidad.js` → `leerPagina` | `frase.rate` |
| Traducir un texto nuevo | `js/traducciones.js` | Agregar `"texto en español": ["inglés", "alemán", "francés", "chino"]` |
| Agregar una página nueva | `index.html`, `js/app.js` | Nueva `<section id="p-nombre" class="page">`, enlace en `<nav>` con `data-p="nombre"` y agregar `"nombre"` a `PAGINAS` |
| Cambiar el tiempo del golpe de la claqueta | `css/estilos.css` → *Intro de claqueta* y `js/intro.js` | `@keyframes clArm` y el `1300` de `iniciarIntro` |

---

## Requisitos del proyecto y dónde se cumplen

| Requisito (Alcance mínimo) | Cómo se cumple |
|---|---|
| 1. Cuatro pantallas con navegación coherente | Inicio, Cortometrajes (lista + detalle), El Colectivo y Contacto, más la página de error 404. Barra fija con indicador de página actual y transiciones con dirección. |
| 2. Entrada, procesamiento, presentación, validación y retroalimentación | Filtros por género y temporada, detalle de cada corto con créditos calculados, biografías desplegables con *Leer más*, formulario con validación por campo, mensajes de error junto a cada campo y avisos emergentes. |
| 3. Tres o más decisiones de accesibilidad justificadas | Ver la tabla siguiente. |
| 4. Pruebas de usabilidad con 2+ personas | Ver `PRUEBAS_USABILIDAD.md`. |
| 5. Principios IPM | Ver la sección *Principios de IPM aplicados*. |
| 6. Demostración reproducible con datos simulados identificados | Cuatro cortometrajes son videos reales (Google Drive); los otros cinco, las duraciones, sinopsis y créditos son datos genéricos de demostración, identificados en este README y en `js/datos.js`. Los integrantes de El Colectivo son reales. |
| Nivel avanzado: diseño sensorial | Lectura en voz alta (síntesis de voz en 5 idiomas) y sonido de claqueta generado en el navegador. |

### Decisiones de accesibilidad

| Decisión | Para quién | Justificación |
|---|---|---|
| Tamaño de texto de 100 % a 150 % sin romper el diseño | Baja visión, adultos mayores | El texto crece con unidades relativas; el menú de accesibilidad conserva su tamaño para no salirse de la pantalla. |
| Alto contraste (colores invertidos) | Baja visión, daltonismo | Fondo blanco, texto negro y acentos violeta; el violeta sobre blanco tiene un contraste de 11:1. |
| Modo claro | Sensibilidad a la luz, lectura de día | Paleta crema y tinta oscura; todos los textos superan 4.5:1 (WCAG AA), comprobado con una revisión automática. |
| Animaciones normales / reducidas / ninguna | Sensibilidad al movimiento, epilepsia fotosensible, trastornos vestibulares | Respeta la preferencia del sistema operativo (`prefers-reduced-motion`) y desactiva la intro. |
| Lectura en voz alta | Baja visión, dificultades de lectura | Lee la página actual en el idioma elegido. |
| Cinco idiomas | Visitantes que no hablan español | Traduce textos, botones, mensajes de error y etiquetas para lectores de pantalla. |
| Navegación con teclado y lectores de pantalla | Personas ciegas o con movilidad reducida | Foco visible, `aria-current`, `aria-pressed`, `aria-invalid`, `aria-live`, textos alternativos y cierre de menús con Esc. |
| Errores del formulario junto al campo, en texto | Todas, en especial daltonismo | El error no depende solo del color: aparece un mensaje y el foco va al primer campo con error. |

### Principios de IPM aplicados

- **Jerarquía visual:** el logo y los títulos en lima dominan; la información secundaria va en gris o en tamaño menor.
- **Consistencia:** los mismos botones tipo píldora para filtros, la misma sombra carmesí para todo lo que se puede presionar y el mismo estilo en ambos menús flotantes.
- **Retroalimentación:** hover y clic animados, indicador de página actual, filtro activo relleno, avisos emergentes y errores en vivo en el formulario.
- **Gestalt:** proximidad (título, año y duración juntos en cada tarjeta), similitud (todas las tarjetas iguales), figura-fondo (tarjeta emergente sobre la cuadrícula).
- **Contraste y color:** paleta lima / carmesí / negro con contraste comprobado en los cuatro modos.
- **Prevención de errores:** validación antes de enviar, formato de ejemplo en cada mensaje y campo de presupuesto marcado como opcional.
- **Control y libertad del usuario:** botón *Volver*, intro que se puede saltar, botón *Restablecer* y página 404 con salidas claras.
- **Reconocer en lugar de recordar:** la página actual siempre está marcada en la barra de navegación.

---

## Notas

- **Cortometrajes:** los videos se reproducen desde Google Drive (deben estar compartidos como "Cualquier persona con el enlace"); para agregar uno, usa `...drive("ID_DEL_ARCHIVO")` en `CORTOMETRAJES`. Los cortos sin `video` (La última función, Talavera, Ruido blanco, Cuarto oscuro y Señales), las duraciones, sinopsis y créditos (`EQUIPO`) son datos genéricos de demostración; los cortos sin `miniatura` usan la portada genérica. Las biografías y fotos de El Colectivo son reales.
- **Internet:** los videos y sus miniaturas necesitan conexión; sin internet se muestra la miniatura genérica. 
- **Formulario:** abre la app de correo del usuario con el mensaje ya escrito (no requiere servidor).
- **Sitio publicado:** <https://203195.github.io/camara3/> (GitHub Pages). Si cambia la dirección, actualiza `og:url`, `og:image` y `twitter:image` en `index.html`.
- **Preferencias:** se guardan en el navegador (`localStorage`) con las claves `camara3-preferencias` y `camara3-idioma`.
- **Uso de IA:** se utilizó IA (Claude, de Anthropic) para apoyar el diseño, la implementación, el procesamiento de imágenes y las traducciones. El equipo revisó y es capaz de explicar y modificar el código.
