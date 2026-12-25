---
en: logarithmic scale, log axis
simbolos: []
alias: [escala logarítmica, eje logarítmico, gráfico semilogarítmico, log scale, crecimiento exponencial en un gráfico, órdenes de magnitud]
preguntas: ["¿Qué quiere decir que el eje va de 10 a 100 a 1000?", "¿Cuándo uso una escala logarítmica?"]
respuesta: "En una escala logarítmica, la misma distancia es la misma multiplicación: de 10 a 100 hay lo mismo que de 100 a 1000. Sirve para comparar crecimientos."
formula: |
  $$\text{posición}=\n{1}{\log_{10}}(\n{2}{x})$$
  1 arriba | cuántas veces hay que multiplicar por diez
  2 abajo | el valor
  lee | la posición en el eje es el logaritmo del valor.
figura: escala-log
confunde:
  - [log, "Ahí el logaritmo se usa en una regresión, para leer un coeficiente como porcentaje. Aquí solo cambia cómo se dibuja el eje: los números que se leen son los de siempre."]
---
## La idea
Hay dos maneras de repartir un eje:

- **Común:** cada paso **suma** lo mismo. 0, 100, 200, 300.
- **Logarítmica:** cada paso **multiplica** por lo mismo. 1, 10, 100, 1000.

**Sirve en tres casos:**
1. **Tamaños muy distintos.** Un distrito de 800 personas y otro de un millón. En un eje común, casi todos quedan pegados al cero.
1. **Crecimientos.** Lo que crece siempre al mismo porcentaje dibuja una **línea recta**. Más empinada quiere decir que crece más rápido.
1. **Cocientes.** El doble (2) y la mitad (0.5) quedan a la misma distancia de 1, uno a cada lado. En un eje común, la mitad se ve más cerca.

**Lo que se paga.** Mucha gente la lee como si fuera común, y una diferencia enorme parece chica. En un informe para público general se evita, o se explica en una frase.

**Dos prohibiciones.** El cero no existe en esta escala: nunca se llega a él dividiendo. Y por eso no lleva barras desde cero: se usan puntos.

## Un ejemplo resuelto
Una enfermedad pasa de 100 a 200, 400 y 800 casos por semana. En un eje común, los aumentos se ven cada vez más grandes: 100, 200, 400. En uno logarítmico:
:::anota
$$\begin{aligned}\log_{10}100&=\n{1}{2}\\\log_{10}200&=2.30\\\log_{10}400&=2.60\\\log_{10}800&=\n{2}{2.90}\end{aligned}$$
1 arriba | la primera semana
2 abajo | cada paso sube 0.30
:::

Todos los pasos miden lo mismo, 0.30, porque siempre se duplicó. Las dos figuras son ciertas. La primera dice cuántos enfermos hay que atender. La segunda, que el ritmo no ha bajado.

## Problemas
### Lugar en el eje
En un eje logarítmico, el 1 está en el comienzo y el 10, a 5 centímetros. ¿A cuántos centímetros está el 1000?
:::respuesta 15 0.1
Correcto.
:::
:::si 10
Ahí está el 100.
:::
:::si 500
Multiplicaste como en un eje común. Aquí cada 5 centímetros se multiplica por diez.
:::
:::pista
¿Cuántas veces hay que multiplicar 1 por diez para llegar a 1000?
:::
:::solución
Tres veces, y cada una son 5 centímetros: 15.
:::
### Mitad del camino
¿Qué valor está justo en el medio entre 10 y 1000 en un eje logarítmico?
:::respuesta 100 0.5
Correcto. Es diez veces uno y la décima parte del otro.
:::
:::si 505
Ese es el promedio, el medio de un eje común.
:::
:::pista
¿Qué número está a la misma multiplicación de los dos?
:::
:::solución
$10\cdot10=100$ y $100\cdot10=1000$.
:::
### Dos rectas paralelas
En un eje logarítmico, las ventas de una tienda grande y una chica son dos rectas paralelas que suben. ¿Qué significa?
:::opciones
- Crecen al mismo porcentaje :: Correcto. La misma pendiente es la misma multiplicación por año.
- Crecen la misma cantidad de soles :: Eso sería en un eje común. Aquí la grande gana muchos más soles por año.
- La diferencia entre ellas no cambia :: Lo que no cambia es el cociente. La diferencia en soles aumenta.
:::
:::pista
¿Qué representa subir un centímetro en este eje?
:::
:::solución
Si la grande vende diez veces más, seguirá vendiendo diez veces más mientras las rectas sean paralelas.
:::

## Cuándo no vale
- **Con ceros o negativos.** No tienen logaritmo. Sumar 1 a todo para poder dibujar cambia la figura cerca del cero.
- **Para mostrar cuánto falta o cuánto cuesta.** Los soles se suman, no se multiplican.
- **Con porcentajes de una población,** que no pasan de 100, casi nunca hace falta.
- **Si el eje no lo dice.** Una escala logarítmica sin aviso es un gráfico engañoso, aunque los números estén.

## En R
```r
x <- c(100, 200, 400, 800); round(log10(x), 2); round(diff(log10(x)), 2)    # pasos de 0.30
plot(1:4, x, log = "y", type = "b", xlab = "semana", ylab = "casos")
```
En `ggplot2`, `scale_y_log10()`.

## Para el informe
"El eje vertical es logarítmico: cada línea horizontal es diez veces la anterior. Una recta que sube significa un crecimiento de porcentaje constante."

## Dónde leerlo
<a href="https://clauswilke.com/dataviz/coordinate-systems-axes.html" target="_blank" rel="noreferrer">Fundamentals of Data Visualization, capítulo 3</a>, de Claus Wilke, en inglés: escalas que no son comunes y cuándo usarlas.
