export default class VTallerBootstrap {
    btNuevaOrden;
    tbOrdenes;
    lblTotalFacturado;
    lblPromedioEspecializados;
    lblOrdenMayorCurado;
    constructor() {
        this.btNuevaOrden = document.getElementById("body_btNuevaOrden");
        this.tbOrdenes = document.getElementById("body_tbOrdenes");
        this.lblTotalFacturado = document.getElementById("body_lblTotalFacturado");
        this.lblPromedioEspecializados = document.getElementById("body_lblPromedioEspecializados");
        this.lblOrdenMayorCurado = document.getElementById("body_lblOrdenMayorCurado");
    }
    onNuevaOrden(callback) {
        this.btNuevaOrden.onclick = callback;
    }
    reportar({ codigo, tipo, insumos, detalle, precioFinal, horasCurado, totalFacturado, promedioEspecializados, ordenMayorCurado, }) {
        const fila = document.createElement("tr");
        const tdCodigo = document.createElement("td");
        const strongCodigo = document.createElement("strong");
        strongCodigo.textContent = codigo;
        tdCodigo.appendChild(strongCodigo);
        const tdTipo = document.createElement("td");
        const badge = document.createElement("span");
        let badgeClass = "bg-secondary";
        if (tipo === "Sneakers") {
            badgeClass = "bg-primary";
        }
        else if (tipo === "Chaqueta") {
            badgeClass = "bg-info text-dark";
        }
        badge.className = `badge ${badgeClass}`;
        badge.textContent = tipo;
        tdTipo.appendChild(badge);
        const tdInsumos = document.createElement("td");
        tdInsumos.className = "text-end";
        tdInsumos.textContent = `$${insumos.toFixed(2)}`;
        const tdDetalle = document.createElement("td");
        tdDetalle.className = "text-muted";
        tdDetalle.textContent = detalle;
        const tdPrecio = document.createElement("td");
        tdPrecio.className = "text-end fw-bold text-success";
        tdPrecio.textContent = `$${precioFinal.toFixed(2)}`;
        const tdCurado = document.createElement("td");
        tdCurado.className = "text-end fw-semibold text-warning-emphasis";
        tdCurado.textContent = `${horasCurado} h`;
        fila.append(tdCodigo, tdTipo, tdInsumos, tdDetalle, tdPrecio, tdCurado);
        this.tbOrdenes.appendChild(fila);
        this.lblTotalFacturado.textContent = `$${totalFacturado.toFixed(2)}`;
        this.lblPromedioEspecializados.textContent = `$${promedioEspecializados.toFixed(2)}`;
        this.lblOrdenMayorCurado.textContent = ordenMayorCurado || "—";
    }
}
//# sourceMappingURL=VTallerBootstrap.js.map