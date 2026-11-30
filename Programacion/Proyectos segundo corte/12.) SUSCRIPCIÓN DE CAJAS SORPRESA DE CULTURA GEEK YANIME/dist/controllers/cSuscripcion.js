import MColeccionista from "../models/mColeccionista.js";
import MMangaYSnacks from "../models/mManga_y_Snacks.js";
import MSuscripcion from "../models/mSuscripcion.js";
export default class CSuscripcion {
    vista;
    callback;
    constructor(vista) {
        this.vista = vista;
        this.vista.onCancelar(() => this.cancelar());
        this.vista.onAceptar(() => this.aceptar());
    }
    solicitarSuscripcion(callback) {
        this.callback = callback;
        this.vista.mostrar();
    }
    cancelar() {
        this.callback(null);
        this.vista.ocultar();
    }
    aceptar() {
        const datos = {
            nombre: this.vista.nombre,
            peso: this.vista.peso,
        };
        let suscripcion;
        const tipo = this.vista.tipo;
        if (tipo === "Edición Coleccionista") {
            suscripcion = new MColeccionista({
                ...datos,
                masDeSeisMeses: this.vista.masDeSeisMeses,
            });
        }
        else if (tipo === "Manga & Snacks Japoneses") {
            suscripcion = new MMangaYSnacks({
                ...datos,
                sinAlergenosOVegana: this.vista.sinAlergenosOVegana,
            });
        }
        else {
            suscripcion = new MSuscripcion(datos);
        }
        this.callback(suscripcion);
        this.vista.ocultar();
    }
}
//# sourceMappingURL=cSuscripcion.js.map