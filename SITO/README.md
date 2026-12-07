# SkillBridge — sitio web

Sitio web corporativo de **SkillBridge GmbH**, empresa ficticia creada para el **Proyecto Final**
de *Marketing Online* (curso 2026/2027, Grado en Marketing e Investigación de Mercados,
Universidad de Sevilla). El sitio integra las prácticas 1, 2, 4, 5 y 6.

**Profesoras:** Marta Benítez Campos · Doaa Herzallah Mohammad
**Equipo:** Marta Scarcella · Martina Mercurio · Andrea Mineo · Luca Tortoreti

🔗 **Sitio publicado:** https://skillbridge-talent.pages.dev/

## Qué contiene

El sitio es una plataforma de 14 páginas con dos recorridos separados, no una página de
presentación. Todo funciona en el navegador: no hay servidor, no se cobra nada y no se piden
datos bancarios ni personales reales.

### Sitio público

| Página | Contenido | Práctica |
|---|---|---|
| `index.html` | Portada comercial: logotipo, propuesta de valor, las dos rutas, cómo funciona, retos, ventajas, precios, confianza y FAQ | 1 · 2 · 4 · 6 |
| `acceso.html` | Inicio de sesión de la demostración, con pestaña de candidato y de empresa | — |
| `proyecto.html` | Anexo académico: buyer personas, mercado alemán, canales y voz por red, comunidad, marca y referencias APA | 1 · 4 · 5 |

### Área de candidato (B2C)

| Página | Contenido |
|---|---|
| `candidatos/index.html` | Portada del área: qué gana el candidato, ejemplos de retos e insignias |
| `candidatos/registro.html` | Alta con nombre, correo, formación y áreas de interés |
| `candidatos/planes.html` | Candidate Basic a 0 €/mes para siempre y Career Pack opcional de 9,99 € |
| `candidatos/checkout.html` | Resumen del pedido con producto, precio, descuento y total |
| `candidatos/panel.html` | Panel personal: progreso, retos recomendados, resultados, insignias, ofertas afines y ajustes |
| `candidatos/retos.html` | Catálogo de los cuatro retos con duración, dificultad y competencias |
| `candidatos/reto.html` | Reto interactivo con cronómetro, corrección pregunta por pregunta, puntuación e insignia |

### Área de empresa (B2B)

| Página | Contenido |
|---|---|
| `empresas/index.html` | Portada del área: el problema del mercado alemán, los cuatro pasos y el cumplimiento normativo |
| `empresas/registro.html` | Alta de empresa, con los dos intentos del embudo: demostración o prueba gratuita |
| `empresas/planes.html` | SkillBridge Business a 180 €/mes con dos meses de prueba, comisión por éxito y Sponsored Business Cases |
| `empresas/checkout.html` | Resumen con precio mensual, periodo inicial de dos meses gratis e importe a pagar hoy: 0 € |
| `empresas/panel.html` | Panel de RR. HH.: búsqueda y filtros por competencia, nivel y puntuación, guardados, vacantes, informes y suscripción |
| `empresas/candidato.html` | Perfil individual con resultados, insignias, nivel por competencia y botones de guardar e invitar |

Los doce candidatos del panel de empresa y los cuatro retos son datos ficticios creados para el
proyecto. El estado de la demostración (cuenta, intentos, insignias, candidatos guardados) se
guarda en el almacenamiento local del navegador y se puede borrar desde cualquier panel.

## Identidad

| | Hex | Uso |
|---|---|---|
| Azul noche | `#0D2342` | Comunicación B2B: estabilidad y rigor |
| Azul eléctrico | `#2B70E4` | Comunicación B2C: innovación y dinamismo |

Tipografías: **Archivo** (titulares), **Inter** (texto), **IBM Plex Mono** (datos y etiquetas).

Eslogan: *Skills today, opportunities tomorrow*.

El logotipo está en `assets/`: `logo-skillbridge.png` para fondo claro, `logo-skillbridge-dark.png`
para fondo oscuro y `mark.svg` con el símbolo vectorizado, que es el que el sitio dibuja en línea
(cabecera, portada y favicon) para que se vea nítido a cualquier tamaño.

## Redes sociales

- LinkedIn: <https://www.linkedin.com/company/skillbridge-talent/>
- Instagram: <https://www.instagram.com/_skill_bridge_/>

## SEO y datos estructurados

Aplicamos lo que el sitio puede aplicar del plan de la práctica 6: `title` de 58 caracteres con la
palabra clave al principio, meta description con llamada a la acción, H1 y descripción de cada reto
en el HTML del servidor, URL limpia, canonical, Open Graph, `sitemap.xml`, `robots.txt` y datos
estructurados `Organization` y `FAQPage`.

El plan diseñó la portada en inglés para Google.de y el dominio ficticio `skillbridge.de`. Este
sitio es el entregable académico y está en español, el idioma del resto del proyecto.

## Detalles técnicos

HTML, CSS y JavaScript estáticos, sin dependencias ni proceso de compilación. Una hoja de estilos
(`assets/app.css`) y un script (`assets/app.js`) compartidos por las 14 páginas, más los recursos
de `assets/`. El símbolo del logotipo va incrustado como SVG en cada página para que herede los
colores del tema. Funciona en tema claro y oscuro, es responsive desde 375 px y se publica
automáticamente en Cloudflare Pages con cada push a `main`.

La simulación es solo de interfaz: registro y acceso de demostración, selección de plan, checkout
simulado, dos paneles distintos, retos interactivos, búsqueda y filtros con datos ficticios y
candidatos guardados. El estado se mantiene entre páginas y tras recargar con `localStorage`; no
hay back-end y no se finge que lo haya.

Las secciones se revelan al hacer scroll y las tarjetas y botones tienen micro-animaciones; todo
ello se desactiva solo si el sistema pide `prefers-reduced-motion`. El menú móvil y la barra
lateral de los paneles se cierran con Escape, y todo el texto cumple el contraste AA de la WCAG en
los dos temas.

Para verlo en local basta abrir `index.html` en el navegador.

## Aviso

SkillBridge es una empresa ficticia creada con fines académicos. Toda la plataforma es una
demostración: el formulario de contacto no envía nada, los registros se quedan en el navegador, las
contraseñas no se guardan en ningún sitio, los checkouts no cobran ni piden datos bancarios y los
candidatos del panel de empresa son perfiles inventados. El canal de TikTok está planificado en el
plan pero todavía no existe.
