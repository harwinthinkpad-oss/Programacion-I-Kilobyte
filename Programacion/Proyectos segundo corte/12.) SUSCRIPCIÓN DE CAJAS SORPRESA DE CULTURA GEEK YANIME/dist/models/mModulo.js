export default class MModulo {
    acIngresoTotal = 0;
    acValorComercial = 0;
    cntSuscripciones = 0;
    procesarSuscripcion(suscripcion) {
        this.acIngresoTotal += suscripcion.cobro;
        this.acValorComercial += suscripcion.valorComercial;
        this.cntSuscripciones++;
    }
    ingresoTotal() {
        return this.acIngresoTotal;
    }
    promedioValorComercial() {
        if (this.cntSuscripciones > 0) {
            return this.acValorComercial / this.cntSuscripciones;
        }
        return 0;
    }
}
//# sourceMappingURL=mModulo.js.map