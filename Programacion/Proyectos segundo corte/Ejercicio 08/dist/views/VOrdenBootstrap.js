export default class VOrdenBootstrap {
    inCodigo;
    inInsumos;
    selTipo;
    selCoberturaTotal;
    inParches;
    rowCoberturaTotal;
    rowParches;
    btCancelar;
    btAceptar;
    modal;
    constructor() {
        this.inCodigo = document.getElementById("ord_inCodigo");
        this.inInsumos = document.getElementById("ord_inInsumos");
        this.selTipo = document.getElementById("ord_selTipo");
        this.selCoberturaTotal = document.getElementById("ord_selCoberturaTotal");
        this.inParches = document.getElementById("ord_inParches");
        this.rowCoberturaTotal = document.getElementById("ord_rowCoberturaTotal");
        this.rowParches = document.getElementById("ord_rowParches");
        this.btCancelar = document.getElementById("ord_btCancelar");
        this.btAceptar = document.getElementById("ord_btAceptar");
        const elementoModal = document.getElementById("modalOrden");
        this.modal = new bootstrap.Modal(elementoModal);
        this.selTipo.onchange = () => this.actualizarCampos();
    }
    actualizarCampos() {
        this.rowCoberturaTotal.hidden = this.selTipo.value !== "Sneakers";
        this.rowParches.hidden = this.selTipo.value !== "Chaqueta";
    }
    get codigo() {
        return this.inCodigo.value.trim();
    }
    get insumos() {
        return this.inInsumos ? +this.inInsumos.value : 0;
    }
    get tipo() {
        return this.selTipo.value;
    }
    get coberturaTotal() {
        return this.selCoberturaTotal.value === "Si";
    }
    get parches() {
        return this.inParches ? +this.inParches.value : 0;
    }
    onAceptar(callback) {
        this.btAceptar.onclick = callback;
    }
    onCancelar(callback) {
        this.btCancelar.onclick = callback;
    }
    mostrar() {
        this.inCodigo.value = "";
        this.inInsumos.value = "";
        this.selTipo.value = "Sneakers";
        this.selCoberturaTotal.value = "No";
        this.inParches.value = "0";
        this.actualizarCampos();
        this.modal.show();
    }
    ocultar() {
        this.modal.hide();
    }
}
//# sourceMappingURL=VOrdenBootstrap.js.map