import { MEstandar } from "../models/MEstandar.js";
import { MSneakers } from "../models/MSneakers.js";
import { MChaqueta } from "../models/MChaqueta.js";
export default class COrden {
    vista;
    callback;
    constructor(vista) {
        this.vista = vista;
        this.vista.onCancelar(() => this.btCancelarOnClick());
        this.vista.onAceptar(() => this.btAceptarOnClick());
    }
    solicitarOrden(callback) {
        this.callback = callback;
        this.vista.mostrar();
    }
    btCancelarOnClick() {
        this.callback(null);
        this.vista.ocultar();
    }
    btAceptarOnClick() {
        const codigo = this.vista.codigo;
        const insumos = this.vista.insumos;
        const tipo = this.vista.tipo;
        if (!codigo || isNaN(insumos) || insumos <= 0) {
            alert("Por favor ingrese un código válido y un costo de insumos mayor a 0.");
            return;
        }
        let orden;
        if (tipo === "Sneakers") {
            orden = new MSneakers({
                codigo,
                insumos,
                coberturaTotal: this.vista.coberturaTotal,
            });
        }
        else if (tipo === "Chaqueta") {
            const parches = this.vista.parches;
            if (isNaN(parches) || parches < 0) {
                alert("Por favor ingrese una cantidad válida de parches (0 o mayor).");
                return;
            }
            orden = new MChaqueta({
                codigo,
                insumos,
                parches,
            });
        }
        else {
            orden = new MEstandar({
                codigo,
                insumos,
            });
        }
        this.callback(orden);
        this.vista.ocultar();
    }
}
//# sourceMappingURL=COrden.js.map