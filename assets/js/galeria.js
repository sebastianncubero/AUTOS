/* =====================================================
   AUTOS MYC · galeria.js
   Galería leída de assets/json/galeria.json (con datos de respaldo),
   filtros por categoría con jQuery y visor de imágenes (lightbox)
   hecho con una ventana modal de Bootstrap.
   ===================================================== */

let fotos = [];
let visibles = [];
let indice = 0;
let categoriaActual = "all";

const galeriaLocal = [
    {
        "id": 1,
        "titulo": "Toyota Corolla 2015",
        "categoria": "Sedán",
        "imagen": "assets/img/corolla1.jpeg"
    },
    {
        "id": 2,
        "titulo": "Toyota Corolla 2015",
        "categoria": "Sedán",
        "imagen": "assets/img/corolla2.jpeg"
    },
    {
        "id": 3,
        "titulo": "Toyota Hilux 2020",
        "categoria": "Pickup",
        "imagen": "assets/img/hilux1.jpeg"
    },
    {
        "id": 4,
        "titulo": "Toyota Hilux 2020",
        "categoria": "Pickup",
        "imagen": "assets/img/hilux2.jpeg"
    },
    {
        "id": 5,
        "titulo": "Kia Picanto 2018",
        "categoria": "Hatchback",
        "imagen": "assets/img/picanto1.jpeg"
    },
    {
        "id": 6,
        "titulo": "Kia Picanto 2018",
        "categoria": "Hatchback",
        "imagen": "assets/img/picanto2.jpeg"
    },
    {
        "id": 7,
        "titulo": "Toyota Tundra 2005",
        "categoria": "Pickup",
        "imagen": "assets/img/toyota-tundra-1.jpeg"
    },
    {
        "id": 8,
        "titulo": "Toyota Tundra 2005",
        "categoria": "Pickup",
        "imagen": "assets/img/toyota-tundra-2.jpeg"
    },
    {
        "id": 9,
        "titulo": "Toyota 4Runner 2005",
        "categoria": "SUV",
        "imagen": "assets/img/toyota-4runner-1.jpeg"
    },
    {
        "id": 10,
        "titulo": "Toyota 4Runner 2005",
        "categoria": "SUV",
        "imagen": "assets/img/toyota-4runner-2.jpeg"
    },
    {
        "id": 11,
        "titulo": "Toyota RAV4 2003",
        "categoria": "SUV",
        "imagen": "assets/img/toyota-rav4-1.jpeg"
    },
    {
        "id": 12,
        "titulo": "Toyota RAV4 2003",
        "categoria": "SUV",
        "imagen": "assets/img/toyota-rav4-2.jpeg"
    },
    {
        "id": 13,
        "titulo": "Toyota Land Cruiser Prado 2005",
        "categoria": "SUV",
        "imagen": "assets/img/toyota-land-cruiser-prado.jpeg"
    },
    {
        "id": 14,
        "titulo": "Toyota Yaris Sedán 2008",
        "categoria": "Sedán",
        "imagen": "assets/img/toyota-yaris-sedan-1.jpeg"
    },
    {
        "id": 15,
        "titulo": "Toyota Yaris Sedán 2008",
        "categoria": "Sedán",
        "imagen": "assets/img/toyota-yaris-sedan-2.jpeg"
    },
    {
        "id": 16,
        "titulo": "Toyota Yaris Sedán 2008",
        "categoria": "Sedán",
        "imagen": "assets/img/toyota-yaris-sedan-3.jpeg"
    },
    {
        "id": 17,
        "titulo": "Toyota Yaris Sedán 2008",
        "categoria": "Sedán",
        "imagen": "assets/img/toyota-yaris-sedan-4.jpeg"
    },
    {
        "id": 18,
        "titulo": "Toyota Yaris Hatchback 2012",
        "categoria": "Hatchback",
        "imagen": "assets/img/toyota-yaris-hatchback-1.jpeg"
    },
    {
        "id": 19,
        "titulo": "Toyota Yaris Hatchback 2012",
        "categoria": "Hatchback",
        "imagen": "assets/img/toyota-yaris-hatchback-2.jpeg"
    },
    {
        "id": 20,
        "titulo": "Toyota Corolla S 2015",
        "categoria": "Sedán",
        "imagen": "assets/img/toyota-corolla-blue-1.jpeg"
    },
    {
        "id": 21,
        "titulo": "Toyota Corolla S 2015",
        "categoria": "Sedán",
        "imagen": "assets/img/toyota-corolla-blue-2.jpeg"
    },
    {
        "id": 22,
        "titulo": "Toyota Corolla 2010",
        "categoria": "Sedán",
        "imagen": "assets/img/toyota-corolla-gray-1.jpeg"
    },
    {
        "id": 23,
        "titulo": "Toyota Corolla 2010",
        "categoria": "Sedán",
        "imagen": "assets/img/toyota-corolla-gray-2.jpeg"
    },
    {
        "id": 24,
        "titulo": "Hyundai Tucson 2017",
        "categoria": "SUV",
        "imagen": "assets/img/hyundai-tucson-white.jpeg"
    },
    {
        "id": 25,
        "titulo": "Hyundai Tucson 2017",
        "categoria": "SUV",
        "imagen": "assets/img/hyundai-tucson-silver-1.jpeg"
    },
    {
        "id": 26,
        "titulo": "Hyundai Tucson 2017",
        "categoria": "SUV",
        "imagen": "assets/img/hyundai-tucson-silver-2.jpeg"
    },
    {
        "id": 27,
        "titulo": "Hyundai ix35 2012",
        "categoria": "SUV",
        "imagen": "assets/img/hyundai-ix35-red.jpeg"
    },
    {
        "id": 28,
        "titulo": "Hyundai Elantra 2013",
        "categoria": "Sedán",
        "imagen": "assets/img/hyundai-elantra-1.jpeg"
    },
    {
        "id": 29,
        "titulo": "Hyundai Elantra 2013",
        "categoria": "Sedán",
        "imagen": "assets/img/hyundai-elantra-2.jpeg"
    },
    {
        "id": 30,
        "titulo": "Hyundai Elantra 2017",
        "categoria": "Sedán",
        "imagen": "assets/img/hyundai-elantra-3.jpeg"
    },
    {
        "id": 31,
        "titulo": "Hyundai Elantra 2017",
        "categoria": "Sedán",
        "imagen": "assets/img/hyundai-elantra-4.jpeg"
    },
    {
        "id": 32,
        "titulo": "Honda Odyssey 2012",
        "categoria": "Minivan",
        "imagen": "assets/img/honda-odyssey.jpeg"
    },
    {
        "id": 33,
        "titulo": "Honda CR-V 1999",
        "categoria": "SUV",
        "imagen": "assets/img/honda-crv.jpeg"
    },
    {
        "id": 34,
        "titulo": "Honda Civic 2004",
        "categoria": "Hatchback",
        "imagen": "assets/img/honda-civic.jpeg"
    },
    {
        "id": 35,
        "titulo": "Nissan Tiida 2010",
        "categoria": "Sedán",
        "imagen": "assets/img/nissan-tiida-1.jpeg"
    },
    {
        "id": 36,
        "titulo": "Nissan Tiida 2010",
        "categoria": "Sedán",
        "imagen": "assets/img/nissan-tiida-2.jpeg"
    }
];

fetch("assets/json/galeria.json")
    .then(r => { if (!r.ok) throw new Error("galeria.json"); return r.json(); })
    .then(d => { fotos = d; iniciarGaleria(); })
    .catch(() => { console.warn("Usando datos locales de la galería."); fotos = galeriaLocal; iniciarGaleria(); });

function iniciarGaleria() {
    pintarChips();
    pintarGaleria();
}

function pintarChips() {
    const cats = ["all", ...new Set(fotos.map(f => f.categoria))];
    $("#galChips").html(cats.map(c =>
        `<button type="button" class="chip ${c === categoriaActual ? "active" : ""}" data-cat="${c}">${c === "all" ? MYC.t("js.todos") : MYC.tv(c)}</button>`).join(""));
}

function pintarGaleria() {
    visibles = fotos.filter(f => categoriaActual === "all" || f.categoria === categoriaActual);
    $("#galleryGrid").html(visibles.map((f, i) => `
        <button type="button" class="g-item reveal" data-i="${i}" aria-label="${MYC.t("js.abrirfoto")}: ${f.titulo}">
            <img src="${f.imagen}" alt="${f.titulo}" loading="lazy">
            <span class="g-zoom"><i class="fa-solid fa-expand"></i></span>
            <span class="g-cap"><small>${MYC.tv(f.categoria)}</small>${f.titulo}</span>
        </button>`).join(""));
    $("#galCount").text(MYC.t("js.nfotos", { n: visibles.length }));
    MYC.reveal(document.getElementById("galleryGrid"));
}

$(document).on("click", ".chip", function () {
    categoriaActual = $(this).data("cat");
    $(".chip").removeClass("active"); $(this).addClass("active");
    pintarGaleria();
});

/* LIGHTBOX */
function mostrarFoto(i) {
    indice = (i + visibles.length) % visibles.length;
    const f = visibles[indice];
    $("#lbImg").attr({ src: f.imagen, alt: f.titulo });
    $("#lbCap").text(f.titulo);
    $("#lbPos").text((indice + 1) + " / " + visibles.length);
}
$(document).on("click", ".g-item", function () {
    mostrarFoto(parseInt($(this).data("i"), 10));
    bootstrap.Modal.getOrCreateInstance(document.getElementById("lightbox")).show();
});
$("#lbPrev").on("click", () => mostrarFoto(indice - 1));
$("#lbNext").on("click", () => mostrarFoto(indice + 1));
$(document).on("keydown", e => {
    if (!$("#lightbox").hasClass("show")) return;
    if (e.key === "ArrowLeft") mostrarFoto(indice - 1);
    if (e.key === "ArrowRight") mostrarFoto(indice + 1);
});

document.addEventListener("langchange", function () {
    if (!fotos.length) return;
    pintarChips(); $("#galCount").text(MYC.t("js.nfotos", { n: visibles.length }));
    $("#galleryGrid .g-cap small").each(function (i) { $(this).text(MYC.tv(visibles[i].categoria)); });
});
