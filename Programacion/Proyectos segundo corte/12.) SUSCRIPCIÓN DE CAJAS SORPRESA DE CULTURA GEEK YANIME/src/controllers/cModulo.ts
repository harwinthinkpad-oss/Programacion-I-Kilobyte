import CSuscripcion from "./cSuscripcion.js";
import { iModulo, RegistroSuscripcion } from "../interfaces/iModulo.js";
import MModulo from "../models/mModulo.js";
import MSuscripcion from "../models/mSuscripcion.js";
import MColeccionista from "../models/mColeccionista.js";
import MMangaYSnacks from "../models/mManga_y_Snacks.js";

export default class CModulo {
  private readonly modelo = new MModulo();
  private readonly vista: iModulo;
  private readonly controladorSuscripcion: CSuscripcion;

  constructor(vista: iModulo, controladorSuscripcion: CSuscripcion) {
    this.vista = vista;
    this.controladorSuscripcion = controladorSuscripcion;
    this.vista.onNuevaSuscripcion(() => this.procesarSuscripcion());
    this.reportar(null);
  }

  private procesarSuscripcion(): void {
    this.controladorSuscripcion.solicitarSuscripcion((suscripcion) => {
      if (suscripcion === null) return;
      this.modelo.procesarSuscripcion(suscripcion);
      this.reportar(suscripcion);
    });
  }

  private reportar(suscripcion: MSuscripcion | null): void {
    let registro: RegistroSuscripcion | null = null;
    if (suscripcion !== null) {
      registro = {
        nombre: suscripcion.nombre,
        tipo: suscripcion.tipo,
        peso: suscripcion.peso,
        cobro: suscripcion.cobro,
        valorComercial: suscripcion.valorComercial,
        masDeSeisMeses:
          suscripcion instanceof MColeccionista
            ? suscripcion.masDeSeisMeses
            : null,
        sinAlergenosOVegana:
          suscripcion instanceof MMangaYSnacks
            ? suscripcion.sinAlergenosOVegana
            : null,
      };
    }
    this.vista.reportar({
      suscripcion: registro,
      ingresoTotal: this.modelo.ingresoTotal(),
      promedioValorComercial: this.modelo.promedioValorComercial(),
    });
  }
}
