import MSuscripcion from "./mSuscripcion.js";

export default class MColeccionista extends MSuscripcion {
  private _masDeSeisMeses: boolean = false;

  constructor({
    nombre,
    peso,
    masDeSeisMeses,
  }: {
    nombre: string;
    peso: number;
    masDeSeisMeses: boolean;
  }) {
    super({ nombre, peso });
    this.masDeSeisMeses = masDeSeisMeses;
  }

  get masDeSeisMeses(): boolean {
    return this._masDeSeisMeses;
  }
  set masDeSeisMeses(masDeSeisMeses: boolean) {
    this._masDeSeisMeses = masDeSeisMeses;
  }

  get tipo(): "Estándar" | "Edición Coleccionista" | "Manga & Snacks Japoneses" {
    return "Edición Coleccionista";
  }

  get cobro(): number {
    const subtotal = 30 + 2.5 * this.peso;
    return this.masDeSeisMeses ? subtotal * 0.85 : subtotal;
  }

  get valorComercial(): number {
    return 1.8 * this.cobro;
  }
}