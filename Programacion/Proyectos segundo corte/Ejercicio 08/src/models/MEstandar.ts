import { MOrden } from "./MOrden.js";

export class MEstandar extends MOrden {
  constructor({
    codigo,
    insumos,
  }: {
    codigo: string;
    insumos: number;
  }) {
    super({ codigo, insumos });
  }

  override precioFinal(): number {
    return this.insumos + 10;
  }

  override horasCurado(): number {
    return 2;
  }
}
