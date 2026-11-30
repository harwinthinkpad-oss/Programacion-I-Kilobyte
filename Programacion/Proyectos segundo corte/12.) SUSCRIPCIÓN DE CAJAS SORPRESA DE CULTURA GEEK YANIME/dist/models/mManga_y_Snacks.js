import MSuscripcion from "./mSuscripcion.js";
export default class MMangaYSnacks extends MSuscripcion {
    _sinAlergenosOVegana = false;
    constructor({ nombre, peso, sinAlergenosOVegana, }) {
        super({ nombre, peso });
        this.sinAlergenosOVegana = sinAlergenosOVegana;
    }
    get sinAlergenosOVegana() {
        return this._sinAlergenosOVegana;
    }
    set sinAlergenosOVegana(sinAlergenosOVegana) {
        this._sinAlergenosOVegana = sinAlergenosOVegana;
    }
    get tipo() {
        return "Manga & Snacks Japoneses";
    }
    get cobro() {
        return 22 + 1.5 * this.peso + (this.sinAlergenosOVegana ? 3 : 0);
    }
    get valorComercial() {
        return 1.5 * this.cobro;
    }
}
//# sourceMappingURL=mManga_y_Snacks.js.map