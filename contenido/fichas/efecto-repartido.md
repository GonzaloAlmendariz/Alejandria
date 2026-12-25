---
en: distributed lag model, dynamic multipliers
simbolos: []
alias: [rezagos distribuidos, distributed lag, efecto rezagado, efecto acumulado, multiplicador dinámico, rezago, efecto con demora]
preguntas: ["La campaña fue en marzo y las visitas subieron en abril. ¿Cómo lo cuento?", "¿Cuánto rinde en total si el efecto dura varios meses?"]
respuesta: "Se ponen en la regresión lo de este mes y lo de los meses anteriores. La suma de los coeficientes es el efecto completo, no el del primer mes."
formula: |
  $$\n{1}{4}+\n{2}{6+3}=\n{3}{13}$$
  1 abajo | visitas en el mes de la campaña
  2 arriba | visitas en los dos meses siguientes
  3 abajo | visitas en total, por cada aviso
  lee | cuatro, más seis más tres, son trece visitas.
figura: efecto-repartido
confunde:
  - [series-interrumpidas, "Allí el programa empieza una vez y sigue. Aquí la dosis cambia mes a mes y cada una deja una estela."]
  - [autocorrelacion, "Que las visitas de un mes se parezcan a las del anterior no prueba un efecto que tarda. Aquí el rezago es de la causa."]
---
## La idea
Un aviso de radio no llena la posta el mismo día. Unos van ese mes, otros al siguiente. Si la regresión solo usa los avisos del mes, **ve la primera parte y llama a eso el efecto.**

Se agregan los meses anteriores como variables:
:::anota
$$Y_t=a+\n{1}{b_0}X_t+\n{2}{b_1}X_{t-1}+b_2X_{t-2}$$
1 arriba | avisos de este mes
2 abajo | avisos del mes pasado
:::

Los coeficientes se leen de dos maneras:
- **Uno por uno:** cuándo llega el efecto de una campaña de un solo mes.
- **Sumados:** cuánto suben las visitas si la campaña se vuelve permanente.

## Un ejemplo resuelto
Por cada aviso, 4 visitas más ese mes, 6 el siguiente y 3 el tercero. Son datos inventados. Se ponen 10 avisos:

| Mes | Campaña de un mes | 10 avisos todos los meses |
|--:|--:|--:|
| 1 | 40 | 40 |
| 2 | 60 | 100 |
| 3 | 30 | 130 |
| 4 | 0 | 130 |

:::anota
$$10\cdot(\n{1}{4}+6+3)=\n{2}{130}$$
1 arriba | con esto solo, se vería 40
2 abajo | visitas que deja la campaña
:::

Quien evalúe al cierre del primer mes verá 40 visitas y dirá que cada una costó el triple de lo que costó. **El plazo de la medición tiene que cubrir el plazo del efecto.**

## Problemas
### Programa permanente
Los coeficientes son 2 el mismo mes, 5 el siguiente y 1 el tercero. Se agregan 3 avisos por mes, para siempre. ¿Cuánto suben las visitas mensuales, una vez que se estabilizan?
:::respuesta 24 0
Correcto.
:::
:::si 6
Ese es el efecto del primer mes.
:::
:::si 15
Usaste solo el coeficiente más grande.
:::
:::pista
$3\cdot(2+5+1)$.
:::
:::solución
$3\cdot8=24$ visitas más por mes, desde el tercero.
:::
### Costo por visita
Una campaña de 10 avisos costó 1300 soles. Dejó 40 visitas el primer mes y 90 en los dos siguientes. ¿Cuánto costó cada visita?
:::respuesta 10 0.01 soles
Correcto.
:::
:::si 32.5
Contaste solo las visitas del primer mes.
:::
:::pista
$1300/130$.
:::
:::solución
$1300/(40+90)=10$ soles.
:::
### Coeficientes que saltan
Con 24 meses de datos salen 9, -4 y 8, cada uno con un error enorme. La suma es 13, con un error de 3. ¿Qué se informa?
:::opciones
- La suma, y que no se puede decir en qué mes llega :: Correcto. Los avisos de un mes se parecen a los del anterior y la regresión no separa sus aportes.
- Que en el segundo mes la campaña ahuyenta a la gente :: El -4 no se distingue de cero.
- El coeficiente más grande :: Se eligió por ser el más grande. Tiene la misma duda que los otros.
:::
:::pista
¿Qué está mejor medido, cada parte o el total?
:::
:::solución
Es [[colinealidad]]. Para saber el mes, ayuda una campaña que cambie bruscamente: dos meses con muchos avisos y dos sin ninguno.
:::

## Cuándo no vale
- **Si la campaña responde a las visitas,** como cuando se pone más radio en los meses flojos, los coeficientes salen mal. Los rezagos no lo arreglan.
- **Cuántos meses incluir** se decide antes, por lo que se sabe del programa. Buscar el número que da mejor resultado fabrica hallazgos.
- **Los meses vecinos se parecen,** y el error estándar común sale chico. Se usa uno que lo tenga en cuenta.
- **Cada mes de rezago cuesta una fila** del comienzo de la base.

## En R
```r
set.seed(1)
n <- 400; avisos <- rpois(n + 2, 10)
x0 <- avisos[3:(n + 2)]; x1 <- avisos[2:(n + 1)]; x2 <- avisos[1:n]
visitas <- 200 + 4 * x0 + 6 * x1 + 3 * x2 + rnorm(n, sd = 10)
round(coef(lm(visitas ~ x0 + x1 + x2)), 1)                       # cerca de 4, 6 y 3
round(coef(lm(visitas ~ I(x0 - x1) + I(x1 - x2) + x2)), 1)       # acumulados: cerca de 4, 10 y 13
# error estandar con meses parecidos: sandwich::NeweyWest(modelo)
```

## Para el informe
"Cada aviso dejó 13 visitas en tres meses: 4 en el mismo mes, 6 en el siguiente y 3 en el tercero. Medir solo el primer mes habría mostrado menos de un tercio."

## Dónde leerlo
Un <a href="https://bookdown.org/machar1991/ITER/15-3-dynamic-multipliers-and-cumulative-dynamic-multipliers.html" target="_blank" rel="noreferrer">libro de econometría en R</a> calcula los efectos mes a mes y acumulados con un ejemplo de heladas y precios. En inglés.
