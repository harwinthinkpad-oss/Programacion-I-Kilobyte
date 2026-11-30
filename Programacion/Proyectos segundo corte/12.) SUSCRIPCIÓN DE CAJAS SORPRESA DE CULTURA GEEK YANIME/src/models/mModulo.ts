import MSuscripcion from "./mSuscripcion.js";

export default class MModulo {
  private acIngresoTotal: number = 0;
  private acValorComercial: number = 0;
  private cntSuscripciones: number = 0;

  procesarSuscripcion(suscripcion: MSuscripcion): void {
    this.acIngresoTotal += suscripcion.cobro;
    this.acValorComercial += suscripcion.valorComercial;
    this.cntSuscripciones++;
  }

  ingresoTotal(): number {
    return this.acIngresoTotal;
  }

  promedioValorComercial(): number {
    if (this.cntSuscripciones > 0) {
      return this.acValorComercial / this.cntSuscripciones;
    }
    return 0;
  }
}