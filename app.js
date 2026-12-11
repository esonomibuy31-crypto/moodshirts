"use strict";

const SITE = {
  instagram: "https://www.instagram.com/moodshirts12/",
  tiktok: "https://www.tiktok.com/@moodshirts12",
  youtube: "https://www.youtube.com/@moodshirts12",
  contactEmail: "moodshirts12@gmail.com",
  version: 1,
  storageKey: "moodshirts.catalog.v1"
};
const sizes = ["XS", "S", "M", "L", "XL"];
const colors = [{ key: "Negro", cls: "black" }, { key: "Blanco", cls: "white" }];
const products = [
  { id: "practicas", name: "He conseguido unas prácticas", short: "Ahora solo necesito que me paguen en experiencia… y en dinero, si puede ser.", image: "assets/images/products/practicas.png", base: "Negro", categories: ["humor", "actitud"], tag: "Humor de oficina", priceCents: 2790 },
  { id: "rubia", name: "Si no es rubia…", short: "Una frase directa, con humor y cero rodeos.", image: "assets/images/products/rubia.png", base: "Blanco", categories: ["humor", "amor"], tag: "Sin rodeos", priceCents: 2690 },
  { id: "jaume", name: "Modo Jaume Josa activado", short: "Humor: ON. Filtro: OFF. Verdades: 100%.", image: "assets/images/products/jaume.png", base: "Negro", categories: ["humor", "flow", "actitud"], tag: "Mood activado", priceCents: 2790 },
  { id: "mujer-divorciada", name: "Me siento como una mujer divorciada", short: "Libre, feliz y sin pedir permiso.", image: "assets/images/products/mujer-divorciada.png", base: "Negro", categories: ["humor", "amor", "actitud"], tag: "Nueva actitud", priceCents: 2700 },
  { id: "divorciado-lunes", name: "Divorciado de los lunes", short: "Paz mental, café y fines de semana. No volveré contigo, lunes.", image: "assets/images/products/divorciado-lunes.png", base: "Negro", categories: ["humor", "relax"], tag: "Modo relax", priceCents: 2900 },
  { id: "suegra", name: "Mi suegra es la mejor", short: "Una camiseta para quien sabe apreciar a su suegra… o tiene buen sentido del humor.", image: "assets/images/products/suegra.png", base: "Negro", categories: ["humor", "actitud"], tag: "Humor familiar", priceCents: 2690 },
  { id: "gta-novia", name: "Mi novia: ¿GTA VI o yo?", short: "Cuando toca elegir entre tu novia y guardar la partida: ¿puedo guardar primero?", image: "assets/images/products/gta-novia.png", base: "Negro", categories: ["gamer", "humor"], tag: "Modo gamer", priceCents: 3000 },
  { id: "quiero-tu-insta", name: "Quiero tu Insta, no tu currículum", short: "Más química en redes y menos entrevistas de trabajo.", image: "assets/images/products/quiero-tu-insta.png", base: "Negro", categories: ["flow", "actitud"], tag: "Actitud digital", priceCents: 2700 }
];
function formatPrice(cents) {
  return new Intl.NumberFormat("es-ES", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: cents % 100 ? 2 : 0,
    maximumFractionDigits: 2
  }).format(cents / 100);
}
const categories = [
  { id: "humor", name: "Humor", icon: "☺", text: "Frases para reírse de lo cotidiano." },
  { id: "flow", name: "Flow", icon: "♛", text: "Tu mood, tus reglas." },
  { id: "amor", name: "Amor", icon: "♡", text: "Romances con personalidad." },
  { id: "relax", name: "Modo relax", icon: "ZZZ", text: "Paz mental, por favor." },
  { id: "actitud", name: "Actitud", icon: "⚡", text: "Que se note quién eres." },
  { id: "gamer", name: "Gamer", icon: "🎮", text: "Humor gamer para llevar tu mood fuera de la pantalla." }
];
const posts = [
  { id: "frases-que-hablan", title: "Frases que hablan por ti", label: "Identidad", excerpt: "Hay días en los que una camiseta dice justo lo que tú no tienes ganas de explicar.", body: ["En MoodShirts partimos de una idea sencilla: el humor cotidiano también forma parte del estilo. Una frase breve puede convertirse en una forma de presentarte, romper el hielo o reírte de lo que te pasa.", "Por eso cada diseño busca tener personalidad y ser fácil de llevar. Elige el que encaje con tu mood de hoy, o con el que te gustaría tener mañana."] },
  { id: "oversize-con-actitud", title: "El corte oversize y tu estilo", label: "Estilo", excerpt: "Una silueta amplia, cómoda y fácil de combinar con tus prendas de siempre.", body: ["El corte oversize aporta una silueta relajada y funciona bien con vaqueros, pantalones cargo o una capa ligera. Puedes llevarlo suelto para un look urbano o equilibrar el volumen con una parte inferior más ajustada.", "Elige la talla que mejor se adapte a cómo te gusta llevar la camiseta. La guía de medidas estará disponible cuando MoodShirts confirme las medidas exactas de cada prenda."] },
  { id: "mood-de-lunes", title: "Sobrevivir al mood de lunes", label: "Vida diaria", excerpt: "Café, paciencia y una camiseta que entiende perfectamente la situación.", body: ["Hay lunes que empiezan antes de que estemos preparados. Una pausa, algo de café y tomarse las cosas con humor pueden cambiar el tono del día.", "La colección MoodShirts convierte esas pequeñas escenas cotidianas en diseños con los que mucha gente se identifica. ¿Cuál es tu mood de hoy?"] },
  {"id":"regalos-camisetas-humor","title":"Ideas de regalos originales con humor","label":"Ideas para regalar","excerpt":"Consejos para elegir una camiseta con frase divertida según la personalidad y el sentido del humor de quien la recibe.","seoTitle":"Ideas de regalos originales con humor | MoodShirts","metaDescription":"Descubre cómo elegir una camiseta con frase divertida según la personalidad, el estilo y el sentido del humor de quien la recibe.","body":[{"type":"paragraph","text":"Encontrar un regalo que resulte personal puede ser complicado. A veces conocemos bien a la persona, pero no sabemos qué elegir; otras, buscamos algo distinto de los regalos de siempre. Una camiseta con una frase divertida puede ser una buena opción si conecta con su personalidad y con las bromas que disfruta."},{"type":"heading","text":"Piensa en su sentido del humor"},{"type":"paragraph","text":"Antes de elegir una frase, piensa en qué tipo de humor le gusta. ¿Se ríe de las situaciones del día a día? ¿Le hacen gracia las referencias a los videojuegos, el trabajo o la vida familiar? Una idea relacionada con sus gustos tendrá más significado que una frase elegida solo porque está de moda."},{"type":"paragraph","text":"También conviene tener en cuenta el contexto. Una broma que funciona entre amigos quizá no encaje con todo el mundo. Si dudas, elige un diseño ligero y cercano, que pueda llevar con comodidad y sin sentirse incómodo."},{"type":"heading","text":"Busca una frase que parezca suya"},{"type":"paragraph","text":"Los mejores regalos suelen demostrar que has pensado en quien los recibe. Puedes fijarte en sus aficiones, en una situación que compartís o en una característica que le haga gracia de sí misma. La idea no es describir a la persona en una camiseta, sino encontrar un diseño que le saque una sonrisa y le apetezca ponerse."},{"type":"paragraph","text":"En MoodShirts hay propuestas relacionadas con el humor, el amor, el modo relax y el mundo gamer. Esa variedad permite buscar un diseño que encaje con distintos estilos y formas de reírse."},{"type":"heading","text":"Ten en cuenta cómo la llevará"},{"type":"paragraph","text":"Una camiseta es más fácil de regalar cuando imaginas a la persona llevándola con su ropa habitual. Los diseños en blanco o negro se pueden combinar con prendas sencillas, como vaqueros o una chaqueta informal. Si no sabes qué talla elegir, revisa la información de tallas antes de decidirte."},{"type":"paragraph","text":"Un regalo con humor no tiene que ser complicado. Basta con dar con una frase que la persona entienda, disfrute y quiera llevar. Descubre los diseños de MoodShirts y elige el que mejor encaje con su manera de ver las cosas."}]},
  {"id":"camiseta-gamer-estilo-urbano","title":"Cómo llevar una camiseta gamer con estilo urbano","label":"Gamer","excerpt":"Descubre cómo combinar una camiseta gamer con prendas sencillas para crear un look urbano cómodo y con personalidad.","seoTitle":"Cómo llevar una camiseta gamer con estilo urbano | MoodShirts","metaDescription":"Ideas para combinar una camiseta gamer con prendas sencillas y crear un look urbano cómodo, personal y fácil de llevar.","body":[{"type":"paragraph","text":"La afición por los videojuegos también puede formar parte del estilo de cada día. Una camiseta gamer con una frase divertida añade un toque personal al conjunto y puede expresar tus gustos sin necesidad de llevar un look recargado."},{"type":"heading","text":"Deja que el diseño destaque"},{"type":"paragraph","text":"Si la camiseta tiene una frase llamativa, puedes convertirla en el centro del conjunto. Combínala con prendas lisas para que el diseño se vea con claridad: unos vaqueros, unos pantalones cargo o una chaqueta sencilla son opciones fáciles para un look informal."},{"type":"paragraph","text":"No hace falta que todas las prendas compartan la misma temática. Una camiseta con humor gamer puede funcionar bien con ropa básica que ya tengas en el armario."},{"type":"heading","text":"Juega con el contraste"},{"type":"paragraph","text":"MoodShirts ofrece diseños en negro y blanco, dos colores sencillos de combinar. Una camiseta negra puede quedar bien con pantalones claros; una blanca, con prendas más oscuras. El contraste ayuda a destacar el diseño sin tener que añadir demasiados elementos."},{"type":"paragraph","text":"También puedes sumar una gorra, una mochila o una chaqueta, siempre que el conjunto siga resultando cómodo para ti. La mejor combinación es la que te permite llevar la camiseta con naturalidad."},{"type":"heading","text":"Elige un look para tu día a día"},{"type":"paragraph","text":"Un conjunto urbano no tiene por qué reservarse para una ocasión especial. Puedes llevar una camiseta gamer para quedar con amigos, dar un paseo o pasar una tarde tranquila. Si la frase hace referencia a un videojuego, puede servir además para compartir tu afición o iniciar una conversación con alguien que tenga gustos parecidos."},{"type":"paragraph","text":"Lo importante es que el diseño te represente y que te sientas a gusto con el conjunto. En MoodShirts encontrarás propuestas con humor para distintos moods, incluida la categoría gamer. Explora los diseños y crea una combinación que encaje contigo."}]}
];
const appState = loadState();
let activeCategory = new URLSearchParams(location.search).get("categoria") || "todos";
let searchText = new URLSearchParams(location.search).get("q") || "";
let onlyFavorites = new URLSearchParams(location.search).get("favoritos") === "1";
let toastTimer = 0;

function loadState() {
  const clean = { version: SITE.version, cart: [], favorites: [], bannerSeen: false };
  try {
    const parsed = JSON.parse(localStorage.getItem(SITE.storageKey) || "null");
    if (!parsed) return clean;
    if (Array.isArray(parsed.cart)) clean.cart = parsed.cart.filter(function (item) {
      return products.some(function (p) { return p.id === item.id; }) && sizes.includes(item.size) && colors.some(function (c) { return c.key === item.color; }) && Number.isInteger(item.qty) && item.qty > 0;
    });
    if (Array.isArray(parsed.favorites)) clean.favorites = parsed.favorites.filter(function (id) { return products.some(function (p) { return p.id === id; }); });
    clean.bannerSeen = parsed.bannerSeen === true;
  } catch (error) { console.warn("No se pudieron leer los datos locales de MoodShirts.", error); }
  return clean;
}
function saveState() {
  try { localStorage.setItem(SITE.storageKey, JSON.stringify(appState)); }
  catch (error) { notify("El navegador no ha podido guardar los cambios. Exporta una copia desde la cesta."); }
  updateCartCount();
}
function esc(value) {
  return String(value).replace(/[&<>"']/g, function (char) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]; });
}
function icon(name) {
  const set = {
    search: "<svg viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='1.8' aria-hidden='true'><circle cx='10.8' cy='10.8' r='6.8'/><path d='m16 16 5 5'/></svg>",
    bag: "<svg viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='1.8' aria-hidden='true'><path d='M4 8h16l-1.3 12H5.3L4 8Z'/><path d='M9 9V6a3 3 0 0 1 6 0v3'/></svg>",
    heart: "<svg viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='1.8' aria-hidden='true'><path d='M20.8 8.8c0 5.2-8.8 10.1-8.8 10.1S3.2 14 3.2 8.8a4.7 4.7 0 0 1 8.8-2.2 4.7 4.7 0 0 1 8.8 2.2Z'/></svg>",
    menu: "<svg viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' aria-hidden='true'><path d='M4 7h16M4 12h16M4 17h16'/></svg>",
    close: "<svg viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' aria-hidden='true'><path d='m6 6 12 12M18 6 6 18'/></svg>"
  };
  return set[name] || "";
}
function headerMarkup() {
  const current = document.body.dataset.page;
  const nav = [
    ["index.html", "Inicio", current === "home" && location.hash !== "#opiniones"],
    ["tienda.html", "Tienda", current === "shop" || current === "product"],
    ["index.html#opiniones", "Reseñas", current === "home" && location.hash === "#opiniones"],
    ["sobre-mi.html", "Sobre mí", current === "about"],
    ["blog.html", "Blog", current === "blog"],
    ["contacto.html", "Contacto", current === "contact"]
  ];
  return "<div class='topline'><div class='wrap topline-inner'><span><b>MOODSHIRTS</b> · Diseños con humor</span><span>Tallas XS–XL · Negro y blanco</span><span>Compra online próximamente</span></div></div>" +
    "<header class='site-header'><div class='wrap nav-row'>" +
    "<button class='icon-button menu-toggle' type='button' data-action='menu' aria-label='Abrir menú' aria-expanded='false'>" + icon("menu") + "</button>" +
    "<a class='brand' href='index.html' aria-label='MoodShirts, inicio'><img src='assets/images/logo-moodshirts.png' alt='MoodShirts' width='1774' height='887'></a>" +
    "<nav class='main-nav' id='main-nav' aria-label='Navegación principal'>" + nav.map(function (item) { return "<a href='" + item[0] + "'" + (item[2] ? " aria-current='page'" : "") + ">" + item[1] + "</a>"; }).join("") + "</nav>" +
    "<div class='nav-actions'><form class='header-search' id='header-search' role='search'><label class='sr-only' for='header-search-input'>Buscar productos</label><input id='header-search-input' name='q' type='search' placeholder='Buscar…' autocomplete='off'><button class='icon-button' type='button' data-action='search-toggle' aria-label='Mostrar búsqueda'>" + icon("search") + "</button></form>" +
    "<button class='icon-button' type='button' data-action='favorites-shortcut' aria-label='Ver favoritos'>" + icon("heart") + "</button>" +
    "<button class='icon-button' type='button' data-action='cart-open' aria-label='Abrir cesta'>" + icon("bag") + "<span class='cart-count' id='cart-count'>0</span></button></div></div></header>";
}
function footerMarkup() {
  return "<footer class='site-footer'><div class='wrap'><div class='footer-grid'>" +
    "<div class='footer-brand'><a href='index.html'><img src='assets/images/logo-moodshirts.png' alt='MoodShirts' width='1774' height='887' loading='lazy'></a><p>Camisetas con frases que hablan por ti. Humor, personalidad y streetwear para cada mood.</p><div class='social-row'><a class='social-link' href='" + SITE.instagram + "' target='_blank' rel='noopener noreferrer' aria-label='Instagram MoodShirts'><svg viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='1.8' aria-hidden='true'><rect x='3' y='3' width='18' height='18' rx='5'/><circle cx='12' cy='12' r='4'/><circle cx='18' cy='6' r='1' fill='currentColor' stroke='none'/></svg><span class='sr-only'>Instagram</span></a><a class='social-link' href='" + SITE.tiktok + "' target='_blank' rel='noopener noreferrer' aria-label='TikTok MoodShirts'><svg viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='1.8' aria-hidden='true'><path d='M14 3v11a4 4 0 1 1-3-3.87'/><path d='M14 3c1.2 2.5 3.2 3.8 6 4v3c-2.5 0-4.5-.8-6-2.3'/></svg><span class='sr-only'>TikTok</span></a><a class='social-link' href='" + SITE.youtube + "' target='_blank' rel='noopener noreferrer' aria-label='YouTube MoodShirts'><svg viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='1.8' aria-hidden='true'><rect x='2.5' y='5' width='19' height='14' rx='4'/><path d='m10 9 5 3-5 3z' fill='currentColor'/></svg><span class='sr-only'>YouTube</span></a></div></div>" +
    "<div class='footer-col'><h2>Enlaces rápidos</h2><ul><li><a href='index.html'>Inicio</a></li><li><a href='tienda.html'>Tienda</a></li><li><a href='sobre-mi.html'>Sobre mí</a></li><li><a href='blog.html'>Blog</a></li><li><a href='contacto.html'>Contacto</a></li></ul></div>" +
    "<div class='footer-col'><h2>Ayuda</h2><ul><li><a href='envios-devoluciones.html'>Envíos y devoluciones</a></li><li><a href='tienda.html'>Tallas XS–XL</a></li><li><a href='contacto.html'>Contacto</a></li><li><button class='text-link' type='button' data-action='data-help'>Datos guardados</button></li></ul></div>" +
    "<div class='footer-col'><h2>Información</h2><ul><li><a href='aviso-legal.html'>Aviso legal</a></li><li><a href='terminos-condiciones.html'>Términos de servicio</a></li><li><a href='politica-privacidad.html'>Política de privacidad</a></li><li><a href='politica-cookies.html'>Política de cookies</a></li></ul><p class='payment-note'>Los pagos online todavía no están disponibles.</p></div></div>" +
    "<div class='footer-bottom'><span>© 2026 MoodShirts. Todos los derechos reservados.</span><span>Streetwear para tu mood.</span></div></div></footer>";
}
function productCard(product) {
  const selected = product.base;
  return "<article class='product-card reveal' data-product-card='" + product.id + "'>" +
    "<div class='product-media'><a href='producto.html?id=" + encodeURIComponent(product.id) + "' aria-label='Ver " + esc(product.name) + "'><img src='" + product.image + "' alt='Camiseta " + esc(product.name) + "' loading='lazy' width='1122' height='1402'></a><span class='product-tag'>" + esc(product.tag) + "</span>" +
    "<button class='favorite-button " + (appState.favorites.includes(product.id) ? "active" : "") + "' type='button' data-action='favorite' data-id='" + product.id + "' aria-label='" + (appState.favorites.includes(product.id) ? "Quitar de" : "Añadir a") + " favoritos'>" + (appState.favorites.includes(product.id) ? "♥" : "♡") + "</button></div>" +
    "<div class='product-info'><h3 class='product-title'><a href='producto.html?id=" + encodeURIComponent(product.id) + "'>" + esc(product.name) + "</a></h3><p class='product-price'>" + formatPrice(product.priceCents) + "</p><div class='product-options'><div><span class='field-label'>Color</span><div class='swatches' role='group' aria-label='Color de camiseta'>" +
    colors.map(function (color) { return "<button type='button' class='swatch " + color.cls + (color.key === selected ? " selected" : "") + "' data-action='card-color' data-id='" + product.id + "' data-color='" + color.key + "' aria-label='" + color.key + "'" + (color.key === selected ? " aria-pressed='true'" : " aria-pressed='false'") + "></button>"; }).join("") +
    "</div></div><div><label class='field-label' for='size-" + product.id + "'>Talla</label><select class='select' id='size-" + product.id + "' data-size-for='" + product.id + "'>" + sizes.map(function (size) { return "<option value='" + size + "'>" + size + "</option>"; }).join("") + "</select></div></div>" +
    "<span class='variant-note'>La foto muestra el diseño de referencia; la cesta guarda el color y la talla elegidos.</span><div class='product-actions'><button class='btn btn-small' type='button' data-action='add-cart' data-id='" + product.id + "'>Añadir</button><a class='icon-button' href='producto.html?id=" + encodeURIComponent(product.id) + "' aria-label='Ver detalles de " + esc(product.name) + "'>↗</a></div></div></article>";
}
function categoryCards() {
  return categories.map(function (category) {
    return "<a class='category-card reveal' href='tienda.html?categoria=" + category.id + "'><span class='category-icon' aria-hidden='true'>" + category.icon + "</span><strong>" + esc(category.name) + "</strong><span class='sr-only'>" + esc(category.text) + "</span></a>";
  }).join("");
}
function renderHome() {
  const featured = products.slice(0, 4);
  return "<section class='hero'><div class='wrap'><div class='hero-content'><span class='hero-kicker'>Ropa urbana · Humor diario</span><h1 class='display'>Viste tu <span>mood</span></h1><p>Camisetas con frases que hablan por ti. Elige el diseño que cuenta lo que estás pensando.</p><a class='btn' href='tienda.html'>Ver colección <span aria-hidden='true'>→</span></a></div></div><div class='paint-mark one'></div><div class='paint-mark two'></div><div class='hero-stamp' aria-hidden='true'>TU<br>MOOD<br>✦</div></section>" +
    "<section class='benefits'><div class='wrap benefits-grid'><div class='benefit'><span class='benefit-icon'>✦</span><span>Diseños con humor</span></div><div class='benefit'><span class='benefit-icon'>◐</span><span>Negro y blanco</span></div><div class='benefit'><span class='benefit-icon'>↕</span><span>Tallas XS–XL</span></div><div class='benefit'><span class='benefit-icon'>♛</span><span>Identidad MoodShirts</span></div><div class='benefit'><span class='benefit-icon'>＋</span><span>Compra online próximamente</span></div></div></section>" +
    "<section class='section'><div class='wrap'><div class='section-head'><div><span class='eyebrow'>¿Qué mood tienes hoy?</span><h2 class='section-title'>Encuentra tu <span>mood</span></h2></div><p class='section-copy'>De la risa a la actitud: entra en la colección que encaja contigo.</p></div><div class='categories-grid'>" + categoryCards() + "</div></div></section>" +
    "<section class='section' style='padding-top:20px'><div class='wrap'><div class='section-head'><div><span class='eyebrow'>La colección</span><h2 class='section-title'>Diseños <span>destacados</span></h2></div><a class='text-link' href='tienda.html'>Ver toda la tienda →</a></div><div class='product-grid'>" + featured.map(productCard).join("") + "</div></div></section>" +
    "<section class='section reviews-section' id='opiniones'><div class='wrap'><div class='section-head'><div><span class='eyebrow'>La comunidad MoodShirts</span><h2 class='section-title'>Opiniones <span>de clientes</span></h2></div><p class='section-copy'>¿Ya tienes una MoodShirts? Comparte tu experiencia.</p></div><div class='reviews-widget'><div class='elfsight-app-4352a67e-388e-4b6d-833e-f9d127c60001' data-elfsight-app-lazy></div></div></div></section>" +
    "<section class='section'><div class='wrap'><div class='brand-panel reveal'><div class='brand-photo'><img src='assets/images/campaign/about.png' alt='Modelo con sudadera negra en una calle urbana con grafiti azul' loading='lazy' width='1024' height='1536'></div><div class='brand-copy'><span class='eyebrow'>La actitud se lleva puesta</span><h2 class='display'>No es solo una camiseta, <span class='blue'>es tu actitud.</span></h2><p>En MoodShirts creemos que la ropa también habla por ti. Diseñamos camisetas con frases originales, humor y personalidad para que encuentres una prenda con la que te identifiques y expreses tu propio mood.</p><div class='values-grid'><span class='value'>Diseños originales</span><span class='value'>Estilo y personalidad</span><span class='value'>Tallas XS–XL</span><span class='value'>Colores negro y blanco</span></div><a class='text-link' href='sobre-mi.html'>Conoce MoodShirts →</a></div></div></div></section>" +
    "<section class='section' style='padding-top:20px'><div class='wrap'><div class='section-head'><div><span class='eyebrow'>Comunidad</span><h2 class='section-title'>Únete a la <span>#MoodShirtsFamily</span></h2></div><a class='text-link' href='" + SITE.instagram + "' target='_blank' rel='noopener noreferrer'>@moodshirts12 ↗</a></div><div class='community-grid'>" +
    "<a class='community-tile' href='" + SITE.instagram + "' target='_blank' rel='noopener noreferrer'><img src='assets/images/campaign/hero-branded.png' alt='Campaña MoodShirts con dos modelos en una calle urbana' loading='lazy'><span>Street moods</span></a>" +
    "<a class='community-tile' href='producto.html?id=practicas'><img src='assets/images/products/practicas.png' alt='Diseño de camiseta de prácticas' loading='lazy'><span>Humor del día</span></a>" +
    "<a class='community-tile' href='producto.html?id=jaume'><img src='assets/images/products/jaume.png' alt='Diseño Modo Jaume Josa activado' loading='lazy'><span>Mood activado</span></a>" +
    "<a class='community-tile' href='producto.html?id=mujer-divorciada'><img src='assets/images/products/mujer-divorciada.png' alt='Diseño Mujer divorciada' loading='lazy'><span>Actitud propia</span></a></div></div></section>" +
    "<section class='newsletter'><div class='wrap newsletter-inner'><div><span class='eyebrow'>La familia MoodShirts</span><h2 class='display'>Novedades con <span class='blue'>actitud</span></h2><p>La newsletter se activará cuando conectemos el servicio de correo. Mientras tanto, síguenos en Instagram para conocer los próximos diseños.</p></div><form class='newsletter-form' id='newsletter-form'><label class='sr-only' for='newsletter-email'>Tu correo electrónico</label><input id='newsletter-email' type='email' required placeholder='Tu correo electrónico' autocomplete='email'><button class='btn' type='submit'>Suscribirme</button><p class='newsletter-note' id='newsletter-status'>La oferta del 10 % y el envío de correos se activarán al conectar la tienda. No guardamos tu dirección ahora.</p></form></div></section>";
}
function loadElfsightPlatform() {
  if (document.querySelector("script[data-elfsight-platform]")) return;
  const script = document.createElement("script");
  script.src = "https://elfsightcdn.com/platform.js";
  script.async = true;
  script.dataset.elfsightPlatform = "true";
  document.body.appendChild(script);
}
function renderShop() {
  return "<section class='page-intro'><div class='wrap'><span class='eyebrow'>La tienda MoodShirts</span><h1 class='display'>Viste tu <span class='blue'>mood</span></h1><p>Explora los diseños disponibles. Todos se ofrecen en negro o blanco y en tallas XS–XL. Consulta el precio de cada diseño. La compra online todavía no está disponible.</p></div></section>" +
    "<section class='section' style='padding-top:25px'><div class='wrap'><div class='shop-controls'><label class='shop-search'>" + icon("search") + "<span class='sr-only'>Buscar diseño</span><input id='shop-search' type='search' placeholder='Buscar una frase o un mood…' value='" + esc(searchText) + "'></label><button class='filter-chip active' type='button' data-filter='todos'>Todos</button>" +
    categories.map(function (category) { return "<button class='filter-chip' type='button' data-filter='" + category.id + "'>" + esc(category.name) + "</button>"; }).join("") +
    "<button class='filter-chip' type='button' data-action='favorites-filter'>♡ Favoritos</button><p class='shop-pending'>El filtro por precio estará disponible más adelante.</p></div><p class='shop-result-count' id='shop-result-count'></p><div class='product-grid' id='shop-products'></div></div></section>";
}
function renderProduct() {
  const params = new URLSearchParams(location.search);
  const id = params.get("id");
  const product = products.find(function (item) { return item.id === id; }) || products[0];
  const selectedColor = params.get("color") || product.base;
  return "<div class='wrap'><nav class='crumbs' aria-label='Ruta'><a href='index.html'>Inicio</a><span>/</span><a href='tienda.html'>Tienda</a><span>/</span><span>" + esc(product.name) + "</span></nav><section class='product-detail'><div class='detail-image'><img src='" + product.image + "' alt='Camiseta " + esc(product.name) + "' width='1122' height='1402'></div><div class='detail-copy'><span class='eyebrow'>" + esc(product.tag) + "</span><h1 class='display'>" + esc(product.name) + "</h1><p class='detail-price'>" + formatPrice(product.priceCents) + "</p><p>" + esc(product.short) + "</p><p>Una camiseta MoodShirts para llevar tu humor y personalidad a la calle. Disponible en negro y blanco.</p><div class='choice-group'><p class='choice-title'>Color: <span id='selected-color'>" + esc(selectedColor) + "</span></p><div class='color-choice'>" + colors.map(function (color) { return "<button type='button' class='" + (selectedColor === color.key ? "active" : "") + "' data-action='detail-color' data-color='" + color.key + "' aria-pressed='" + (selectedColor === color.key) + "'>" + color.key + "</button>"; }).join("") + "</div></div><div class='choice-group'><p class='choice-title'>Talla</p><div class='size-choice'>" + sizes.map(function (size, index) { return "<button type='button' class='" + (index === 2 ? "active" : "") + "' data-action='detail-size' data-size='" + size + "' aria-pressed='" + (index === 2) + "'>" + size + "</button>"; }).join("") + "</div></div><p class='detail-note'>La foto muestra el diseño de referencia. El color y la talla que elijas quedarán guardados en tu cesta local.</p><div class='detail-actions'><button class='btn' type='button' data-action='add-cart' data-id='" + product.id + "' data-detail='true'>Añadir a mi cesta</button><button class='icon-button' type='button' data-action='favorite' data-id='" + product.id + "' aria-label='Guardar en favoritos'>" + icon("heart") + "</button></div><p class='detail-note'>La cesta no tramita pagos ni pedidos. La tienda online se conectará más adelante.</p></div></section></div>";
}
function renderAbout() {
  return "<section class='page-intro'><div class='wrap'><span class='eyebrow'>Nuestra historia</span><h1 class='display'>Sobre <span class='blue'>MoodShirts</span></h1><p>Una marca para vestir lo que piensas, lo que sientes y lo que te hace gracia.</p></div></section><section class='wrap about-hero'><div><span class='eyebrow'>Ropa con personalidad</span><h2 class='display'>No es solo una camiseta, es tu actitud.</h2><p>En MoodShirts creemos que la ropa también habla por ti. Por eso diseñamos camisetas con frases originales, humor y personalidad. Queremos que cada persona encuentre una prenda con la que se identifique y exprese su propio mood.</p><a class='btn' href='tienda.html'>Ver diseños →</a></div><img src='assets/images/campaign/about.png' alt='Modelo con sudadera negra en un entorno urbano con grafiti azul' width='1024' height='1536'></section><section class='section' style='padding-top:0'><div class='wrap'><div class='value-cards'><div class='value-card'><strong>Diseños originales</strong><span>Frases creadas para situaciones de todos los días.</span></div><div class='value-card'><strong>Materiales de calidad</strong><span>La información de composición se añadirá al confirmar las prendas.</span></div><div class='value-card'><strong>Tallas para elegir</strong><span>XS, S, M, L y XL.</span></div><div class='value-card'><strong>Estilo propio</strong><span>Humor, calle y personalidad en cada diseño.</span></div></div></div></section>";
}
function renderBlogBlock(block) {
  if (typeof block === "string") return "<p>" + esc(block) + "</p>";
  if (!block || typeof block !== "object") return "";
  const text = esc(block.text || "");
  if (block.type === "heading") return "<h2>" + text + "</h2>";
  if (block.type === "paragraph") return "<p>" + text + "</p>";
  return "";
}
function setBlogMetadata(post) {
  document.title = post ? (post.seoTitle || post.title + " | MoodShirts") : "Blog — MoodShirts";
  const description = post ? post.metaDescription : "Ideas, estilo urbano y moods cotidianos en el blog de MoodShirts.";
  const meta = document.querySelector("meta[name='description']");
  if (meta) meta.setAttribute("content", description);
}
function renderBlog() {
  const post = posts.find(function (item) { return item.id === new URLSearchParams(location.search).get("post"); });
  setBlogMetadata(post);
  if (post) return "<article class='wrap article-body'><a class='text-link' href='blog.html'>← Volver al blog</a><span class='eyebrow' style='display:block;margin-top:25px'>" + esc(post.label) + "</span><h1 class='display'>" + esc(post.title) + "</h1>" + post.body.map(renderBlogBlock).join("") + "</article>";
  return "<section class='page-intro'><div class='wrap'><span class='eyebrow'>Notas de MoodShirts</span><h1 class='display'>El <span class='blue'>blog</span></h1><p>Ideas de estilo y pequeñas historias sobre los moods de cada día.</p></div></section><section class='section' style='padding-top:25px'><div class='wrap article-grid'>" + posts.map(function (item) { return "<article class='article-card reveal'><span class='eyebrow'>" + esc(item.label) + "</span><h2>" + esc(item.title) + "</h2><p>" + esc(item.excerpt) + "</p><a class='text-link' href='blog.html?post=" + encodeURIComponent(item.id) + "'>Leer artículo →</a></article>"; }).join("") + "</div></section>";
}
function renderContact() {
  return "<section class='page-intro'><div class='wrap'><span class='eyebrow'>Hablemos</span><h1 class='display'>Contacto</h1><p>¿Tienes una pregunta, una idea o algo que quieras contarnos? Escríbenos.</p></div></section><section class='wrap contact-layout'><aside class='contact-aside'><span class='eyebrow'>MoodShirts en redes</span><h2 class='display' style='font-size:2.4rem'>Estamos en Instagram</h2><p>Puedes escribirnos a <a href='mailto:moodshirts12@gmail.com'>moodshirts12@gmail.com</a> o contactarnos desde Instagram.</p><a class='btn' href='" + SITE.instagram + "' target='_blank' rel='noopener noreferrer'>Abrir Instagram ↗</a></aside><form class='contact-card' id='contact-form'><h2>Envíanos un mensaje</h2><div class='form-field'><label for='contact-name'>Nombre completo</label><input id='contact-name' name='name' autocomplete='name' required></div><div class='form-field'><label for='contact-email'>Correo electrónico</label><input id='contact-email' name='email' type='email' autocomplete='email' required></div><div class='form-field'><label for='contact-message'>Tu opinión o preocupación</label><textarea id='contact-message' name='message' required></textarea></div><button class='btn' type='submit'>Preparar mensaje →</button><p class='form-message' id='contact-message-status' role='status'>Al pulsar “Preparar mensaje” se abrirá tu aplicación de correo. Revisa el mensaje y pulsa Enviar; la web no lo envía automáticamente.</p></form></section>";
}
const legalPages = {
  "legal-notice": { title: "Aviso legal", body:
    "<h2>1. Datos identificativos</h2><p>En cumplimiento con el deber de información general, se señalan los datos disponibles del titular de este sitio web:</p><ul><li><strong>Titular:</strong> Samuel Mibuy.</li><li><strong>Domicilio:</strong> Barcelona, España.</li><li><strong>Correo electrónico:</strong> <a href='mailto:moodshirts12@gmail.com'>moodshirts12@gmail.com</a>.</li><li><strong>Dominio:</strong> pendiente de confirmar. Se han indicado moodshirts.shop y moodshirts.com.</li></ul><h2>2. Propiedad intelectual e industrial</h2><p>MoodShirts declara ser titular de los derechos de propiedad intelectual e industrial de los contenidos de este sitio web, incluidos, a título enunciativo, imágenes, vídeos, software, textos, marcas, logotipos y combinaciones de colores. Queda prohibida la reproducción, distribución o comunicación pública de los contenidos con fines comerciales sin autorización previa y por escrito del titular.</p><h2>3. Exclusión de responsabilidad</h2><p>El titular no se hace responsable de los daños que puedan derivarse de errores u omisiones en los contenidos, falta de disponibilidad del portal o transmisión de virus o programas maliciosos, pese a adoptar medidas tecnológicas razonables. Los enlaces a sitios externos se ofrecen como referencia; cada sitio aplica sus propias condiciones.</p>" },
  "legal-cookies": { title: "Política de cookies", body:
    "<h2>1. Introducción</h2><p>Esta web de MoodShirts informa sobre el almacenamiento de datos en el dispositivo. La portada integra el widget de reseñas de Elfsight, que se carga desde un servicio externo.</p><h2>2. ¿Qué son las cookies?</h2><p>Una cookie es un pequeño archivo que un sitio web puede almacenar en el navegador y recuperar durante visitas posteriores.</p><h2>3. ¿Qué son los scripts?</h2><p>Un script es código que permite que una web funcione de forma correcta e interactiva.</p><h2>4. ¿Qué es una baliza web?</h2><p>Una baliza web o etiqueta de píxel es un elemento usado por algunos servicios para medir visitas o interacciones. Esta versión no incorpora balizas de marketing o analítica.</p><h2>5. Almacenamiento utilizado en esta versión</h2><h3>5.1 Preferencias del catálogo</h3><p>El catálogo guarda en el almacenamiento local del navegador la cesta y los favoritos que el usuario elige. Estos datos permanecen en ese dispositivo y no se envían a MoodShirts ni se sincronizan con otros dispositivos.</p><h3>5.2 Widget de reseñas</h3><p>La portada carga el widget All-in-One Reviews de Elfsight. Elfsight indica que utiliza la cookie técnica elfsight_viewed_recently durante 15 segundos para evitar duplicar el recuento de vistas. Según su política, procesa la dirección IP, el sistema operativo y el navegador durante 7 días para diagnosticar fallos y proteger el servicio. Consulta la <a href='https://elfsight.com/privacy-policy/'>política de privacidad de Elfsight</a>.</p><h3>5.3 Marketing o seguimiento</h3><p>No se han conectado Google Analytics ni cookies publicitarias de Google Ads o Meta Pixel.</p><h3>5.4 Redes sociales</h3><p>La web contiene enlaces a Instagram, TikTok y YouTube, pero no incrusta publicaciones ni carga código de esas redes sociales.</p><h2>6. Contenido externo</h2><p>El widget de Elfsight se carga desde un servicio externo en la página de inicio. Si envías una reseña mediante su formulario, los datos que introduzcas se gestionan a través de Elfsight y pueden mostrarse en el widget. Consulta su <a href='https://elfsight.com/privacy-policy/'>política de privacidad</a> para más información.</p><h2>7. Activación, desactivación y eliminación</h2><p>El usuario puede borrar los datos locales de esta web desde el panel de cesta o desde los ajustes del navegador. Al borrarlos, se perderán la cesta y los favoritos guardados en ese dispositivo.</p><h2>8. Derechos sobre datos personales</h2><p>Para ejercer derechos relacionados con datos personales, escribe a <a href='mailto:moodshirts12@gmail.com'>moodshirts12@gmail.com</a>. El formulario de contacto abre tu aplicación de correo; MoodShirts no recibe ni guarda el mensaje desde la web. Tú decides si lo envías.</p><h2>9. Datos de contacto</h2><p>Titular: Samuel Mibuy · Barcelona, España.<br>Dirección postal facilitada: Carrer Font del Coll 19, Barcelona.<br>Correo electrónico: <a href='mailto:moodshirts12@gmail.com'>moodshirts12@gmail.com</a>.<br>Web: el dominio definitivo está pendiente de confirmar.</p>" },
  "legal-privacy": { title: "Política de privacidad", body:
    "<h2>1. Introducción</h2><p>Esta política describe el tratamiento de datos en la versión estática del catálogo MoodShirts, publicada en GitHub Pages. No hay compra, registro de usuario ni pago online en esta versión.</p><h2>2. Información que se maneja</h2><ul><li>La cesta y los favoritos se guardan únicamente en el almacenamiento local del navegador.</li><li>El formulario de contacto prepara un correo en la aplicación del usuario; no lo envía automáticamente ni guarda los datos en la web. El popup de suscripción tampoco envía ni guarda los datos.</li><li>No se procesan datos de pago, direcciones de envío ni cuentas de usuario.</li><li>Si envías una reseña mediante el widget de la portada, Elfsight procesa los datos que incluyas para mostrarla.</li></ul><h2>3. Métodos de recopilación</h2><p>El formulario de contacto prepara un mensaje en la aplicación de correo del usuario, que decide si lo envía. MoodShirts no recibe el mensaje desde la web. GitHub Pages puede generar registros técnicos del alojamiento, conforme a las condiciones del proveedor. El widget de reseñas de Elfsight puede recibir la dirección IP, el navegador y el sistema operativo del visitante para prestar y proteger el servicio, según la <a href='https://elfsight.com/privacy-policy/'>política de privacidad de Elfsight</a>.</p><h2>4. Finalidad</h2><p>El almacenamiento local se usa para recordar la selección de productos y los favoritos en el mismo dispositivo.</p><h2>5. Cookies</h2><p>El widget de Elfsight utiliza una cookie temporal para contar vistas. Consulta la <a href='politica-cookies.html'>Política de cookies</a> y la <a href='https://elfsight.com/privacy-policy/'>política de privacidad de Elfsight</a>.</p><h2>6. Servicios de terceros</h2><p>La portada carga el widget de reseñas de Elfsight. Google Analytics, Google Ads, Meta Pixel, YouTube incrustado, PayPal y servicios de email marketing no están conectados. Instagram, TikTok y YouTube aparecen únicamente como enlaces externos.</p><h2>7. Compartición de información</h2><p>MoodShirts no recibe ni vende los datos almacenados localmente en la cesta o los favoritos. Las reseñas enviadas mediante el widget y los datos técnicos asociados al servicio se gestionan a través de Elfsight. Los servicios externos aplican sus propias políticas.</p><h2>8. Derechos del usuario</h2><p>El usuario puede borrar los datos locales desde la cesta o desde el navegador. Para solicitudes sobre datos tratados por proveedores externos, debe dirigirse al proveedor correspondiente.</p><h2>9. Seguridad</h2><p>La cesta y los favoritos se conservan en el navegador del usuario. No se recomienda guardar en ellos información personal o financiera.</p><h2>10. Privacidad de menores</h2><p>El sitio no está dirigido específicamente a menores y no solicita conscientemente datos personales de menores.</p><h2>11. Transferencias internacionales</h2><p>El sitio se aloja en GitHub Pages. La información técnica del alojamiento puede tratarse de acuerdo con las condiciones del proveedor.</p><h2>12. Enlaces externos</h2><p>El sitio contiene enlaces externos a Instagram, TikTok y YouTube. MoodShirts no controla sus políticas o prácticas.</p><h2>13. Cambios a esta política</h2><p>Esta política deberá revisarse cuando se incorporen tienda, cuentas, newsletter, analítica o servicios de pago.</p><h2>14. Contacto</h2><p>Titular: Samuel Mibuy · Correo electrónico de contacto: <a href='mailto:moodshirts12@gmail.com'>moodshirts12@gmail.com</a>.<br>Web: dominio definitivo pendiente de confirmar.<br>© 2026 MoodShirts.</p>" },
  "legal-shipping": { title: "Envíos y devoluciones", body:
    "<h2>1. Datos identificativos</h2><p>Titular: Samuel Mibuy.<br>Domicilio: Barcelona, España.<br>Correo electrónico: <a href='mailto:moodshirts12@gmail.com'>moodshirts12@gmail.com</a>.<br>Sitio web: dominio pendiente de confirmar.</p><h2>2. Política de envíos</h2><h3>2.1 Zonas de envío</h3><p>El texto facilitado indica España Peninsular y Baleares. Las zonas definitivas se confirmarán antes de activar la venta online.</p><h3>2.2 Plazos de entrega</h3><p>El borrador indica entre 24 y 72 horas laborables para Península y entre 3 y 5 días laborables para Baleares y envíos especiales. Estos plazos están pendientes de confirmación operativa.</p><h3>2.3 Gastos de envío</h3><p>El importe del envío estándar está pendiente de definir. El borrador menciona envío gratuito a partir de 50 €, sujeto a confirmación. Los costes deberán mostrarse antes de completar una compra.</p><h2>3. Desistimiento y devoluciones</h2><h3>3.1 Plazo</h3><p>El texto facilitado contempla 14 días naturales desde la recepción. En otra parte de la web se anunció una política de 30 días; la ampliación comercial hasta 30 días está pendiente de confirmación. La normativa de consumo aplicable debe revisarse antes de aceptar pedidos.</p><h3>3.2 Estado del producto</h3><p>El borrador solicita que la prenda no se haya usado, lavado ni dañado y conserve sus etiquetas y embalaje.</p><h3>3.3 Procedimiento</h3><p>El correo de contacto es moodshirts12@gmail.com. El procedimiento definitivo y la dirección de devolución siguen pendientes de confirmar.</p><h3>3.4 Gastos de devolución</h3><p>El borrador prevé que el cliente asuma los gastos salvo error o producto defectuoso. Esta condición se debe verificar y confirmar antes de la venta.</p><h2>4. Cambios de talla o producto</h2><p>El borrador propone devolver la prenda original y realizar un nuevo pedido. El procedimiento definitivo queda pendiente.</p><h2>5. Productos defectuosos o envíos erróneos</h2><p>El borrador solicita comunicar incidencias con fotografías en un plazo de 48 horas. El procedimiento de sustitución o reembolso sigue pendiente de confirmar. Para consultas, escribe a moodshirts12@gmail.com.</p><h2>6. Reembolsos</h2><p>El texto facilitado propone realizar el reembolso por el mismo método de pago y menciona un plazo de 5 a 10 días laborables. No hay pagos ni reembolsos en el catálogo actual.</p>" },
  "legal-terms": { title: "Términos de servicio", body:
    "<h2>1. Uso del sitio</h2><p>Esta versión de MoodShirts es un catálogo informativo alojado como sitio estático. Navegar por el catálogo no genera un pedido ni una compra.</p><h2>2. Productos y precios</h2><p>Las prendas, colores, tallas y precios se muestran con fines informativos; no se aceptan pagos ni pedidos desde esta web.</p><h2>3. Cesta y favoritos</h2><p>La cesta y los favoritos son herramientas de organización locales. Se guardan solo en el navegador y dispositivo usados, no se envían a MoodShirts y no constituyen una reserva.</p><h2>4. Registro y promociones</h2><p>No hay cuentas de usuario activas. El formulario de bienvenida con el descuento del 10 % es una vista previa y todavía no registra suscripciones ni concede descuentos.</p><h2>5. Propiedad intelectual</h2><p>Los diseños, textos, fotografías, logotipo y demás contenidos de MoodShirts están protegidos por los derechos que correspondan. No se autoriza su uso comercial sin permiso previo y por escrito del titular.</p><h2>6. Enlaces externos</h2><p>Los enlaces a redes sociales u otros sitios llevan a servicios ajenos a MoodShirts, que aplican sus propias condiciones.</p><h2>7. Cambios</h2><p>Estos términos deberán actualizarse antes de activar ventas, cuentas, pagos, suscripciones o servicios externos. Los datos de contacto y dominio definitivos están pendientes de confirmación.</p><h2>8. Contacto</h2><p>Titular: Samuel Mibuy, Barcelona, España. Correo electrónico: <a href='mailto:moodshirts12@gmail.com'>moodshirts12@gmail.com</a>.</p>" }
};
function renderLegal(page) {
  const legal = legalPages[page];
  return "<section class='wrap legal-wrap'><article class='legal-content'><span class='eyebrow'>Información de MoodShirts</span><h1 class='display'>" + legal.title + "</h1><div class='draft-note'><strong>Versión de catálogo:</strong> esta web no procesa pedidos ni pagos. Los datos de contacto, dominio, gastos de envío y algunos plazos comerciales aún deben confirmarse antes de activar ventas.</div>" + legal.body + "</article></section>";
}
function renderMain() {
  const page = document.body.dataset.page;
  const renderers = { home: renderHome, shop: renderShop, product: renderProduct, about: renderAbout, blog: renderBlog, contact: renderContact };
  const html = renderers[page] ? renderers[page]() : renderLegal(page);
  const main = document.getElementById("main-content");
  main.innerHTML = html;
  if (page === "home") {
    loadElfsightPlatform();
    if (location.hash === "#opiniones") requestAnimationFrame(function () {
      const reviews = document.getElementById("opiniones");
      if (reviews) reviews.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }
  if (page === "shop") applyShopFilters();
  if (page === "product") {
    const params = new URLSearchParams(location.search);
    const chosen = products.find(function (p) { return p.id === params.get("id"); }) || products[0];
    main.dataset.productId = chosen.id;
    main.dataset.selectedColor = colors.some(function (c) { return c.key === params.get("color"); }) ? params.get("color") : chosen.base;
    main.dataset.selectedSize = "M";
  }
}
function applyShopFilters() {
  const input = document.getElementById("shop-search");
  const query = (input ? input.value : searchText).trim().toLowerCase();
  const visible = products.filter(function (product) {
    const matchesCategory = activeCategory === "todos" || product.categories.includes(activeCategory);
    const matchesSearch = !query || (product.name + " " + product.short + " " + product.tag).toLowerCase().includes(query);
    const matchesFavorite = !onlyFavorites || appState.favorites.includes(product.id);
    return matchesCategory && matchesSearch && matchesFavorite;
  });
  const grid = document.getElementById("shop-products");
  if (grid) grid.innerHTML = visible.length ? visible.map(productCard).join("") : "<div class='empty-state'><strong>No encontramos ese mood</strong>Prueba otro término o elige otra categoría.</div>";
  const count = document.getElementById("shop-result-count");
  if (count) count.textContent = visible.length + (visible.length === 1 ? " diseño" : " diseños");
  document.querySelectorAll("[data-filter]").forEach(function (button) { button.classList.toggle("active", button.dataset.filter === activeCategory && !onlyFavorites); });
  setupReveal();
}
function cartCount() {
  return appState.cart.reduce(function (total, item) { return total + item.qty; }, 0);
}
function updateCartCount() {
  const badge = document.getElementById("cart-count");
  if (badge) badge.textContent = String(cartCount());
}
function addToCart(id, color, size) {
  const product = products.find(function (item) { return item.id === id; });
  if (!product) return;
  const existing = appState.cart.find(function (item) { return item.id === id && item.color === color && item.size === size; });
  if (existing) existing.qty += 1;
  else appState.cart.push({ id: id, color: color, size: size, qty: 1 });
  saveState(); renderCart(); openCart();
  notify("Añadido a tu cesta. El subtotal estimado ya está actualizado.");
}
function renderCart() {
  const list = document.getElementById("cart-list");
  if (!list) return;
  if (!appState.cart.length) {
    list.innerHTML = "<div class='empty-state'><strong>Tu cesta está vacía</strong>Explora los diseños y guarda tu selección aquí.</div>";
  } else {
    list.innerHTML = appState.cart.map(function (item, index) {
      const product = products.find(function (entry) { return entry.id === item.id; });
      return "<article class='cart-item'><img src='" + product.image + "' alt='' loading='lazy'><div><h3>" + esc(product.name) + "</h3><p>" + item.color + " · Talla " + item.size + "</p><p class='cart-item-price'>" + formatPrice(product.priceCents) + " / unidad</p><div class='qty-control'><button type='button' data-action='qty' data-index='" + index + "' data-delta='-1' aria-label='Quitar una unidad'>−</button><span>" + item.qty + "</span><button type='button' data-action='qty' data-index='" + index + "' data-delta='1' aria-label='Añadir una unidad'>+</button></div></div><button class='icon-button' type='button' data-action='remove-cart' data-index='" + index + "' aria-label='Eliminar " + esc(product.name) + "'>" + icon("close") + "</button></article>";
    }).join("");
  }
  const subtotalCents = appState.cart.reduce(function (total, item) {
    const product = products.find(function (entry) { return entry.id === item.id; });
    return total + (product ? product.priceCents * item.qty : 0);
  }, 0);
  const subtotal = document.getElementById("cart-subtotal");
  if (subtotal) subtotal.textContent = formatPrice(subtotalCents);
  updateCartCount();
}
function openCart() {
  document.querySelector(".overlay").classList.add("open");
  document.querySelector(".cart-drawer").classList.add("open");
  document.body.classList.add("no-scroll");
  document.querySelector(".cart-drawer").setAttribute("aria-hidden", "false");
}
function closeCart() {
  document.querySelector(".overlay").classList.remove("open");
  document.querySelector(".cart-drawer").classList.remove("open");
  document.body.classList.remove("no-scroll");
  document.querySelector(".cart-drawer").setAttribute("aria-hidden", "true");
}
function toggleFavorite(id) {
  if (appState.favorites.includes(id)) appState.favorites = appState.favorites.filter(function (favorite) { return favorite !== id; });
  else appState.favorites.push(id);
  saveState();
  document.querySelectorAll("[data-action='favorite'][data-id='" + id + "']").forEach(function (button) {
    const active = appState.favorites.includes(id);
    button.classList.toggle("active", active);
    button.innerHTML = active ? "♥" : "♡";
    button.setAttribute("aria-pressed", String(active));
  });
  if (document.body.dataset.page === "shop") applyShopFilters();
  notify(appState.favorites.includes(id) ? "Añadido a favoritos." : "Quitado de favoritos.");
}
function notify(message) {
  let toast = document.querySelector(".toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.className = "toast";
    toast.setAttribute("role", "status");
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(function () { toast.classList.remove("show"); }, 2800);
}
function exportData() {
  const blob = new Blob([JSON.stringify({ app: "MoodShirts", version: SITE.version, exportedAt: new Date().toISOString(), cart: appState.cart, favorites: appState.favorites }, null, 2)], { type: "application/json" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "moodshirts-copia-local.json";
  link.click();
  window.setTimeout(function () { URL.revokeObjectURL(link.href); }, 1000);
}
function importData(file) {
  file.text().then(function (text) {
    const parsed = JSON.parse(text);
    if (!Array.isArray(parsed.cart) || !Array.isArray(parsed.favorites)) throw new Error("Formato no reconocido");
    appState.cart = parsed.cart.filter(function (item) { return products.some(function (p) { return p.id === item.id; }) && sizes.includes(item.size) && colors.some(function (c) { return c.key === item.color; }) && Number.isInteger(item.qty) && item.qty > 0; });
    appState.favorites = parsed.favorites.filter(function (id) { return products.some(function (p) { return p.id === id; }); });
    saveState(); renderCart(); notify("Copia restaurada en este navegador.");
  }).catch(function () { notify("No se ha podido leer esa copia. Selecciona un archivo MoodShirts válido."); });
}
function showCookieNotice() {
  if (appState.bannerSeen || document.querySelector(".cookie-notice")) return;
  const notice = document.createElement("aside");
  notice.className = "cookie-notice";
  notice.setAttribute("aria-label", "Aviso sobre almacenamiento local");
  notice.innerHTML = "<h2>Tu cesta, en tu dispositivo</h2><p>Guardamos localmente tus favoritos y selección. La portada carga el widget de reseñas de Elfsight; consulta qué datos técnicos y cookie temporal utiliza en la política de cookies.</p><div class='cookie-actions'><button class='btn btn-small' type='button' data-action='notice-dismiss'>Entendido</button><a class='btn btn-small btn-outline' href='politica-cookies.html'>Detalles</a></div>";
  document.body.appendChild(notice);
}
function showSignupPopup() {
  const storageKey = "moodshirts.signup-popup.seen.v1";
  try { if (sessionStorage.getItem(storageKey) === "1") return; } catch (error) { /* El navegador puede bloquear el almacenamiento de sesión. */ }
  const popup = document.createElement("div");
  popup.className = "signup-layer";
  popup.id = "signup-popup";
  popup.innerHTML = "<section class='signup-dialog' role='dialog' aria-modal='true' aria-labelledby='signup-title' tabindex='-1'>" +
    "<button class='signup-close' type='button' data-action='signup-close' aria-label='Cerrar promoción'><span aria-hidden='true'>×</span></button>" +
    "<img class='signup-desktop-art' src='assets/images/campaign/signup-popup.png' alt='MoodShirts: regístrate ahora y recibe un 10 % de descuento en tu primera compra' width='1536' height='1024'>" +
    "<div class='signup-mobile-art'><img src='assets/images/campaign/signup-popup.png' alt='' width='1536' height='1024'></div>" +
    "<div class='signup-mobile-copy'><span class='eyebrow'>MoodShirts family</span><h2 class='display'>¡Regístrate <span>ahora!</span></h2><p><strong>10 % de descuento</strong> en tu primera compra</p></div>" +
    "<h2 class='sr-only' id='signup-title'>Regístrate y recibe un 10 % de descuento</h2>" +
    "<form class='signup-form' id='signup-popup-form' novalidate>" +
    "<div class='signup-fields'><label class='sr-only' for='signup-name'>Nombre completo</label><input class='signup-name' id='signup-name' name='name' autocomplete='name' placeholder='Nombre completo' required maxlength='100'><label class='sr-only' for='signup-email'>Correo electrónico</label><input class='signup-email' id='signup-email' name='email' type='email' autocomplete='email' placeholder='Correo electrónico' required maxlength='254'></div>" +
    "<button class='signup-submit' type='submit' aria-label='Registrarme y obtener mi 10 % de descuento'>¡REGISTRARME Y OBTENER MI 10 % DE DESCUENTO!</button>" +
    "<div class='signup-terms'><input id='signup-consent' name='consent' type='checkbox' required><label for='signup-consent'>Al registrarte, aceptas nuestros <a href='terminos-condiciones.html'>Términos de Servicio</a> y <a href='politica-privacidad.html'>Política de Privacidad</a>.</label></div>" +
    "<p class='signup-status' id='signup-status' role='status' aria-live='polite'>La suscripción aún no está conectada; no guardamos tu correo.</p>" +
    "</form></section>";
  document.body.appendChild(popup);
  try { sessionStorage.setItem(storageKey, "1"); } catch (error) { /* El popup sigue funcionando si el almacenamiento no está disponible. */ }
  document.body.classList.add("signup-open");
  const dialog = popup.querySelector(".signup-dialog");
  const closeButton = popup.querySelector("[data-action='signup-close']");
  const previousFocus = document.activeElement;
  popup._signupPreviousFocus = previousFocus;
  window.setTimeout(function () { closeButton.focus(); }, 50);
  popup.addEventListener("click", function (event) { if (event.target === popup) closeSignupPopup(previousFocus); });
  popup.querySelector("#signup-popup-form").addEventListener("submit", function (event) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const status = popup.querySelector("#signup-status");
    status.classList.add("signup-status-alert");
    status.textContent = "El registro todavía no está conectado: tu nombre y correo no se han enviado ni guardado, y el descuento aún no puede aplicarse.";
  });
  function trapFocus(event) {
    if (!popup.isConnected) return;
    if (event.key === "Escape") { event.preventDefault(); closeSignupPopup(previousFocus); return; }
    if (event.key !== "Tab") return;
    const focusable = Array.from(dialog.querySelectorAll("button:not([disabled]), input:not([disabled]), a[href]")).filter(function (item) { return item.offsetParent !== null; });
    if (!focusable.length) { event.preventDefault(); dialog.focus(); return; }
    const first = focusable[0], last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
  }
  popup._signupTrapFocus = trapFocus;
  document.addEventListener("keydown", trapFocus);
}
function closeSignupPopup(previousFocus) {
  const popup = document.getElementById("signup-popup");
  if (!popup) return;
  previousFocus = previousFocus || popup._signupPreviousFocus;
  if (popup._signupTrapFocus) document.removeEventListener("keydown", popup._signupTrapFocus);
  popup.remove();
  document.body.classList.remove("signup-open");
  if (previousFocus && typeof previousFocus.focus === "function") previousFocus.focus();
}
function initializeShell() {
  document.getElementById("site-header").innerHTML = headerMarkup();
  document.getElementById("site-footer").innerHTML = footerMarkup();
  document.getElementById("ui-root").innerHTML = "<div class='overlay' data-action='cart-close'></div><aside class='cart-drawer' aria-label='Tu cesta' aria-hidden='true'><div class='drawer-head'><h2>Tu cesta</h2><button class='icon-button' type='button' data-action='cart-close' aria-label='Cerrar cesta'>" + icon("close") + "</button></div><div class='cart-list' id='cart-list'></div><div class='drawer-foot'><div class='cart-subtotal'><span>Subtotal de productos</span><strong id='cart-subtotal'>0 €</strong></div><p>El envío no está incluido. La cesta se guarda en este dispositivo y no tramita pagos ni pedidos.</p><div class='drawer-actions'><button class='btn btn-small' type='button' data-action='export-data'>Exportar</button><button class='btn btn-small btn-outline' type='button' data-action='import-trigger'>Restaurar copia</button><input class='sr-only' type='file' id='restore-file' accept='application/json'><button class='btn btn-small btn-outline' type='button' data-action='clear-data'>Vaciar</button></div></div></aside>";
  renderMain(); renderCart(); updateCartCount(); showCookieNotice();
}
function toggleMenu() {
  const nav = document.getElementById("main-nav");
  if (!nav) return;
  const open = nav.classList.toggle("open");
  const button = document.querySelector("[data-action='menu']");
  if (button) button.setAttribute("aria-expanded", String(open));
}
function handleClick(event) {
  const target = event.target.closest("[data-action], [data-filter]");
  if (!target) return;
  if (target.dataset.filter) { activeCategory = target.dataset.filter; onlyFavorites = false; applyShopFilters(); return; }
  const action = target.dataset.action;
  if (action === "menu") toggleMenu();
  if (action === "cart-open") { renderCart(); openCart(); }
  if (action === "cart-close") closeCart();
  if (action === "search-toggle") {
    const form = document.getElementById("header-search");
    form.classList.toggle("open");
    if (form.classList.contains("open")) document.getElementById("header-search-input").focus();
  }
  if (action === "favorites-shortcut" || action === "favorites-filter") {
    if (document.body.dataset.page !== "shop") location.href = "tienda.html?favoritos=1";
    else { onlyFavorites = !onlyFavorites; activeCategory = "todos"; applyShopFilters(); }
  }
  if (action === "favorite") toggleFavorite(target.dataset.id);
  if (action === "card-color") {
    const card = target.closest("[data-product-card]");
    card.querySelectorAll(".swatch").forEach(function (button) {
      const selected = button === target;
      button.classList.toggle("selected", selected);
      button.setAttribute("aria-pressed", String(selected));
    });
    card.dataset.selectedColor = target.dataset.color;
  }
  if (action === "add-cart") {
    const id = target.dataset.id;
    const main = document.getElementById("main-content");
    const card = target.closest("[data-product-card]");
    const product = products.find(function (item) { return item.id === id; });
    const color = target.dataset.detail === "true" ? (main.dataset.selectedColor || product.base) : (card.dataset.selectedColor || product.base);
    const select = card ? card.querySelector("[data-size-for]") : null;
    const size = target.dataset.detail === "true" ? (main.dataset.selectedSize || "M") : (select ? select.value : "M");
    addToCart(id, color, size);
  }
  if (action === "detail-color") {
    const main = document.getElementById("main-content");
    main.dataset.selectedColor = target.dataset.color;
    document.getElementById("selected-color").textContent = target.dataset.color;
    document.querySelectorAll("[data-action='detail-color']").forEach(function (button) {
      const selected = button === target;
      button.classList.toggle("active", selected);
      button.setAttribute("aria-pressed", String(selected));
    });
  }
  if (action === "detail-size") {
    const main = document.getElementById("main-content");
    main.dataset.selectedSize = target.dataset.size;
    document.querySelectorAll("[data-action='detail-size']").forEach(function (button) {
      const selected = button === target;
      button.classList.toggle("active", selected);
      button.setAttribute("aria-pressed", String(selected));
    });
  }
  if (action === "qty") {
    const item = appState.cart[Number(target.dataset.index)];
    if (item) item.qty = Math.max(1, item.qty + Number(target.dataset.delta));
    saveState(); renderCart();
  }
  if (action === "remove-cart") { appState.cart.splice(Number(target.dataset.index), 1); saveState(); renderCart(); }
  if (action === "export-data") exportData();
  if (action === "import-trigger") document.getElementById("restore-file").click();
  if (action === "clear-data" && window.confirm("¿Vaciar la cesta y borrar los favoritos guardados en este dispositivo?")) {
    appState.cart = []; appState.favorites = []; saveState(); renderCart(); notify("Se han borrado los datos locales.");
  }
  if (action === "notice-dismiss") {
    appState.bannerSeen = true; saveState();
    const notice = document.querySelector(".cookie-notice");
    if (notice) notice.remove();
  }
  if (action === "signup-close") closeSignupPopup();
  if (action === "data-help") { openCart(); notify("Puedes exportar o borrar tus datos locales desde la cesta."); }
}
function setupForms() {
  const searchForm = document.getElementById("header-search");
  if (searchForm) searchForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const value = document.getElementById("header-search-input").value.trim();
    location.href = "tienda.html" + (value ? "?q=" + encodeURIComponent(value) : "");
  });
  const search = document.getElementById("shop-search");
  if (search) search.addEventListener("input", function () { searchText = search.value; applyShopFilters(); });
  const contact = document.getElementById("contact-form");
  if (contact) contact.addEventListener("submit", function (event) {
    event.preventDefault();
    const status = document.getElementById("contact-message-status");
    if (!SITE.contactEmail) {
      status.classList.add("error");
      status.textContent = "El correo de MoodShirts aún está pendiente. No se ha enviado ni guardado tu mensaje; puedes escribirnos por Instagram.";
      return;
    }
    const data = new FormData(contact);
    const subject = "Consulta MoodShirts de " + data.get("name");
    const body = "Nombre: " + data.get("name") + "\nCorreo: " + data.get("email") + "\n\n" + data.get("message");
    location.href = "mailto:" + SITE.contactEmail + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
    status.textContent = "Se ha abierto tu aplicación de correo para completar el envío.";
  });
  const restore = document.getElementById("restore-file");
  if (restore) restore.addEventListener("change", function () { if (restore.files && restore.files[0]) importData(restore.files[0]); restore.value = ""; });
}
function setupReveal() {
  const items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) { items.forEach(function (item) { item.classList.add("visible"); }); return; }
  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) { if (entry.isIntersecting) { entry.target.classList.add("visible"); observer.unobserve(entry.target); } });
  }, { threshold: 0.08 });
  items.forEach(function (item) { observer.observe(item); });
}
function registerServiceWorker() {
  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) {
    navigator.serviceWorker.register("./sw.js").catch(function (error) { console.info("PWA offline no disponible en este navegador.", error); });
  }
}
document.addEventListener("click", handleClick);
initializeShell();
setupForms();
window.setTimeout(showSignupPopup, 450);
setupReveal();
registerServiceWorker();



