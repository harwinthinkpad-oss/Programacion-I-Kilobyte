import MAfiliado from './MAfiliado';
export default class MCrossfit extends MAfiliado {
    private _entrenamientoMasDe4Dias: boolean = false;
    private _areaEspecializada: boolean = false;

    constructor({nombre, cedula, Modalidad, matriculabase, entrenamientoMasDe4Dias, areaEspecializada}: {nombre: string, cedula: number, Modalidad: "Musculacion" | "Crossfit", matriculabase: number, entrenamientoMasDe4Dias: boolean, areaEspecializada: boolean}){
        super({nombre, cedula, Modalidad, matriculabase});
        this.entrenamientoMasDe4Dias = entrenamientoMasDe4Dias;
        this.areaEspecializada = areaEspecializada;
    }
    get entrenamientoMasDe4Dias(): boolean {
        return this._entrenamientoMasDe4Dias;
    }
    set entrenamientoMasDe4Dias(entrenamientoMasDe4Dias: boolean) {
        this._entrenamientoMasDe4Dias = entrenamientoMasDe4Dias;
    }
    get areaEspecializada(): boolean {
        return this._areaEspecializada;
    }
    set areaEspecializada(areaEspecializada: boolean) {
        this._areaEspecializada = areaEspecializada;
    }
    recargoUsoEsp(): number {
        if(this.areaEspecializada === true){
            return this.matriculabase + 12;
        }
        return this.matriculabase;
    }
    recargoDeEquipo(): number {
        if(this.entrenamientoMasDe4Dias === true){
            return this.matriculabase + 5;
        }
        return this.matriculabase;
    }
    
}