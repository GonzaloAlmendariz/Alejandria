---
en: internal rate of return, IRR pitfalls
simbolos: ["F", "I"]
alias: [tasa interna de retorno, TIR, internal rate of return, IRR, varias tasas internas, TIR y VAN]
preguntas: ["¿Por qué la TIR puede elegir el proyecto equivocado?", "¿Qué hago si la TIR y el VAN no coinciden?"]
respuesta: "La tasa interna dice qué porcentaje rinde un proyecto. No dice cuánto dinero deja, así que no sirve para elegir entre uno chico y uno grande."
formula: |
  $$\text{tasa interna}=\frac{\n{1}{F}}{\n{2}{I}}-1$$
  1 arriba | lo que se recibe después de un año
  2 abajo | lo que se invierte hoy
  lee | la tasa interna es lo que se recibe entre lo que se invierte, menos uno.
figura: tir-engano
confunde:
  - [presupuesto-limitado, "**\"Se ordenan los proyectos por su tasa interna.\"** Es falso. Para eso está la ganancia por cada sol invertido, con la misma tasa para todos."]
  - [valor-presente, "Usa una tasa elegida y da soles. La interna busca la tasa que deja esos soles en cero."]
---
## La idea
La **tasa interna de retorno** es la tasa de descuento con la que un proyecto queda en cero. Si es mayor que la que se exige, el proyecto conviene. A todos les gusta, porque es un porcentaje.

La fórmula de arriba es para el caso más simple: se pone $I$ hoy y se recibe $F$ en un año. Con más años la calcula la computadora, probando.

**Tres trampas:**

1. **No ve el tamaño.** Duplicar un sol rinde 100 % y deja un sol.
1. **Supone que lo ganado se vuelve a invertir a esa misma tasa.** Si no hay dónde, el rendimiento real es menor.
1. **Puede haber dos.** Si al final hay que pagar, como al cerrar una mina, dos tasas distintas dan cero.

Para elegir entre alternativas se usa el [[valor-presente|valor presente]] neto.

## Un ejemplo resuelto
Datos inventados. Un quiosco pide 1000 soles y devuelve 1500 en un año:
:::anota
$$\frac{\n{1}{1500}}{\n{2}{1000}}-1=\n{3}{0.50}$$
1 arriba | se recibe en un año
2 abajo | se invierte
3 arriba | 50 %
:::
Un puesto en el mercado pide 100 000 y devuelve 120 000. Rinde 20 %.

Con una tasa de 8 %, el quiosco deja 389 soles de hoy y el puesto, 11 111. Si solo se puede hacer uno y hay dinero para los dos, conviene el que rinde menos por ciento.

## Problemas
### Tasa de un año
Se invierten 200 soles y en un año se reciben 250. ¿Cuánto por ciento es la tasa interna?
:::respuesta 25
Correcto.
:::
:::si 50
Son los soles que se ganan.
:::
:::si 80
Dividiste al revés.
:::
:::pista
250 entre 200, menos uno.
:::
:::solución
$250/200-1=0.25$.
:::
### Soles de hoy
Se invierten 1000 soles y en un año se reciben 1320. Con una tasa de 10 %, ¿cuántos soles de hoy deja?
:::respuesta 200
Correcto.
:::
:::si 320
No trajiste los 1320 a hoy.
:::
:::si 32
Es la tasa interna, en por ciento.
:::
:::pista
$1320/1.10$.
:::
:::solución
$1320/1.10-1000=200$.
:::
### Dos tasas internas
Un proyecto pone 100, recibe 230 al año y paga 132 al siguiente para limpiar el terreno. La hoja de cálculo dice 10 %. Otra persona obtiene 20 %. ¿Quién tiene razón?
:::opciones
- Las dos tasas dejan el proyecto en cero, y ninguna sirve para decidir :: Correcto. El dinero cambia de signo dos veces. Se usa el valor presente con la tasa que corresponde.
- La de 10 %, porque es la más prudente :: No es más correcta que la otra.
- La de 20 %, porque la hoja se equivocó :: La hoja encontró una de las dos y se detuvo.
:::
:::pista
Prueba $230/1.1-132/1.1^2$ y lo mismo con 1.2.
:::
:::solución
La primera. Las dos cuentas dan 100.
:::

## Cuándo no vale
- **Para comparar proyectos de distinto tamaño o duración.**
- **Si los pagos cambian de signo más de una vez.**
- **Como única cifra de un resumen.** Va junto con los soles que deja.

## Para el informe
:::anota
"El proyecto deja 11 111 soles, {1:en valor de hoy con una tasa de 8 %}. {2:Su tasa interna es 20 %}."
1 arriba | con esto se decide
2 abajo | esto acompaña
:::

## Dónde leerlo
- Universidad de Leeds y Banco Mundial, <a href="https://its.leeds.ac.uk/projects/WBToolkit/Note1.htm" target="_blank" rel="noreferrer">When and how to use NPV, IRR and modified IRR</a>, en inglés. El supuesto de reinversión, con un caso donde 20 % baja a 15 %.
- Guía de transporte de Australia, <a href="https://www.atap.gov.au/tools-techniques/cost-benefit-analysis/11-step-10-discount-benefits-and-costs-calculate-summary-results" target="_blank" rel="noreferrer">cost-benefit analysis, step 10</a>, en inglés. Por qué no usarla para ordenar.
