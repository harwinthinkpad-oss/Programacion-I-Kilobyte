import { ITaller } from "../interfaces/ITaller.js";

export default class VTallerPlain implements ITaller {
  private btNuevaOrden: HTMLButtonElement;
  private listaOrdenes: HTMLElement;
  private lblTotalFacturado: HTMLElement;
  private lblPromedioEspecializados: HTMLElement;
  private lblOrdenMayorCurado: HTMLElement;

  constructor() {
    this.btNuevaOrden = document.getElementById("body_btNuevaOrden") as HTMLButtonElement;
    this.listaOrdenes = document.getElementById("body_listaOrdenes") as HTMLElement;
    this.lblTotalFacturado = document.getElementById("body_lblTotalFacturado") as HTMLElement;
    this.lblPromedioEspecializados = document.getElementById("body_lblPromedioEspecializados") as HTMLElement;
    this.lblOrdenMayorCurado = document.getElementById("body_lblOrdenMayorCurado") as HTMLElement;
  }

  onNuevaOrden(callback: () => void): void {
    this.btNuevaOrden.onclick = callback;
  }

  reportar({
    codigo,
    precioFinal,
    horasCurado,
    totalFacturado,
    promedioEspecializados,
    ordenMayorCurado,
  }: {
    codigo: string;
    tipo: string;
    insumos: number;
    detalle: string;
    precioFinal: number;
    horasCurado: number;
    totalFacturado: number;
    promedioEspecializados: number;
    ordenMayorCurado: string;
  }): void {
    const item = document.createElement("div");
    item.style.padding = "4px 0";
    item.textContent = `Orden ${codigo} -> Precio: $${precioFinal.toFixed(2)} | Curado: ${horasCurado} h`;
    this.listaOrdenes.appendChild(item);

    this.lblTotalFacturado.textContent = `$${totalFacturado.toFixed(2)}`;
    this.lblPromedioEspecializados.textContent = `$${promedioEspecializados.toFixed(2)}`;
    this.lblOrdenMayorCurado.textContent = ordenMayorCurado || "—";
  }
}
