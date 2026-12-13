/* =====================================================
   AUTOS MYC · contacto.js
   - Cálculo automático de la edad (campo visible + campo oculto)
   - Validaciones con jQuery y mensajes de Bootstrap
   - Envío del formulario por correo con EmailJS (sin backend)
   ===================================================== */

/* Configuración de EmailJS (se obtiene en https://www.emailjs.com).
   En la plantilla de EmailJS el campo "To email" debe ser {{to_email}}. */
const EMAILJS_CONFIG = {
 publicKey: "590A95ceJNRkMrnXK",
 serviceId: "service_yoxyk0d",
 templateId: "template_kg1kp4b",
 destino: "myc.autos04@gmail.com"
};

const emailjsConfigurado = () =>
    typeof emailjs !== "undefined" && !/^TU_/.test(EMAILJS_CONFIG.publicKey + EMAILJS_CONFIG.serviceId + EMAILJS_CONFIG.templateId);

if (emailjsConfigurado()) { emailjs.init({ publicKey: EMAILJS_CONFIG.publicKey }); }

$(function () {

    const $form = $("#contactForm");
    if (!$form.length) return;

    /* ---------- CALCULAR EDAD ---------- */
    function calcularEdad(valor) {
        if (!valor) return "";
        const p = valor.split("-");                                   // evita el desfase de zona horaria
        const nacimiento = new Date(+p[0], +p[1] - 1, +p[2]);
        const hoy = new Date();
        let edad = hoy.getFullYear() - nacimiento.getFullYear();
        const mes = hoy.getMonth() - nacimiento.getMonth();
        if (mes < 0 || (mes === 0 && hoy.getDate() < nacimiento.getDate())) { edad--; }
        return edad;
    }

    $("#fechaNacimiento").attr("max", new Date().toISOString().split("T")[0]);

    $("#fechaNacimiento").on("change input", function () {
        const e = calcularEdad(this.value);
        $("#edad").val(e);
        $("#edadOculta").val(e);                                      // campo oculto del formulario
    });

    /* ---------- VALIDACIONES ---------- */
    const reglas = {
        nombre:  { ok: v => v.trim().split(/\s+/).filter(Boolean).length >= 2 && v.trim().length >= 5, msg: "js.v_nombre" },
        correo:  { ok: v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()), msg: "js.v_correo" },
        fechaNacimiento: { ok: v => { const e = calcularEdad(v); return v !== "" && e >= 18 && e < 110; }, msg: "js.v_fecha" },
        ingreso: { ok: v => v !== "", msg: "js.v_ingreso" },
        mensaje: { ok: v => v.trim().length >= 10, msg: "js.v_mensaje" }
    };

    function marcar($el, ok, msg) {
        $el.toggleClass("is-invalid", !ok).toggleClass("is-valid", ok);
        const $fb = $el.siblings(".invalid-feedback");
        if ($fb.length && msg) $fb.text(msg);
        return ok;
    }

    function validarCampo(id) {
        const $el = $("#" + id);
        return marcar($el, reglas[id].ok($el.val() || ""), MYC.t(reglas[id].msg));
    }

    Object.keys(reglas).forEach(id => $("#" + id).on("blur change", () => validarCampo(id)));

    function validarGenero() {
        const ok = $("input[name='genero']:checked").length > 0;
        $("#generoError").toggle(!ok);
        return ok;
    }
    function validarGrado() {
        const ok = ($("#gradoAcademico").val() || []).length > 0;
        $("#gradoAcademico").toggleClass("is-invalid", !ok).toggleClass("is-valid", ok);
        return ok;
    }
    $("input[name='genero']").on("change", validarGenero);
    $("#gradoAcademico").on("change", validarGrado);

    /* al cambiar de idioma se actualizan los mensajes que ya están visibles */
    document.addEventListener("langchange", function () {
        Object.keys(reglas).forEach(id => { if ($("#" + id).hasClass("is-invalid")) validarCampo(id); });
    });

    function aviso(tipo, clave) {
        $("#formMsg").removeClass("d-none alert-success alert-danger alert-info").addClass("alert-" + tipo).text(MYC.t(clave));
        $("#formMsg").get(0).scrollIntoView({ behavior: "smooth", block: "center" });
    }

    /* ---------- ENVÍO ---------- */
    $form.on("submit", function (e) {
        e.preventDefault();

        let valido = true;
        Object.keys(reglas).forEach(id => { if (!validarCampo(id)) valido = false; });
        if (!validarGenero()) valido = false;
        if (!validarGrado()) valido = false;

        if (!valido) {
            $(".is-invalid").first().trigger("focus");
            return;
        }

        const datos = {
            nombre: $("#nombre").val().trim(),
            correo: $("#correo").val().trim(),
            nacimiento: $("#fechaNacimiento").val(),
            edad: $("#edadOculta").val(),
            genero: $("input[name='genero']:checked").val(),
            grado: ($("#gradoAcademico").val() || []).join(", "),
            ingreso: $("#ingreso").val(),
            mensaje: $("#mensaje").val().trim()
        };

        const limpiar = () => {
            $form.get(0).reset();
            $("#edad, #edadOculta").val("");
            $form.find(".is-valid, .is-invalid").removeClass("is-valid is-invalid");
        };

        /* Opción 1: EmailJS (envío directo desde el navegador) */
        if (emailjsConfigurado()) {
            const $btn = $("#btnEnviar").prop("disabled", true);
            const textoOriginal = $btn.html();
            $btn.text(MYC.t("js.enviando"));

            emailjs.send(EMAILJS_CONFIG.serviceId, EMAILJS_CONFIG.templateId, {
                to_email: EMAILJS_CONFIG.destino,
                from_name: datos.nombre,
                reply_to: datos.correo,
                fecha_nacimiento: datos.nacimiento,
                edad: datos.edad,
                genero: datos.genero,
                grado_academico: datos.grado,
                rango_ingreso: datos.ingreso,
                mensaje: datos.mensaje
            }).then(function () {
                aviso("success", "js.ok_envio");
                limpiar();
            }).catch(function (error) {
                console.error("EmailJS:", error);
                aviso("danger", "js.err_envio");
            }).finally(function () {
                $btn.prop("disabled", false).html(textoOriginal);
            });
            return;
        }

        /* Opción 2 (respaldo si EmailJS aún no está configurado): abre el programa de correo */
        console.warn("EmailJS no está configurado; se usa mailto como respaldo.");
        const cuerpo =
            "Nombre: " + datos.nombre + "\n" +
            "Correo: " + datos.correo + "\n" +
            "Fecha de nacimiento: " + datos.nacimiento + " (edad " + datos.edad + ")\n" +
            "Género: " + datos.genero + "\n" +
            "Grado académico: " + datos.grado + "\n" +
            "Rango de ingreso: " + datos.ingreso + "\n\n" +
            "Mensaje:\n" + datos.mensaje;
        aviso("info", "js.ok_mailto");
        window.location.href = "mailto:" + EMAILJS_CONFIG.destino + "?subject=" +
            encodeURIComponent("Contacto desde el sitio web - " + datos.nombre) + "&body=" + encodeURIComponent(cuerpo);
        limpiar();
    });
});
