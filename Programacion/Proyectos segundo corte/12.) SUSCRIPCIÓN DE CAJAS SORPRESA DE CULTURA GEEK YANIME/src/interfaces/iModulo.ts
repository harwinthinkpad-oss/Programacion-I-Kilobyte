import { TipoCaja } from "./iSuscripcion.js";

export type RegistroSuscripcion = {
  nombre: string;
  tipo: TipoCaja;
  peso: number;
  cobro: number;
  valorComercial: number;
  masDeSeisMeses: boolean | null;
  sinAlergenosOVegana: boolean | null;
};

export interface iModulo {
  onNuevaSuscripcion(callback: () => void): void;
  reportar({
    suscripcion,
    ingresoTotal,
    promedioValorComercial,
  }: {
    suscripcion: RegistroSuscripcion | null;
    ingresoTotal: number;
    promedioValorComercial: number;
  }): void;
}
