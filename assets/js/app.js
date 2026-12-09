/* =========================================================
   NOMAKIT · Lógica común (cabecera, menú, footer y páginas)
   ========================================================= */

const qs = new URLSearchParams(location.search);
const $ = (s, el = document) => el.querySelector(s);
const eur = (n) => n.toLocaleString("es-ES", { style: "currency", currency: "EUR" });
const catBySlug = (s) => CATEGORIES.find((c) => c.slug === s);
const colBySlug = (s) => COLLECTIONS.find((c) => c.slug === s);
const tagClass = (t) => "tag tag--" + t.toLowerCase().replace(/\s+/g, "-");

/* ---------- Cabecera + mega menú ---------- */
function renderHeader() {
  const currentCat = qs.get("c");
  // Un desplegable por categoría: subcategorías + foto + productos destacados de esa categoría
  const navItems = CATEGORIES.map((c) => {
    const top = PRODUCTS.filter((p) => p.cat === c.slug && p.img).slice(0, 2);
    const feat = (top.length ? top : PRODUCTS.filter((p) => p.cat === c.slug).slice(0, 2))
      .map((p) => `<a class="mega__prod" href="producto.html?id=${p.id}">
          ${p.img ? `<img src="${p.img}-sm.webp" alt="" loading="lazy">` : `<span>${c.icon}</span>`}
          <span><strong>${p.name}</strong><em>${eur(p.price)}</em></span></a>`).join("");
    return `
    <li class="has-mega">
      <a class="${c.slug === currentCat ? "is-current" : ""}" href="categoria.html?c=${c.slug}">${c.short}</a>
      <div class="mega"><div class="container mega__grid">
        <div class="mega__subs">
          <a class="mega__head" href="categoria.html?c=${c.slug}">${c.name}</a>
          <ul>${c.subs.map((s) => `<li><a href="categoria.html?c=${c.slug}&s=${s.slug}">${s.name}</a></li>`).join("")}</ul>
          <a class="mega__all" href="categoria.html?c=${c.slug}">Ver todo ${c.short.toLowerCase()} →</a>
        </div>
        <div class="mega__feat"><p class="mega__label">Destacados</p>${feat}</div>
        <a class="mega__img" href="categoria.html?c=${c.slug}"><img src="${c.img}-sm.webp" alt="" loading="lazy" style="object-position:${c.pos}"><span>${c.desc}</span></a>
      </div></div>
    </li>`;
  }).join("");

  // Desplegable de Top Sellers: los productos más vendidos con foto
  const tops = PRODUCTS.filter((p) => p.tags.includes("Top Seller")).sort((a, b) => b.reviews - a.reviews);
  const topItem = `
    <li class="has-mega">
      <a class="mainnav__top ${qs.get("col") === "mas-vendidos" ? "is-current" : ""}" href="categoria.html?col=mas-vendidos">★ Top Sellers</a>
      <div class="mega"><div class="container">
        <div class="mega__tophead"><span class="mega__head">Lo que más se llevan a la ruta</span><a class="mega__all" href="categoria.html?col=mas-vendidos">Ver todos los Top Sellers →</a></div>
        <div class="mega__tops">${tops.slice(0, 5).map((p, i) => `
          <a class="mega__topcard" href="producto.html?id=${p.id}">
            <span class="mega__rank">${i + 1}</span>
            ${p.img ? `<img src="${p.img}-sm.webp" alt="" loading="lazy">` : `<span class="mega__noimg">${catBySlug(p.cat).icon}</span>`}
            <strong>${p.name}</strong>${p.desc ? `<span class="mega__desc">${p.desc}</span>` : ""}<em>★ ${p.rating.toString().replace(".", ",")} · ${eur(p.price)}</em>
          </a>`).join("")}</div>
      </div></div>
    </li>`;

  const drawerCats = CATEGORIES.map(
    (c) => `
    <details class="drawer__cat" ${c.slug === currentCat ? "open" : ""}>
      <summary><span>${c.icon}</span> ${c.name}</summary>
      <a class="drawer__all" href="categoria.html?c=${c.slug}">Ver todo ${c.short.toLowerCase()}</a>
      ${c.subs.map((s) => `<a href="categoria.html?c=${c.slug}&s=${s.slug}">${s.name}</a>`).join("")}
    </details>`
  ).join("");

  $("#site-header").innerHTML = `
  <div class="topbar">Envío gratis desde 49 € · Devoluciones 30 días · Atención por WhatsApp</div>
  <header class="header">
    <div class="header__row container">
      <button class="icon-btn header__burger" aria-label="Abrir menú" id="open-drawer">☰</button>
      <a class="logo" href="index.html">NOMA<span>KIT</span></a>
      <form class="search" action="categoria.html" role="search">
        <input type="search" name="q" placeholder="Busca: ducha portátil, mesa plegable…" aria-label="Buscar productos">
        <button aria-label="Buscar">🔍</button>
      </form>
      <nav class="header__icons" aria-label="Cuenta">
        <a class="icon-btn" href="info.html?p=cuenta" aria-label="Mi cuenta">👤</a>
        <a class="icon-btn" href="info.html?p=favoritos" aria-label="Favoritos">♡</a>
        <a class="icon-btn cart" href="info.html?p=carrito" aria-label="Carrito">🛒<span>0</span></a>
      </nav>
    </div>
    <nav class="mainnav" aria-label="Categorías">
      <ul class="container mainnav__list">
        ${navItems}
        ${topItem}
        <li><a class="${qs.get("col") === "novedades" ? "is-current" : ""}" href="categoria.html?col=novedades">Novedades</a></li>
        <li><a class="mainnav__accent ${qs.get("col") === "kits" ? "is-current" : ""}" href="categoria.html?col=kits">Kits</a></li>
        <li><a class="mainnav__sale ${qs.get("col") === "ofertas" ? "is-current" : ""}" href="categoria.html?col=ofertas">Ofertas</a></li>
        <li class="mainnav__right"><a href="info.html?p=blog">Guías y blog</a></li>
      </ul>
    </nav>
  </header>

  <div class="drawer" id="drawer" aria-hidden="true">
    <div class="drawer__panel">
      <div class="drawer__top"><a class="logo" href="index.html">NOMA<span>KIT</span></a><button class="icon-btn" id="close-drawer" aria-label="Cerrar">✕</button></div>
      <a class="drawer__link drawer__top" href="categoria.html?col=mas-vendidos">★ Top Sellers</a>
      <p class="drawer__label">Categorías</p>
      ${drawerCats}
      <p class="drawer__label">Colecciones</p>
      ${COLLECTIONS.filter((c) => c.slug !== "mas-vendidos").map((c) => `<a class="drawer__link" href="categoria.html?col=${c.slug}">${c.name}</a>`).join("")}
      <p class="drawer__label">Más</p>
      <a class="drawer__link" href="info.html?p=nosotros">Nuestra historia</a>
      <a class="drawer__link" href="info.html?p=blog">Guías y blog</a>
      <a class="drawer__link" href="info.html?p=contacto">Atención al cliente</a>
    </div>
  </div>`;

  const drawer = $("#drawer");
  $("#open-drawer").onclick = () => drawer.classList.add("is-open");
  $("#close-drawer").onclick = () => drawer.classList.remove("is-open");
  drawer.onclick = (e) => e.target === drawer && drawer.classList.remove("is-open");

  // Desplegables con retardo (evita parpadeos al pasar el ratón de un menú a otro)
  let t;
  const items = document.querySelectorAll(".has-mega");
  const closeAll = () => items.forEach((x) => x.classList.remove("is-open"));
  items.forEach((li) => {
    li.addEventListener("mouseenter", () => {
      clearTimeout(t);
      const anyOpen = [...items].some((x) => x.classList.contains("is-open"));
      t = setTimeout(() => { closeAll(); li.classList.add("is-open"); }, anyOpen ? 80 : 200);
    });
    li.addEventListener("mouseleave", () => { clearTimeout(t); t = setTimeout(closeAll, 300); });
  });
}

/* ---------- Footer completo ---------- */
function renderFooter() {
  $("#site-footer").innerHTML = `
  <section class="trust container">
    <div><strong>🚚 Envío 24/48 h</strong><span>Gratis desde 49 € en península</span></div>
    <div><strong>↩️ 30 días</strong><span>Devolución sin preguntas</span></div>
    <div><strong>🔒 Pago seguro</strong><span>Tarjeta, Bizum, PayPal</span></div>
    <div><strong>⭐ 4,7/5</strong><span>+2.000 opiniones verificadas</span></div>
  </section>
  <section class="newsletter">
    <div class="container newsletter__inner">
      <div><h3>Únete a la ruta</h3><p>Guías de vida en furgo, rutas y un 10 % en tu primer pedido.</p></div>
      <form onsubmit="event.preventDefault()"><input type="email" placeholder="tu@email.com" aria-label="Email"><button class="btn">Suscribirme</button></form>
    </div>
  </section>
  <footer class="footer">
    <div class="container footer__grid">
      <div><a class="logo logo--light" href="index.html">NOMA<span>KIT</span></a><p>${BRAND.propuesta}</p><p class="social">Instagram · TikTok · YouTube · Pinterest</p></div>
      <div><h4>Tienda</h4>${CATEGORIES.map((c) => `<a href="categoria.html?c=${c.slug}">${c.name}</a>`).join("")}</div>
      <div><h4>Ayuda</h4>
        <a href="info.html?p=envios">Envíos</a><a href="info.html?p=devoluciones">Devoluciones</a>
        <a href="info.html?p=faq">Preguntas frecuentes</a><a href="info.html?p=contacto">Atención al cliente</a></div>
      <div><h4>NOMAKIT</h4>
        <a href="info.html?p=nosotros">Nuestra historia</a><a href="info.html?p=blog">Guías de compra y blog</a>
        <a href="info.html?p=fidelizacion">Club Nómada</a><a href="investigacion.html">Investigación (tarea)</a></div>
    </div>
    <div class="container footer__legal">
      <span>© 2026 NOMAKIT · Proyecto académico (marca ficticia)</span>
      <span><a href="info.html?p=privacidad">Privacidad</a> · <a href="info.html?p=cookies">Cookies</a> · <a href="info.html?p=aviso-legal">Aviso legal</a></span>
    </div>
  </footer>`;
}

/* ---------- Tarjeta de producto ---------- */
function productCard(p) {
  const c = catBySlug(p.cat);
  const icon = c ? c.icon : "🎒";
  return `
  <article class="card">
    <a href="producto.html?id=${p.id}" class="card__img" aria-label="${p.name}">
      ${p.img ? `<img src="${p.img}-sm.webp" srcset="${p.img}-sm.webp 400w, ${p.img}.webp 800w" sizes="(min-width:960px) 280px, 50vw" alt="${p.name}" loading="lazy">` : `<span class="card__icon">${icon}</span>`}
      <div class="card__tags">${p.tags.map((t) => `<span class="${tagClass(t)}">${t}</span>`).join("")}</div>
    </a>
    <div class="card__body">
      <a href="producto.html?id=${p.id}" class="card__name">${p.name}</a>
      ${p.desc ? `<p class="card__desc">${p.desc}</p>` : ""}
      <div class="card__rating">★ ${p.rating.toString().replace(".", ",")} <span>(${p.reviews})</span></div>
      <div class="card__price">${eur(p.price)} ${p.oldPrice ? `<s>${eur(p.oldPrice)}</s>` : ""}</div>
    </div>
  </article>`;
}

/* ---------- HOME ---------- */
function renderHome() {
  $("#home-cats").innerHTML = CATEGORIES.map(
    (c) => `
    <a class="cat-tile" href="categoria.html?c=${c.slug}">
      <img src="${c.img}-sm.webp" srcset="${c.img}-sm.webp 450w, ${c.img}.webp 900w" sizes="(min-width:960px) 230px, 50vw" alt="${c.name} para furgoneta camper" loading="lazy" style="object-position:${c.pos}">
      <div class="cat-tile__txt"><strong>${c.name}</strong><span>${c.subs.length} subcategorías</span></div>
    </a>`
  ).join("");
  $("#home-top").innerHTML = PRODUCTS.filter((p) => p.tags.includes("Top Seller")).slice(0, 4).map(productCard).join("");
  $("#home-new").innerHTML = PRODUCTS.filter((p) => p.tags.includes("Nuevo")).slice(0, 4).map(productCard).join("");
}

/* ---------- PLP / Categoría ---------- */
function renderCategory() {
  const c = catBySlug(qs.get("c"));
  const col = colBySlug(qs.get("col"));
  const sub = qs.get("s");
  const q = (qs.get("q") || "").trim().toLowerCase();

  let title, intro, list, filterKeys, crumbs;
  if (c) {
    const subObj = c.subs.find((s) => s.slug === sub);
    title = subObj ? subObj.name : c.name;
    intro = c.seo;
    list = PRODUCTS.filter((p) => p.cat === c.slug && (!subObj || p.sub === subObj.slug));
    filterKeys = c.filters;
    crumbs = [`<a href="categoria.html?c=${c.slug}">${c.name}</a>`].concat(subObj ? [subObj.name] : []);
    document.title = `${title} · NOMAKIT`;

    // Subcategorías como contenido principal (arriba del todo)
    const banner = $("#plp-banner");
    banner.innerHTML = `<img src="${c.img}.webp" alt="${c.name} en una furgoneta camper" style="object-position:${c.pos}">`;
    banner.hidden = false;
    $("#subcats").innerHTML = c.subs
      .map(
        (s) => `<a class="chip ${s.slug === sub ? "is-current" : ""}" href="categoria.html?c=${c.slug}&s=${s.slug}">
          <img class="chip__thumb" src="${c.img}-sm.webp" alt="" style="object-position:${c.pos}">${s.name}</a>`
      )
      .join("");
  } else if (col) {
    title = col.name;
    intro = "Selección transversal de productos de todas las categorías.";
    list = PRODUCTS.filter((p) => p.tags.includes(col.tag) || (col.slug === "kits" && p.cat === "kits") || (col.slug === "ofertas" && p.oldPrice));
    filterKeys = ["precio", "peso", "compatibilidad"];
    crumbs = [col.name];
    $("#subcats").innerHTML = CATEGORIES.map((k) => `<a class="chip" href="categoria.html?c=${k.slug}"><img class="chip__thumb" src="${k.img}-sm.webp" alt="" style="object-position:${k.pos}">${k.name}</a>`).join("");
  } else {
    title = q ? `Resultados para “${qs.get("q")}”` : "Todos los productos";
    intro = q ? "Resultados del buscador (demo)." : "Todo el catálogo NOMAKIT.";
    list = PRODUCTS.filter((p) => !q || p.name.toLowerCase().includes(q));
    filterKeys = ["precio", "peso", "compatibilidad"];
    crumbs = [title];
    $("#subcats").innerHTML = CATEGORIES.map((k) => `<a class="chip" href="categoria.html?c=${k.slug}"><img class="chip__thumb" src="${k.img}-sm.webp" alt="" style="object-position:${k.pos}">${k.name}</a>`).join("");
  }

  $("#crumbs").innerHTML = `<a href="index.html">Inicio</a> / ${crumbs.join(" / ")}`;
  $("#plp-title").textContent = title;
  $("#plp-intro").textContent = intro;
  $("#plp-count").textContent = `${list.length} productos`;
  $("#plp-sort").innerHTML = SORTS.map((s) => `<option>${s}</option>`).join("");

  $("#filters").innerHTML =
    filterKeys
      .map((k) => {
        const f = FILTERS[k];
        return `<details class="filter" open><summary>${f.name}</summary>
          ${f.options.map((o) => `<label><input type="checkbox"> ${o}</label>`).join("")}</details>`;
      })
      .join("") +
    `<details class="filter" open><summary>Valoración</summary><label><input type="checkbox"> ★ 4 o más</label></details>
     <details class="filter"><summary>Disponibilidad</summary><label><input type="checkbox"> En stock</label><label><input type="checkbox"> Envío 24 h</label></details>`;

  $("#grid").innerHTML = list.length ? list.map(productCard).join("") : `<p class="empty">Aún no hay productos en esta sección (estructura en construcción).</p>`;

  // Bloque SEO al final de la categoría
  $("#plp-seo").innerHTML = c
    ? `<h2>Guía rápida: cómo elegir ${c.name.toLowerCase()} para tu furgo</h2>
       <p>${c.desc} Antes de comprar, mide el hueco disponible, revisa el peso total que añadirás al vehículo y comprueba la compatibilidad con tu modelo de furgoneta. Usa los filtros de <em>medidas plegado</em> y <em>compatible con</em> para acotar.</p>
       <p><a href="info.html?p=blog">Leer la guía completa →</a></p>`
    : "";

  // Filtros móviles
  $("#open-filters").onclick = () => $(".plp__aside").classList.add("is-open");
  $("#close-filters").onclick = () => $(".plp__aside").classList.remove("is-open");
}

/* ---------- PDP (esqueleto) ---------- */
function renderProduct() {
  const p = PRODUCTS.find((x) => x.id === +qs.get("id")) || PRODUCTS[0];
  const c = catBySlug(p.cat);
  const s = c && c.subs.find((x) => x.slug === p.sub);
  document.title = `${p.name} · NOMAKIT`;
  $("#crumbs").innerHTML = `<a href="index.html">Inicio</a> / ${c ? `<a href="categoria.html?c=${c.slug}">${c.name}</a> / ` : ""}${s ? `<a href="categoria.html?c=${c.slug}&s=${s.slug}">${s.name}</a> / ` : ""}${p.name}`;
  $("#pdp").innerHTML = `
    <div class="pdp__gallery"><div class="pdp__main">${p.img ? `<img src="${p.img}.webp" alt="${p.name}">` : (c ? c.icon : "🎒")}</div>
      <div class="pdp__thumbs"><span>Foto</span><span>Foto</span><span>Vídeo</span><span>En la furgo</span></div></div>
    <div class="pdp__info">
      <div class="card__tags">${p.tags.map((t) => `<span class="${tagClass(t)}">${t}</span>`).join("")}</div>
      <h1>${p.name}</h1>
      <div class="card__rating">★ ${p.rating.toString().replace(".", ",")} <span>(${p.reviews} opiniones)</span></div>
      <div class="pdp__price">${eur(p.price)} ${p.oldPrice ? `<s>${eur(p.oldPrice)}</s>` : ""}</div>
      <p class="pdp__short">${p.desc || "[Descripción corta orientada a beneficios: qué problema resuelve en la furgo.]"}</p>
      ${p.colors ? `<div class="pdp__variants"><span>Color: <strong id="color-name">${p.colors[0]}</strong></span>
        <div class="pdp__swatches">${p.colors.map((col, i) => `<button type="button" class="sw ${i === 0 ? "is-active" : ""}" style="background:${COLORS[col]}" data-color="${col}" aria-label="${col}" aria-pressed="${i === 0}"></button>`).join("")}</div></div>` : ""}
      <button class="btn btn--block">Añadir al carrito</button>
      <ul class="pdp__ship"><li>🚚 Envío 24/48 h · gratis desde 49 €</li><li>↩️ 30 días de devolución</li>${p.specs ? "" : "<li>📐 Medidas plegado: [__ × __ cm] · Peso: [__ kg]</li>"}</ul>
      <details open><summary>Descripción</summary><p>${p.long || "[Descripción larga: materiales, uso, medidas abierto/plegado, compatibilidad.]"}</p></details>
      ${p.specs ? `<details open><summary>Medidas y características</summary><ul class="pdp__specs">${p.specs.map((x) => { const [k, ...v] = x.split(": "); return v.length ? `<li><span>${k}</span><strong>${v.join(": ")}</strong></li>` : `<li><span>${x}</span></li>`; }).join("")}</ul></details>` : ""}
      <details><summary>Envíos y devoluciones</summary><p>[Resumen de la política.]</p></details>
    </div>`;
  // Selector de color: marca la variante elegida y cambia la foto si existe una para ese color
  document.querySelectorAll(".sw").forEach((b) =>
    b.addEventListener("click", () => {
      document.querySelectorAll(".sw").forEach((x) => { x.classList.remove("is-active"); x.setAttribute("aria-pressed", "false"); });
      b.classList.add("is-active"); b.setAttribute("aria-pressed", "true");
      $("#color-name").textContent = b.dataset.color;
      const v = p.variantImgs && p.variantImgs[b.dataset.color];
      const img = $(".pdp__main img");
      if (img) img.src = (v || p.img) + ".webp";
    })
  );
  $("#related").innerHTML = PRODUCTS.filter((x) => x.cat === p.cat && x.id !== p.id).slice(0, 4).map(productCard).join("");
}

/* ---------- Páginas informativas (esqueleto) ---------- */
const INFO = {
  envios: ["Política de envíos", "Plazos, costes por zona, envíos a Canarias/Baleares y seguimiento."],
  devoluciones: ["Política de devoluciones", "30 días, cómo tramitar una devolución y reembolsos."],
  faq: ["Preguntas frecuentes", "¿Es compatible con mi furgo? ¿Cuánto pesa plegado? ¿Funciona a 12 V?"],
  contacto: ["Atención al cliente", "WhatsApp, email, formulario y horario."],
  privacidad: ["Política de privacidad", "Texto legal (RGPD)."],
  cookies: ["Política de cookies", "Texto legal y configuración."],
  "aviso-legal": ["Aviso legal", "Datos del titular (ficticio)."],
  nosotros: ["Nuestra historia", "Historia de la marca, valores, proceso de selección de producto, equipo e impacto ambiental."],
  blog: ["Guías y blog", "Guías de compra, rutas, tutoriales y contenido UGC de la comunidad."],
  fidelizacion: ["Club Nómada", "Programa de fidelización: puntos, ventajas y referidos."],
  cuenta: ["Mi cuenta", "Acceso / registro."],
  favoritos: ["Favoritos", "Lista de deseos."],
  carrito: ["Carrito", "Resumen del pedido y checkout."],
};
function renderInfo() {
  if (qs.get("p") === "nosotros") return renderNosotros();
  const [t, d] = INFO[qs.get("p")] || ["Página", "En construcción."];
  document.title = `${t} · NOMAKIT`;
  $("#crumbs").innerHTML = `<a href="index.html">Inicio</a> / ${t}`;
  $("#info").innerHTML = `<h1>${t}</h1><p class="muted">Contenido previsto: ${d}</p><div class="placeholder">Página pendiente de desarrollar en la siguiente fase.</div>`;
}

/* ---------- Nuestra historia (contenido de marca) ---------- */
function renderNosotros() {
  document.title = "Nuestra historia · NOMAKIT";
  $("#crumbs").innerHTML = `<a href="index.html">Inicio</a> / Nuestra historia`;
  $("#info").innerHTML = `
    <div class="about__hero"><img src="assets/img/historia.webp" alt="Dos amigos sentados en la parte trasera de su furgoneta mirando el mar al atardecer"></div>
    <div class="about">
      <p class="story__kicker">Nuestra historia</p>
      <h1>Todo empezó con una ducha que no funcionaba</h1>
      <p class="about__lead">El primer verano en furgo nos llevamos de todo: tres sillas que no cabían, una ducha que perdía más agua de la que echaba y cajas que acababan por el suelo en cada curva. Volvimos con una lista de lo que sí funcionaba y otra, bastante más larga, de lo que no.</p>
      <p>Con esa lista nació NOMAKIT: una tienda con solo lo que ocupa poco, pesa poco y aguanta mucho. Cada producto lo probamos viviendo en la furgo antes de venderlo. Si no pasa la prueba de una semana en ruta, no entra en el catálogo.</p>
      <h2>Lo que nos importa</h2>
      <div class="about__values">
        <div><strong>📐 Pensado al centímetro</strong><span>Indicamos medidas plegado y peso de todo, porque en una furgo cada centímetro cuenta.</span></div>
        <div><strong>🛣️ Probado en ruta</strong><span>Nada entra en el catálogo sin haber pasado una semana de uso real en la furgo.</span></div>
        <div><strong>🌱 Menos, pero mejor</strong><span>Productos duraderos y reparables, para comprar una vez y no cada verano.</span></div>
      </div>
      <h2>Cómo elegimos cada producto</h2>
      <ol class="about__steps">
        <li><strong>Lo detectamos:</strong> escuchamos a la comunidad. ¿Qué te falta, qué se te rompe, qué no te cabe?</li>
        <li><strong>Lo probamos:</strong> una semana en ruta, con lluvia, arena y baches incluidos.</li>
        <li><strong>Lo medimos:</strong> peso, medidas abierto y plegado y compatibilidad con cada modelo de furgo.</li>
        <li><strong>Lo contamos tal cual:</strong> lo bueno y lo menos bueno, con humor y sin letra pequeña.</li>
      </ol>
      <h2>Impacto</h2>
      <p>Enviamos en cajas de cartón reciclado y sin plástico, reparamos antes de sustituir y destinamos el 1&nbsp;% de cada venta a la limpieza de playas y espacios naturales donde solemos parar.</p>
      <p class="muted" style="margin-top:28px">NOMAKIT es una marca ficticia creada para un proyecto académico.</p>
    </div>`;
}

/* ---------- Arranque ---------- */
renderHeader();
renderFooter();
const page = document.body.dataset.page;
({ home: renderHome, categoria: renderCategory, producto: renderProduct, info: renderInfo }[page] || (() => {}))();
