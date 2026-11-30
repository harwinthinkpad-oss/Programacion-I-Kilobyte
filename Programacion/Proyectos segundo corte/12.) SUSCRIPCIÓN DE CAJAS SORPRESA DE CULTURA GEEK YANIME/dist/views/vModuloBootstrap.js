export default class VModuloBootstrap {
    btNueva;
    filas;
    lblIngreso;
    lblPromedio;
    constructor() {
        this.btNueva = document.getElementById("body_btNuevaSuscripcion");
        this.filas = document.getElementById("body_suscripciones");
        this.lblIngreso = document.getElementById("body_lblIngreso");
        this.lblPromedio = document.getElementById("body_lblPromedio");
    }
    onNuevaSuscripcion(callback) {
        this.btNueva.onclick = callback;
    }
    reportar({ suscripcion, ingresoTotal, promedioValorComercial, }) {
        if (suscripcion !== null) {
            const fila = document.createElement("tr");
            const datosExtra = suscripcion.masDeSeisMeses !== null
                ? suscripcion.masDeSeisMeses
                    ? "Más de 6 meses"
                    : "6 meses o menos"
                : suscripcion.sinAlergenosOVegana !== null
                    ? suscripcion.sinAlergenosOVegana
                        ? "Sí"
                        : "No"
                    : "-";
            for (const valor of [
                suscripcion.nombre,
                suscripcion.tipo,
                `${suscripcion.peso} kg`,
                datosExtra,
                `$${this.formatearMonto(suscripcion.cobro)}`,
                `$${this.formatearMonto(suscripcion.valorComercial)}`,
            ]) {
                const celda = document.createElement("td");
                celda.textContent = valor;
                fila.append(celda);
            }
            this.filas.append(fila);
        }
        this.lblIngreso.textContent = `$${this.formatearMonto(ingresoTotal)}`;
        this.lblPromedio.textContent = `$${this.formatearMonto(promedioValorComercial)}`;
    }
    formatearMonto(monto) {
        return monto.toFixed(2);
    }
}
//# sourceMappingURL=vModuloBootstrap.js.map