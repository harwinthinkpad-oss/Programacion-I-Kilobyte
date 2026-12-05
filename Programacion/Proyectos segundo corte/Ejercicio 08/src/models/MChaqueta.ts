import { MOrden } from "./MOrden.js";

export class MChaqueta extends MOrden {
  protected _parches: number = 0;

  constructor({
    codigo,
    insumos,
    parches,
  }: {
    codigo: string;
    insumos: number;
    parches: number;
  }) {
    super({ codigo, insumos });
    this.parches = parches;
  }

  set parches(valor: number) {
    this._parches = valor < 0 ? 0 : +valor;
  }

  get parches(): number {
    return this._parches;
  }

  override precioFinal(): number {
    return this.insumos + 20 + this.parches * 3.5;
  }

  override horasCurado(): number {
    return 4;
  }
}
