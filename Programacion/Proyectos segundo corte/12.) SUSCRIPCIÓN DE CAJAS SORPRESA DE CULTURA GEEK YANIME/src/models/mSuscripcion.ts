export default class MSuscripcion {
  private _nombre: string = "";
  private _peso: number = 0;

  constructor({ nombre, peso }: { nombre: string; peso: number }) {
    this.nombre = nombre;
    this.peso = peso;
  }

  get nombre(): string {
    return this._nombre;
  }
  set nombre(nombre: string) {
    this._nombre = nombre;
  }

  get peso(): number {
    return this._peso;
  }
  set peso(peso: number) {
    this._peso = peso;
  }

  get tipo(): "Estándar" | "Edición Coleccionista" | "Manga & Snacks Japoneses" {
    return "Estándar";
  }

  get cobro(): number {
    return 18 + 2 * this.peso;
  }

  get valorComercial(): number {
    return 1.4 * this.cobro;
  }
}