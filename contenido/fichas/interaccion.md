---
en: interaction, effect heterogeneity, moderation
simbolos: ["β₃"]
alias: [efecto diferenciado, efectos heterogéneos, heterogeneidad, moderación, moderador, x por z, término de interacción, subgrupos en regresión, centrar variables, efecto por grupo, variable dummy]
preguntas: ["¿El efecto es distinto para mujeres y hombres?", "¿Cómo leo un coeficiente con interacción?"]
respuesta: "Dice cuánto cambia el efecto de x cuando z sube en uno. Con ella en el modelo, el coeficiente de x vale solo para z igual a cero."
formula: |
  $$\text{efecto de }x=\n{1}{\beta_1}+\n{2}{\beta_3}\n{3}{z}$$
  1 arriba | el efecto cuando $z$ es cero
  2 abajo | cuánto cambia el efecto por cada unidad de $z$
  3 arriba | el grupo del que hablas
  lee | el efecto de $x$ es uno de partida, más un tanto por cada unidad de $z$.
figura: interaccion
confunde:
  - [subgrupos, "**\"Es estadísticamente significativo en un grupo y en el otro no, así que el efecto es distinto.\"** Es falso. Esa diferencia entre los grupos puede deberse al azar. Lo que la pone a prueba es la interacción."]
  - [did, "Diferencias en diferencias es una interacción entre grupo y momento."]
---
## La idea
:::anota
$$y=\beta_0+\n{1}{\beta_1x}+\n{2}{\beta_2z}+\n{3}{\beta_3\,xz}$$
1 arriba | lo que hace $x$ sola
2 abajo | lo que hace $z$ sola
3 arriba | lo que agrega tener las dos
:::

Junta lo que acompaña a $x$: $(\beta_1+\beta_3z)$. El efecto de $x$ depende de $z$, y esa dependencia es una recta.

**Con dos variables de sí o no,** son cuatro promedios y cuatro coeficientes. Coinciden exactamente:

| | $z=0$ | $z=1$ |
|---|---|---|
| $x=0$ | $\beta_0$ | $\beta_0+\beta_2$ |
| $x=1$ | $\beta_0+\beta_1$ | $\beta_0+\beta_1+\beta_2+\beta_3$ |

La diferencia de la segunda columna menos la de la primera es $(\beta_1+\beta_3)-\beta_1=\beta_3$. **La interacción es una diferencia de diferencias.**

**Un error frecuente** es leer $\beta_1$ como "el efecto de $x$". Es el efecto cuando $z=0$. Si $z$ es la edad, habla de recién nacidos. Resta antes la edad promedio, y $\beta_1$ será el efecto a la edad promedio. $\beta_3$ no cambia.

## Un ejemplo resuelto
Un taller y la nota, por turno.

| | Mañana | Tarde |
|---|---|---|
| Sin taller | 60 | 50 |
| Con taller | 64 | 62 |

$\beta_0=60$, $\beta_1=4$ y $\beta_2=-10$. La interacción:
:::anota
$$\beta_3=\n{1}{(62-50)}-\n{2}{(64-60)}=\n{3}{8}$$
1 arriba | lo que suma el taller en la tarde: 12
2 abajo | lo que suma en la mañana: 4
3 arriba | lo que el taller suma de más en la tarde
:::

**Tamaño de muestra.** Con $n$ personas repartidas por igual en las cuatro casillas, el error de $\beta_3$ es el doble que el del efecto promedio: suma cuatro promedios de $n/4$, con varianza $16\sigma^2/n$, y el efecto promedio compara dos mitades, con $4\sigma^2/n$. Para ver una interacción **del mismo tamaño** que el efecto promedio hace falta cuatro veces la muestra.

## Problemas
### Efecto a los 40 años
$y=20+3x+0.5\,\text{edad}-0.1\,x\cdot\text{edad}$. ¿Cuál es el efecto de $x$ a los 40 años?
:::respuesta -1
Correcto. Ayuda a los menores de 30 y daña a los mayores.
:::
:::si 3
Ese es a los 0 años.
:::
:::si -0.1
Eso es lo que cambia el efecto con cada año.
:::
:::pista
Junta todos los términos que llevan $x$ y saca $x$ como factor.
:::
:::pista
$3-0.1\cdot40$.
:::
:::solución
:::anota
$$\n{1}{3}-\n{2}{0.1}\cdot\n{3}{40}=-1$$
1 arriba | el efecto a los 0 años
2 abajo | lo que se pierde por año
3 arriba | la edad
:::
:::
### Tamaño de muestra para una interacción
Para detectar un efecto promedio de 5 puntos necesitas 800 personas. ¿Cuántas para detectar una interacción de 2.5 puntos entre dos grupos iguales?
:::respuesta 12800
Correcto. Dieciséis veces más.
:::
:::si 3200
Eso sería para una interacción de 5 puntos.
:::
:::pista
Cuatro por la interacción. Y la mitad del tamaño multiplica por otras cuatro.
:::
:::solución
:::anota
$$800\cdot\n{1}{4}\cdot\n{2}{4}=12\,800$$
1 arriba | por ser una interacción
2 abajo | por ser de la mitad del tamaño
:::
:::
### Coeficiente con interacción
Un modelo del ingreso incluye años de estudio, edad y su producto. El coeficiente de los años de estudio es 50 soles y el del producto, 2 soles. ¿Qué mide el 50?
:::opciones
- El efecto de un año de estudio a los 0 años de edad :: Correcto. Es el valor de $50+2\cdot\text{edad}$ cuando la edad es cero, una edad sin personas que trabajen.
- El efecto promedio de un año de estudio :: Para el promedio falta sumar 2 soles por la edad media.
- El efecto de un año de estudio a cualquier edad :: Con el producto en el modelo, el efecto cambia con la edad.
:::
:::pista
El efecto de un año de estudio es $50+2\cdot\text{edad}$.
:::
:::solución
A los 40 años el efecto es $50+2\cdot40=130$ soles. Si se resta 40 a la edad antes de estimar, el coeficiente pasa a ser 130.
:::

## Cuándo no vale
- **Deja siempre $x$ y $z$ sueltas** en el modelo, además del producto.
- **La recta en $z$ es un supuesto.** Con edad, prueba también por tramos.
- **Depende de la escala.** Puede haber interacción en puntos y no en porcentajes, o al revés.
- **Con un resultado de sí o no,** la interacción depende de si se mide en puntos o en veces: [[interaccion-escala]].
- **Verla pide mucha más muestra** que ver el efecto general: [[muestra-interaccion]].

## En R
```r
d <- data.frame(x = c(0, 1, 0, 1), z = c(0, 0, 1, 1), y = c(60, 64, 50, 62))
coef(lm(y ~ x * z, d))            # 60 4 -10 8

base$edad_c <- base$edad - mean(base$edad)
lm(y ~ x * edad_c, base)          # el de x es a la edad promedio
```

## Para el informe
:::anota
"El taller sumó 4 puntos en la mañana y 12 en la tarde. {1:La diferencia entre turnos} es de 8 puntos ({2:IC 95 %: 1 a 15})."
1 arriba | esto es la interacción
2 abajo | el intervalo de la diferencia, no el de cada turno
:::

## Dónde leerlo
@lohr(11.3) compara medias de grupos con una regresión, que es el caso de sí o no.
