import { MOrden } from "./MOrden.js";
export class MChaqueta extends MOrden {
    _parches = 0;
    constructor({ codigo, insumos, parches, }) {
        super({ codigo, insumos });
        this.parches = parches;
    }
    set parches(valor) {
        this._parches = valor < 0 ? 0 : +valor;
    }
    get parches() {
        return this._parches;
    }
    precioFinal() {
        return this.insumos + 20 + this.parches * 3.5;
    }
    horasCurado() {
        return 4;
    }
}
//# sourceMappingURL=MChaqueta.js.map