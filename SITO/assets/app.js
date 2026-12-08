/* SkillBridge — demostración de producto. Sin backend: todo ocurre en el navegador.
   El estado de la demo se guarda en localStorage y se puede borrar desde la propia interfaz. */
(function (w, d) {
  "use strict";

  var SB = (w.SB = {});
  var KEY = "sb.demo.v2";

  /* ---------------------------------------------------------------- estado */
  var BLANK = {
    candidato: null,     // {nombre, apellidos, email, formacion, areas:[], plan, creado}
    empresa: null,       // {empresa, contacto, email, sector, tam, vacantes, plan, creado}
    intentos: {},        // idReto -> {score, fecha, aciertos, total, aprobado}
    insignias: [],       // [{reto, titulo, nivel, score, fecha}]
    guardados: [],       // ids de candidatos guardados por la empresa
    invitados: []        // ids de candidatos invitados a entrevista
  };

  function read() {
    try {
      var raw = w.localStorage.getItem(KEY);
      if (!raw) return JSON.parse(JSON.stringify(BLANK));
      var o = JSON.parse(raw), k;
      for (k in BLANK) if (!(k in o)) o[k] = JSON.parse(JSON.stringify(BLANK[k]));
      return o;
    } catch (e) { return JSON.parse(JSON.stringify(BLANK)); }
  }
  SB.state = read();
  SB.save = function () {
    try { w.localStorage.setItem(KEY, JSON.stringify(SB.state)); } catch (e) {}
  };
  SB.reset = function () {
    try { w.localStorage.removeItem(KEY); } catch (e) {}
    SB.state = JSON.parse(JSON.stringify(BLANK));
  };

  /* ------------------------------------------------------------- utilidades */
  SB.esc = function (s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };
  SB.qs = function (n) {
    var m = new RegExp("[?&]" + n + "=([^&]*)").exec(w.location.search);
    return m ? decodeURIComponent(m[1].replace(/\+/g, " ")) : "";
  };
  SB.ini = function (s) {
    return String(s || "").trim().split(/\s+/).slice(0, 2)
      .map(function (p) { return p.charAt(0); }).join("").toUpperCase() || "SB";
  };
  SB.fecha = function (ts) {
    var f = new Date(ts || Date.now());
    return f.toLocaleDateString("es-ES", { day: "2-digit", month: "short", year: "numeric" });
  };
  SB.ico = function (id, cls) {
    return '<svg class="' + (cls || "") + '" aria-hidden="true"><use href="#i-' + id + '"/></svg>';
  };

  var toastEl = null, toastT = null;
  SB.toast = function (msg, icon) {
    if (!toastEl) {
      toastEl = d.createElement("div");
      toastEl.className = "toast";
      toastEl.setAttribute("role", "status");
      d.body.appendChild(toastEl);
    }
    toastEl.innerHTML = SB.ico(icon || "check") + "<span>" + SB.esc(msg) + "</span>";
    void toastEl.offsetWidth;
    toastEl.classList.add("on");
    clearTimeout(toastT);
    toastT = setTimeout(function () { toastEl.classList.remove("on"); }, 3200);
  };

  /* ------------------------------------------------------------------ retos */
  SB.retos = [
    {
      id: "excel", num: "#014", t: "Test de Excel", badge: "Excel Analysis", lvl: 2, min: 12,
      area: "Datos", icon: "sheet",
      brief: "Con una hoja de 600 pedidos, calcula el margen por categoría y señala las dos que pierden dinero.",
      skills: ["Fórmulas", "Tablas dinámicas", "Lectura de datos"],
      crit: [
        "Las fórmulas funcionan al añadir filas nuevas.",
        "Las dos categorías señaladas son las correctas.",
        "Conclusión en una frase, sin tabla dinámica decorativa."
      ],
      q: [
        { q: "La columna de margen debe seguir funcionando cuando el equipo añada pedidos nuevos al final de la hoja. ¿Qué haces?",
          ctx: "Los datos están en A1:F601, con cabeceras en la fila 1.",
          o: ["Convertir el rango en una tabla de Excel y escribir la fórmula dentro de la tabla.",
              "Arrastrar la fórmula hasta la fila 1000 por si acaso.",
              "Escribir la fórmula solo hasta la fila 601 y repetirla cada semana.",
              "Copiar los datos a otra hoja antes de calcular."], a: 0,
          fb: "Una tabla estructurada propaga la fórmula sola cuando llegan filas nuevas. Arrastrar hasta la 1000 deja celdas vacías que ensucian los totales." },
        { q: "¿Qué fórmula devuelve el margen total de la categoría indicada en H2?",
          ctx: "Columna C = categoría, columna E = ingresos, columna F = coste.",
          code: "A        B         C            D        E          F\npedido   fecha     categoría    unidades ingresos   coste",
          o: ["=SUMAR.SI(C:C;H2;E:E) - SUMAR.SI(C:C;H2;F:F)",
              "=SUMA(E:E) - SUMA(F:F)",
              "=BUSCARV(H2;C:F;3;FALSO)",
              "=CONTAR.SI(C:C;H2)"], a: 0,
          fb: "Dos SUMAR.SI con el mismo criterio: ingresos menos costes de esa categoría. BUSCARV devolvería una sola fila, no el total." },
        { q: "Al ordenar la tabla por margen, dos categorías salen en negativo. ¿Qué compruebas antes de darlas por perdedoras?",
          o: ["Que no haya devoluciones contabilizadas dos veces y que el periodo sea el mismo para todas.",
              "Que la celda esté formateada en rojo.",
              "Que la categoría tenga al menos cien pedidos.",
              "Nada: si el margen es negativo, está claro."], a: 0,
          fb: "Antes de señalar a una categoría hay que descartar un error de datos. Un duplicado de devoluciones basta para poner un margen en negativo." },
        { q: "El reto pide una conclusión en una frase. ¿Cuál cumple el criterio?",
          o: ["«Accesorios y Papelería pierden dinero: su margen conjunto es de −4.120 € sobre 83 pedidos; conviene revisar el coste de envío.»",
              "«Adjunto una tabla dinámica con todos los márgenes por categoría y subcategoría.»",
              "«Hay categorías con margen negativo.»",
              "«El análisis muestra variaciones significativas entre las distintas categorías del catálogo.»"], a: 0,
          fb: "Nombra las categorías, da la cifra y propone el siguiente paso. Las otras tres describen el trabajo en vez de dar la conclusión." }
      ]
    },
    {
      id: "sql", num: "#021", t: "Test de SQL", badge: "SQL Query", lvl: 2, min: 15,
      area: "Datos", icon: "db",
      brief: "Sobre una base de datos de pedidos y clientes, escribe la consulta que devuelve los diez clientes con mayor gasto del último trimestre.",
      skills: ["JOIN", "Agregación", "Filtros por fecha"],
      crit: [
        "La consulta devuelve exactamente diez filas correctas.",
        "Se usa un JOIN en lugar de consultas anidadas innecesarias.",
        "El resultado se puede leer sin postprocesar."
      ],
      q: [
        { q: "¿Qué cláusula falta para que la consulta devuelva el gasto total por cliente?",
          code: "SELECT c.nombre, SUM(p.importe) AS gasto\nFROM clientes c\nJOIN pedidos p ON p.cliente_id = c.id\nWHERE p.fecha >= '2026-10-01'\n_______________\nORDER BY gasto DESC\nLIMIT 10;",
          o: ["GROUP BY c.nombre", "HAVING SUM(p.importe) > 0", "DISTINCT c.nombre", "PARTITION BY c.id"], a: 0,
          fb: "Con una función de agregación y una columna normal en el SELECT hace falta GROUP BY. HAVING filtra grupos que todavía no existen." },
        { q: "Quieres incluir también a los clientes sin ningún pedido en el trimestre, con gasto 0. ¿Qué cambias?",
          o: ["LEFT JOIN y COALESCE(SUM(p.importe), 0), moviendo el filtro de fecha a la condición del JOIN.",
              "Añadir OR p.fecha IS NULL al WHERE y dejar el INNER JOIN.",
              "Usar UNION con una segunda consulta sobre la tabla de clientes.",
              "Cambiar LIMIT 10 por LIMIT 20."], a: 0,
          fb: "Un filtro de fecha en el WHERE anula el LEFT JOIN: las filas sin pedido tienen fecha NULL y se descartan. Por eso la condición va en el ON." },
        { q: "La consulta tarda demasiado sobre 4 millones de pedidos. ¿Cuál es la primera medida razonable?",
          o: ["Crear un índice sobre pedidos(fecha) y pedidos(cliente_id).",
              "Pasar la tabla a mayúsculas para acelerar la comparación.",
              "Quitar el ORDER BY y ordenar en la hoja de cálculo.",
              "Subir el LIMIT para que el motor pare antes."], a: 0,
          fb: "Los índices sobre las columnas que filtran y unen son la primera palanca. Quitar el ORDER BY traslada el problema a otra persona." },
        { q: "El responsable de RR. HH. pide el resultado «listo para enviar». ¿Qué entregas?",
          o: ["Diez filas con nombre, gasto redondeado a dos decimales y el periodo indicado en la cabecera.",
              "El volcado completo de la tabla de pedidos en CSV.",
              "La consulta SQL, para que la ejecute quien la necesite.",
              "Una captura de pantalla del editor de consultas."], a: 0,
          fb: "«Sin postprocesar» significa que quien lo recibe no tiene que tocar nada: diez filas, cifras legibles y el periodo claro." }
      ]
    },
    {
      id: "copy", num: "#037", t: "Copy para redes", badge: "Social Copy", lvl: 2, min: 10,
      area: "Marketing", icon: "pen",
      brief: "Escribe el copy de un Reel de 15 segundos para lanzar una app de empleo dirigida a jóvenes de 20 a 28 años.",
      skills: ["Gancho", "Llamada a la acción", "Concisión"],
      crit: [
        "El gancho aparece en los tres primeros segundos.",
        "Una sola llamada a la acción, explícita.",
        "Máximo 220 caracteres, sin listas de hashtags."
      ],
      q: [
        { q: "¿Cuál de estas primeras líneas funciona como gancho en los tres primeros segundos?",
          o: ["«Llevas 40 solicitudes enviadas y cero respuestas. No eres tú.»",
              "«Te presentamos nuestra nueva plataforma de selección por competencias.»",
              "«En el mercado laboral actual, la competencia es cada vez mayor.»",
              "«Hola a todos, bienvenidos a nuestro canal.»"], a: 0,
          fb: "El gancho nombra el dolor concreto del espectador en la primera frase. Las presentaciones institucionales se saltan a los dos segundos." },
        { q: "El guion termina con: «Descárgala, prueba un reto, consigue tu insignia y síguenos para más consejos». ¿Qué falla?",
          o: ["Hay cuatro llamadas a la acción; el criterio pide una sola, explícita.",
              "Falta mencionar el precio.",
              "El verbo «descárgala» es demasiado directo.",
              "No aparece el nombre de la marca."], a: 0,
          fb: "Cuatro peticiones seguidas diluyen la conversión. Una sola acción, dicha sin rodeos." },
        { q: "Tu copy ocupa 268 caracteres. ¿Qué recortas primero?",
          o: ["Los adjetivos y la frase que repite lo que ya se ve en pantalla.",
              "La llamada a la acción, que ya se entiende.",
              "El gancho, que es lo más largo.",
              "Los espacios entre palabras."], a: 0,
          fb: "En vídeo, el texto que describe lo que la imagen ya enseña es el primer descarte. El gancho y la CTA son intocables." },
        { q: "El criterio prohíbe las listas de hashtags. ¿Por qué, en este caso?",
          o: ["Porque desplazan la llamada a la acción fuera de la parte visible del pie y no aportan alcance real en Reels.",
              "Porque las redes penalizan cualquier hashtag.",
              "Porque la marca no tiene hashtags propios.",
              "Porque ocupan caracteres del guion hablado."], a: 0,
          fb: "El objetivo es la conversión, no el alcance: lo que cuenta es que la CTA se lea sin pulsar «ver más»." }
      ]
    },
    {
      id: "atencion", num: "#045", t: "Atención al cliente", badge: "Customer Care", lvl: 1, min: 12,
      area: "Atención al cliente", icon: "chat",
      brief: "Un cliente escribe enfadado porque lleva tres días sin respuesta. Redacta la contestación y di qué harías después.",
      skills: ["Tono", "Resolución", "Seguimiento"],
      crit: [
        "Reconoce el problema antes de explicar la causa.",
        "Ofrece una solución concreta con fecha.",
        "Tono firme y cordial, sin plantilla genérica."
      ],
      q: [
        { q: "¿Con qué frase abres la respuesta?",
          ctx: "El cliente escribe: «Tres días esperando. ¿Alguien trabaja ahí?»",
          o: ["«Tiene razón: tres días es demasiado y entiendo el enfado.»",
              "«Su solicitud ha sido recibida y está siendo procesada por el equipo competente.»",
              "«Debido a un volumen inusual de solicitudes, los tiempos de respuesta se han visto afectados.»",
              "«Lamentamos las molestias ocasionadas.»"], a: 0,
          fb: "Primero se reconoce el problema, en concreto y sin excusas. La causa viene después, si es que aporta algo." },
        { q: "No puedes resolverlo hoy. ¿Qué le dices?",
          o: ["Qué vas a hacer exactamente, quién lo hace y en qué fecha vuelves a escribirle.",
              "Que lo estás escalando al departamento correspondiente.",
              "Que le responderás lo antes posible.",
              "Que rellene de nuevo el formulario para agilizar el proceso."], a: 0,
          fb: "«Lo antes posible» no es una fecha. Un compromiso concreto baja la tensión aunque la solución tarde." },
        { q: "El cliente pide una compensación que no está en tu mano conceder. ¿Cómo respondes?",
          o: ["Dices con claridad qué sí puedes ofrecer y trasladas la petición a quien decide, con plazo.",
              "Le concedes la compensación para cerrar el caso.",
              "Le explicas la política interna de la empresa en detalle.",
              "Evitas el tema y te centras en la solución técnica."], a: 0,
          fb: "Firme y cordial: un «no» claro con una alternativa concreta sostiene mejor la relación que un sí que no puedes cumplir." },
        { q: "Resuelto el caso, ¿qué haces después?",
          o: ["Escribes para confirmar que está resuelto y anotas la causa para que no se repita.",
              "Cierras el ticket sin más: ya está resuelto.",
              "Pides una valoración de cinco estrellas.",
              "Esperas a que el cliente confirme por su cuenta."], a: 0,
          fb: "El seguimiento cierra el círculo y la nota interna evita el siguiente caso igual." }
      ]
    }
  ];
  /* Las preguntas se escriben con la respuesta correcta primero, para leerla
     junto a su explicación. Aquí se rotan las opciones con un desplazamiento
     fijo por pregunta: la correcta deja de ser siempre la primera y el reto se
     corrige igual, porque todo se calcula con q.a. */
  (function rota() {
    var off = [2, 0, 3, 1], i, j, k, p, n, o, out;
    for (i = 0; i < SB.retos.length; i++) {
      var qs = SB.retos[i].q;
      for (j = 0; j < qs.length; j++) {
        k = off[(i + j) % off.length];
        if (!k) continue;
        o = qs[j].o; n = o.length; out = [];
        for (p = 0; p < n; p++) out[(p + k) % n] = o[p];
        qs[j].o = out;
        qs[j].a = (qs[j].a + k) % n;
      }
    }
  })();

  SB.reto = function (id) {
    for (var i = 0; i < SB.retos.length; i++) if (SB.retos[i].id === id) return SB.retos[i];
    return null;
  };

  /* ------------------------------------------- candidatos de demostración */
  /* Perfiles inventados para la demo. No corresponden a personas reales. */
  function C(id, n, rol, ciudad, form, idiomas, disp, ins) {
    /* La puntuación por competencia se deriva de los retos resueltos: en la
       plataforma no existe nota sin reto corregido, así que los filtros y las
       barras del perfil solo manejan resultados verificados. */
    var sk = {}, i, r;
    for (i = 0; i < ins.length; i++) {
      r = ins[i].r;
      if (!(r in sk) || ins[i].s > sk[r]) sk[r] = ins[i].s;
    }
    return { id: id, n: n, rol: rol, ciudad: ciudad, form: form, idiomas: idiomas, disp: disp, sk: sk, ins: ins };
  }
  SB.pool = [
    C("c01", "Lina Hoffmann", "Analista de datos júnior", "Berlín", "Grado en Estadística · HU Berlin",
      "Alemán (nativo), inglés (C1)", "Inmediata",
      [{ r: "excel", lvl: 3, s: 94, f: "2026-11-18" }, { r: "sql", lvl: 2, s: 88, f: "2026-11-24" }]),
    C("c02", "Mateo Ferraro", "Marketing de contenidos", "Berlín", "Grado en Publicidad · Università di Bologna",
      "Italiano (nativo), inglés (C1), alemán (B1)", "En 1 mes",
      [{ r: "copy", lvl: 2, s: 91, f: "2026-11-21" }]),
    C("c03", "Amara Okafor", "Customer success júnior", "Hamburgo", "Grado en Lenguas Modernas · Lagos",
      "Inglés (nativo), alemán (B2)", "Inmediata",
      [{ r: "atencion", lvl: 2, s: 95, f: "2026-11-12" }, { r: "copy", lvl: 1, s: 73, f: "2026-11-15" }]),
    C("c04", "Jonas Weber", "Becario de operaciones", "Leipzig", "FH Leipzig · Administración de empresas",
      "Alemán (nativo), inglés (B2)", "En 3 meses",
      [{ r: "excel", lvl: 2, s: 81, f: "2026-10-30" }]),
    C("c05", "Priya Raman", "Desarrolladora de datos", "Berlín", "Máster en Informática · TU Berlin",
      "Inglés (C2), alemán (A2)", "Inmediata",
      [{ r: "sql", lvl: 3, s: 97, f: "2026-11-26" }]),
    C("c06", "Sofía Delgado", "Community manager", "Múnich", "Grado en Marketing · Universidad de Sevilla",
      "Español (nativo), inglés (C1), alemán (B1)", "En 1 mes",
      [{ r: "copy", lvl: 2, s: 86, f: "2026-11-19" }, { r: "atencion", lvl: 1, s: 80, f: "2026-11-20" }]),
    C("c07", "Tobias Lang", "Controller júnior", "Stuttgart", "Grado en Economía · Uni Stuttgart",
      "Alemán (nativo), inglés (B2)", "Inmediata",
      [{ r: "excel", lvl: 2, s: 89, f: "2026-11-05" }]),
    C("c08", "Yuki Tanaka", "Analista de negocio", "Berlín", "Máster en Business Analytics · Tokio",
      "Japonés (nativo), inglés (C1), alemán (A2)", "En 1 mes",
      [{ r: "excel", lvl: 2, s: 85, f: "2026-11-09" }, { r: "sql", lvl: 2, s: 79, f: "2026-11-23" }]),
    C("c09", "Nora Bachmann", "Soporte de producto", "Colonia", "FH Köln · Comunicación",
      "Alemán (nativo), inglés (C1)", "Inmediata",
      [{ r: "atencion", lvl: 2, s: 88, f: "2026-11-14" }]),
    C("c10", "Elias Mbeki", "Analista júnior", "Berlín", "Grado en Ingeniería Industrial · Ciudad del Cabo",
      "Inglés (nativo), alemán (B1)", "En 2 meses",
      [{ r: "sql", lvl: 2, s: 84, f: "2026-11-27" }]),
    C("c11", "Clara Vogt", "Redactora júnior", "Berlín", "Grado en Periodismo · FU Berlin",
      "Alemán (nativo), inglés (C1), francés (B2)", "Inmediata",
      [{ r: "copy", lvl: 3, s: 93, f: "2026-11-25" }]),
    C("c12", "Andrés Pérez", "Atención al cliente", "Berlín", "Ciclo superior · Comercio internacional",
      "Español (nativo), inglés (B2), alemán (B1)", "Inmediata",
      [{ r: "atencion", lvl: 2, s: 82, f: "2026-11-02" }])
  ];
  SB.cand = function (id) {
    for (var i = 0; i < SB.pool.length; i++) if (SB.pool[i].id === id) return SB.pool[i];
    return null;
  };
  SB.media = function (c) {
    var ks = c.ins.map(function (b) { return b.s; });
    if (!ks.length) return 0;
    return Math.round(ks.reduce(function (a, b) { return a + b; }, 0) / ks.length);
  };

  SB.vacantes = [
    { id: "v1", t: "Analista de datos júnior", eq: "Operaciones", loc: "Berlín · Híbrido", ret: ["excel", "sql"], cand: 7, est: "Abierta" },
    { id: "v2", t: "Becario de marketing de contenidos", eq: "Marketing", loc: "Berlín · Presencial", ret: ["copy"], cand: 4, est: "Abierta" },
    { id: "v3", t: "Agente de atención al cliente (EN/DE)", eq: "Customer care", loc: "Remoto · Alemania", ret: ["atencion"], cand: 5, est: "En revisión" }
  ];

  /* --------------------------------------------------------- interfaz app */
  var NAV = {
    candidato: [
      { g: "Mi cuenta" },
      { k: "resumen", t: "Resumen", i: "chart", h: "panel.html#resumen" },
      { k: "retos", t: "Catálogo de retos", i: "target", h: "retos.html" },
      { k: "resultados", t: "Resultados", i: "check", h: "panel.html#resultados" },
      { k: "insignias", t: "Mis insignias", i: "shield", h: "panel.html#insignias" },
      { g: "Oportunidades" },
      { k: "empleo", t: "Ofertas afines", i: "building", h: "panel.html#empleo" },
      { k: "cuenta", t: "Ajustes", i: "user", h: "panel.html#cuenta" }
    ],
    empresa: [
      { g: "Selección" },
      { k: "resumen", t: "Resumen", i: "chart", h: "panel.html#resumen" },
      { k: "buscar", t: "Buscar talento", i: "users", h: "panel.html#buscar" },
      { k: "guardados", t: "Guardados", i: "shield", h: "panel.html#guardados" },
      { k: "vacantes", t: "Vacantes", i: "target", h: "panel.html#vacantes" },
      { g: "Cuenta" },
      { k: "informes", t: "Informes", i: "up", h: "panel.html#informes" },
      { k: "suscripcion", t: "Suscripción", i: "euro", h: "panel.html#suscripcion" }
    ]
  };

  var wired = false;
  SB.shell = function (role, active) {
    var side = d.querySelector(".side .nav");
    if (!side) return;
    var items = NAV[role] || [], html = "", i, it;
    for (i = 0; i < items.length; i++) {
      it = items[i];
      if (it.g) { html += '<div class="grp">' + SB.esc(it.g) + "</div>"; continue; }
      var cnt = "";
      if (role === "empresa" && it.k === "guardados" && SB.state.guardados.length)
        cnt = '<span class="cnt">' + SB.state.guardados.length + "</span>";
      if (role === "candidato" && it.k === "insignias" && SB.state.insignias.length)
        cnt = '<span class="cnt">' + SB.state.insignias.length + "</span>";
      html += '<a class="nv' + (it.k === active ? " on" : "") + '" href="' + it.h + '"' +
        (it.k === active ? ' aria-current="page"' : "") + ">" + SB.ico(it.i) +
        "<span>" + SB.esc(it.t) + "</span>" + cnt + "</a>";
    }
    side.innerHTML = html;

    if (!wired) {
      wired = true;
      var tog = d.querySelector(".sidetog");
      if (tog) tog.addEventListener("click", function () {
        var on = d.body.classList.toggle("side-open");
        tog.setAttribute("aria-expanded", on ? "true" : "false");
      });
      d.addEventListener("keydown", function (e) {
        if (e.key === "Escape") d.body.classList.remove("side-open");
      });
      d.addEventListener("click", function (e) {
        if (d.body.classList.contains("side-open") && !e.target.closest(".side") && !e.target.closest(".sidetog"))
          d.body.classList.remove("side-open");
      });
    }

    var u = role === "candidato" ? SB.state.candidato : SB.state.empresa;
    var av = d.querySelector(".topbar .avatar");
    if (av && u) av.textContent = SB.ini(role === "candidato" ? u.nombre + " " + u.apellidos : u.empresa);
  };

  /* Sin cuenta de demo no hay panel: se vuelve al registro. */
  SB.guard = function (role, to) {
    var u = role === "candidato" ? SB.state.candidato : SB.state.empresa;
    if (!u) { w.location.replace(to || "registro.html"); return null; }
    return u;
  };

  /* ---------------------------------------------- comportamiento compartido */
  /* Acceso al panel desde el sitio público y desde cada área: si en este
     navegador ya hay una cuenta de demostración, los botones de la cabecera
     llevan a su panel en vez de repetir el alta. */
  function ctasPanel() {
    var cand = SB.state.candidato, emp = SB.state.empresa;
    if (!cand && !emp) return;
    var b = d.documentElement.getAttribute("data-base") || "";
    [].slice.call(d.querySelectorAll("[data-area]")).forEach(function (box) {
      var area = box.getAttribute("data-area");
      var cls = box.className.indexOf("mcta") >= 0 ? " btn-block" : " btn-sm";
      function btn(kind, href, txt) {
        return '<a class="btn btn-' + kind + cls + ' cta" href="' + b + href + '">' + txt + "</a>";
      }
      if (area === "candidato") {
        if (cand) box.innerHTML = btn("primary", "candidatos/panel.html", "Ir a mi panel");
      } else if (area === "empresa") {
        if (emp) box.innerHTML = btn("primary", "empresas/panel.html", "Ir al panel");
      } else {
        box.innerHTML =
          (cand ? btn("ghost", "candidatos/panel.html", "Mi panel")
                : btn("ghost", "candidatos/index.html", "Soy candidato")) +
          (emp ? btn("primary", "empresas/panel.html", "Panel de empresa")
               : btn("primary", "empresas/index.html", "Soy empresa"));
      }
    });
  }

  function shared() {
    d.documentElement.classList.remove("no-js");
    ctasPanel();

    /* revelado al hacer scroll */
    var rv = [].slice.call(d.querySelectorAll(".rv"));
    var calm = w.matchMedia && w.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!rv.length) { /* nada */ }
    else if (calm || !("IntersectionObserver" in w)) {
      rv.forEach(function (el) { el.classList.add("in"); });
    } else {
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
      }, { rootMargin: "0px 0px -8% 0px", threshold: 0.06 });
      rv.forEach(function (el) { io.observe(el); });
    }

    /* cabecera comercial */
    var hd = d.getElementById("siteHeader");
    if (hd) {
      var onScroll = function () { hd.classList.toggle("stuck", w.scrollY > 8); };
      onScroll(); w.addEventListener("scroll", onScroll, { passive: true });
    }

    /* menú móvil comercial */
    var burger = d.getElementById("burger"), mnav = d.getElementById("mnav");
    if (burger && mnav) {
      var hdr = burger.closest("header");
      var setNav = function (open) {
        if (open && hdr) {
          /* la barra pegajosa puede estar mas abajo de 0 si la demobar aun se ve:
             el panel empieza justo debajo para que no tape el primer enlace */
          var b = hdr.getBoundingClientRect().bottom;
          mnav.style.paddingTop = Math.max(92, Math.round(b) + 24) + "px";
        }
        d.body.classList.toggle("nav-open", open);
        burger.setAttribute("aria-expanded", open ? "true" : "false");
        burger.setAttribute("aria-label", open ? "Cerrar el menú" : "Abrir el menú");
        mnav.setAttribute("aria-hidden", open ? "false" : "true");
      };
      setNav(false);
      burger.addEventListener("click", function () { setNav(!d.body.classList.contains("nav-open")); });
      mnav.addEventListener("click", function (e) { if (e.target.closest("a")) setNav(false); });
      d.addEventListener("keydown", function (e) { if (e.key === "Escape") setNav(false); });
      if (w.matchMedia) w.matchMedia("(min-width:1041px)").addEventListener("change", function (e) {
        if (e.matches) setNav(false);
      });
    }

    /* borrar la demo */
    [].slice.call(d.querySelectorAll("[data-reset]")).forEach(function (b) {
      b.addEventListener("click", function (e) {
        e.preventDefault();
        SB.reset();
        SB.toast("Datos de la demostración borrados.");
        setTimeout(function () { w.location.href = b.getAttribute("data-reset") || "/"; }, 700);
      });
    });
  }

  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", shared);
  else shared();
})(window, document);
