export default class VModuloPlain {
    btNueva;
    reporte;
    detalleSuscripciones = "";
    constructor() {
        this.btNueva = document.getElementById("body_btNuevaSuscripcion");
        this.reporte = document.getElementById("body_reporte");
    }
    onNuevaSuscripcion(callback) {
        this.btNueva.onclick = callback;
    }
    reportar({ suscripcion, ingresoTotal, promedioValorComercial, }) {
        if (suscripcion !== null) {
            this.detalleSuscripciones +=
                `${suscripcion.nombre} -> Paga: $${this.formatearMonto(suscripcion.cobro)} | ` +
                    `Valor contenido: $${this.formatearMonto(suscripcion.valorComercial)}\n`;
        }
        let texto = this.detalleSuscripciones;
        if (texto !== "")
            texto += "\n";
        texto += `Ingreso total por suscripciones: $${this.formatearMonto(ingresoTotal)}\n`;
        texto += `Promedio de valor comercial entregado: $${this.formatearMonto(promedioValorComercial)}`;
        this.reporte.textContent = texto;
    }
    formatearMonto(monto) {
        return monto.toFixed(2);
    }
}
//# sourceMappingURL=vModuloPlain.js.map