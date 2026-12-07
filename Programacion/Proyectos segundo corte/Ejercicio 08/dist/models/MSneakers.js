import { MOrden } from "./MOrden.js";
export class MSneakers extends MOrden {
    _coberturaTotal = false;
    constructor({ codigo, insumos, coberturaTotal, }) {
        super({ codigo, insumos });
        this.coberturaTotal = coberturaTotal;
    }
    set coberturaTotal(valor) {
        this._coberturaTotal = Boolean(valor);
    }
    get coberturaTotal() {
        return this._coberturaTotal;
    }
    precioFinal() {
        const subtotal = this.insumos + 25;
        let factor = 1.0;
        if (this.coberturaTotal) {
            factor = 1.15;
        }
        return subtotal * factor;
    }
    horasCurado() {
        let extra = 0;
        if (this.coberturaTotal) {
            extra = 2;
        }
        return 6 + extra;
    }
}
//# sourceMappingURL=MSneakers.js.map