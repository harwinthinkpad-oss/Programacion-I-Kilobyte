import MModulo from "../models/mModulo.js";
import MColeccionista from "../models/mColeccionista.js";
import MMangaYSnacks from "../models/mManga_y_Snacks.js";
export default class CModulo {
    modelo = new MModulo();
    vista;
    controladorSuscripcion;
    constructor(vista, controladorSuscripcion) {
        this.vista = vista;
        this.controladorSuscripcion = controladorSuscripcion;
        this.vista.onNuevaSuscripcion(() => this.procesarSuscripcion());
        this.reportar(null);
    }
    procesarSuscripcion() {
        this.controladorSuscripcion.solicitarSuscripcion((suscripcion) => {
            if (suscripcion === null)
                return;
            this.modelo.procesarSuscripcion(suscripcion);
            this.reportar(suscripcion);
        });
    }
    reportar(suscripcion) {
        let registro = null;
        if (suscripcion !== null) {
            registro = {
                nombre: suscripcion.nombre,
                tipo: suscripcion.tipo,
                peso: suscripcion.peso,
                cobro: suscripcion.cobro,
                valorComercial: suscripcion.valorComercial,
                masDeSeisMeses: suscripcion instanceof MColeccionista
                    ? suscripcion.masDeSeisMeses
                    : null,
                sinAlergenosOVegana: suscripcion instanceof MMangaYSnacks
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
//# sourceMappingURL=cModulo.js.map