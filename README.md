# EMISFERIA
Directorio mundial de emisoras de radio, con reproducción integrada.

## Publicar gratis en GitHub Pages
1. Crear el repositorio público `emisferia` en GitHub.
2. Extraer el ZIP y subir **el contenido** de esta carpeta a la raíz del repositorio (index.html, app.js, catalog.js, styles.css, README.md, .nojekyll). No subir el ZIP como único archivo.
3. Abrir Settings → Pages → Build and deployment → Deploy from a branch → main → / (root) → Save.
4. Cuando el despliegue termine, GitHub mostrará la URL. Para lucas266i, será https://lucas266i.github.io/Emisferia/ si el repositorio se llama emisferia.

No requiere backend, cuenta API, claves ni dependencias de compilación. Para uso local, abrir index.html o servir con `python -m http.server 8000` dentro de esta carpeta; después abrir http://localhost:8000.

## Funciones v1
- Directorio dinámico conectado a la API pública de Radio Browser.
- 20 categorías editoriales y 527 etiquetas de géneros, más etiquetas disponibles que el catálogo devuelve en cada consulta.
- 6 grupos continentales (América unificada), subregiones, 249 códigos ISO de países/territorios y búsqueda por campo de ciudad/estado de la fuente.
- Búsqueda por nombre, género exacto, idioma, calidad, HTTPS y orden de popularidad, tendencia, nombre o bitrate.
- Top 100 según las tendencias del catálogo externo, no según usuarios propios de la web.
- Tarjetas con logo (cuando está disponible en HTTPS), ubicación, etiquetas, audio, enlace web registrado y favoritos. Favoritos e historial se conservan por navegador mediante localStorage.
- Reproductor persistente; soporte nativo de audio según navegador; HLS nativo o mediante hls.js cargado de jsDelivr cuando sea necesario.
- Tema claro/oscuro, reproducción aleatoria y navegación móvil.

## Fuente y limitaciones
Radio Browser: https://www.radio-browser.info/
Documentación: https://docs.radio-browser.info/
Los datos son aportados por la comunidad. Una etiqueta catalogada no implica que haya señal en todos los países. No se garantiza la ciudad porque el campo state puede indicar ciudad, departamento o región administrativa. Las listas se consultan por páginas; en filtros continentales/subregionales se rotan países por lotes. No se muestra una cifra mundial ficticia.
El catálogo y el audio dependen de servicios externos y de su disponibilidad, CORS, HTTPS, codecs y restricciones geográficas. Algunas emisoras requieren reproducir en su sitio web. La opción HTTPS viene activada para evitar contenido mixto desde GitHub Pages. Un sitio HTTP no puede incorporarse arbitrariamente a una página HTTPS de forma segura. No se retransmiten señales mediante un servidor propio.
Los logotipos, páginas y transmisiones pertenecen a sus respectivos titulares. Los enlaces de web se toman de la fuente pública, no se garantiza que todos sean oficiales.
La app no recopila cuentas ni tiene analítica propia. La API externa recibe consultas y el clic de reproducción según su documentación.

## Novedades de V2
- Sección Idiomas: 160 opciones editoriales en siete grupos, con búsqueda por nombre en español o inglés y ampliación automática a los nombres de idioma que Radio Browser devuelve. Una opción editorial no garantiza que exista una emisora activa en ese idioma; los recuentos se muestran únicamente si los proporciona la API.
- Sección Fuentes: ARadio, GeoRadios, World Radio Map y Radio Garden como referencias externas; Radio Browser continúa siendo la API de catálogo y reproducción.
- Cinco accesos directos a ciudades colombianas. Se añadieron 17 referencias públicas de emisoras de Cartagena, enlazadas a sus fichas individuales de ARadio. El botón Buscar señal consulta Radio Browser por nombre, país y ciudad; no inventa una URL de audio ni afirma que una coincidencia sea la misma emisora. El usuario puede ampliar la búsqueda nacional si el estado/ciudad no coincide.
- Las referencias externas se abren en otra pestaña; las señales compatibles que devuelve Radio Browser pueden reproducirse en la propia plataforma. No se garantiza el embebido de reproductores de terceros, ni se copia o importa de manera masiva una base de datos sin conocer sus permisos.
- Links consultados: https://aradio.org/es/places/vFPfo5Au/cartagena-colombia, https://georadios.com/es/, https://www.worldradiomap.com/espanol y https://radio.garden/.

## V4 · Selecciones +500
La sección Selecciones +500 reúne resultados musicales de Radio Browser por categorías específicas (salsa, jíbara, cubana, son cubano, merengue, Blu Radio Colombia, música italiana/francesa/japonesa/alemana, electrónica, dance y otros ritmos latinos). Se intenta obtener **al menos 500 señales únicas** cuando la fuente dispone de suficientes registros; la cifra visible corresponde a los resultados reales, no a un total inventado. Se descartan transmisiones repetidas por UUID y URL y se muestran referencias web verificadas para estaciones o estilos de disponibilidad limitada; esos enlaces no se contabilizan como señales de audio.

### Registro de folclor puertorriqueño (4.1)
Seis fichas editoriales independientes de Radio Browser, con especialidad, ubicación, web y ficha de origen. Las señales directas publicadas por fuentes externas tienen disponibilidad variable y no se suman al recuento de la API. Los programas de música jíbara se distinguen de emisoras especializadas.

### Cartagena de Indias (4.3)
Directorio editorial de 47 fichas de Cartagena, incluidas las 17 referencias anteriores de ARadio. Usa señales HTTPS publicadas, consultas de Radio Browser por ciudad/nombre y acceso a las fuentes externas cuando no hay una señal directa. Las frecuencias con posibles discrepancias se indican como referencia. No se usa una señal nacional sustituta para identificar una transmisión local.

### v4.4 · Reproducción en Cartagena

- 23 fichas con transmisión HTTPS publicada (incluidas las de versiones anteriores), con referencias a la fuente del audio. Se mantienen las 47 fichas originales.
- Las restantes ofrecen «Buscar y escuchar»: consulta el catálogo por nombre y alias, sin salir de Emisferia. Solo acepta coincidencias con evidencia de procedencia de Cartagena o nombres singulares de Bolívar. Cuando no existe señal segura, lo informa sin simular reproducción.
- Blu Radio ofrece además la señal nacional expresamente identificada, sin sustituir su ficha local.
- Una señal publicada no garantiza que esté en línea en el momento de la reproducción.
