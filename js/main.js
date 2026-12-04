/* ==========================================================
   AKONTI · Navegación horizontal y utilidades
   ========================================================== */
(function () {
  const topbar = document.querySelector(".topbar");
  const toggle = document.querySelector(".menu-toggle");
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // Menú móvil
  if (toggle) {
    toggle.addEventListener("click", () => {
      const open = topbar.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open);
    });
  }

  // Formulario → WhatsApp (sin servidor)
  const form = document.getElementById("wa-form");
  if (form) {
    form.addEventListener("submit", e => {
      e.preventDefault();
      const f = new FormData(form);
      const lines = [
        "Hola Akonti, soy " + f.get("nombre") + (f.get("empresa") ? " de " + f.get("empresa") : "") + ".",
        "Me interesa: " + f.get("servicio") + ".",
        f.get("mensaje") ? f.get("mensaje") : ""
      ].filter(Boolean);
      window.open("https://wa.me/573112528699?text=" + encodeURIComponent(lines.join("\n")), "_blank", "noopener");
    });
  }

  const track = document.getElementById("track");
  if (!track) return; // página del blog: aquí termina

  const panels = Array.from(track.querySelectorAll(".panel"));
  const links = Array.from(document.querySelectorAll(".mainnav a"));
  const prev = document.getElementById("prev");
  const next = document.getElementById("next");
  const cur = document.getElementById("cur");
  const tot = document.getElementById("tot");
  const bar = document.getElementById("bar");
  const ptitle = document.getElementById("ptitle");
  const pad = n => String(n).padStart(2, "0");
  let index = 0;
  tot.textContent = pad(panels.length);

  function go(i, smooth = true) {
    i = Math.max(0, Math.min(panels.length - 1, i));
    track.scrollTo({ left: panels[i].offsetLeft, behavior: smooth ? "smooth" : "auto" });
  }

  function setActive(i) {
    if (i === index && panels[i].classList.contains("in")) return;
    index = i;
    const p = panels[i];
    p.classList.add("in");
    links.forEach((a, k) => a.classList.toggle("active", k === i));
    cur.textContent = pad(i + 1);
    ptitle.textContent = p.dataset.title;
    bar.style.width = ((i + 1) / panels.length) * 100 + "%";
    prev.disabled = i === 0;
    next.disabled = i === panels.length - 1;
    const dark = p.classList.contains("panel-dark");
    topbar.classList.toggle("on-dark", dark);
    topbar.classList.toggle("on-light", !dark);
    history.replaceState(null, "", "#" + p.id);
  }

  // Detecta el panel visible
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (en.isIntersecting && en.intersectionRatio > 0.55) setActive(panels.indexOf(en.target));
    });
  }, { root: track, threshold: [0.55] });
  panels.forEach(p => io.observe(p));

  // Clic en cualquier elemento con data-go
  document.querySelectorAll("[data-go]").forEach(el => {
    el.addEventListener("click", e => {
      e.preventDefault();
      go(Number(el.dataset.go));
      topbar.classList.remove("open");
    });
  });
  prev.addEventListener("click", () => go(index - 1));
  next.addEventListener("click", () => go(index + 1));

  // Rueda del mouse: vertical → horizontal (respeta scroll interno del panel)
  let lock = false;
  track.addEventListener("wheel", e => {
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return; // trackpad horizontal: nativo
    if (e.target.closest(".cards") && e.shiftKey) return;
    const p = panels[index];
    const canDown = p.scrollTop + p.clientHeight < p.scrollHeight - 2;
    const canUp = p.scrollTop > 2;
    if ((e.deltaY > 0 && canDown) || (e.deltaY < 0 && canUp)) return; // deja hacer scroll interno
    e.preventDefault();
    if (lock || Math.abs(e.deltaY) < 8) return;
    lock = true;
    go(index + (e.deltaY > 0 ? 1 : -1));
    setTimeout(() => (lock = false), 900);
  }, { passive: false });

  // Teclado
  document.addEventListener("keydown", e => {
    if (e.target.closest("input, textarea, select")) return;
    if (["ArrowRight", "PageDown"].includes(e.key)) { e.preventDefault(); go(index + 1); }
    if (["ArrowLeft", "PageUp"].includes(e.key)) { e.preventDefault(); go(index - 1); }
    if (e.key === "Home") { e.preventDefault(); go(0); }
    if (e.key === "End") { e.preventDefault(); go(panels.length - 1); }
  });

  // Flechas del carrusel de servicios
  document.querySelectorAll("[data-scroll]").forEach(btn => {
    btn.addEventListener("click", () => {
      const box = document.getElementById(btn.dataset.scroll);
      const card = box.querySelector(".card");
      box.scrollBy({ left: Number(btn.dataset.dir) * (card.offsetWidth + 20), behavior: "smooth" });
    });
  });

  // Mantener el panel al cambiar tamaño de ventana
  let lastW = window.innerWidth, rt;
  window.addEventListener("resize", () => {
    if (window.innerWidth === lastW) return; // ignora la barra del navegador móvil
    lastW = window.innerWidth;
    clearTimeout(rt);
    rt = setTimeout(() => go(index, false), 150);
  });

  // Entrar directo a una sección con #hash
  const start = panels.findIndex(p => "#" + p.id === location.hash);
  if (start > 0) requestAnimationFrame(() => go(start, false));
  setActive(start > 0 ? start : 0);
})();
