export interface IOrden {
  get codigo(): string;
  get insumos(): number;
  get tipo(): string;
  get coberturaTotal(): boolean;
  get parches(): number;
  mostrar(): void;
  ocultar(): void;
  onAceptar(callback: () => void): void;
  onCancelar(callback: () => void): void;
}
