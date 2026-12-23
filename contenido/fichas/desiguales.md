---
en: effect of unequal weights
simbolos: ["1 + cv²"]
alias: [n_ef, deff_w, kish, efecto de los pesos, efecto de ponderación, tamaño efectivo, muestra efectiva, effective sample size, unequal weighting effect, design effect due to weighting, pérdida por ponderar, UWE]
preguntas: ["¿Cuánto pierdo por tener pesos muy distintos?", "¿Cuántas encuestas valen las mías después de ponderar?"]
respuesta: "Cuando unos pesan mucho más que otros, pocas entrevistas deciden el resultado y la muestra rinde como si fuera más chica."
formula: 'n_{\text{ef}}=\frac{\bigl(\sum w_i\bigr)^2}{\sum w_i^2}'
figura: desiguales
calculadora: desiguales
confunde:
  - [deff, "Ese junta todo: pesos, estratos y conglomerados. Este es solo el costo de los pesos."]
  - [recorte, "Recortar los pesos grandes baja este costo y agrega un poco de sesgo."]
---
## La idea
Imagina que promedias diez notas y una pesa cien veces más que las otras. El promedio es casi esa nota. Tener diez no te sirvió de mucho.

**La cuenta.** Supón que los datos son independientes, con la misma varianza $\sigma^2$, y que los pesos no tienen relación con lo que mides. La media ponderada es $\sum w_iy_i/\sum w_i$, y su varianza,
$$V(\bar y_w)=\frac{\sum w_i^2\,\sigma^2}{\bigl(\sum w_i\bigr)^2}$$
Con pesos iguales sería $\sigma^2/n$. El cociente entre las dos es el costo de los pesos:
$$\text{deff}_w=\frac{n\sum w_i^2}{\bigl(\sum w_i\bigr)^2}=1+\text{cv}^2(w)$$
donde $\text{cv}(w)$ es la desviación estándar de los pesos, dividiendo entre $n$, sobre su promedio. La segunda igualdad sale de escribir el promedio de los cuadrados como varianza más promedio al cuadrado. Divide $n$ entre ese número y tienes la **muestra efectiva**.

Nunca es menor que 1. Los pesos desiguales, con estos supuestos, siempre cuestan.

## Un ejemplo resuelto
En la Ciudad hiciste 70 entrevistas en un distrito y 10 en cada uno de los otros tres. Los pesos son $225/70=3.21$ y $225/10=22.5$.
$$\sum w=70\cdot3.21+30\cdot22.5=900$$
$$\sum w^2=70\cdot10.33+30\cdot506.25=15\,911$$
$$n_{\text{ef}}=\frac{900^2}{15\,911}\approx51$$
Tus cien entrevistas valen como 51 para el promedio de la ciudad. Lo pagaste para conocer mejor un distrito.

## Problemas
### Cuatro pesos
Cuatro personas pesan 1, 1, 1 y 5. ¿Cuál es la muestra efectiva?
:::respuesta 2.286 0.02
Correcto: 64/28.
:::
:::si 1.75
Ese es el efecto de los pesos. Divide 4 entre ese número.
:::
:::si 8
Esa es la suma de los pesos.
:::
:::pista
Suma al cuadrado entre suma de cuadrados.
:::
:::solución
$(1+1+1+5)^2/(1+1+1+25)=64/28\approx2.29$.
:::
### El margen que publicas
Haces 1000 encuestas y el efecto de los pesos es 1.6. ¿Cuál es el margen, en puntos, para un porcentaje cercano al 50 %?
:::respuesta 3.92 0.03
Correcto. Sin contar los pesos habrías publicado 3.1.
:::
:::si 3.1
Ese es el de una muestra simple, sin contar los pesos.
:::
:::si 4.96
Multiplicaste el margen por 1.6. El margen se multiplica por la raíz.
:::
:::pista
Muestra efectiva: $1000/1.6$.
:::
:::solución
$1000/1.6=625$ y $98/\sqrt{625}=3.92$.
:::

## Cuándo no vale
- **Si los pesos van con lo que mides,** la cuenta exagera. Dar más probabilidad a las empresas grandes al medir ventas desiguala los pesos y baja el error.
- **No incluye los conglomerados.** Para el error completo usa el diseño: [[ultimo|último conglomerado]].
- **No es una razón para no ponderar.** Quitar los pesos baja el error y puede meter un sesgo mucho mayor.

## En R
```r
w <- c(rep(225/70, 70), rep(22.5, 30))
sum(w)^2 / sum(w^2)                 # 50.9
```

## Para el informe
"El efecto de la ponderación fue de 1.96, por lo que la muestra efectiva para el total es de 51 casos."

## Dónde leerlo
@lohr(7.4) reúne los efectos de diseño. La cuenta se atribuye a Kish, y Spencer (2000) muestra qué pasa cuando los pesos sí van con la variable.
