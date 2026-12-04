/* ==========================================================
   AKONTI · Artículos del blog
   ----------------------------------------------------------
   Para publicar un artículo nuevo, copia uno de los bloques
   { ... } de abajo, pégalo de PRIMERO en la lista y cambia:
     slug     → identificador sin tildes ni espacios (va en la URL)
     titulo, resumen, categoria, fecha (AAAA-MM-DD), lectura
     portada  → "" (violeta), "alt" (azul) o "alt2" (magenta)
     cuerpo   → el texto en HTML (<p>, <h2>, <ul><li>…)
   Guarda el archivo y súbelo al hosting. Listo.
   ========================================================== */
window.AKONTI_POSTS = [
  {
    slug: "cierre-contable-fin-de-ano",
    titulo: "Checklist para un cierre contable de fin de año sin sustos",
    resumen: "Diciembre llega rápido. Estos son los puntos que revisamos con nuestros clientes antes de cerrar el ejercicio.",
    categoria: "Contabilidad",
    fecha: "2026-12-04",
    lectura: "5 min",
    autor: "Equipo Akonti",
    portada: "",
    cuerpo: `
      <p>El cierre de año no empieza el 31 de diciembre: empieza semanas antes, cuando todavía hay tiempo de corregir. Esta es la lista que usamos en Akonti para que enero no sea una carrera.</p>
      <h2>1. Conciliaciones al día</h2>
      <p>Bancos, cartera, proveedores y anticipos. Cada partida sin identificar en diciembre se vuelve un problema en la declaración de renta.</p>
      <h2>2. Inventarios y activos fijos</h2>
      <ul>
        <li>Programa el conteo físico y documenta las diferencias.</li>
        <li>Revisa depreciaciones, bajas y posibles deterioros.</li>
      </ul>
      <h2>3. Facturación electrónica y soportes</h2>
      <p>Valida que todo lo facturado esté aceptado y que tus costos y gastos tengan soporte válido (factura electrónica o documento soporte). Sin soporte, no hay deducción.</p>
      <h2>4. Provisiones y estimaciones</h2>
      <p>Prestaciones sociales, cuentas de difícil cobro, garantías. Registrarlas a tiempo refleja la realidad del negocio.</p>
      <h2>5. Mira el impuesto antes de que llegue</h2>
      <p class="callout">Una proyección de renta en noviembre o diciembre todavía permite tomar decisiones: inversiones, donaciones, aportes voluntarios o el momento de ciertas compras. En marzo ya es tarde.</p>
      <p>¿Quieres que revisemos tu cierre? Escríbenos y lo miramos contigo.</p>
    `
  },
  {
    slug: "debo-declarar-renta",
    titulo: "¿Tengo que declarar renta? Cómo saberlo en 3 minutos",
    resumen: "Patrimonio, ingresos, consumos con tarjeta, compras y consignaciones: los cinco topes que definen si estás obligado.",
    categoria: "Tributario",
    fecha: "2026-11-20",
    lectura: "4 min",
    autor: "Equipo Akonti",
    portada: "alt",
    cuerpo: `
      <p>Como persona natural residente en Colombia, debes declarar si superas <strong>cualquiera</strong> de estos topes durante el año gravable. Basta con uno solo.</p>
      <ul>
        <li><strong>Patrimonio bruto</strong> al 31 de diciembre superior a 4.500 UVT.</li>
        <li><strong>Ingresos brutos</strong> iguales o superiores a 1.400 UVT.</li>
        <li><strong>Consumos con tarjeta de crédito</strong> superiores a 1.400 UVT.</li>
        <li><strong>Compras y consumos totales</strong> superiores a 1.400 UVT.</li>
        <li><strong>Consignaciones, depósitos o inversiones</strong> superiores a 1.400 UVT.</li>
      </ul>
      <p class="callout">Los topes se miden en UVT (Unidad de Valor Tributario). Para pasarlos a pesos, multiplica por el valor de la UVT del año gravable que estás declarando, que fija la DIAN cada año.</p>
      <h2>Ojo con estos casos</h2>
      <p>Ser responsable de IVA también te obliga a declarar, aunque no superes los topes. Y aunque no estés obligado, declarar puede convenirte si te practicaron retenciones que podrías recuperar.</p>
      <h2>¿Y si sí debo declarar?</h2>
      <p>Para eso creamos <a href="https://www.declarago.com/" target="_blank" rel="noopener">DeclaraGo</a>: subes tus documentos, la IA los organiza y un contador de Akonti revisa todo antes de presentarlo.</p>
    `
  },
  {
    slug: "ia-en-la-contabilidad",
    titulo: "IA en la contabilidad: herramienta, no reemplazo",
    resumen: "La inteligencia artificial ya clasifica soportes y detecta inconsistencias. ¿Qué cambia para el contador? Más de lo que crees, y para bien.",
    categoria: "Tendencias",
    fecha: "2026-11-06",
    lectura: "6 min",
    autor: "Equipo Akonti",
    portada: "alt2",
    cuerpo: `
      <p>Cada semana aparece una nueva herramienta que promete "automatizar la contabilidad". La pregunta que más nos hacen colegas y estudiantes es directa: ¿nos va a reemplazar?</p>
      <h2>Lo que la IA ya hace bien</h2>
      <ul>
        <li>Leer y clasificar facturas, extractos y certificados.</li>
        <li>Detectar duplicados, saltos de consecutivo y cifras atípicas.</li>
        <li>Preparar borradores de conciliaciones y reportes.</li>
      </ul>
      <h2>Lo que sigue siendo del contador</h2>
      <p>Interpretar la norma para un caso concreto, entender el negocio, decidir entre alternativas tributarias, firmar y responder. El criterio profesional no se automatiza.</p>
      <p class="callout">En Akonti usamos IA para quitarle horas a la digitación y dárselas al análisis. El resultado: clientes mejor asesorados y contadores con un trabajo más interesante.</p>
      <h2>Cómo empezar</h2>
      <p>Escoge una tarea repetitiva (por ejemplo, organizar soportes), prueba una herramienta durante un mes y mide cuánto tiempo te ahorra. Revisa siempre el resultado y protege los datos de tus clientes.</p>
      <p>¿Te interesa el tema? Síguenos en <a href="https://www.instagram.com/akonti.co/" target="_blank" rel="noopener">@akonti.co</a>: compartimos herramientas y casos reales.</p>
    `
  }
];

/* ---------- Utilidades de render (no hace falta tocarlas) ---------- */
(function () {
  const MESES = ["ene","feb","mar","abr","may","jun","jul","ago","sep","oct","nov","dic"];
  function fecha(iso) {
    const [y, m, d] = iso.split("-").map(Number);
    return d + " " + MESES[m - 1] + " " + y;
  }
  function esc(s) {
    return String(s).replace(/[&<>"]/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;" }[c]));
  }
  function card(p, extraClass) {
    return `<a class="post ${extraClass || ""}" href="blog.html?post=${encodeURIComponent(p.slug)}">
      <div class="post-cover ${p.portada}"><span class="tag">${esc(p.categoria)}</span></div>
      <div class="post-body">
        <h3>${esc(p.titulo)}</h3>
        <p>${esc(p.resumen)}</p>
        <div class="post-meta"><span>${fecha(p.fecha)} · ${esc(p.lectura)}</span><b>Leer →</b></div>
      </div>
    </a>`;
  }
  window.AkontiBlog = { card, fecha, esc };

  // Portada: los 3 más recientes
  const home = document.getElementById("home-posts");
  if (home) {
    home.innerHTML = window.AKONTI_POSTS.slice(0, 3).map(p => card(p, "reveal")).join("");
  }
})();
