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
| Inicio | Propuesta de valor y las dos rutas del candidato | 1 |
| El límite del modelo tradicional | Barreras de acceso y pérdida de fiabilidad del CV (58 % usa IA) | 1 · 4 |
| Cómo funciona | Retos de 10 a 20 min, insignias gratuitas y el recorrido en 4 pasos | 1 · 2 |
| Catálogo de retos | Demostración interactiva: Excel, SQL, copy y atención al cliente | 2 · 6 |
| Para quién | Buyer personas Ana Ruiz (B2C) y Sabine Krüger (B2B) | 5 |
| Dirección estratégica | Misión y visión | 1 |
| Alemania | Mercado de lanzamiento y datos de Digital 2026: Germany | 1 · 4 |
| Modelo de negocio | Gratis para el candidato, SaaS de 180 €/mes para la empresa | 4 |
| Canales y comunidad | Idioma, voz y cadencia por red; Unghosted Live y Community Pick | 5 |
| Confianza | «La IA corrige; una persona decide»: RGPD, AGG y Reglamento de IA | 4 · 6 |
| Marca | «Rompe-Filtros», logotipo, colores, eslogan y personalidad (Aaker) | 1 · 4 |
| FAQ | Bloque AEO con datos estructurados `FAQPage` | 6 |
| Equipo y contacto | Miembros del grupo y canales sociales activos | — |
| Referencias | Fuentes en formato APA | — |

## Identidad

| | Hex | Uso |
|---|---|---|
| Azul noche | `#0D2342` | Comunicación B2B: estabilidad y rigor |
| Azul eléctrico | `#2B70E4` | Comunicación B2C: innovación y dinamismo |

Tipografías: **Archivo** (titulares), **IBM Plex Sans** (texto), **IBM Plex Mono** (datos y etiquetas).

Eslogan: *Skills today, opportunities tomorrow*.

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

Para verlo en local basta abrir `index.html` en el navegador.

## Aviso

SkillBridge es una empresa ficticia creada con fines académicos. El formulario de contacto es una
maqueta y no envía ni almacena datos. El canal de TikTok está planificado en el plan pero todavía
no existe.
