---
en: wealth index, asset index
simbolos: []
alias: [quintil de riqueza, quintiles de riqueza, índice de riqueza, índice de activos, nivel socioeconómico, nse, bienes del hogar, asset index, wealth quintile, estrato socioeconómico]
preguntas: ["¿Cómo se arma un quintil de riqueza sin preguntar el ingreso?", "¿Qué significa el quintil más pobre?"]
respuesta: "Ordena los hogares de menos a más bienes, con un puntaje que resume piso, agua, refrigeradora y otros. Es útil cuando no se pudo preguntar el ingreso."
formula: |
  $$\n{1}{\text{puntaje}_i}=\sum_k\n{2}{a_k}\cdot\n{3}{\frac{x_{ik}-\bar x_k}{s_k}}$$
  1 abajo | el lugar del hogar $i$ en la fila
  2 arriba | cuánto cuenta el bien $k$
  3 abajo | si lo tiene o no, comparado con el promedio
  lee | por cada bien, su peso por lo que se aparta el hogar del promedio; y se suman todos.
figura: indice-riqueza
confunde:
  - [componentes, "**\"El quintil 1 es la quinta parte más pobre en dinero.\"** Es falso. El puntaje ordena bienes acumulados, que cambian despacio. Un hogar puede perder el trabajo y seguir en el quintil 4. La otra ficha explica de dónde salen los pesos."]
---
## La idea
Preguntar el ingreso o el gasto toma una hora y mucha gente no contesta. Mirar si hay refrigeradora toma un segundo. El índice se arma así:

1. **Lista de bienes y servicios:** piso, techo, agua, desagüe, combustible, electrodomésticos, vehículo, personas por cuarto.
2. **Cada categoría se vuelve sí o no,** y se resta su promedio.
3. **Los pesos salen de los datos.** El primer [[componentes|componente principal]] da más peso a los bienes que suelen venir juntos y que separan a unos hogares de otros.
4. **Se ordena y se corta en cinco.** Cada quinto tiene la misma cantidad de **personas**, no de hogares.

**El puntaje no tiene unidad.** Un hogar con 1.2 no tiene el doble que uno con 0.6. Solo está más arriba.

**Ciudad y campo** son el punto delicado. Tener desagüe o televisor depende también de que llegue la red. En la encuesta de Bolivia de 2003, el puntaje promedio fue 0.61 en la ciudad y −0.93 en el campo, y casi ningún hogar urbano quedó en el quintil más bajo. Por eso el programa DHS calcula también un puntaje por área y después los une.

## Un ejemplo resuelto
Tres bienes, con pesos inventados: refrigeradora 0.5, piso de cemento 0.4 y cocina a leña −0.3. Un hogar tiene refrigeradora, piso de tierra y cocina con gas. Comparado con el promedio, da 1.0, −1.2 y −0.8:
:::anota
$$0.5\cdot1.0+0.4\cdot(-1.2)+\n{1}{(-0.3)\cdot(-0.8)}=\n{2}{0.26}$$
1 arriba | no cocinar con leña suma
2 abajo | un poco por encima del promedio, que es 0
:::
El promedio de toda la encuesta es 0. Este hogar está cerca del medio.

## Problemas
### Puntaje de un hogar
Los pesos son 0.5, 0.4 y −0.3. Un hogar da 1, −0.5 y 2 en los tres bienes, ya comparados con el promedio. ¿Cuál es su puntaje?
:::respuesta -0.3
Correcto. Queda por debajo del promedio.
:::
:::si 0.9
El tercer peso es negativo: ese bien resta.
:::
:::si 2.5
Sumaste los bienes sin sus pesos.
:::
:::pista
$0.5\cdot1$ es el primero.
:::
:::solución
$$0.5\cdot1+0.4\cdot(-0.5)+(-0.3)\cdot2=0.5-0.2-0.6=-0.3$$
:::
### Quinta parte de los hogares o de las personas
Los hogares con menos bienes tienen más miembros. Si cortas en quintos de hogares, ¿qué le pasa al primer grupo?
:::opciones
- Tiene más de la quinta parte de las personas :: Correcto. Para que "el 20 % más pobre" sea de la población, se corta por personas: el peso del hogar por sus miembros.
- Tiene la quinta parte de las personas, igual que los otros :: Solo si todos los hogares fueran del mismo tamaño.
- Tiene menos de la quinta parte de las personas :: Sería así si los hogares con menos bienes fueran los más pequeños.
:::
:::pista
¿Quiénes viven en hogares más grandes?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **No mide pobreza.** Siempre hay un 20 % en el quintil 1, en un país rico y en uno pobre. No se puede decir que "bajó".
- **No se comparan quintiles de dos encuestas:** cada una se corta con sus propios hogares.
- **No sirve para ver efectos rápidos.** Una transferencia mensual cambia la comida antes que el piso.
- **Si un bien está en la lista y también es tu resultado,** la relación sale sola. No se estudia el agua segura por quintil si el agua entra en el puntaje.

## En R
```r
sum(c(.5, .4, -.3) * c(1.0, -1.2, -.8))   # 0.26
# con una base de ceros y unos:
# z <- prcomp(bienes, scale. = TRUE)$x[, 1]          # revisar el signo: más bienes, más puntaje
# corte por personas, con el peso del hogar por sus miembros:
# o <- order(z); ac <- cumsum((w * miembros)[o]) / sum(w * miembros); q <- integer(length(z)); q[o] <- pmin(5, ceiling(5 * ac))
```

## Para el informe
:::anota
"Los quintiles ordenan a la población según {1:los bienes y servicios de su vivienda}. {2:No miden ingreso.}"
1 arriba | de qué está hecho el puntaje
2 abajo | la confusión más común de quien lee
:::

## Dónde leerlo
- <a href="https://www.dhsprogram.com/pubs/pdf/WP60/WP60.pdf" target="_blank" rel="noreferrer">Rutstein (2008), The DHS Wealth Index</a>, abierto y en inglés. Propone cómo unir ciudad y campo.
