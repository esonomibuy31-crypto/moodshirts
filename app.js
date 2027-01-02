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
  {"id":"regalos-camisetas-humor","author":"Samuel Mibuy","title":"Ideas de regalos originales con humor","label":"Ideas para regalar","excerpt":"Consejos para elegir una camiseta con frase divertida según la personalidad y el sentido del humor de quien la recibe.","seoTitle":"Ideas de regalos originales con humor | MoodShirts","metaDescription":"Descubre cómo elegir una camiseta con frase divertida según la personalidad, el estilo y el sentido del humor de quien la recibe.","body":[{"type":"paragraph","text":"Encontrar un regalo que resulte personal puede ser complicado. A veces conocemos bien a la persona, pero no sabemos qué elegir; otras, buscamos algo distinto de los regalos de siempre. Una camiseta con una frase divertida puede ser una buena opción si conecta con su personalidad y con las bromas que disfruta."},{"type":"heading","text":"Piensa en su sentido del humor"},{"type":"paragraph","text":"Antes de elegir una frase, piensa en qué tipo de humor le gusta. ¿Se ríe de las situaciones del día a día? ¿Le hacen gracia las referencias a los videojuegos, el trabajo o la vida familiar? Una idea relacionada con sus gustos tendrá más significado que una frase elegida solo porque está de moda."},{"type":"paragraph","text":"También conviene tener en cuenta el contexto. Una broma que funciona entre amigos quizá no encaje con todo el mundo. Si dudas, elige un diseño ligero y cercano, que pueda llevar con comodidad y sin sentirse incómodo."},{"type":"heading","text":"Busca una frase que parezca suya"},{"type":"paragraph","text":"Los mejores regalos suelen demostrar que has pensado en quien los recibe. Puedes fijarte en sus aficiones, en una situación que compartís o en una característica que le haga gracia de sí misma. La idea no es describir a la persona en una camiseta, sino encontrar un diseño que le saque una sonrisa y le apetezca ponerse."},{"type":"paragraph","text":"En MoodShirts hay propuestas relacionadas con el humor, el amor, el modo relax y el mundo gamer. Esa variedad permite buscar un diseño que encaje con distintos estilos y formas de reírse."},{"type":"heading","text":"Ten en cuenta cómo la llevará"},{"type":"paragraph","text":"Una camiseta es más fácil de regalar cuando imaginas a la persona llevándola con su ropa habitual. Los diseños en blanco o negro se pueden combinar con prendas sencillas, como vaqueros o una chaqueta informal. Si no sabes qué talla elegir, revisa la información de tallas antes de decidirte."},{"type":"paragraph","text":"Un regalo con humor no tiene que ser complicado. Basta con dar con una frase que la persona entienda, disfrute y quiera llevar. Descubre los diseños de MoodShirts y elige el que mejor encaje con su manera de ver las cosas."}]},
  {"id":"camiseta-gamer-estilo-urbano","author":"Samuel Mibuy","title":"Cómo llevar una camiseta gamer con estilo urbano","label":"Gamer","excerpt":"Descubre cómo combinar una camiseta gamer con prendas sencillas para crear un look urbano cómodo y con personalidad.","seoTitle":"Cómo llevar una camiseta gamer con estilo urbano | MoodShirts","metaDescription":"Ideas para combinar una camiseta gamer con prendas sencillas y crear un look urbano cómodo, personal y fácil de llevar.","body":[{"type":"paragraph","text":"La afición por los videojuegos también puede formar parte del estilo de cada día. Una camiseta gamer con una frase divertida añade un toque personal al conjunto y puede expresar tus gustos sin necesidad de llevar un look recargado."},{"type":"heading","text":"Deja que el diseño destaque"},{"type":"paragraph","text":"Si la camiseta tiene una frase llamativa, puedes convertirla en el centro del conjunto. Combínala con prendas lisas para que el diseño se vea con claridad: unos vaqueros, unos pantalones cargo o una chaqueta sencilla son opciones fáciles para un look informal."},{"type":"paragraph","text":"No hace falta que todas las prendas compartan la misma temática. Una camiseta con humor gamer puede funcionar bien con ropa básica que ya tengas en el armario."},{"type":"heading","text":"Juega con el contraste"},{"type":"paragraph","text":"MoodShirts ofrece diseños en negro y blanco, dos colores sencillos de combinar. Una camiseta negra puede quedar bien con pantalones claros; una blanca, con prendas más oscuras. El contraste ayuda a destacar el diseño sin tener que añadir demasiados elementos."},{"type":"paragraph","text":"También puedes sumar una gorra, una mochila o una chaqueta, siempre que el conjunto siga resultando cómodo para ti. La mejor combinación es la que te permite llevar la camiseta con naturalidad."},{"type":"heading","text":"Elige un look para tu día a día"},{"type":"paragraph","text":"Un conjunto urbano no tiene por qué reservarse para una ocasión especial. Puedes llevar una camiseta gamer para quedar con amigos, dar un paseo o pasar una tarde tranquila. Si la frase hace referencia a un videojuego, puede servir además para compartir tu afición o iniciar una conversación con alguien que tenga gustos parecidos."},{"type":"paragraph","text":"Lo importante es que el diseño te represente y que te sientas a gusto con el conjunto. En MoodShirts encontrarás propuestas con humor para distintos moods, incluida la categoría gamer. Explora los diseños y crea una combinación que encaje contigo."}]}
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
    ["index.html", "Inicio", current === "home"],
    ["tienda.html", "Tienda", current === "shop" || current === "product"],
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
    "<div class='footer-col'><h2>Ayuda</h2><ul><li><a href='faq.html'>Preguntas frecuentes</a></li><li><a href='envios-devoluciones.html'>Envíos y devoluciones</a></li><li><a href='tienda.html'>Tallas XS–XL</a></li><li><a href='contacto.html'>Contacto</a></li><li><button class='text-link' type='button' data-action='data-help'>Datos guardados</button></li></ul></div>" +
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
    "<section class='section'><div class='wrap'><div class='brand-panel reveal'><div class='brand-photo'><img src='assets/images/campaign/about.png' alt='Modelo con sudadera negra en una calle urbana con grafiti azul' loading='lazy' width='1024' height='1536'></div><div class='brand-copy'><span class='eyebrow'>La actitud se lleva puesta</span><h2 class='display'>No es solo una camiseta, <span class='blue'>es tu actitud.</span></h2><p>En MoodShirts creemos que la ropa también habla por ti. Diseñamos camisetas con frases originales, humor y personalidad para que encuentres una prenda con la que te identifiques y expreses tu propio mood.</p><div class='values-grid'><span class='value'>Diseños originales</span><span class='value'>Estilo y personalidad</span><span class='value'>Tallas XS–XL</span><span class='value'>Colores negro y blanco</span></div><a class='text-link' href='sobre-mi.html'>Conoce MoodShirts →</a></div></div></div></section>" +
    "<section class='section' style='padding-top:20px'><div class='wrap'><div class='section-head'><div><span class='eyebrow'>Comunidad</span><h2 class='section-title'>Únete a la <span>#MoodShirtsFamily</span></h2></div><a class='text-link' href='" + SITE.instagram + "' target='_blank' rel='noopener noreferrer'>@moodshirts12 ↗</a></div><div class='community-grid'>" +
    "<a class='community-tile' href='" + SITE.instagram + "' target='_blank' rel='noopener noreferrer'><img src='assets/images/campaign/hero-branded.png' alt='Campaña MoodShirts con dos modelos en una calle urbana' loading='lazy'><span>Street moods</span></a>" +
    "<a class='community-tile' href='producto.html?id=practicas'><img src='assets/images/products/practicas.png' alt='Diseño de camiseta de prácticas' loading='lazy'><span>Humor del día</span></a>" +
    "<a class='community-tile' href='producto.html?id=jaume'><img src='assets/images/products/jaume.png' alt='Diseño Modo Jaume Josa activado' loading='lazy'><span>Mood activado</span></a>" +
    "<a class='community-tile' href='producto.html?id=mujer-divorciada'><img src='assets/images/products/mujer-divorciada.png' alt='Diseño Mujer divorciada' loading='lazy'><span>Actitud propia</span></a></div></div></section>" +
    "<section class='section reviews-section' id='opiniones'><div class='wrap'>" +
    "<div class='section-head'><div><span class='eyebrow'>La voz de la comunidad</span><h2 class='section-title'>Reseñas <span>MoodShirts</span></h2></div><p class='section-copy'>Opiniones reales, publicadas después de revisarlas.</p></div>" +
    "<div class='reviews-layout'><div class='reviews-list' id='reviews-list' aria-live='polite'><p class='reviews-message'>Cargando reseñas…</p></div>" +
    "<form class='review-form' id='review-form'><h3>Deja tu reseña</h3>" +
    "<div class='form-field'><label for='review-name'>Tu nombre</label><input id='review-name' name='name' type='text' minlength='2' maxlength='60' autocomplete='name' required></div>" +
    "<div class='form-field'><label for='review-rating'>Valoración</label><select id='review-rating' name='rating' class='select' required><option value=''>Elige una puntuación</option><option value='5'>5 — Me encanta</option><option value='4'>4 — Me gusta</option><option value='3'>3 — Está bien</option><option value='2'>2 — Puede mejorar</option><option value='1'>1 — No era lo que esperaba</option></select></div>" +
    "<div class='form-field'><label for='review-comment'>Tu opinión</label><textarea id='review-comment' name='comment' minlength='10' maxlength='800' rows='4' required></textarea></div>" +
    "<div class='review-trap' aria-hidden='true'><label for='review-website'>No rellenar</label><input id='review-website' name='website' type='text' tabindex='-1' autocomplete='off'></div>" +
    "<label class='review-consent'><input name='consent' type='checkbox' required><span>Autorizo que se publique mi nombre y opinión si la reseña se aprueba.</span></label>" +
    "<button class='btn' type='submit'>Enviar reseña</button><p class='review-status' id='review-status' role='status' aria-live='polite'>Las reseñas aparecerán después de revisarlas.</p></form></div></div></section>" +
    "<section class='newsletter'><div class='wrap newsletter-inner'><div><span class='eyebrow'>La familia MoodShirts</span><h2 class='display'>Novedades con <span class='blue'>actitud</span></h2><p>La newsletter se activará cuando conectemos el servicio de correo. Mientras tanto, síguenos en Instagram para conocer los próximos diseños.</p></div><form class='newsletter-form' id='newsletter-form'><label class='sr-only' for='newsletter-email'>Tu correo electrónico</label><input id='newsletter-email' type='email' required placeholder='Tu correo electrónico' autocomplete='email'><button class='btn' type='submit'>Suscribirme</button><p class='newsletter-note' id='newsletter-status'>La oferta del 10 % y el envío de correos se activarán al conectar la tienda. No guardamos tu dirección ahora.</p></form></div></section>";
}
function renderShop() {
  return "<section class='rack-intro'><div class='wrap rack-intro-inner'><div><span class='eyebrow'>MoodShirts · nueva colección</span><h1 class='display'>Elige tu <span class='blue'>mood.</span></h1><p>Una colección con personalidad. Explora las prendas colgadas, encuentra tu diseño y entra para elegir talla y color.</p></div><div class='rack-intro-mark' aria-hidden='true'><span>MS</span><b>HANG<br>YOUR<br>MOOD</b></div></div></section>" +
    "<section class='rack-showroom' id='shop-collection'><div class='wrap'><div class='rack-topline'><span>NEW COLLECTION</span><i></i><span>MOODSHIRTS STREETWEAR</span></div><div class='shop-controls rack-controls'><label class='shop-search'>" + icon("search") + "<span class='sr-only'>Buscar diseño</span><input id='shop-search' type='search' placeholder='Buscar una frase o un mood…' value='" + esc(searchText) + "'></label><div class='shop-filters'><button class='filter-chip active' type='button' data-filter='todos'>Todos</button>" +
    categories.map(function (category) { return "<button class='filter-chip' type='button' data-filter='" + category.id + "'>" + esc(category.name) + "</button>"; }).join("") +
    "<button class='filter-chip' type='button' data-action='favorites-filter'>♡ Favoritos</button></div></div><div class='rack-heading'><p class='shop-result-count' id='shop-result-count'></p><div class='shop-scroll-controls'><button type='button' data-action='shop-scroll' data-direction='left' aria-label='Desplazar prendas a la izquierda'>←</button><button type='button' data-action='shop-scroll' data-direction='right' aria-label='Desplazar prendas a la derecha'>→</button></div></div><div class='hanger-rail-wrap'><div class='hanger-rail' id='shop-products'></div></div><p class='rack-bottom-note'>Tallas XS–XL <span>·</span> Negro y blanco <span>·</span> Diseños con personalidad</p></div></section>";
}
function rackProductCard(product) {
  return "<article class='hanger-item reveal' data-product-card='" + product.id + "'>" +
    "<a class='hanger-product-link' href='producto.html?id=" + encodeURIComponent(product.id) + "' aria-label='Ver y comprar " + esc(product.name) + "'>" +
    "<span class='hanger-price-tag'>" + formatPrice(product.priceCents) + "</span>" +
    "<span class='hanger-garment'><svg class='hanger-inside' viewBox='0 0 180 150' aria-hidden='true' focusable='false'><path d='M90 0 C90 0 90 13 90 20 C90 28 82 32 72 38 L8 88 L90 113 L172 88 L108 38 C98 32 90 28 90 20' fill='none' stroke='#b8c5d3' stroke-width='3.5' stroke-linecap='round' stroke-linejoin='round'/></svg><img src='" + product.image + "' alt='Camiseta " + esc(product.name) + "' loading='lazy' width='1122' height='1402'></span>" +
    "<span class='hanger-caption'><strong>" + esc(product.name) + "</strong><small>" + esc(product.tag) + "</small><b>VER PRENDA <span aria-hidden='true'>↗</span></b></span></a>" +
    "<button class='hanger-favorite " + (appState.favorites.includes(product.id) ? "active" : "") + "' type='button' data-action='favorite' data-id='" + product.id + "' aria-label='" + (appState.favorites.includes(product.id) ? "Quitar de" : "Añadir a") + " favoritos'>" + (appState.favorites.includes(product.id) ? "♥" : "♡") + "</button></article>";
}
function packPriceCents(product) {
  return Math.max(0, product.priceCents * 2 - 390);
}
function getRelatedProducts(productId, limit) {
  const current = products.find(function (item) { return item.id === productId; });
  if (!current) return products.slice(0, limit || 2);
  return products.filter(function (item) { return item.id !== productId; }).map(function (item) {
    const score = item.categories.reduce(function (total, category) {
      return total + (current.categories.includes(category) ? 1 : 0);
    }, 0);
    return { product: item, score: score };
  }).sort(function (a, b) { return b.score - a.score; }).slice(0, limit || 2).map(function (entry) { return entry.product; });
}
function relatedProductMarkup(product, compact) {
  return "<article class='recommendation-card" + (compact ? " recommendation-card-compact" : "") + "'>" +
    "<a class='recommendation-image' href='producto.html?id=" + encodeURIComponent(product.id) + "'><img src='" + product.image + "' alt='Camiseta " + esc(product.name) + "' loading='lazy'></a>" +
    "<div class='recommendation-copy'><h3><a href='producto.html?id=" + encodeURIComponent(product.id) + "'>" + esc(product.name) + "</a></h3>" +
    "<p>" + formatPrice(product.priceCents) + "</p><button class='btn btn-small' type='button' data-action='add-cart' data-id='" + product.id + "'>Añadir</button></div></article>";
}
function renderProduct() {
  const params = new URLSearchParams(location.search);
  const id = params.get("id");
  const product = products.find(function (item) { return item.id === id; }) || products[0];
  const selectedColor = params.get("color") || product.base;
  return "<div class='wrap'><nav class='crumbs' aria-label='Ruta'><a href='index.html'>Inicio</a><span>/</span><a href='tienda.html'>Tienda</a><span>/</span><span>" + esc(product.name) + "</span></nav><section class='product-detail'><div class='detail-image'><img src='" + product.image + "' alt='Camiseta " + esc(product.name) + "' width='1122' height='1402'></div><div class='detail-copy'><span class='eyebrow'>" + esc(product.tag) + "</span><h1 class='display'>" + esc(product.name) + "</h1><p class='detail-price'>" + formatPrice(product.priceCents) + "</p><p>" + esc(product.short) + "</p><p>Una camiseta MoodShirts para llevar tu humor y personalidad a la calle. Disponible en negro y blanco.</p><div class='choice-group'><p class='choice-title'>Color: <span id='selected-color'>" + esc(selectedColor) + "</span></p><div class='color-choice'>" + colors.map(function (color) { return "<button type='button' class='" + (selectedColor === color.key ? "active" : "") + "' data-action='detail-color' data-color='" + color.key + "' aria-pressed='" + (selectedColor === color.key) + "'>" + color.key + "</button>"; }).join("") + "</div></div><div class='choice-group'><p class='choice-title'>Talla</p><div class='size-choice'>" + sizes.map(function (size, index) { return "<button type='button' class='" + (index === 2 ? "active" : "") + "' data-action='detail-size' data-size='" + size + "' aria-pressed='" + (index === 2) + "'>" + size + "</button>"; }).join("") + "</div></div><p class='detail-note'>La foto muestra el diseño de referencia. El color y la talla que elijas quedarán guardados en tu cesta local.</p><div class='detail-actions'><button class='btn' type='button' data-action='add-cart' data-id='" + product.id + "' data-detail='true'>Añadir a mi cesta</button><button class='icon-button' type='button' data-action='favorite' data-id='" + product.id + "' aria-label='Guardar en favoritos'>" + icon("heart") + "</button></div>" +
    "<section class='upsell-panel' aria-labelledby='pack-title'><span class='eyebrow'>Más por menos</span><h2 id='pack-title'>Llévate 2 y ahorra 3,90 €</h2><p>Elige dos unidades del mismo diseño y crea tu pack MoodShirts.</p><div class='upsell-price'><strong>" + formatPrice(packPriceCents(product)) + "</strong><span>Pack de 2 camisetas</span></div><button class='btn' type='button' data-action='add-pack' data-id='" + product.id + "'>Añadir pack de 2</button><p class='detail-note'>Precio orientativo del pack. La cesta es una simulación y todavía no procesa pagos.</p></section>" +
    "<section class='related-products'><span class='eyebrow'>Completa tu mood</span><h2 class='display'>También te puede <span class='blue'>gustar</span></h2><div class='recommendation-grid'>" + getRelatedProducts(product.id, 2).map(function (item) { return relatedProductMarkup(item, false); }).join("") + "</div></section>" +
    "<p class='detail-note'>La cesta no tramita pagos ni pedidos. La tienda online se conectará más adelante.</p></div></section></div>";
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
  if (post) return "<article class='wrap article-body'><a class='text-link' href='blog.html'>← Volver al blog</a><span class='eyebrow' style='display:block;margin-top:25px'>" + esc(post.label) + "</span><h1 class='display'>" + esc(post.title) + "</h1>" + post.body.map(renderBlogBlock).join("") + (post.author ? "<p class='article-author'>Por " + esc(post.author) + "</p>" : "") + "</article>";
  return "<section class='page-intro'><div class='wrap'><span class='eyebrow'>Notas de MoodShirts</span><h1 class='display'>El <span class='blue'>blog</span></h1><p>Ideas de estilo y pequeñas historias sobre los moods de cada día.</p></div></section><section class='section' style='padding-top:25px'><div class='wrap article-grid'>" + posts.map(function (item) { return "<article class='article-card reveal'><span class='eyebrow'>" + esc(item.label) + "</span><h2>" + esc(item.title) + "</h2><p>" + esc(item.excerpt) + "</p><a class='text-link' href='blog.html?post=" + encodeURIComponent(item.id) + "'>Leer artículo →</a></article>"; }).join("") + "</div></section>";
}
function renderFaq() {
  const items = [
    ["¿Ya puedo comprar camisetas en MoodShirts?", "Todavía no. La web permite explorar los diseños y guardar productos en una cesta de prueba, pero la compra online y el pago aún no están activados."],
    ["¿Qué tallas y colores hay disponibles?", "El catálogo muestra tallas XS, S, M, L y XL, y opciones en negro y blanco. La disponibilidad definitiva se confirmará cuando se active la venta."],
    ["¿Cómo puedo saber qué talla elegir?", "Consulta la talla que aparece en cada ficha de producto. La guía de medidas se incorporará cuando estén confirmadas las medidas finales de las prendas."],
    ["¿Cuánto cuesta el envío y cuánto tarda?", "Los gastos y plazos de envío todavía no están confirmados. Publicaremos esa información antes de abrir los pedidos."],
    ["¿Puedo devolver o cambiar una camiseta?", "La política definitiva de cambios y devoluciones se publicará antes de activar las ventas. Por ahora, la web no admite pedidos ni devoluciones."],
    ["¿Qué métodos de pago aceptáis?", "Los pagos online todavía no están disponibles. Informaremos de los métodos aceptados cuando se active la tienda."],
    ["¿Cómo puedo contactar con MoodShirts?", "Puedes escribirnos desde la página de contacto. Al preparar el mensaje, se abrirá tu aplicación de correo para que revises y envíes la consulta."],
    ["¿Cómo puedo enterarme de nuevos diseños y novedades?", "Puedes seguir a MoodShirts en Instagram y TikTok. También compartiremos novedades en la web cuando estén disponibles."]
  ];
  return "<section class='page-intro'><div class='wrap'><span class='eyebrow'>Estamos aquí para ayudarte</span><h1 class='display'>Preguntas <span class='blue'>frecuentes</span></h1><p>Resolvemos las dudas más habituales sobre los diseños, las tallas y el funcionamiento de MoodShirts.</p></div></section><section class='section faq-section'><div class='wrap faq-wrap'><div class='faq-list'>" + items.map(function (item, index) { return "<details class='faq-item'" + (index === 0 ? " open" : "") + "><summary>" + esc(item[0]) + "<span class='faq-toggle' aria-hidden='true'>+</span></summary><div class='faq-answer'><p>" + esc(item[1]) + "</p></div></details>"; }).join("") + "</div><div class='faq-contact'><div><span class='eyebrow'>¿No encuentras tu respuesta?</span><h2 class='display'>Hablemos.</h2><p>Si tienes otra consulta, escríbenos y cuéntanos qué necesitas.</p></div><a class='btn' href='contacto.html'>Contactar con MoodShirts →</a></div></div></section>";
}
function renderContact() {
  return "<section class='page-intro'><div class='wrap'><span class='eyebrow'>Hablemos</span><h1 class='display'>Contacto</h1><p>¿Tienes una pregunta, una idea o algo que quieras contarnos? Escríbenos.</p></div></section><section class='wrap contact-layout contact-form-only'><form class='contact-card' id='contact-form'><h2>Envíanos un mensaje</h2><div class='form-field'><label for='contact-name'>Nombre completo</label><input id='contact-name' name='name' autocomplete='name' required></div><div class='form-field'><label for='contact-email'>Correo electrónico</label><input id='contact-email' name='email' type='email' autocomplete='email' required></div><div class='form-field'><label for='contact-message'>Tu opinión o preocupación</label><textarea id='contact-message' name='message' required></textarea></div><button class='btn' type='submit'>Preparar mensaje →</button><p class='form-message' id='contact-message-status' role='status'>Al pulsar “Preparar mensaje” se abrirá tu aplicación de correo. Revisa el mensaje y pulsa Enviar; la web no lo envía automáticamente.</p></form></section>";
}
function renderLegal(page) {
  const legal = legalPages[page];
  return "<section class='wrap legal-wrap'><article class='legal-content'><span class='eyebrow'>Información de MoodShirts</span><h1 class='display'>" + legal.title + "</h1><div class='draft-note'><strong>Versión de catálogo:</strong> esta web no procesa pedidos ni pagos. Los datos de contacto, dominio, gastos de envío y algunos plazos comerciales aún deben confirmarse antes de activar ventas.</div>" + legal.body + "</article></section>";
}
function renderMain() {
  const page = document.body.dataset.page;
  const renderers = { home: renderHome, shop: renderShop, product: renderProduct, about: renderAbout, blog: renderBlog, contact: renderContact, faq: renderFaq };
  const html = renderers[page] ? renderers[page]() : renderLegal(page);
  const main = document.getElementById("main-content");
  main.innerHTML = html;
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
  if (grid) grid.innerHTML = visible.length ? visible.map(rackProductCard).join("") : "<div class='empty-state'><strong>No encontramos ese mood</strong>Prueba otro término o elige otra categoría.</div>";
  const count = document.getElementById("shop-result-count");
  if (count) count.textContent = visible.length + (visible.length === 1 ? " diseño" : " diseños");
  document.querySelectorAll("[data-filter]").forEach(function (button) { button.classList.toggle("active", button.dataset.filter === activeCategory && !onlyFavorites); });
  setupReveal();
}
function cartCount() {
  return appState.cart.reduce(function (total, item) { return total + item.qty * (item.bundle ? 2 : 1); }, 0);
}
function updateCartCount() {
  const badge = document.getElementById("cart-count");
  if (badge) badge.textContent = String(cartCount());
}
function addToCart(id, color, size, bundle) {
  const product = products.find(function (item) { return item.id === id; });
  if (!product) return;
  const isBundle = bundle === true;
  const existing = appState.cart.find(function (item) { return item.id === id && item.color === color && item.size === size && Boolean(item.bundle) === isBundle; });
  if (existing) existing.qty += 1;
  else appState.cart.push({ id: id, color: color, size: size, qty: 1, bundle: isBundle });
  saveState(); renderCart(); openCart();
  notify(isBundle ? "Pack de 2 añadido a tu cesta." : "Añadido a tu cesta. El subtotal estimado ya está actualizado.");
}
function renderCart() {
  const list = document.getElementById("cart-list");
  if (!list) return;
  if (!appState.cart.length) {
    list.innerHTML = "<div class='empty-state'><strong>Tu cesta está vacía</strong>Explora los diseños y guarda tu selección aquí.</div>";
  } else {
    list.innerHTML = appState.cart.map(function (item, index) {
      const product = products.find(function (entry) { return entry.id === item.id; });
      const linePrice = item.bundle ? packPriceCents(product) : product.priceCents;
      const itemLabel = item.bundle ? "Pack de 2 camisetas" : "Unidad";
      return "<article class='cart-item'><img src='" + product.image + "' alt='' loading='lazy'><div><h3>" + esc(product.name) + "</h3><p>" + item.color + " · Talla " + item.size + "</p><p class='cart-item-price'>" + itemLabel + " · " + formatPrice(linePrice) + "</p><div class='qty-control'><button type='button' data-action='qty' data-index='" + index + "' data-delta='-1' aria-label='Quitar una unidad'>−</button><span>" + item.qty + (item.bundle ? " pack(s)" : "") + "</span><button type='button' data-action='qty' data-index='" + index + "' data-delta='1' aria-label='Añadir una unidad'>+</button></div></div><button class='icon-button' type='button' data-action='remove-cart' data-index='" + index + "' aria-label='Eliminar " + esc(product.name) + "'>" + icon("close") + "</button></article>";
    }).join("");
    const inCart = appState.cart.map(function (item) { return item.id; });
    const anchor = products.find(function (item) { return item.id === appState.cart[0].id; });
    const recommendations = getRelatedProducts(anchor.id, 3).filter(function (item) { return !inCart.includes(item.id); }).slice(0, 2);
    if (recommendations.length) {
      list.innerHTML += "<section class='cart-recommendations'><span class='eyebrow'>Completa tu pedido</span><h3>También podría gustarte</h3><div class='cart-recommendation-list'>" + recommendations.map(function (item) { return relatedProductMarkup(item, true); }).join("") + "</div></section>";
    }
  }
  const subtotalCents = appState.cart.reduce(function (total, item) {
    const product = products.find(function (entry) { return entry.id === item.id; });
    return total + (product ? (item.bundle ? packPriceCents(product) : product.priceCents) * item.qty : 0);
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
  notice.innerHTML = "<h2>Tu cesta, en tu dispositivo</h2><p>Guardamos tus favoritos y selección en este dispositivo. Consulta la política de cookies para conocer los detalles del almacenamiento local.</p><div class='cookie-actions'><button class='btn btn-small' type='button' data-action='notice-dismiss'>Entendido</button><a class='btn btn-small btn-outline' href='politica-cookies.html'>Detalles</a></div>";
  document.body.appendChild(notice);
}
function showSignupPopup() {
  const storageKey = "moodshirts.signup-popup.seen.v2";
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
  document.body.insertAdjacentHTML("beforeend", "<aside class='ms-player' id='ms-player' aria-label='Reproductor de música'><button class='ms-player-collapse' id='ms-player-collapse' type='button' aria-label='Minimizar reproductor' title='Minimizar'>−</button><div class='ms-player-info'><span class='ms-player-kicker'>MOODSHIRTS RADIO</span><strong>Y Qué Fue</strong><small>Don Miguelo</small></div><button class='ms-player-toggle' id='ms-player-toggle' type='button' aria-label='Reproducir música' aria-pressed='false'>▶</button><div class='ms-player-track'><span id='ms-player-time'>0:00</span><input id='ms-player-progress' type='range' min='0' max='100' value='0' step='0.1' aria-label='Progreso de la canción'><span id='ms-player-duration'>0:00</span></div><label class='ms-player-volume' aria-label='Volumen'>♪<input id='ms-player-volume' type='range' min='0' max='1' value='0.7' step='0.01'></label><audio id='ms-player-audio' preload='metadata' src='https://d2ol7oe51mr4n9.cloudfront.net/user_3JstgsJiTAfSXo5OBlgdcrIa3kt/c4abdac8-689f-442a-908f-5fbcf1d4abf4.mp3'></audio></aside>");
  setupMoodPlayer();
  renderMain(); renderCart(); updateCartCount(); showCookieNotice();
}
function setupMoodPlayer() {
  const audio = document.getElementById("ms-player-audio");
  const toggle = document.getElementById("ms-player-toggle");
  const progress = document.getElementById("ms-player-progress");
  const volume = document.getElementById("ms-player-volume");
  const current = document.getElementById("ms-player-time");
  const duration = document.getElementById("ms-player-duration");
  const player = document.getElementById("ms-player");
  const collapse = document.getElementById("ms-player-collapse");
  if (collapse && player) collapse.addEventListener("click", function () {
    const minimized = player.classList.toggle("is-minimized");
    collapse.textContent = minimized ? "+" : "−";
    collapse.setAttribute("aria-label", minimized ? "Ampliar reproductor" : "Minimizar reproductor");
    collapse.title = minimized ? "Ampliar" : "Minimizar";
  });
  if (!audio || !toggle || !progress || !volume) return;
  audio.volume = 0.7;
  function clock(value) {
    if (!Number.isFinite(value)) return "0:00";
    return Math.floor(value / 60) + ":" + String(Math.floor(value % 60)).padStart(2, "0");
  }
  toggle.addEventListener("click", function () {
    if (audio.paused) {
      audio.play().then(function () {
        toggle.textContent = "Ⅱ";
        toggle.setAttribute("aria-label", "Pausar música");
        toggle.setAttribute("aria-pressed", "true");
      }).catch(function () { notify("No se ha podido reproducir la música. Comprueba tu conexión."); });
    } else {
      audio.pause();
      toggle.textContent = "▶";
      toggle.setAttribute("aria-label", "Reproducir música");
      toggle.setAttribute("aria-pressed", "false");
    }
  });
  audio.addEventListener("loadedmetadata", function () { duration.textContent = clock(audio.duration); });
  audio.addEventListener("timeupdate", function () {
    current.textContent = clock(audio.currentTime);
    if (Number.isFinite(audio.duration) && audio.duration > 0) progress.value = String(audio.currentTime / audio.duration * 100);
  });
  progress.addEventListener("input", function () {
    if (Number.isFinite(audio.duration) && audio.duration > 0) audio.currentTime = Number(progress.value) / 100 * audio.duration;
  });
  volume.addEventListener("input", function () { audio.volume = Number(volume.value); });
  audio.addEventListener("ended", function () {
    toggle.textContent = "▶";
    toggle.setAttribute("aria-label", "Reproducir música");
    toggle.setAttribute("aria-pressed", "false");
    progress.value = "0";
  });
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
  if (action === "shop-scroll") { const rail = document.getElementById("shop-products"); if (rail) rail.scrollBy({ left: (target.dataset.direction === "left" ? -1 : 1) * Math.max(300, rail.clientWidth * 0.82), behavior: "smooth" }); }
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
  if (action === "add-cart" || action === "add-pack") {
    const id = target.dataset.id;
    const main = document.getElementById("main-content");
    const card = target.closest("[data-product-card]");
    const product = products.find(function (item) { return item.id === id; });
    if (!product) return;
    const color = target.dataset.detail === "true" ? (main.dataset.selectedColor || product.base) : (card ? card.dataset.selectedColor || product.base : product.base);
    const select = card ? card.querySelector("[data-size-for]") : null;
    const size = target.dataset.detail === "true" ? (main.dataset.selectedSize || "M") : (select ? select.value : "M");
    addToCart(id, color, size, action === "add-pack");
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
  if (!("serviceWorker" in navigator) || !(location.protocol === "https:" || location.hostname === "localhost")) return;
  let refreshing = false;
  navigator.serviceWorker.addEventListener("controllerchange", function () {
    if (refreshing) return;
    refreshing = true;
    try {
      const key = "moodshirts-worker-refresh-v43";
      if (sessionStorage.getItem(key) === "1") return;
      sessionStorage.setItem(key, "1");
    } catch (error) { /* La actualización sigue funcionando sin sessionStorage. */ }
    location.reload();
  });
  navigator.serviceWorker.register("./sw.js?v=43", { updateViaCache: "none" }).then(function (registration) {
    registration.update().catch(function () {});
  }).catch(function (error) { console.info("PWA offline no disponible en este navegador.", error); });
}
document.addEventListener("click", handleClick);
initializeShell();
setupForms();
window.setTimeout(showSignupPopup, 8000);
setupReveal();
registerServiceWorker();



