# SkillBridge — sitio web

Sitio web corporativo de **SkillBridge GmbH**, empresa ficticia creada para el **Proyecto Final**
de *Marketing Online* (curso 2026/2027, Grado en Marketing e Investigación de Mercados,
Universidad de Sevilla). El sitio integra las prácticas 1, 2, 4, 5 y 6.

**Profesoras:** Marta Benítez Campos · Doaa Herzallah Mohammad
**Equipo:** Marta Scarcella · Martina Mercurio · Andrea Mineo · Luca Tortoreti

🔗 **Sitio publicado:** https://skillbridge-talent.pages.dev/

## Qué contiene

| Sección | Contenido | Práctica |
|---|---|---|
| Inicio | Logotipo a gran tamaño, propuesta de valor y las dos rutas: candidato o empresa | 1 |
| Cómo funciona | Comparación «selección tradicional / con SkillBridge» y el recorrido en 4 pasos | 1 · 2 · 4 |
| Catálogo de retos | Demostración interactiva con la interfaz real: Excel, SQL, copy y atención al cliente | 2 · 6 |
| Candidatos | Buyer persona Ana Ruiz (B2C) y lo que gana el talento | 5 |
| Empresas | Buyer persona Sabine Krüger (B2B) y lo que gana el Mittelstand | 5 |
| Precios | Gratis para el candidato, SaaS de 180 €/mes para la empresa y Career Pack opcional | 4 |
| Mercado alemán | Mercado de lanzamiento y datos de Digital 2026: Germany | 1 · 4 |
| Canales y comunidad | Idioma, voz y cadencia por red; Unghosted Live y Community Pick | 5 |
| Confianza | «La IA corrige; una persona decide»: RGPD, AGG y Reglamento de IA | 4 · 6 |
| Marca | «Rompe-Filtros», logotipo, colores, eslogan y personalidad (Aaker) | 1 · 4 |
| Equipo y contacto | Miembros del grupo y canales sociales activos | — |
| FAQ | Bloque AEO con datos estructurados `FAQPage` | 6 |
| Referencias | Fuentes en formato APA | — |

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

HTML y CSS estáticos, sin dependencias ni proceso de compilación. Un solo archivo `index.html`
más los recursos de `assets/`. Funciona en tema claro y oscuro, es responsive desde 375 px y se
publica automáticamente en Cloudflare Pages con cada push a `main`.

Cada sección se revela al hacer scroll y las tarjetas y botones tienen micro-animaciones; todo ello
se desactiva solo si el sistema pide `prefers-reduced-motion`. El catálogo de retos sigue el patrón
WAI-ARIA de pestañas (se maneja con las flechas, Inicio y Fin), el menú móvil se cierra con Escape y
todo el texto cumple el contraste AA de la WCAG en los dos temas.

Para verlo en local basta abrir `index.html` en el navegador.

## Aviso

SkillBridge es una empresa ficticia creada con fines académicos. El formulario de contacto es una
maqueta y no envía ni almacena datos. El canal de TikTok está planificado en el plan pero todavía
no existe.
