import { MOrden } from "./MOrden.js";
export class MEstandar extends MOrden {
    constructor({ codigo, insumos, }) {
        super({ codigo, insumos });
    }
    precioFinal() {
        return this.insumos + 10;
    }
    horasCurado() {
        return 2;
    }
}
//# sourceMappingURL=MEstandar.js.map