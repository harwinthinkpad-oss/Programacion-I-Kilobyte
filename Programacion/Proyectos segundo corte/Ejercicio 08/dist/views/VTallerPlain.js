export default class VTallerPlain {
    btNuevaOrden;
    listaOrdenes;
    lblTotalFacturado;
    lblPromedioEspecializados;
    lblOrdenMayorCurado;
    constructor() {
        this.btNuevaOrden = document.getElementById("body_btNuevaOrden");
        this.listaOrdenes = document.getElementById("body_listaOrdenes");
        this.lblTotalFacturado = document.getElementById("body_lblTotalFacturado");
        this.lblPromedioEspecializados = document.getElementById("body_lblPromedioEspecializados");
        this.lblOrdenMayorCurado = document.getElementById("body_lblOrdenMayorCurado");
    }
    onNuevaOrden(callback) {
        this.btNuevaOrden.onclick = callback;
    }
    reportar({ codigo, precioFinal, horasCurado, totalFacturado, promedioEspecializados, ordenMayorCurado, }) {
        const item = document.createElement("div");
        item.style.padding = "4px 0";
        item.textContent = `Orden ${codigo} -> Precio: $${precioFinal.toFixed(2)} | Curado: ${horasCurado} h`;
        this.listaOrdenes.appendChild(item);
        this.lblTotalFacturado.textContent = `$${totalFacturado.toFixed(2)}`;
        this.lblPromedioEspecializados.textContent = `$${promedioEspecializados.toFixed(2)}`;
        this.lblOrdenMayorCurado.textContent = ordenMayorCurado || "—";
    }
}
//# sourceMappingURL=VTallerPlain.js.map