import MAfiliado from './MAfiliado';
export default class MCrossfit extends MAfiliado {
    private _entrenamientoMasDe4Dias: boolean = false;
    private _areaEspecializada: boolean = false;

    constructor({nombre, cedula, Modalidad, matriculabase, entrenamientoMasDe4Dias}: {nombre: string, cedula: number, Modalidad: "Musculacion" | "Crossfit", matriculabase: number, entrenamientoMasDe4Dias: boolean}){
        super({nombre, cedula, Modalidad, matriculabase});
        this.entrenamientoMasDe4Dias = entrenamientoMasDe4Dias;
    }
    get entrenamientoMasDe4Dias(): boolean {
        return this._entrenamientoMasDe4Dias;
    }
    set entrenamientoMasDe4Dias(entrenamientoMasDe4Dias: boolean) {
        this._entrenamientoMasDe4Dias = entrenamientoMasDe4Dias;
    }
    recargoUsoEsp(): number {
        
    }
}