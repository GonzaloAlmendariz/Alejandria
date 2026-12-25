---
en: bias of the ratio estimator
simbolos: ["B̂"]
alias: [sesgo de un cociente, sesgo de la razón, sesgo del estimador de razón, cota de hartley y ross, hartley-ross, ratio bias]
preguntas: ["¿Un cociente estimado es insesgado?", "¿Cuándo importa el sesgo de una razón?", "¿Con cuánta muestra se puede ignorar?"]
respuesta: "Es lo que se aleja, en promedio, un cociente de su valor real cuando el divisor también sale de la muestra. Con muestras grandes casi no se nota."
formula: |
  $$\frac{\n{1}{|\text{sesgo}|}}{\n{2}{EE(\hat B)}}\le\frac{\n{3}{EE(\bar x)}}{\bar x_{\mathcal U}}$$
  1 arriba | cuánto se aleja en promedio
  2 abajo | cuánto cambia de una muestra a otra
  3 arriba | cuánto varía el divisor
  lee | el sesgo pesa poco cuando el divisor casi no cambia de una muestra a otra.
figura: sesgo-razon
confunde:
  - [razon, "**\"El total de arriba y el de abajo son insesgados, así que el cociente también.\"** Es falso. Dividir no respeta los promedios. La otra ficha explica para qué se usa el cociente. Aquí se mide cuánto se equivoca en promedio."]
---
## La idea
El promedio de $1/x$ no es 1 entre el promedio de $x$. Con 1 y 3, el promedio de $1/x$ es 0.67, y uno entre el promedio es 0.5. Un cociente de muestra hereda ese problema.

**De dónde sale.** En cada muestra, $\hat B\,\bar x=\bar y$, y en promedio $\bar y$ acierta. La covarianza entre $\hat B$ y su divisor es entonces
:::anota
$$\n{1}{E(\hat B\,\bar x)}-E(\hat B)\,\bar x_{\mathcal U}=\n{2}{B\,\bar x_{\mathcal U}}-E(\hat B)\,\bar x_{\mathcal U}$$
1 arriba | es $E(\bar y)$
2 abajo | el valor real, por el promedio real
:::
Se despeja, y sale el sesgo exacto:
:::anota
$$E(\hat B)-B=-\frac{\n{1}{\mathrm{Cov}(\hat B,\bar x)}}{\bar x_{\mathcal U}}$$
1 arriba | si se mueven al revés, el sesgo es hacia arriba
:::
Una covarianza no pasa del producto de los dos errores estándar. Con eso sale la fórmula de arriba: **el sesgo, medido en errores estándar, no pasa del coeficiente de variación del divisor.**

**La regla práctica.** Si ese coeficiente es menor que 10 %, el sesgo es menos de un décimo del error estándar. Se ignora.

## Un ejemplo resuelto
Son datos inventados. Cuatro hogares de 1, 2, 3 y 6 personas gastan 5, 6, 7 y 6 soles en pan. En total, 24 soles y 12 personas: 2 soles por persona. Se visitan dos hogares.

| Hogares | Soles por persona |
|:--|--:|
| 1 y 2 personas | 3.67 |
| 1 y 3 | 3.00 |
| 1 y 6 | 1.57 |
| 2 y 3 | 2.60 |
| 2 y 6 | 1.50 |
| 3 y 6 | 1.44 |

:::anota
$$\text{promedio}=\n{1}{2.30}\qquad\text{sesgo}=0.30\qquad EE=0.85$$
1 abajo | el valor real es 2
:::
El sesgo es 0.35 errores estándar. El divisor varía 36 %, y la cota se cumple.

**Con dos hogares, importa. Con doscientos, no.** El sesgo baja con $n$ y el error estándar con $\sqrt n$, así que el primero se va antes.

## Problemas
### Tamaño máximo del sesgo
Una encuesta estima 4 personas por hogar, con error estándar 0.2. Con ese dato se calcula el gasto por persona. ¿A qué porcentaje de su error estándar llega el sesgo, como máximo?
:::respuesta 5
Correcto.
:::
:::si 20
Ese es el error del divisor sin dividir entre su promedio.
:::
:::si 0.05
La cuenta está bien. Se pide en porcentaje.
:::
:::pista
$0.2/4$.
:::
:::solución
$$\frac{0.2}{4}=0.05$$
Un 5 %: se ignora.
:::
### Cociente en un grupo chico
De 40 provincias se saca el gasto por alumno en cada una, con 3 colegios por provincia. Los 40 cocientes se promedian. ¿Qué preocupa?
:::opciones
- Que los sesgos de todas empujen hacia el mismo lado y no se cancelen :: Correcto. Al promediar baja el error al azar, y el sesgo se queda.
- Nada, porque 40 provincias son muchas :: Eso ayuda con el error al azar. Cada cociente sigue saliendo de 3 colegios.
- Que falten provincias :: Puede ser, pero no es lo que cuenta el problema.
:::
:::pista
¿Qué pasa con un error que siempre va hacia arriba, al promediarlo?
:::
:::solución
La primera. Conviene sumar primero los gastos y los alumnos de todas, y dividir una sola vez: [[razon-estratos|razón con estratos]].
:::

## Cuándo no vale
- **La cota es un máximo.** El sesgo puede ser mucho menor. No dice hacia qué lado va.
- **El divisor puede ser cero o casi cero.** El cociente se dispara, y ni el error estándar sirve.
- **El valor real se conoce arriba y abajo.** Entonces no hay muestra ni sesgo.
- **La relación pasa por el origen y es recta.** El sesgo es casi nulo aun con pocas unidades.

## En R
```r
x <- c(1, 2, 3, 6); y <- c(5, 6, 7, 6); s <- combn(4, 2)
xm <- colMeans(matrix(x[s], 2)); b <- colMeans(matrix(y[s], 2)) / xm
de <- function(a) sqrt(mean((a - mean(a))^2))
round(c(sesgo = mean(b) - 2, EE = de(b), parte = (mean(b) - 2) / de(b), cota = de(xm) / mean(x)), 2)   # 0.30 0.85 0.35 0.36
round(-mean((b - mean(b)) * (xm - mean(xm))) / mean(x), 2)                                             # 0.30: la fórmula exacta
```

## Para el informe
:::anota
"El gasto por persona es {1:un cociente de dos totales estimados}. El coeficiente de variación del divisor es {2:3 %}, por lo que {3:el sesgo es despreciable} frente al error de muestreo."
1 arriba | por qué podría haber sesgo
2 abajo | el dato que se revisa
3 abajo | la conclusión
:::

## Dónde leerlo
- @lohr(4.1), la estimación por razón, su sesgo y su error.
