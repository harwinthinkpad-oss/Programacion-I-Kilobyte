export class MOrden {
    _codigo = "";
    _insumos = 0;
    constructor({ codigo, insumos, }) {
        // Asignación estricta a través de los setters (Valid at Birth)
        this.codigo = codigo;
        this.insumos = insumos;
    }
    // --- MÉTODOS DE ACCESO (GET / SET) ---
    set codigo(valor) {
        this._codigo = valor ? valor.trim().toUpperCase() : "";
    }
    get codigo() {
        return this._codigo;
    }
    set insumos(valor) {
        this._insumos = valor < 0 ? 0 : +valor;
    }
    get insumos() {
        return this._insumos;
    }
}
//# sourceMappingURL=MOrden.js.map