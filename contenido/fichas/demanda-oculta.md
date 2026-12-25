---
en: censored demand, stockout
simbolos: ["V", "h"]
alias: [demanda censurada, quiebre de stock, ventas perdidas, agotado, demanda insatisfecha, lost sales]
preguntas: ["Se agotó a media tarde. ¿Cuánto se habría vendido?", "¿Por qué el pedido baja mes a mes si siempre se acaba?"]
respuesta: "Cuando algo se agota, la venta dice cuánto había y no cuánto querían. Se estima con el ritmo de venta mientras hubo, o con los días en que sobró."
formula: |
  $$\text{querían}=\frac{\n{1}{V}}{\n{2}{h}}$$
  1 arriba | lo que se vendió
  2 abajo | parte del día en que hubo
  lee | lo que la gente quería es lo vendido dividido entre la parte del día en que todavía quedaba.
figura: demanda-oculta
confunde:
  - [cuanto-pedir, "**\"Vendimos 48 en promedio, así que la demanda es de 48.\"** Es falso si algunos días se acabó. Esos días la venta se queda en lo que había, y el promedio sale bajo."]
---
## La idea
Una farmacia recibe 48 cajas de un remedio y a las seis horas ya no queda ninguna. El registro dice "ventas: 48". **¿Cuántas querían?** No lo dice. Los que llegaron después se fueron y nadie los anotó.

Es un dato **cortado por arriba.** Todos los días en que se agotó dan un mínimo, no la cifra.

Usarlo como si fuera la demanda abre un círculo malo:

1. Se vende 48 porque había 48.
1. Se calcula que la demanda es 48 o menos.
1. Se pide menos, se agota antes y se vende menos todavía.

**Dos formas de corregir:**

- **Por el ritmo.** Si en la parte $h$ del día se vendió $V$, en el día entero se habría vendido $V/h$.
- **Por los días buenos.** Se pide de más por un tiempo y se miran los días en que sobró. Ahí la venta sí es la demanda.

## Un ejemplo resuelto
El local abre 10 horas. Las 48 cajas duraron 6:
:::anota
$$\frac{\n{1}{48}}{\n{2}{0.6}}=\n{3}{80}$$
1 arriba | cajas vendidas
2 abajo | hubo durante 6 de 10 horas
3 abajo | cajas que habrían salido
:::
**Faltaron unas 32 cajas.** Si el pedido se hubiera hecho mirando solo las ventas, se habría repetido la falta.

La cuenta supone que la gente llega parejo todo el día. Si casi todos compran al salir del trabajo, faltaron más.

## Problemas
### Vacunas en un puesto
Un puesto atiende 12 horas. Las 90 dosis se acabaron a las 9 horas. ¿Cuántas personas se habrían vacunado?
:::respuesta 120
Correcto.
:::
:::si 67.5
Multiplicaste. Con el día entero tienen que salir más, no menos.
:::
:::pista
¿En qué parte del día hubo dosis?
:::
:::solución
Hubo durante $9/12=0.75$ del día. $90/0.75=120$.
:::
### Diez días de ventas
En 6 días sobró producto y se vendieron 40 por día. En los otros 4 se vendieron 50 y se acabó a la mitad del día. ¿Cuál es la demanda diaria promedio?
:::respuesta 64
Correcto.
:::
:::si 44
Es el promedio de las ventas. En cuatro días la venta quedó cortada.
:::
:::si 40
Dejaste fuera los días agotados, que son los de más demanda.
:::
:::pista
Corrige primero los cuatro días cortados.
:::
:::solución
Esos días querían $50/0.5=100$. El promedio es $(6\cdot40+4\cdot100)/10=64$.
:::
### Días que se descartan
Para no usar datos cortados, un analista borra los días en que se agotó y promedia el resto. ¿Qué pasa con su estimación?
:::opciones
- Sale baja :: Correcto. Los días agotados son justamente los de más demanda.
- Sale bien :: Sería así si los días se agotaran al azar.
- Sale alta :: Al revés: quedan los días flojos.
:::
:::pista
¿Qué días se agotó?
:::
:::solución
La primera. Quitar los días cortados deja solo los tranquilos. Hay que corregirlos, no borrarlos.
:::

## Cuándo no vale
- **Si la gente espera o vuelve.** Quien regresa mañana aparece en la venta de mañana y se cuenta dos veces.
- **Si compran otra cosa.** Un sabor agotado sube la venta de otro. Hay que mirar los dos juntos.
- **Si se agotó en minutos.** Con tan poco tiempo la cuenta se dispara y no dice nada útil.

## Para el informe
:::anota
"Las ventas fueron de 44 al día. {1:En 4 de los 10 días se agotó}. Corrigiendo esos días, {2:la demanda sería de unas 64}."
1 abajo | por qué la venta se queda corta
2 arriba | la cifra que sirve para pedir
:::

## Dónde leerlo
- <a href="https://export.arxiv.org/pdf/2412.01763" target="_blank" rel="noreferrer">Estudio sobre cuánto pedir cuando los datos están cortados</a>, 2024, en inglés. Se leyó buena parte. De ahí sale la idea de usar los días en que hubo más existencias.
