import { iSuscripcion, TipoCaja } from "../interfaces/iSuscripcion.js";

declare const bootstrap: {
  Modal: new (element: Element) => { show(): void; hide(): void };
};

export default class VSuscripcionBootstrap implements iSuscripcion {
  private readonly modal: { show(): void; hide(): void };
  private readonly form: HTMLFormElement;
  private readonly btCancelar: HTMLButtonElement;
  private readonly inNombre: HTMLInputElement;
  private readonly inPeso: HTMLInputElement;
  private readonly inTipo: HTMLSelectElement;
  private readonly grupoAntiguedad: HTMLElement;
  private readonly inMasDeSeisMeses: HTMLInputElement;
  private readonly grupoVegana: HTMLElement;
  private readonly inVegana: HTMLInputElement;
  private cancelarCallback!: () => void;
  private aceptarCallback!: () => void;

  constructor() {
    const elementoModal = document.getElementById("suscripcion") as HTMLElement;
    this.modal = new bootstrap.Modal(elementoModal);
    this.form = document.getElementById("suscripcion_form") as HTMLFormElement;
    this.btCancelar = document.getElementById("suscripcion_btCancelar") as HTMLButtonElement;
    this.inNombre = document.getElementById("suscripcion_inNombre") as HTMLInputElement;
    this.inPeso = document.getElementById("suscripcion_inPeso") as HTMLInputElement;
    this.inTipo = document.getElementById("suscripcion_inTipo") as HTMLSelectElement;
    this.grupoAntiguedad = document.getElementById("suscripcion_grupoAntiguedad") as HTMLElement;
    this.inMasDeSeisMeses = document.getElementById("suscripcion_inMasDeSeisMeses") as HTMLInputElement;
    this.grupoVegana = document.getElementById("suscripcion_grupoVegana") as HTMLElement;
    this.inVegana = document.getElementById("suscripcion_inVegana") as HTMLInputElement;
    this.inTipo.onchange = () => this.actualizarOpciones();
    this.actualizarOpciones();
  }

  get nombre(): string {
    return this.inNombre.value.trim();
  }

  get peso(): number {
    return this.inPeso.valueAsNumber;
  }

  get tipo(): TipoCaja {
    return this.inTipo.value as TipoCaja;
  }

  get masDeSeisMeses(): boolean {
    return this.inMasDeSeisMeses.checked;
  }

  get sinAlergenosOVegana(): boolean {
    return this.inVegana.checked;
  }

  onCancelar(callback: () => void): void {
    this.cancelarCallback = callback;
    this.btCancelar.onclick = callback;
  }

  onAceptar(callback: () => void): void {
    this.aceptarCallback = callback;
    this.form.onsubmit = (event) => {
      event.preventDefault();
      this.aceptarCallback();
    };
  }

  mostrar(): void {
    this.form.reset();
    this.actualizarOpciones();
    this.modal.show();
    this.inNombre.focus();
  }

  ocultar(): void {
    this.modal.hide();
  }

  private actualizarOpciones(): void {
    const coleccionista = this.tipo === "Edición Coleccionista";
    const manga = this.tipo === "Manga & Snacks Japoneses";
    this.grupoAntiguedad.hidden = !coleccionista;
    this.grupoVegana.hidden = !manga;
  }
}
