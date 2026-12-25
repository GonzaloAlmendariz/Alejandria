---
en: double sampling plan, average sample number
simbolos: []
alias: [plan con segunda muestra, plan doble, muestreo doble de aceptación, número promedio de muestra, double sampling plan, ASN]
preguntas: ["¿Puedo revisar menos si el lote sale muy bien o muy mal?", "¿Cómo funciona un plan con segunda muestra?"]
respuesta: "Se revisa una primera muestra chica. Si sale muy bien o muy mal, se decide. Si queda en duda, se revisa otra. En promedio se revisan menos unidades."
formula: |
  $$E(n)=n_1+\n{1}{n_2}\cdot\n{2}{D}$$
  1 abajo | la segunda muestra
  2 abajo | probabilidad de quedar en duda
  lee | lo que se revisa en promedio es la primera muestra, más la segunda multiplicada por la probabilidad de necesitarla.
figura: doble-muestra
confunde:
  - [dos-fases, "**\"Es lo mismo que el muestreo en dos fases.\"** Es falso. En dos fases se mide algo barato a muchos y algo caro a una parte. Aquí se mide lo mismo, y la segunda muestra existe solo si la primera no decidió."]
---
## La idea
Si las primeras veinte unidades salen perfectas, seguir revisando agrega poco. Si salen cinco malas, también está claro. **La segunda muestra se guarda para la duda.**

El plan se escribe entero antes de empezar:
1. Se revisan $n_1$. Con pocos defectos se acepta y con muchos se rechaza.
1. Si el número queda en medio, se revisan otras $n_2$.
1. Se decide con el **total de las dos**.

**Cuánto se ahorra** depende de la calidad. Con lotes muy buenos o muy malos se termina casi siempre en la primera. Con lotes intermedios se hace la segunda seguido, y a veces se revisa más que con un plan simple.

**Conviene cuando revisar es caro** y volver por la segunda muestra cuesta poco. Si hay que regresar a un almacén a tres horas, el plan simple sale mejor.

## Un ejemplo resuelto
Son datos inventados. Se revisan 20 botiquines. Sin defectos, el lote pasa. Con dos o más, se rechaza. **Con uno, se revisan otros 20,** y pasa si no aparece ninguno más.

Si el 5 % de los botiquines está mal, salir con justo uno ocurre el 37.7 % de las veces:
:::anota
$$20+\n{1}{20}\cdot\n{2}{0.377}=27.5$$
1 abajo | la segunda vuelta
2 arriba | solo si salió uno
:::
**En promedio se revisan 27.5 botiquines.** Un plan simple que protege casi igual pide 33, con un defecto tolerado:

| Defectos en el lote | Plan doble lo acepta | Plan simple de 33 | Revisados en el doble |
|--:|--:|--:|--:|
| 1 % | 95.3 % | 95.7 % | 23.3 |
| 5 % | 49.4 % | 50.4 % | 27.5 |
| 10 % | 15.4 % | 14.4 % | 25.4 |

Son entre 5 y 10 botiquines menos por lote. **A cambio, nadie sabe de antemano cuánto durará la visita.**

## Problemas
### Revisión promedio
Un plan revisa 40 unidades y, si hay duda, otras 60. El 70 % de las veces decide con la primera muestra. ¿Cuántas unidades se revisan en promedio?
:::respuesta 58
Correcto.
:::
:::si 82
Usaste el 70 %, que es cuando no hace falta la segunda.
:::
:::si 100
Ese es el máximo. Se llega a él solo 3 de cada 10 veces.
:::
:::pista
$40+60\cdot0.3$.
:::
:::solución
$$40+18=58$$
:::
### Quedar en duda
Se revisan 20 unidades y se pide otra muestra solo si sale justo una mala. El lote tiene 10 % de malas. ¿Con qué probabilidad, en porcentaje, se pide?
:::respuesta 27 0.2
Correcto.
:::
:::si 12.2
Esa es la de no hallar ninguna.
:::
:::si 39.2
Esa es la de hallar ninguna o una. Se pide otra muestra solo con una.
:::
:::pista
$20\cdot0.1\cdot0.9^{19}$.
:::
:::solución
$$20\cdot0.1\cdot0.1351=27.0\,\%$$
:::
### Una segunda oportunidad
Un proveedor falla con tres defectos en 20, cuando el límite era uno. Pide que se saque otra muestra "porque fue mala suerte". El contrato no menciona una segunda muestra. ¿Qué se responde?
:::opciones
- Que el plan era de una muestra, y repetir hasta que salga bien cambia el riesgo :: Correcto. Si se quiere una segunda muestra, se escribe en el siguiente contrato.
- Que sí, porque más datos siempre ayudan :: Ayudan si se decide con las dos juntas y se pidió también cuando sale bien.
- Que sí, y se toma la mejor de las dos :: Así un lote malo tiene dos oportunidades de pasar.
:::
:::pista
¿Se habría pedido otra muestra si salía bien?
:::
:::solución
La primera. Se puede revisar el lote completo a cargo del proveedor, si el contrato lo permite.
:::

## Cuándo no vale
- **La segunda muestra se decide en el momento.** Entonces no es un plan, y las probabilidades de la tabla no se cumplen.
- **Lotes que cambian con los días.** Un alimento puede dañarse entre una muestra y otra.
- **Se quiere estimar el porcentaje de defectos.** Como se para según lo que salió, la división simple se desvía. Se informa la decisión y no el porcentaje.

## En R
```r
doble <- function(p, n1 = 20, n2 = 20) {
  duda <- dbinom(1, n1, p)
  c(acepta = dbinom(0, n1, p) + duda * dbinom(0, n2, p), revisa = n1 + n2 * duda)
}
round(sapply(c(0.01, 0.05, 0.10), doble), 3)                 # 0.953 0.494 0.154 y 23.3 27.5 25.4
round(100 * pbinom(1, 33, c(0.01, 0.05, 0.10)), 1)           # 95.7 50.4 14.4
c(40 + 60 * 0.3, round(100 * dbinom(1, 20, 0.10), 1))        # 58 27
```

## Para el informe
:::anota
"Se revisaron {1:20 botiquines por lote, y otros 20 si aparecía justo uno con defecto}. {2:De 48 lotes, 15 necesitaron la segunda muestra}. {3:Se revisaron 26 en promedio}."
1 arriba | la regla completa, fijada antes
2 abajo | cuántas veces hubo duda
3 abajo | el trabajo real
:::

## Dónde leerlo
- <a href="https://www.itl.nist.gov/div898/handbook/pmc/section2/pmc24.htm" target="_blank" rel="noreferrer">Manual de estadística del NIST, planes dobles</a>, abierto. Cómo se arma uno y cuánto se revisa en promedio.
