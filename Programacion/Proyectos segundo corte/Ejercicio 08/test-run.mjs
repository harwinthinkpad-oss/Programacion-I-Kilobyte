import MTaller from "./dist/models/MTaller.js";
import { MEstandar } from "./dist/models/MEstandar.js";
import { MSneakers } from "./dist/models/MSneakers.js";
import { MChaqueta } from "./dist/models/MChaqueta.js";

const taller = new MTaller();

function procesarYMostrar(orden) {
  taller.procesarOrden(orden);
  console.log(
    `Orden ${orden.codigo} -> Precio: $${orden.precioFinal().toFixed(2)} | Curado: ${orden.horasCurado()} h`
  );
}

const c01 = new MSneakers({ codigo: "C01", insumos: 8, coberturaTotal: true });
const c02 = new MChaqueta({ codigo: "C02", insumos: 6, parches: 3 });
const c03 = new MEstandar({ codigo: "C03", insumos: 5 });
const c04 = new MSneakers({ codigo: "C04", insumos: 10, coberturaTotal: false });

procesarYMostrar(c01);
procesarYMostrar(c02);
procesarYMostrar(c03);
procesarYMostrar(c04);

console.log("");
console.log(`Total facturado por el taller: $${taller.totalFacturado().toFixed(2)}`);
console.log(`Promedio en trabajos especializados: $${taller.promedioEspecializados().toFixed(2)}`);
console.log(`Orden con mayor tiempo de curado: ${taller.ordenMayorCurado()}`);
