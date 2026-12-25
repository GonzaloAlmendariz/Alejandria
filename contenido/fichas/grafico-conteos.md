---
en: c chart, u chart
simbolos: []
alias: [gráfico c, gráfico u, c chart, u chart, gráfico de control de conteos, límites para quejas, límites para accidentes, tasa por mil atenciones]
preguntas: ["En promedio hay 9 quejas al mes. ¿Quince son muchas?", "¿Cómo comparo meses con distinto número de atenciones?"]
respuesta: "Si las quejas llegan por separado, su variación es la raíz del promedio. Con 9 al mes, hasta 18 puede ser azar."
confunde:
  - [grafico-porcentaje, "Allí cada caso tiene o no el problema. Aquí se cuentan sucesos, y una misma persona puede tener varios."]
  - [poisson, "Es la distribución que hay detrás. Aquí se usa para poner límites mes a mes."]
---
## La idea
Quejas, caídas del sistema, accidentes: se cuentan, y no hay un total del cual sacar un porcentaje. Si ocurren por separado y a un ritmo parejo, siguen una [[poisson]], cuya varianza es igual al promedio.
:::anota
$$\n{1}{\bar c}\pm3\sqrt{\n{2}{\bar c}}$$
1 arriba | sucesos por mes, en promedio
2 abajo | la varianza es el mismo número
:::

**Si cambia cuánto se atiende,** se usa la tasa. Con $m_t$ miles de atenciones en el mes, los límites son
:::anota
$$\bar u\pm3\sqrt{\frac{\bar u}{\n{1}{m_t}}}$$
1 abajo | más atenciones, límites más angostos
:::

**Cuando el promedio es menor que 9, no hay límite de abajo.** Un mes sin quejas puede ser azar.

## Un ejemplo resuelto
Un servicio recibe 9 quejas al mes en promedio. Los datos son inventados.
:::anota
$$9\pm3\cdot\n{1}{3}\;\Rightarrow\;0\text{ a }18$$
1 abajo | $\sqrt9$
:::

**Quince quejas no son una señal.** Es bastante más que nueve, y ocurre por azar el 4 % de los meses: una vez cada dos años.

En diciembre atendió a 4000 personas y en enero, a 1000. La tasa habitual es de 6 quejas por cada 1000 atenciones.

| Mes | Atenciones | Quejas | Tasa por mil | Límite de arriba |
|:--|--:|--:|--:|--:|
| Diciembre | 4000 | 40 | 10 | 9.7 |
| Enero | 1000 | 11 | 11 | 13.3 |

Enero tiene la tasa más alta y está dentro. **Diciembre es el que pide una explicación.**

## Problemas
### Límite de un conteo
Una línea de ayuda recibe 25 reclamos por semana en promedio. ¿Cuál es el límite de arriba?
:::respuesta 40 0.05 reclamos
Correcto.
:::
:::si 30
Eso es un solo error, $\sqrt{25}=5$. Van tres.
:::
:::pista
$25+3\cdot5$.
:::
:::solución
$40$. El de abajo es 10: por debajo también hay que preguntar, porque quizá la línea no funcionó.
:::
### Límite de una tasa
La tasa habitual es de 8 incidentes por cada 1000 atenciones. Este mes hubo 2000 atenciones. ¿Cuál es el límite de arriba, por mil?
:::respuesta 14 0.05
Correcto.
:::
:::si 16.49
Falta dividir entre 2, los miles de atenciones.
:::
:::pista
$\sqrt{8/2}=2$.
:::
:::solución
$8+3\cdot2=14$ por mil. En ese mes serían 28 incidentes.
:::
### Conteos que varían demasiado
Un hospital registra en promedio 10 infecciones al mes, y la varianza de esos conteos es 40. ¿Sirven estos límites?
:::opciones
- No, porque las infecciones no llegan por separado y varían más de lo que supone la fórmula :: Correcto. Unas contagian a otras, o hay salas con más riesgo.
- Sí, porque el promedio es mayor que 9 :: Eso permite tener un límite de abajo. No dice que la varianza sea la correcta.
- Sí, si se usan cuatro errores en vez de tres :: Es un arreglo sin fundamento. Conviene calcular la variación con los datos.
:::
:::pista
¿Cuánto debería valer la varianza?
:::
:::solución
En una Poisson sería 10. Se puede usar el [[grafico-control]] con los cambios de un mes a otro, que mide la variación de verdad.
:::

## Cuándo no vale
- **Si los sucesos se contagian o vienen en tandas,** varían más que esto.
- **Con menos de 4 o 5 al mes,** los límites simétricos se alejan de lo que ocurre. Mejor los [[dias-entre-casos]].
- **Si cambió la forma de registrar,** suben los números y no el problema.

## En R
```r
lim <- function(u, m = 1) round(c(max(0, u - 3 * sqrt(u / m)), u + 3 * sqrt(u / m)), 1)
lim(9); lim(6, 4); lim(6, 1)            # 0 a 18; 2.3 a 9.7; 0 a 13.3
ppois(14, 9, lower.tail = FALSE)        # 0.041, quince o más
```

## Para el informe
"En diciembre hubo 10 quejas por cada mil atenciones, sobre el límite de 9.7. En enero la tasa fue 11, dentro de lo esperable para un mes con pocas atenciones."

## Dónde leerlo
El <a href="https://www.itl.nist.gov/div898/handbook/pmc/section3/pmc331.htm" target="_blank" rel="noreferrer">manual del NIST</a> explica los límites para conteos y qué hacer cuando son pequeños. En inglés.
