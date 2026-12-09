export default class MAfiliado {
    private _nombre: string = "";
    private _cedula: number = 0;
    private _Modalidad: "Musculacion" | "Crossfit" = "Musculacion";
    private _matriculabase: number = 0;

    constructor({nombre, cedula, Modalidad, matriculabase}: {nombre: string, cedula: number, Modalidad: "Musculacion" | "Crossfit", matriculabase: number}){
        this.nombre = nombre;
        this.cedula = cedula;
        this.Modalidad = Modalidad;
        this.matriculabase = matriculabase;
        }

        set nombre(nombre: string){
            this._nombre = nombre;
        }
        get nombre(): string{
            return this._nombre;
        }
        set cedula(cedula: number){
            this._cedula = cedula;
        }
        get cedula(): number{
            return this._cedula;
        }
        set Modalidad(Modalidad: "Musculacion" | "Crossfit"){
            this._Modalidad = Modalidad;
        }
        get Modalidad(): "Musculacion" | "Crossfit"{
            return this._Modalidad;
        }
        set matriculabase(matriculabase: number){
            this._matriculabase = matriculabase + 20;
        }
        get matriculabase(): number{
            return this._matriculabase;
        }
        cuotaMensual(): number{
            return this.matriculabase;
        }
    }
