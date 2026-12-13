/* =====================================================
   AUTOS MYC · inventario.js
   Carga assets/json/autos.json con fetch().
   Si fetch falla (por ejemplo al abrir con file:///) se usan
   los datos locales de respaldo y los filtros siguen funcionando.
   Requiere jQuery, idiomas.js y main.js.
   ===================================================== */

let autos = [];
let tipoCambio = null;

/* DATOS DE RESPALDO (mismo contenido que assets/json/autos.json) */
const autosLocal = [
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
    },
    {
        "id": 4,
        "marca": "Toyota",
        "modelo": "Tundra",
        "anio": 2005,
        "precio": "Consultar",
        "transmision": "Consultar",
        "combustible": "Consultar",
        "tipo": "Pickup",
        "color": "Negro",
        "imagen": "assets/img/toyota-tundra-1.jpeg",
        "imagenes": [
            "assets/img/toyota-tundra-1.jpeg",
            "assets/img/toyota-tundra-2.jpeg"
        ],
        "destacado": false
    },
    {
        "id": 5,
        "marca": "Toyota",
        "modelo": "4Runner",
        "anio": 2005,
        "precio": "Consultar",
        "transmision": "Consultar",
        "combustible": "Consultar",
        "tipo": "SUV",
        "color": "Gris",
        "imagen": "assets/img/toyota-4runner-1.jpeg",
        "imagenes": [
            "assets/img/toyota-4runner-1.jpeg",
            "assets/img/toyota-4runner-2.jpeg"
        ],
        "destacado": false
    },
    {
        "id": 6,
        "marca": "Toyota",
        "modelo": "RAV4",
        "anio": 2003,
        "precio": "Consultar",
        "transmision": "Consultar",
        "combustible": "Consultar",
        "tipo": "SUV",
        "color": "Blanco",
        "imagen": "assets/img/toyota-rav4-1.jpeg",
        "imagenes": [
            "assets/img/toyota-rav4-1.jpeg",
            "assets/img/toyota-rav4-2.jpeg"
        ],
        "destacado": false
    },
    {
        "id": 7,
        "marca": "Toyota",
        "modelo": "Land Cruiser Prado",
        "anio": 2005,
        "precio": "Consultar",
        "transmision": "Consultar",
        "combustible": "Consultar",
        "tipo": "SUV",
        "color": "Vino",
        "imagen": "assets/img/toyota-land-cruiser-prado.jpeg",
        "imagenes": [
            "assets/img/toyota-land-cruiser-prado.jpeg"
        ],
        "destacado": false
    },
    {
        "id": 8,
        "marca": "Toyota",
        "modelo": "Yaris Sedán",
        "anio": 2008,
        "precio": "Consultar",
        "transmision": "Consultar",
        "combustible": "Consultar",
        "tipo": "Sedán",
        "color": "Blanco",
        "imagen": "assets/img/toyota-yaris-sedan-1.jpeg",
        "imagenes": [
            "assets/img/toyota-yaris-sedan-1.jpeg",
            "assets/img/toyota-yaris-sedan-2.jpeg",
            "assets/img/toyota-yaris-sedan-3.jpeg",
            "assets/img/toyota-yaris-sedan-4.jpeg"
        ],
        "destacado": false
    },
    {
        "id": 9,
        "marca": "Toyota",
        "modelo": "Yaris Hatchback",
        "anio": 2012,
        "precio": "Consultar",
        "transmision": "Consultar",
        "combustible": "Consultar",
        "tipo": "Hatchback",
        "color": "Azul grisáceo",
        "imagen": "assets/img/toyota-yaris-hatchback-1.jpeg",
        "imagenes": [
            "assets/img/toyota-yaris-hatchback-1.jpeg",
            "assets/img/toyota-yaris-hatchback-2.jpeg"
        ],
        "destacado": false
    },
    {
        "id": 10,
        "marca": "Toyota",
        "modelo": "Corolla S",
        "anio": 2015,
        "precio": "Consultar",
        "transmision": "Consultar",
        "combustible": "Consultar",
        "tipo": "Sedán",
        "color": "Azul grisáceo",
        "imagen": "assets/img/toyota-corolla-blue-1.jpeg",
        "imagenes": [
            "assets/img/toyota-corolla-blue-1.jpeg",
            "assets/img/toyota-corolla-blue-2.jpeg"
        ],
        "destacado": false
    },
    {
        "id": 11,
        "marca": "Toyota",
        "modelo": "Corolla",
        "anio": 2010,
        "precio": "Consultar",
        "transmision": "Consultar",
        "combustible": "Consultar",
        "tipo": "Sedán",
        "color": "Grafito",
        "imagen": "assets/img/toyota-corolla-gray-1.jpeg",
        "imagenes": [
            "assets/img/toyota-corolla-gray-1.jpeg",
            "assets/img/toyota-corolla-gray-2.jpeg"
        ],
        "destacado": false
    },
    {
        "id": 12,
        "marca": "Hyundai",
        "modelo": "Tucson",
        "anio": 2017,
        "precio": "Consultar",
        "transmision": "Consultar",
        "combustible": "Consultar",
        "tipo": "SUV",
        "color": "Blanco",
        "imagen": "assets/img/hyundai-tucson-white.jpeg",
        "imagenes": [
            "assets/img/hyundai-tucson-white.jpeg"
        ],
        "destacado": false
    },
    {
        "id": 13,
        "marca": "Hyundai",
        "modelo": "Tucson",
        "anio": 2017,
        "precio": "Consultar",
        "transmision": "Consultar",
        "combustible": "Consultar",
        "tipo": "SUV",
        "color": "Plata",
        "imagen": "assets/img/hyundai-tucson-silver-1.jpeg",
        "imagenes": [
            "assets/img/hyundai-tucson-silver-1.jpeg",
            "assets/img/hyundai-tucson-silver-2.jpeg"
        ],
        "destacado": false
    },
    {
        "id": 14,
        "marca": "Hyundai",
        "modelo": "ix35",
        "anio": 2012,
        "precio": "Consultar",
        "transmision": "Consultar",
        "combustible": "Consultar",
        "tipo": "SUV",
        "color": "Rojo",
        "imagen": "assets/img/hyundai-ix35-red.jpeg",
        "imagenes": [
            "assets/img/hyundai-ix35-red.jpeg"
        ],
        "destacado": false
    },
    {
        "id": 15,
        "marca": "Hyundai",
        "modelo": "Elantra",
        "anio": 2013,
        "precio": "Consultar",
        "transmision": "Consultar",
        "combustible": "Consultar",
        "tipo": "Sedán",
        "color": "Plata",
        "imagen": "assets/img/hyundai-elantra-1.jpeg",
        "imagenes": [
            "assets/img/hyundai-elantra-1.jpeg",
            "assets/img/hyundai-elantra-2.jpeg"
        ],
        "destacado": false
    },
    {
        "id": 16,
        "marca": "Hyundai",
        "modelo": "Elantra",
        "anio": 2017,
        "precio": "Consultar",
        "transmision": "Consultar",
        "combustible": "Consultar",
        "tipo": "Sedán",
        "color": "Plata",
        "imagen": "assets/img/hyundai-elantra-3.jpeg",
        "imagenes": [
            "assets/img/hyundai-elantra-3.jpeg",
            "assets/img/hyundai-elantra-4.jpeg"
        ],
        "destacado": false
    },
    {
        "id": 17,
        "marca": "Honda",
        "modelo": "Odyssey",
        "anio": 2012,
        "precio": "Consultar",
        "transmision": "Consultar",
        "combustible": "Consultar",
        "tipo": "Minivan",
        "color": "Blanco",
        "imagen": "assets/img/honda-odyssey.jpeg",
        "imagenes": [
            "assets/img/honda-odyssey.jpeg"
        ],
        "destacado": false
    },
    {
        "id": 18,
        "marca": "Honda",
        "modelo": "CR-V",
        "anio": 1999,
        "precio": "Consultar",
        "transmision": "Consultar",
        "combustible": "Consultar",
        "tipo": "SUV",
        "color": "Verde",
        "imagen": "assets/img/honda-crv.jpeg",
        "imagenes": [
            "assets/img/honda-crv.jpeg"
        ],
        "destacado": false
    },
    {
        "id": 19,
        "marca": "Honda",
        "modelo": "Civic",
        "anio": 2004,
        "precio": "Consultar",
        "transmision": "Consultar",
        "combustible": "Consultar",
        "tipo": "Hatchback",
        "color": "Celeste",
        "imagen": "assets/img/honda-civic.jpeg",
        "imagenes": [
            "assets/img/honda-civic.jpeg"
        ],
        "destacado": false
    },
    {
        "id": 20,
        "marca": "Nissan",
        "modelo": "Tiida",
        "anio": 2010,
        "precio": "Consultar",
        "transmision": "Consultar",
        "combustible": "Consultar",
        "tipo": "Sedán",
        "color": "Plata",
        "imagen": "assets/img/nissan-tiida-1.jpeg",
        "imagenes": [
            "assets/img/nissan-tiida-1.jpeg",
            "assets/img/nissan-tiida-2.jpeg"
        ],
        "destacado": false
    }
];

/* INTENTA CARGAR EL JSON */
fetch("assets/json/autos.json")
    .then(response => {
        if (!response.ok) { throw new Error("No se pudo leer autos.json"); }
        return response.json();
    })
    .then(data => { autos = data; iniciar(); console.log("Autos cargados desde JSON"); })
    .catch(error => {
        console.warn("No se pudo usar el JSON. Usando datos locales.");
        autos = autosLocal;
        iniciar();
    });

async function iniciar() {
    poblarFiltros();
    aplicarFiltros();
    tipoCambio = await MYC.tipoCambio();           // API REST externa
    if (tipoCambio) {
        mostrarCambio();
        aplicarFiltros();
    }
    const q = new URLSearchParams(location.search).get("car");   // enlace desde Inicio
    if (q) abrirDetalle(parseInt(q, 10));
}

function mostrarCambio() {
    if (!tipoCambio) return;
    $("#fxInfo").removeClass("d-none").find("span").text(MYC.t("js.fx", { v: tipoCambio.crc.toFixed(2) }));
}

/* MOSTRAR AUTOS */
function mostrarAutos(listaAutos) {
    const $c = $("#autosContainer");
    $c.empty();
    $("#resultCount").text(MYC.t(listaAutos.length === 1 ? "js.n1" : "js.nN", { n: listaAutos.length }));
    if (!listaAutos.length) {
        $c.html('<div class="col-12"><div class="no-results"><i class="fa-solid fa-magnifying-glass"></i>' +
                "<h4>" + MYC.t("js.sinres") + "</h4><p>" + MYC.t("js.sinresp") + "</p></div></div>");
        return;
    }
    $c.html(listaAutos.map(a => MYC.cardHTML(a, tipoCambio)).join(""));
    MYC.reveal(document.getElementById("autosContainer"));
}

/* FILTROS */
function poblarFiltros() {
    const marca = $("#filtroMarca").val(), tipo = $("#filtroTipo").val();
    const marcas = [...new Set(autos.map(a => a.marca))].sort();
    const tipos = [...new Set(autos.map(a => a.tipo).filter(Boolean))].sort();
    $("#filtroMarca").html('<option value="">' + MYC.t("js.todasm") + "</option>" + marcas.map(m => `<option value="${m}">${m}</option>`).join(""));
    $("#filtroTipo").html('<option value="">' + MYC.t("js.todost") + "</option>" + tipos.map(t => `<option value="${t}">${MYC.tv(t)}</option>`).join(""));
    $("#filtroMarca").val(marca || ""); $("#filtroTipo").val(tipo || "");
}

function aplicarFiltros() {
    const texto = ($("#buscarAuto").val() || "").toLowerCase().trim();
    const marca = $("#filtroMarca").val();
    const tipo = $("#filtroTipo").val();
    const orden = $("#ordenAutos").val();

    let r = autos.filter(a =>
        (!texto || (a.marca + " " + a.modelo).toLowerCase().includes(texto) || String(a.anio).includes(texto)) &&
        (!marca || a.marca === marca) &&
        (!tipo || a.tipo === tipo)
    );

    const precio = a => isNaN(MYC.colones(a.precio)) ? Infinity : MYC.colones(a.precio);
    if (orden === "anio-desc") r.sort((a, b) => b.anio - a.anio);
    if (orden === "anio-asc")  r.sort((a, b) => a.anio - b.anio);
    if (orden === "precio-asc")  r.sort((a, b) => precio(a) - precio(b));
    if (orden === "precio-desc") r.sort((a, b) => (isFinite(precio(b)) ? precio(b) : -1) - (isFinite(precio(a)) ? precio(a) : -1));
    mostrarAutos(r);
}

$("#buscarAuto").on("keyup input", aplicarFiltros);                 // búsqueda por marca o modelo
$("#filtroMarca, #filtroTipo, #ordenAutos").on("change", aplicarFiltros);
$("#resetFiltros").on("click", function () {
    $("#buscarAuto").val(""); $("#filtroMarca, #filtroTipo").val(""); $("#ordenAutos").val("");
    aplicarFiltros();
});

/* DETALLE (ventana con carrusel de fotos) */
let detalleActual = null;
function abrirDetalle(id) {
    const a = autos.find(x => x.id === id);
    if (!a) return;
    detalleActual = a;
    const fotos = (a.imagenes && a.imagenes.length) ? a.imagenes : [a.imagen];
    $("#detailTitle").text(a.marca + " " + a.modelo + " · " + a.anio);
    $("#detailSlides").html(fotos.map((f, i) =>
        `<div class="carousel-item ${i === 0 ? "active" : ""}"><img src="${f}" alt="${a.marca} ${a.modelo} ${MYC.t("js.foto")} ${i + 1}"></div>`).join(""));
    $("#detailCarousel .carousel-control-prev, #detailCarousel .carousel-control-next").toggle(fotos.length > 1);
    llenarDetalle();
    bootstrap.Modal.getOrCreateInstance(document.getElementById("detailModal")).show();
}

function llenarDetalle() {
    const a = detalleActual;
    if (!a) return;
    const n = MYC.colones(a.precio);
    const usd = (tipoCambio && !isNaN(n)) ? " (≈ US$ " + Math.round(n / tipoCambio.crc).toLocaleString("en-US") + ")" : "";
    $("#detailList").html(
        [[MYC.t("js.precio"), MYC.tv(a.precio) + usd], [MYC.t("js.anio"), a.anio], [MYC.t("js.tipo"), MYC.tv(a.tipo)], [MYC.t("js.color"), MYC.tv(a.color)],
         [MYC.t("js.trans"), MYC.tv(a.transmision)], [MYC.t("js.comb"), MYC.tv(a.combustible)]]
        .map(r => `<li><span>${r[0]}</span><span>${MYC.esc(r[1])}</span></li>`).join(""));
    $("#detailWA").attr("href", MYC.wa(MYC.mensajeWA(a)));
}

$(document).on("click", ".btn-detalle", function (e) {
    e.preventDefault();
    abrirDetalle(parseInt($(this).data("id"), 10));
});
$(document).on("keydown", ".car-media", function (e) {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); abrirDetalle(parseInt($(this).data("id"), 10)); }
});

/* cambio de idioma */
document.addEventListener("langchange", function () {
    if (!autos.length) return;
    poblarFiltros(); aplicarFiltros(); mostrarCambio(); llenarDetalle();
});
