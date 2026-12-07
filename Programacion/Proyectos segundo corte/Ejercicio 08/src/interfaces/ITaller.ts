export interface ITaller {
  onNuevaOrden(callback: () => void): void;
  reportar(datos: {
    codigo: string;
    tipo: string;
    insumos: number;
    detalle: string;
    precioFinal: number;
    horasCurado: number;
    totalFacturado: number;
    promedioEspecializados: number;
    ordenMayorCurado: string;
  }): void;
}
