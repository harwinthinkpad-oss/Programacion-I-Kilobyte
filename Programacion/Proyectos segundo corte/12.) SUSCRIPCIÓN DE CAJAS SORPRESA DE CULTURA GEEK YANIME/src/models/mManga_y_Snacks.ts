import MSuscripcion from "./mSuscripcion.js";

export default class MMangaYSnacks extends MSuscripcion {
  private _sinAlergenosOVegana: boolean = false;

  constructor({
    nombre,
    peso,
    sinAlergenosOVegana,
  }: {
    nombre: string;
    peso: number;
    sinAlergenosOVegana: boolean;
  }) {
    super({ nombre, peso });
    this.sinAlergenosOVegana = sinAlergenosOVegana;
  }

  get sinAlergenosOVegana(): boolean {
    return this._sinAlergenosOVegana;
  }
  set sinAlergenosOVegana(sinAlergenosOVegana: boolean) {
    this._sinAlergenosOVegana = sinAlergenosOVegana;
  }

  get tipo(): "Estándar" | "Edición Coleccionista" | "Manga & Snacks Japoneses" {
    return "Manga & Snacks Japoneses";
  }

  get cobro(): number {
    return 22 + 1.5 * this.peso + (this.sinAlergenosOVegana ? 3 : 0);
  }

  get valorComercial(): number {
    return 1.5 * this.cobro;
  }
}