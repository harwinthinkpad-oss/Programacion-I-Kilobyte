import MTaller from "../models/MTaller.js";
import { ITaller } from "../interfaces/ITaller.js";
import COrden from "./COrden.js";
import { MEstandar } from "../models/MEstandar.js";
import { MSneakers } from "../models/MSneakers.js";
import { MChaqueta } from "../models/MChaqueta.js";

export default class CTaller {
  private mTaller: MTaller = new MTaller();
  private vTaller: ITaller;
  private cOrden: COrden;

  constructor(vistaTaller: ITaller, controladorOrden: COrden) {
    this.vTaller = vistaTaller;
    this.cOrden = controladorOrden;

    this.vTaller.onNuevaOrden(() => this.procesar1Orden());
  }

  private procesar1Orden(): void {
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
        } else if (orden instanceof MChaqueta) {
          tipo = "Chaqueta";
          detalle = `Parches: ${orden.parches}`;
        } else if (orden instanceof MEstandar) {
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
