export default class MSuscripcion {
    _nombre = "";
    _peso = 0;
    constructor({ nombre, peso }) {
        this.nombre = nombre;
        this.peso = peso;
    }
    get nombre() {
        return this._nombre;
    }
    set nombre(nombre) {
        this._nombre = nombre;
    }
    get peso() {
        return this._peso;
    }
    set peso(peso) {
        this._peso = peso;
    }
    get tipo() {
        return "Estándar";
    }
    get cobro() {
        return 18 + 2 * this.peso;
    }
    get valorComercial() {
        return 1.4 * this.cobro;
    }
}
//# sourceMappingURL=mSuscripcion.js.map