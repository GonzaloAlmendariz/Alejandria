---
en: earned value management
simbolos: ["B", "A", "E"]
alias: [valor ganado, earned value, EVM, índice de costo, CPI, costo estimado al final, avance físico y financiero, seguimiento de una obra]
preguntas: ["¿Cuánto terminará costando la obra?", "¿Cómo sé si un proyecto va por encima del presupuesto?"]
respuesta: "Compara lo gastado con lo que valía el trabajo que de verdad se hizo. Con eso se estima, a mitad de camino, cuánto costará todo al final."
formula: |
  $$\text{al final}=\n{1}{B}\cdot\frac{\n{2}{A}}{\n{3}{E}}$$
  1 abajo | presupuesto total
  2 arriba | gastado hasta hoy
  3 abajo | presupuesto de lo ya hecho
  lee | lo que costará al final es el presupuesto, por lo gastado, entre lo que valía lo hecho.
figura: valor-ganado
confunde:
  - [rastreo-gasto, "Sigue el dinero hasta quien debía recibirlo. Aquí se compara el dinero con el trabajo hecho."]
  - [ruta-critica, "**\"Se gastó 40 % y era lo previsto, así que vamos bien.\"** Es falso. Puede haberse gastado 40 % para hacer 30 % del trabajo. La ruta crítica dice si se llega a tiempo."]
---
## La idea
Una obra de diez meses va por el cuarto. Se ha gastado 40 % del presupuesto, justo lo planeado. El informe dice que todo marcha. **Falta un dato: cuánto se construyó.**

- $B$ | **presupuesto** | de toda la obra |
- $A$ | **gastado** | hasta hoy |
- $E$ | **ganado** | lo que el presupuesto asignaba al trabajo que ya está hecho |

Dividir $E$ entre $A$ da el **índice de costo**. Con 0.75, por cada sol gastado se hizo trabajo por 75 céntimos. Si sigue igual, el total sale dividiendo el presupuesto entre ese índice.

**El avance se mide, no se pregunta.** Se cuentan metros construidos o encuestas validadas. Quien ejecuta tiende a decir que va en 90 %.

## Un ejemplo resuelto
Datos inventados, en millones. La obra tiene 10 de presupuesto. Se gastaron 4 y está hecho 30 %, que valía 3:
:::anota
$$\n{1}{10}\cdot\frac{\n{2}{4}}{\n{3}{3}}=13.3$$
1 abajo | presupuesto
2 arriba | gastado
3 abajo | 30 % de 10
:::
Terminará costando 13.3 millones, 33 % de más, si nada cambia. Y va atrasada: debía haberse hecho trabajo por 4 y se hizo por 3.

En el cuarto mes se puede corregir. En el noveno, solo explicar.

## Problemas
### Costo al final
El presupuesto es de 500 mil soles. Se gastaron 200 mil y está hecho 30 %. ¿Cuántos miles costará al final, si sigue igual?
:::respuesta 666.7
Correcto.
:::
:::si 550
Sumaste el exceso de hoy, 50 mil. Si el ritmo sigue, el exceso crece.
:::
:::si 700
Sumaste lo gastado al presupuesto.
:::
:::pista
Lo hecho valía 150 mil.
:::
:::solución
$500\cdot200/150=666.7$.
:::
### Índice de costo
Una encuesta validó entrevistas que valían 80 mil soles y gastó 100 mil. ¿Cuál es el índice de costo?
:::respuesta 0.8
Correcto.
:::
:::si 1.25
Dividiste al revés.
:::
:::si -20
Es la diferencia en miles. El índice es el cociente.
:::
:::pista
Lo ganado entre lo gastado.
:::
:::solución
$80/100=0.8$.
:::
### Obra que terminó tarde
El índice de plazo divide lo hecho entre lo que debía estar hecho. Una obra terminó con un año de atraso y su índice final es 1. ¿Por qué?
:::opciones
- Porque al terminar está hecho todo lo que debía hacerse :: Correcto. El índice vuelve siempre a 1. En el último tercio ya no avisa.
- Porque se recuperó el atraso :: Terminó un año tarde.
- Porque alguien cambió los datos :: Con datos correctos también sale 1.
:::
:::pista
¿Cuánto trabajo hay hecho al final, y cuánto se había planeado?
:::
:::solución
La primera. Al final se mira el calendario.
:::

## Cuándo no vale
- **Muy al comienzo.** Con 10 % hecho, un pago grande por adelantado distorsiona todo.
- **Si lo que falta es distinto,** como pasar de excavar a poner acabados, el ritmo de hoy no predice el siguiente.
- **Si el avance se calcula con lo gastado,** el índice siempre da 1.

## Para el informe
:::anota
"Se gastó 40 % y {1:está hecho 30 %}. {2:A este ritmo la obra costará 13.3 millones, no 10}."
1 arriba | medido en obra
2 abajo | con el supuesto dicho
:::

## Dónde leerlo
- Departamento de Energía de Estados Unidos, <a href="https://www.energy.gov/sites/default/files/2015/12/f27/Snippet_6.1_with_notes.pdf" target="_blank" rel="noreferrer">indicadores de valor ganado</a>, en inglés. Los índices, las tres formas de estimar el total y sus límites.
