import { MOrden } from "./MOrden.js";
import { MSneakers } from "./MSneakers.js";
import { MChaqueta } from "./MChaqueta.js";

export default class MTaller {
  private acumFacturado: number = 0;
  private acumEspecializados: number = 0;
  private cntEspecializados: number = 0;
  private mayorCurado: number = 0;
  private codMayorCurado: string = "";

  procesarOrden(o: MOrden): void {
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

  totalFacturado(): number {
    return this.acumFacturado;
  }

  promedioEspecializados(): number {
    if (this.cntEspecializados === 0) return 0;
    return this.acumEspecializados / this.cntEspecializados;
  }

  ordenMayorCurado(): string {
    return this.codMayorCurado;
  }
}
