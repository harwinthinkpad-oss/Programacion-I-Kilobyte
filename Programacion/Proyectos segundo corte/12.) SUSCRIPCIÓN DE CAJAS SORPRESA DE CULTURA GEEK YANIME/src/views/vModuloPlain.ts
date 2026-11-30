import { iModulo, RegistroSuscripcion } from "../interfaces/iModulo.js";

export default class VModuloPlain implements iModulo {
  private readonly btNueva: HTMLButtonElement;
  private readonly reporte: HTMLElement;
  private detalleSuscripciones = "";

  constructor() {
    this.btNueva = document.getElementById("body_btNuevaSuscripcion") as HTMLButtonElement;
    this.reporte = document.getElementById("body_reporte") as HTMLElement;
  }

  onNuevaSuscripcion(callback: () => void): void {
    this.btNueva.onclick = callback;
  }

  reportar({
    suscripcion,
    ingresoTotal,
    promedioValorComercial,
  }: {
    suscripcion: RegistroSuscripcion | null;
    ingresoTotal: number;
    promedioValorComercial: number;
  }): void {
    if (suscripcion !== null) {
      this.detalleSuscripciones +=
        `${suscripcion.nombre} -> Paga: $${this.formatearMonto(suscripcion.cobro)} | ` +
        `Valor contenido: $${this.formatearMonto(suscripcion.valorComercial)}\n`;
    }
    let texto = this.detalleSuscripciones;
    if (texto !== "") texto += "\n";
    texto += `Ingreso total por suscripciones: $${this.formatearMonto(ingresoTotal)}\n`;
    texto += `Promedio de valor comercial entregado: $${this.formatearMonto(promedioValorComercial)}`;
    this.reporte.textContent = texto;
  }

  private formatearMonto(monto: number): string {
    return monto.toFixed(2);
  }
}
