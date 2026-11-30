export default class VSuscripcionBootstrap {
    modal;
    form;
    btCancelar;
    inNombre;
    inPeso;
    inTipo;
    grupoAntiguedad;
    inMasDeSeisMeses;
    grupoVegana;
    inVegana;
    cancelarCallback;
    aceptarCallback;
    constructor() {
        const elementoModal = document.getElementById("suscripcion");
        this.modal = new bootstrap.Modal(elementoModal);
        this.form = document.getElementById("suscripcion_form");
        this.btCancelar = document.getElementById("suscripcion_btCancelar");
        this.inNombre = document.getElementById("suscripcion_inNombre");
        this.inPeso = document.getElementById("suscripcion_inPeso");
        this.inTipo = document.getElementById("suscripcion_inTipo");
        this.grupoAntiguedad = document.getElementById("suscripcion_grupoAntiguedad");
        this.inMasDeSeisMeses = document.getElementById("suscripcion_inMasDeSeisMeses");
        this.grupoVegana = document.getElementById("suscripcion_grupoVegana");
        this.inVegana = document.getElementById("suscripcion_inVegana");
        this.inTipo.onchange = () => this.actualizarOpciones();
        this.actualizarOpciones();
    }
    get nombre() {
        return this.inNombre.value.trim();
    }
    get peso() {
        return this.inPeso.valueAsNumber;
    }
    get tipo() {
        return this.inTipo.value;
    }
    get masDeSeisMeses() {
        return this.inMasDeSeisMeses.checked;
    }
    get sinAlergenosOVegana() {
        return this.inVegana.checked;
    }
    onCancelar(callback) {
        this.cancelarCallback = callback;
        this.btCancelar.onclick = callback;
    }
    onAceptar(callback) {
        this.aceptarCallback = callback;
        this.form.onsubmit = (event) => {
            event.preventDefault();
            this.aceptarCallback();
        };
    }
    mostrar() {
        this.form.reset();
        this.actualizarOpciones();
        this.modal.show();
        this.inNombre.focus();
    }
    ocultar() {
        this.modal.hide();
    }
    actualizarOpciones() {
        const coleccionista = this.tipo === "Edición Coleccionista";
        const manga = this.tipo === "Manga & Snacks Japoneses";
        this.grupoAntiguedad.hidden = !coleccionista;
        this.grupoVegana.hidden = !manga;
    }
}
//# sourceMappingURL=vSuscripcionBootstrap.js.map