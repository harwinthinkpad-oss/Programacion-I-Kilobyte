import { MSneakers } from "./MSneakers.js";
import { MChaqueta } from "./MChaqueta.js";
export default class MTaller {
    acumFacturado = 0;
    acumEspecializados = 0;
    cntEspecializados = 0;
    mayorCurado = 0;
    codMayorCurado = "";
    procesarOrden(o) {
        const precio = o.precioFinal();
        const curado = o.horasCurado();
        this.acumFacturado += precio;
        if (o instanceof MSneakers || o instanceof MChaqueta) {
            this.acumEspecializados += precio;
            this.cntEspecializados++;
        }
        if (curado > this.mayorCurado) {
            this.mayorCurado = curado;
            this.codMayorCurado = o.codigo;
        }
    }
    totalFacturado() {
        return this.acumFacturado;
    }
    promedioEspecializados() {
        if (this.cntEspecializados === 0)
            return 0;
        return this.acumEspecializados / this.cntEspecializados;
    }
    ordenMayorCurado() {
        return this.codMayorCurado;
    }
}
//# sourceMappingURL=MTaller.js.map