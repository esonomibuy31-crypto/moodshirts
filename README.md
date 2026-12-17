# MoodShirts

Catálogo streetwear en español, estático y preparado para GitHub Pages. No necesita compilación ni dependencias.

## Qué funciona

- Inicio, catálogo, detalle de producto, Sobre MoodShirts, Blog, Contacto y cinco páginas legales.
- Búsqueda por nombre o frase, filtros por categoría y favoritos.
- Selector de color negro/blanco y tallas XS, S, M, L y XL.
- Cesta local con cantidades, exportación y restauración de una copia JSON.
- Diseño adaptable y PWA con recursos básicos disponibles sin conexión después de la primera carga.

## Límites de esta versión

- No hay pagos, pedidos, registro ni cuentas de cliente. La cesta calcula un subtotal local con los precios publicados; el envío no se calcula ni se incluye y no se tramitan pedidos.
- Los datos de la cesta y favoritos no se sincronizan entre dispositivos. Exporta una copia desde la cesta antes de borrar los datos del navegador o cambiar de dispositivo.
- El formulario prepara un correo dirigido a moodshirts12@gmail.com en la aplicación de correo del cliente. La web no envía el mensaje automáticamente; la persona debe revisarlo y pulsar Enviar.
- La newsletter no está conectada a un servicio. No se almacena ningún correo.
- Las fotos de producto disponibles muestran una sola variante visual por diseño. El selector guarda negro o blanco, pero la foto no cambia hasta disponer de una foto propia para cada variante.
- Las reseñas están retiradas temporalmente mientras se define una solución propia. El filtro por precio, los pagos y los inicios de sesión no están activos.
- El popup de bienvenida aparece una vez por sesión. La suscripción al 10 % todavía no se envía ni guarda hasta conectar un proveedor de newsletter.
- Los textos legales incluyen datos y condiciones pendientes de confirmar. Revísalos antes de hacer ventas.

## Publicar en GitHub Pages

1. Descomprime **MoodShirts-GitHub-Pages.zip**.
2. En GitHub, crea un repositorio público nuevo llamado, por ejemplo, **moodshirts**.
3. Pulsa **Add file → Upload files** y arrastra el contenido descomprimido (incluida la carpeta **assets** y **.nojekyll**) a la raíz del repositorio.
4. Pulsa **Commit changes**.
5. Abre **Settings → Pages** del repositorio.
6. En **Build and deployment**, selecciona **Deploy from a branch**; elige la rama **main** y la carpeta **/ (root)**, y pulsa **Save**.
7. Espera a que GitHub publique el sitio. La dirección aparecerá en **Settings → Pages**. Ábrela y comprueba que carga el inicio.
8. Para actualizarlo, sube los archivos modificados a la misma raíz y confirma los cambios.

El sitio usa rutas relativas, así que funciona en una dirección de proyecto **usuario.github.io/moodshirts/** o con un dominio personalizado.

## Añadirlo a la pantalla de inicio del iPhone

1. Abre la URL publicada en **Safari**.
2. Pulsa **Compartir** (cuadrado con flecha hacia arriba).
3. Desplázate y pulsa **Añadir a pantalla de inicio**.
4. Revisa el nombre MoodShirts y pulsa **Añadir**.

En iPhone, el catálogo necesita una primera visita con conexión para guardar los archivos de la PWA. La cesta y los favoritos siguen guardados en el navegador de ese dispositivo; no son una copia de seguridad del negocio.

## Editar datos del catálogo

- Productos, nombres, frases, fotos, tallas y categorías: arreglo **products** en **app.js**.
- Colores y opciones de talla: constantes **colors** y **sizes** en **app.js**.
- Instagram, TikTok y YouTube: constantes **SITE.instagram**, **SITE.tiktok** y **SITE.youtube** en **app.js**.
- Correo de contacto: configurado como **moodshirts12@gmail.com** en **SITE.contactEmail** de **app.js**.
- Textos legales: objeto **legalPages** en **app.js**.
- Imágenes: carpeta **assets/images**.

## Copias de la cesta local

Abre la cesta y pulsa **Exportar** para descargar **moodshirts-copia-local.json**. Para restaurar, usa **Restaurar copia** en el navegador donde quieras recuperar la selección. El archivo solo contiene la cesta y los favoritos; no contiene datos de clientes ni pedidos.
