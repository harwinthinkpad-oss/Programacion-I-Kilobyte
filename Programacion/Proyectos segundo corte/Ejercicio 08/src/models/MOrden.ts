
export abstract class MOrden {
  protected _codigo: string = "";
  protected _insumos: number = 0;

  constructor({
    codigo,
    insumos,
  }: {
    codigo: string;
    insumos: number;
  }) {
    this.codigo = codigo;
    this.insumos = insumos;
  }
  set codigo(valor: string) {
    this._codigo = valor ? valor.trim().toUpperCase() : "";
  }

  get codigo(): string {
    return this._codigo;
  }

  set insumos(valor: number) {
    this._insumos = valor < 0 ? 0 : +valor;
  }

  get insumos(): number {
    return this._insumos;
  }

  abstract precioFinal(): number;

  abstract horasCurado(): number;
}
