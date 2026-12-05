import { MOrden } from "./MOrden.js";

export class MSneakers extends MOrden {
  protected _coberturaTotal: boolean = false;

  constructor({
    codigo,
    insumos,
    coberturaTotal,
  }: {
    codigo: string;
    insumos: number;
    coberturaTotal: boolean;
  }) {
    super({ codigo, insumos });
    this.coberturaTotal = coberturaTotal;
  }

  set coberturaTotal(valor: boolean) {
    this._coberturaTotal = Boolean(valor);
  }

  get coberturaTotal(): boolean {
    return this._coberturaTotal;
  }

  override precioFinal(): number {
    const subtotal = this.insumos + 25;
    let factor = 1.0;
    if (this.coberturaTotal) {
      factor = 1.15;
    }
    return subtotal * factor;
  }

  override horasCurado(): number {
    let extra = 0;
    if (this.coberturaTotal) {
      extra = 2;
    }
    return 6 + extra;
  }
}
