import { IOrden } from "../interfaces/IOrden.js";
declare var bootstrap: any;

export default class VOrdenBootstrap implements IOrden {
  private inCodigo: HTMLInputElement;
  private inInsumos: HTMLInputElement;
  private selTipo: HTMLSelectElement;
  private selCoberturaTotal: HTMLSelectElement;
  private inParches: HTMLInputElement;
  private rowCoberturaTotal: HTMLElement;
  private rowParches: HTMLElement;
  private btCancelar: HTMLButtonElement;
  private btAceptar: HTMLButtonElement;
  private modal: any;

  constructor() {
    this.inCodigo = document.getElementById("ord_inCodigo") as HTMLInputElement;
    this.inInsumos = document.getElementById("ord_inInsumos") as HTMLInputElement;
    this.selTipo = document.getElementById("ord_selTipo") as HTMLSelectElement;
    this.selCoberturaTotal = document.getElementById("ord_selCoberturaTotal") as HTMLSelectElement;
    this.inParches = document.getElementById("ord_inParches") as HTMLInputElement;
    this.rowCoberturaTotal = document.getElementById("ord_rowCoberturaTotal") as HTMLElement;
    this.rowParches = document.getElementById("ord_rowParches") as HTMLElement;
    this.btCancelar = document.getElementById("ord_btCancelar") as HTMLButtonElement;
    this.btAceptar = document.getElementById("ord_btAceptar") as HTMLButtonElement;

    const elementoModal = document.getElementById("modalOrden");
    this.modal = new bootstrap.Modal(elementoModal);

    this.selTipo.onchange = () => this.actualizarCampos();
  }

  private actualizarCampos(): void {
    this.rowCoberturaTotal.hidden = this.selTipo.value !== "Sneakers";
    this.rowParches.hidden = this.selTipo.value !== "Chaqueta";
  }

  get codigo(): string {
    return this.inCodigo.value.trim();
  }

  get insumos(): number {
    return this.inInsumos ? +this.inInsumos.value : 0;
  }

  get tipo(): string {
    return this.selTipo.value;
  }

  get coberturaTotal(): boolean {
    return this.selCoberturaTotal.value === "Si";
  }

  get parches(): number {
    return this.inParches ? +this.inParches.value : 0;
  }

  onAceptar(callback: () => void): void {
    this.btAceptar.onclick = callback;
  }

  onCancelar(callback: () => void): void {
    this.btCancelar.onclick = callback;
  }

  mostrar(): void {
    this.inCodigo.value = "";
    this.inInsumos.value = "";
    this.selTipo.value = "Sneakers";
    this.selCoberturaTotal.value = "No";
    this.inParches.value = "0";
    this.actualizarCampos();
    this.modal.show();
  }

  ocultar(): void {
    this.modal.hide();
  }
}
