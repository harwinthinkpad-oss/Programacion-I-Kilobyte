SUSCRIPCIÓN DE CAJAS SORPRESA GEEK Y ANIME
Análisis y diseño de clases

Planteamiento:
Calcular el cobro según el tipo de caja seleccionada.
Estándar: suma $18 + $2 por kg.
Edición Coleccionista: suma $30 + $2.50 por kg; si tiene más de 6 meses, aplica descuento del 15%.
Manga y Snacks Japoneses: suma $22 + $1.50 por kg y $3 si selecciona opción vegana/sin alérgenos.

Datos de ejemplo (nombre, peso, tipo y condición):
G101, 2 kg, Estándar
G102, 4 kg, Edición Coleccionista, Sí tiene más de 6 meses
G103, 3 kg, Manga y Snacks Japoneses, Sí opción vegana
G104, 5 kg, Edición Coleccionista, No tiene más de 6 meses

Requerimientos:
R1 Cobro por suscripción.
R2 Ingreso total por suscripciones.
R3 Promedio general del valor comercial entregado.

Salida requerida:
G101 -> Paga: $22.00 | Valor contenido: $30.80
G102 -> Paga: $34.00 | Valor contenido: $61.20
G103 -> Paga: $29.50 | Valor contenido: $44.25
G104 -> Paga: $42.50 | Valor contenido: $76.50

Ingreso total por suscripciones: $128.00
Promedio general del valor comercial entregado: $53.19

Análisis y diseño (clases):

MSuscripcion
- nombre
- peso
- get tipo()
- get cobro()
- get valorComercial()
- constructor(nombre, peso)

MColeccionista
- masDeSeisMeses
- get tipo()
- get cobro()
- get valorComercial()
- constructor(nombre, peso, masDeSeisMeses)

MMangaYSnacks
- sinAlergenosOVegana
- get tipo()
- get cobro()
- get valorComercial()
- constructor(nombre, peso, sinAlergenosOVegana)

MModulo
- acIngresoTotal
- acValorComercial
- cntSuscripciones
- procesarSuscripcion(suscripcion)
- ingresoTotal()
- promedioValorComercial()

Lógica de procesamiento:
1. Inicializar acumuladores y contador en cero.
2. Procesar cada suscripción con el método correspondiente a su clase.
3. Acumular el costo de envío cobrado y el valor comercial entregado.
4. Promedio = acValorComercial / cntSuscripciones si cntSuscripciones > 0.

Interfaz y control:
El selector crea una suscripción correspondiente y reporta su costo.
CModulo procesa el registro correspondiente y actualiza los totales.
La vista HTML reporta el cobro individual, el ingreso total y el promedio general.
