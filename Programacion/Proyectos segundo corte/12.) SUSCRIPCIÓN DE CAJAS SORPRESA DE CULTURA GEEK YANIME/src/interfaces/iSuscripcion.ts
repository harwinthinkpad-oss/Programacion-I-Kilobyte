export type TipoCaja =
  | "Estándar"
  | "Edición Coleccionista"
  | "Manga & Snacks Japoneses";

export interface iSuscripcion {
  readonly nombre: string;
  readonly peso: number;
  readonly tipo: TipoCaja;
  readonly masDeSeisMeses: boolean;
  readonly sinAlergenosOVegana: boolean;
  onCancelar(callback: () => void): void;
  onAceptar(callback: () => void): void;
  mostrar(): void;
  ocultar(): void;
}
