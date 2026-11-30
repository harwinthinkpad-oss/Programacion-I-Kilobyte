import { iModulo, RegistroSuscripcion } from "../interfaces/iModulo.js";

export default class VModuloBootstrap implements iModulo {
  private readonly btNueva: HTMLButtonElement;
  private readonly filas: HTMLElement;
  private readonly lblIngreso: HTMLElement;
  private readonly lblPromedio: HTMLElement;

  constructor() {
    this.btNueva = document.getElementById("body_btNuevaSuscripcion") as HTMLButtonElement;
    this.filas = document.getElementById("body_suscripciones") as HTMLElement;
    this.lblIngreso = document.getElementById("body_lblIngreso") as HTMLElement;
    this.lblPromedio = document.getElementById("body_lblPromedio") as HTMLElement;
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
      const fila = document.createElement("tr");
      const datosExtra =
        suscripcion.masDeSeisMeses !== null
          ? suscripcion.masDeSeisMeses
            ? "Más de 6 meses"
            : "6 meses o menos"
          : suscripcion.sinAlergenosOVegana !== null
            ? suscripcion.sinAlergenosOVegana
              ? "Sí"
              : "No"
            : "-";
      for (const valor of [
        suscripcion.nombre,
        suscripcion.tipo,
        `${suscripcion.peso} kg`,
        datosExtra,
        `$${this.formatearMonto(suscripcion.cobro)}`,
        `$${this.formatearMonto(suscripcion.valorComercial)}`,
      ]) {
        const celda = document.createElement("td");
        celda.textContent = valor;
        fila.append(celda);
      }
      this.filas.append(fila);
    }
    this.lblIngreso.textContent = `$${this.formatearMonto(ingresoTotal)}`;
    this.lblPromedio.textContent = `$${this.formatearMonto(promedioValorComercial)}`;
  }

  private formatearMonto(monto: number): string {
    return monto.toFixed(2);
  }
}
