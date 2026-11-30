import MSuscripcion from "./mSuscripcion.js";
export default class MColeccionista extends MSuscripcion {
    _masDeSeisMeses = false;
    constructor({ nombre, peso, masDeSeisMeses, }) {
        super({ nombre, peso });
        this.masDeSeisMeses = masDeSeisMeses;
    }
    get masDeSeisMeses() {
        return this._masDeSeisMeses;
    }
    set masDeSeisMeses(masDeSeisMeses) {
        this._masDeSeisMeses = masDeSeisMeses;
    }
    get tipo() {
        return "Edición Coleccionista";
    }
    get cobro() {
        const subtotal = 30 + 2.5 * this.peso;
        return this.masDeSeisMeses ? subtotal * 0.85 : subtotal;
    }
    get valorComercial() {
        return 1.8 * this.cobro;
    }
}
//# sourceMappingURL=mColeccionista.js.map