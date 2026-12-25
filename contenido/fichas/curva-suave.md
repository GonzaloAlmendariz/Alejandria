---
en: generalized additive models, penalized splines
simbolos: []
alias: [modelos aditivos generalizados, GAM, generalized additive model, spline, splines, suavizado, smoothing spline, relación no lineal, edf, mgcv]
preguntas: ["La relación no es una recta. ¿Cómo dejo que los datos digan la forma?", "¿Qué significa edf en un GAM?"]
respuesta: "Una curva suave sigue a los datos sin elegir antes su forma. Para que no persiga el ruido, se cobra una multa por cada ondulación."
formula: |
  $$\n{1}{\text{error}}+\lambda\cdot\n{2}{\text{ondulación}}$$
  1 arriba | cuánto se aleja de los puntos
  2 abajo | cuánto se dobla
  lee | se elige la curva que hace mínima la suma del error y la multa por doblarse.
figura: curva-suave
confunde:
  - [curvas, "Ahí se elige la forma: un cuadrado, un logaritmo, un quiebre. Aquí la forma sale de los datos."]
  - [suavizamiento, "**\"Una curva suave es un promedio móvil.\"** Se parecen a la vista. Esta se ajusta con toda la muestra, tiene margen de error y puede llevar controles."]
---
## La idea
La satisfacción según la edad no es una recta: baja hasta los 45 y vuelve a subir. ¿Un cuadrado? ¿Un quiebre a los 40? **Una curva suave evita elegir antes de mirar.**

Se arma con muchas curvas pequeñas, cada una activa en un tramo de edades. Con suficientes, la suma puede pasar por todos los puntos, y ese es el peligro: seguiría también el azar.

**Por eso se cobra una multa.** Entre todas las curvas se elige la que hace mínima esta suma:
:::anota
$$\text{error}+\n{1}{\lambda}\cdot\text{ondulación}$$
1 arriba | el precio de doblarse, un número de 0 en adelante
:::

- **Con $\lambda$ enorme,** doblarse es carísimo y sale una recta.
- **Con $\lambda=0$,** doblarse es gratis y la curva persigue cada punto.
- **El programa elige $\lambda$** probando cuál predice mejor lo que no se usó.

**Cómo se lee la salida.** Cada curva trae sus **grados de libertad efectivos** (*edf*). Dicen cuánta forma quedó después de la multa. Cerca de 1 es una recta. Un 4 es una curva con un par de giros. No hay un coeficiente que informar: **se muestra el gráfico.**

## Un ejemplo resuelto
Tres candidatas para la satisfacción según la edad. Son datos inventados.

| Curva | Error | Ondulación | Con $\lambda=2$ | Con $\lambda=20$ |
|:--|--:|--:|--:|--:|
| Recta | 100 | 0 | 100 | **100** |
| Suave | 60 | 4 | **68** | 140 |
| Pasa por casi todo | 50 | 20 | 90 | 450 |

:::anota
$$\n{1}{60}+2\cdot\n{2}{4}=68$$
1 arriba | baja mucho el error
2 abajo | con poca ondulación
:::

La última baja el error solo 10 más y se dobla cinco veces más. **La multa hace visible que no valía la pena.**

## Problemas
### La multa de una curva
Una curva tiene error de 40 y ondulación de 12. Con $\lambda=5$, ¿cuánto suma?
:::respuesta 100 0.5
Correcto.
:::
:::si 60
Esa es solo la multa. Falta el error.
:::
:::si 260
La multa multiplica solo a la ondulación.
:::
:::pista
$40+5\cdot12$.
:::
:::solución
$40+60=100$. Una recta con error de 90 le ganaría.
:::
### Precio en que gana la recta
Una recta tiene error de 100. Una curva suave, error de 60 y ondulación de 4. ¿Desde qué $\lambda$ conviene la recta?
:::respuesta 10 0.05
Correcto.
:::
:::si 40
Eso es lo que la curva baja el error. Falta dividirlo entre su ondulación.
:::
:::si 25
Dividiste 100 entre 4. Lo que se gana con la curva son 40.
:::
:::pista
Iguala $100$ con $60+4\lambda$.
:::
:::solución
$40/4=10$. Con una multa mayor, la curva ya no se paga.
:::
### Lectura de los grados
Un modelo con tres curvas da edf de 1.0 para ingreso, 3.8 para edad y 8.9 para distancia, con un máximo de 9. ¿Qué se hace?
:::opciones
- Dejar el ingreso como recta y darle más margen a la distancia :: Correcto. En 1.0 no hay curva, y 8.9 de 9 dice que el máximo quedó corto.
- Quitar el ingreso, porque dio 1.0 :: Un 1.0 dice que es una recta, no que no importa.
- Informar 3.8 como el efecto de la edad :: Es cuánta forma tiene la curva. El efecto se lee en el gráfico.
:::
:::pista
¿Qué significa llegar casi al máximo permitido?
:::
:::solución
Se sube el máximo de la distancia y se ve si el edf crece. Si se queda igual, ya tenía lo que necesitaba.
:::

## Cuándo no vale
- **Fuera del rango de los datos** la curva inventa. En los bordes, donde hay pocos casos, el margen se abre y hay que mostrarlo.
- **Con pocos datos** una recta o un quiebre pensado de antemano informa mejor.
- **Si se necesita una sola cifra,** como un efecto por año, una curva no la tiene. Se informan diferencias entre edades concretas.
- **Dos variables muy ligadas** hacen inestables sus curvas, igual que en [[colinealidad]].
- **El valor p de cada curva es aproximado.**

## En R
```r
error <- c(100, 60, 50); onda <- c(0, 4, 20)
rbind(error + 2 * onda, error + 20 * onda)          # 100 68 90 y 100 140 450
library(mgcv); set.seed(3)
edad <- runif(500, 18, 80); ingreso <- runif(500)
y <- 7 + 0.0015 * (edad - 45)^2 + ingreso + rnorm(500, sd = .5)
m <- gam(y ~ s(edad) + s(ingreso), method = "REML")
round(summary(m)$edf, 1)                            # más de 1 en edad, 1 en ingreso
# plot(m, shade = TRUE)
```

## Para el informe
"La satisfacción baja hasta los 45 años y luego sube. El gráfico muestra la curva estimada y su margen de error, con los demás factores constantes. Hay pocos casos mayores de 75."

## Dónde leerlo
<a href="https://m-clark.github.io/stars/05_gam2.html" target="_blank" rel="noreferrer">Michael Clark</a> explica con un ejemplo en R la multa, los grados efectivos y cómo leer los gráficos. En inglés.
