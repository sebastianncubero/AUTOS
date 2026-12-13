/* =====================================================
   AUTOS MYC · main.js  (se carga en todas las páginas)
   - barra de navegación, animaciones al hacer scroll, año del footer
   - tarjeta de vehículo compartida + API REST externa (tipo de cambio)
   - Inicio: vehículos destacados leídos de assets/json/autos.json
   ===================================================== */

const numeroWhatsApp = "50689933921";

Object.assign(window.MYC = window.MYC || {}, {

    wa(texto) {
        return "https://wa.me/" + numeroWhatsApp + "?text=" + encodeURIComponent(texto);
    },

    esc(s) {
        return String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
    },

    /* "₡6,500,000" -> 6500000 (NaN cuando el precio es "Consultar") */
    colones(precio) {
        return parseInt(String(precio).replace(/[^\d]/g, ""), 10);
    },

    mensajeWA(a) {
        return MYC.t("js.wa", { marca: a.marca, modelo: a.modelo, anio: a.anio, color: MYC.tv(a.color || "") });
    },

    /* API REST EXTERNA: tipo de cambio CRC/USD (open.er-api.com). Se guarda en sessionStorage. */
    async tipoCambio() {
        try {
            const cache = sessionStorage.getItem("myc_fx");
            if (cache) return JSON.parse(cache);
            const r = await fetch("https://open.er-api.com/v6/latest/USD");
            if (!r.ok) throw new Error("HTTP " + r.status);
            const j = await r.json();
            const data = { crc: j.rates.CRC, fecha: j.time_last_update_utc };
            sessionStorage.setItem("myc_fx", JSON.stringify(data));
            return data;
        } catch (e) {
            console.warn("No se pudo consultar el tipo de cambio:", e.message);
            return null;
        }
    },

    /* Tarjeta de vehículo (inventario e inicio) */
    cardHTML(a, fx) {
        const e = MYC.esc;
        const n = MYC.colones(a.precio);
        const usd = (fx && !isNaN(n)) ? "≈ US$ " + Math.round(n / fx.crc).toLocaleString("en-US") : "";
        const fotos = (a.imagenes && a.imagenes.length > 1) ? '<span class="car-count"><i class="fa-regular fa-images"></i> ' + a.imagenes.length + "</span>" : "";
        return `
        <div class="col-md-6 col-xl-4 car-col reveal">
          <article class="car-card" data-id="${a.id}">
            <div class="car-media btn-detalle" data-id="${a.id}" role="button" tabindex="0" aria-label="${e(MYC.t("js.verdet"))} ${e(a.marca)} ${e(a.modelo)}">
              <img src="${e(a.imagen)}" alt="${e(a.marca)} ${e(a.modelo)} ${a.anio}" loading="lazy">
              <span class="car-badge">${e(MYC.tv(a.tipo || "Vehículo"))}</span>${fotos}
              <span class="car-year">${a.anio}</span>
            </div>
            <div class="car-body">
              <p class="car-brand">${e(a.marca)}</p>
              <h3 class="car-model">${e(a.modelo)}</h3>
              <div class="car-color">${e(MYC.tv(a.color || ""))}</div>
              <div class="car-price">${e(MYC.tv(a.precio))}<small>${usd}</small></div>
              <div class="car-specs">
                <div><i class="fa-regular fa-calendar"></i>${a.anio}<span>${MYC.t("js.anio")}</span></div>
                <div><i class="fa-solid fa-gears"></i>${e(MYC.tv(a.transmision))}<span>${MYC.t("js.trans")}</span></div>
                <div><i class="fa-solid fa-gas-pump"></i>${e(MYC.tv(a.combustible))}<span>${MYC.t("js.comb")}</span></div>
              </div>
              <div class="car-actions">
                <a class="btn btn-danger" href="${MYC.wa(MYC.mensajeWA(a))}" target="_blank" rel="noopener"><i class="fa-brands fa-whatsapp"></i> ${MYC.t("js.consultar")}</a>
                <a class="btn btn-ghost btn-detalle" data-id="${a.id}" href="inventario.html?car=${a.id}">${MYC.t("js.detalles")}</a>
              </div>
            </div>
          </article>
        </div>`;
    },

    /* animación de aparición al hacer scroll */
    reveal(root) {
        const els = (root || document).querySelectorAll(".reveal:not(.in)");
        if (!("IntersectionObserver" in window)) { els.forEach(el => el.classList.add("in")); return; }
        const io = new IntersectionObserver(entries => {
            entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
        }, { threshold: .12 });
        els.forEach(el => io.observe(el));
    }
});

/* ---------- Barra de navegación + año ---------- */
window.addEventListener("scroll", () => {
    const nav = document.querySelector(".navbar-myc");
    if (nav) nav.classList.toggle("scrolled", window.scrollY > 40);
}, { passive: true });

window.addEventListener("load", () => {
    MYC.reveal();
    document.querySelectorAll(".js-year").forEach(el => el.textContent = new Date().getFullYear());
});

/* ---------- INICIO: vehículos destacados (JSON + respaldo local) ---------- */
(function () {
    const box = document.getElementById("featuredCars");
    if (!box) return;

    const respaldo = [
    {
        "id": 1,
        "marca": "Toyota",
        "modelo": "Corolla",
        "anio": 2015,
        "precio": "₡6,500,000",
        "transmision": "Automática",
        "combustible": "Gasolina",
        "tipo": "Sedán",
        "color": "Blanco",
        "imagen": "assets/img/corolla1.jpeg",
        "imagenes": [
            "assets/img/corolla1.jpeg",
            "assets/img/corolla2.jpeg"
        ],
        "destacado": true
    },
    {
        "id": 2,
        "marca": "Toyota",
        "modelo": "Hilux",
        "anio": 2020,
        "precio": "₡18,900,000",
        "transmision": "Manual",
        "combustible": "Diesel",
        "tipo": "Pickup",
        "color": "Blanco",
        "imagen": "assets/img/hilux1.jpeg",
        "imagenes": [
            "assets/img/hilux1.jpeg",
            "assets/img/hilux2.jpeg"
        ],
        "destacado": true
    },
    {
        "id": 3,
        "marca": "Kia",
        "modelo": "Picanto",
        "anio": 2018,
        "precio": "₡5,900,000",
        "transmision": "Automática",
        "combustible": "Gasolina",
        "tipo": "Hatchback",
        "color": "Azul",
        "imagen": "assets/img/picanto1.jpeg",
        "imagenes": [
            "assets/img/picanto1.jpeg",
            "assets/img/picanto2.jpeg"
        ],
        "destacado": true
    }
];
    let lista = [], fx = null;

    const pintar = () => {
        box.innerHTML = lista.map(a => MYC.cardHTML(a, fx)).join("");
        MYC.reveal(box);
    };

    const cargar = async (datos) => {
        lista = datos;
        fx = await MYC.tipoCambio();
        pintar();
    };

    fetch("assets/json/autos.json")
        .then(r => { if (!r.ok) throw new Error("autos.json"); return r.json(); })
        .then(data => cargar(data.filter(a => a.destacado).slice(0, 3)))
        .catch(() => { console.warn("Usando datos locales."); cargar(respaldo); });

    document.addEventListener("langchange", () => { if (lista.length) pintar(); });
})();
