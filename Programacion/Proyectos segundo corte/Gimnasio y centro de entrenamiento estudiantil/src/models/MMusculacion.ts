import MAfiliado from './MAfiliado';
export default class MMusculacion extends MAfiliado {
        private _EvalNutricional: boolean = false;
    private _ModalidadTrimestral: boolean = false;

    constructor({nombre, cedula, Modalidad, matriculabase, EvalNutricional, ModalidadTrimestral}: {nombre: string, cedula: number, Modalidad: "Musculacion" | "Crossfit", matriculabase: number, EvalNutricional: boolean, ModalidadTrimestral: boolean}){
        super({nombre, cedula, Modalidad, matriculabase});
        this.EvalNutricional = EvalNutricional;
        this.ModalidadTrimestral = ModalidadTrimestral;
    }

    get EvalNutricional(): boolean {
        return this._EvalNutricional;
    }
    set EvalNutricional(EvalNutricional: boolean) {
        this._EvalNutricional = EvalNutricional;
    }
    get ModalidadTrimestral(): boolean {
        return this._ModalidadTrimestral;
    }
    set ModalidadTrimestral(ModalidadTrimestral: boolean) {
        this._ModalidadTrimestral = ModalidadTrimestral;
    }
    recargoEvalNutricional(): number {
        if (this._EvalNutricional === true) {
            return this.matriculabase + 10;
        }
        return this.matriculabase;
    }
    descTrimestralAdelantado(): number {
        if (this.ModalidadTrimestral === true) {
            return this.recargoEvalNutricional() * 0.10;
        }
        return this.recargoEvalNutricional();
    }
}