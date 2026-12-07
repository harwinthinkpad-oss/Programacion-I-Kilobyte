import MTaller from "../models/MTaller.js";
import { MEstandar } from "../models/MEstandar.js";
import { MSneakers } from "../models/MSneakers.js";
import { MChaqueta } from "../models/MChaqueta.js";
export default class CTaller {
    mTaller = new MTaller();
    vTaller;
    cOrden;
    constructor(vistaTaller, controladorOrden) {
        this.vTaller = vistaTaller;
        this.cOrden = controladorOrden;
        this.vTaller.onNuevaOrden(() => this.procesar1Orden());
    }
    procesar1Orden() {
        this.cOrden.solicitarOrden((orden) => {
            if (orden !== null) {
                this.mTaller.procesarOrden(orden);
                let tipo = "Estándar";
                let detalle = "Limpieza / restauración (+$10)";
                if (orden instanceof MSneakers) {
                    tipo = "Sneakers";
                    detalle = orden.coberturaTotal
                        ? "Cobertura total: Si"
                        : "Cobertura total: No";
                }
                else if (orden instanceof MChaqueta) {
                    tipo = "Chaqueta";
                    detalle = `Parches: ${orden.parches}`;
                }
                else if (orden instanceof MEstandar) {
                    tipo = "Estándar";
                }
                this.vTaller.reportar({
                    codigo: orden.codigo,
                    tipo,
                    insumos: orden.insumos,
                    detalle,
                    precioFinal: orden.precioFinal(),
                    horasCurado: orden.horasCurado(),
                    totalFacturado: this.mTaller.totalFacturado(),
                    promedioEspecializados: this.mTaller.promedioEspecializados(),
                    ordenMayorCurado: this.mTaller.ordenMayorCurado(),
                });
            }
        });
    }
}
//# sourceMappingURL=CTaller.js.map