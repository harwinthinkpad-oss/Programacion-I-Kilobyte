import { iSuscripcion, TipoCaja } from "../interfaces/iSuscripcion.js";
import MColeccionista from "../models/mColeccionista.js";
import MMangaYSnacks from "../models/mManga_y_Snacks.js";
import MSuscripcion from "../models/mSuscripcion.js";

export default class CSuscripcion {
  private readonly vista: iSuscripcion;
  private callback!: (suscripcion: MSuscripcion | null) => void;

  constructor(vista: iSuscripcion) {
    this.vista = vista;
    this.vista.onCancelar(() => this.cancelar());
    this.vista.onAceptar(() => this.aceptar());
  }

  solicitarSuscripcion(callback: (suscripcion: MSuscripcion | null) => void): void {
    this.callback = callback;
    this.vista.mostrar();
  }

  private cancelar(): void {
    this.callback(null);
    this.vista.ocultar();
  }

  private aceptar(): void {
    const datos = {
      nombre: this.vista.nombre,
      peso: this.vista.peso,
    };
    let suscripcion: MSuscripcion;
    const tipo: TipoCaja = this.vista.tipo;

    if (tipo === "Edición Coleccionista") {
      suscripcion = new MColeccionista({
        ...datos,
        masDeSeisMeses: this.vista.masDeSeisMeses,
      });
    } else if (tipo === "Manga & Snacks Japoneses") {
      suscripcion = new MMangaYSnacks({
        ...datos,
        sinAlergenosOVegana: this.vista.sinAlergenosOVegana,
      });
    } else {
      suscripcion = new MSuscripcion(datos);
    }

    this.callback(suscripcion);
    this.vista.ocultar();
  }
}
