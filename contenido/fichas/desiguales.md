---
en: effect of unequal weights
simbolos: ["1 + cv²"]
alias: [n_ef, deff_w, kish, efecto de los pesos, efecto de ponderación, tamaño efectivo, muestra efectiva, effective sample size, unequal weighting effect, design effect due to weighting, pérdida por ponderar, UWE]
preguntas: ["¿Cuánto pierdo por tener pesos muy distintos?", "¿A cuántas entrevistas equivalen las mías después de ponderar?"]
respuesta: "Cuando unos pesan mucho más que otros, pocas entrevistas deciden el resultado, y la muestra equivale a una más chica."
formula: |
  $$\n{1}{n_{\text{ef}}}=\frac{\n{2}{\bigl(\sum w_i\bigr)^2}}{\n{3}{\sum w_i^2}}$$
  1 abajo | a cuántas entrevistas de igual peso equivalen las tuyas
  2 arriba | primero sumas los pesos, después elevas
  3 abajo | primero elevas cada peso: el más grande domina
  lee | la suma de los pesos, al cuadrado, entre la suma de los cuadrados.
figura: desiguales
calculadora: desiguales
confunde:
  - [deff, "**\"Mil entrevistas con pesos equivalen a mil.\"** Es falso si los pesos son desiguales. Equivalen a menos, porque unas pocas deciden el resultado. El efecto de diseño junta pesos, estratos y conglomerados. Este es solo el de los pesos."]
  - [recorte, "Recortar los pesos grandes baja este costo y agrega un poco de sesgo."]
---
## La idea
Imagina que promedias diez notas y una pesa cien veces más que las otras. El promedio es casi esa nota, y las otras nueve apenas influyen.
:::anota
$$\frac{\n{1}{(9+100)^2}}{\n{2}{9+100^2}}=\frac{11\,881}{10\,009}\approx\n{3}{1.19}$$
1 arriba | nueve notas que pesan 1 y una que pesa 100
2 abajo | el cuadrado de 100 domina la suma
3 abajo | diez notas que equivalen a una
:::

**Efecto de los pesos en la varianza.** Supón que los datos son independientes, con la misma varianza $\sigma^2$, y que los pesos no tienen relación con lo que mides. La media ponderada es $\sum w_iy_i/\sum w_i$, y su varianza,
:::anota
$$V(\bar y_w)=\frac{\n{1}{\sum w_i^2}\,\n{2}{\sigma^2}}{\n{3}{\bigl(\sum w_i\bigr)^2}}$$
1 arriba | cada peso sale de la varianza al cuadrado
2 arriba | qué tanto varía cada dato
3 abajo | el divisor del promedio, también al cuadrado
:::
Con pesos iguales sería $\sigma^2/n$. El cociente entre las dos es el efecto de los pesos:
:::anota
$$\n{1}{\text{deff}_w}=\frac{n\sum w_i^2}{\bigl(\sum w_i\bigr)^2}=1+\n{2}{\text{cv}^2(w)}$$
1 arriba | por cuánto se multiplica la varianza
2 abajo | qué tan distintos son los pesos; si son iguales, cero
:::
donde $\text{cv}(w)$ es la desviación estándar de los pesos, dividiendo entre $n$, sobre su promedio. La segunda igualdad sale de escribir el promedio de los cuadrados como varianza más promedio al cuadrado. Divide $n$ entre ese número y tienes la **muestra efectiva**.

Nunca es menor que 1. Los pesos desiguales, con estos supuestos, siempre aumentan la varianza.

## Un ejemplo resuelto
En la Ciudad hiciste 70 entrevistas en un distrito y 10 en cada uno de los otros tres. Los pesos son $225/70=3.21$ y $225/10=22.5$.
:::anota
$$\sum w=\n{1}{70\cdot3.21}+\n{2}{30\cdot22.5}=900$$
1 arriba | los del distrito con 70 entrevistas
2 abajo | los otros tres distritos, 10 en cada uno
:::
:::anota
$$\sum w^2=70\cdot\n{1}{10.33}+30\cdot\n{2}{506.25}=15\,911$$
1 arriba | 3.21 al cuadrado
2 abajo | 22.5 al cuadrado: aquí está casi todo
:::
:::anota
$$n_{\text{ef}}=\frac{\n{1}{900^2}}{\n{2}{15\,911}}\approx\n{3}{51}$$
1 arriba | la suma, al cuadrado
2 abajo | la suma de los cuadrados
3 arriba | tus cien equivalen a 51
:::
Eso, para el promedio de la ciudad. A cambio conoces mejor un distrito.

## Problemas
### Muestra efectiva con cuatro pesos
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
:::gemelo gemelo-desiguales
:::
:::solución
:::anota
$$\frac{\n{1}{(1+1+1+5)^2}}{\n{2}{1+1+1+25}}=\frac{64}{28}\approx2.29$$
1 arriba | sumas y luego elevas
2 abajo | elevas y luego sumas: el 5 pasa a 25
:::
:::
### Margen con pesos desiguales
Haces 1000 entrevistas y el efecto de los pesos es 1.6. ¿Cuál es el margen, en puntos, para un porcentaje cercano al 50 %?
:::respuesta 3.92 0.03 puntos
Correcto. Sin contar los pesos habrías publicado 3.1.
:::
:::si 3.1 vecinos
Ese es el de una muestra simple, sin contar los pesos.
:::
:::si 4.96 sin-raiz
Multiplicaste el margen por 1.6. El margen se multiplica por la raíz.
:::
:::pista
Muestra efectiva: $1000/1.6$.
:::
:::solución
:::anota
$$\frac{1000}{\n{1}{1.6}}=625\qquad\frac{\n{2}{98}}{\sqrt{\n{3}{625}}}=3.92$$
1 abajo | el efecto de los pesos
2 arriba | 1.96 por 50: el margen, en puntos, de una sola persona
3 abajo | la muestra efectiva, en vez de 1000
:::
:::
### Comparación de dos diseños
Dos encuestas tienen 100 entrevistas cada una y sus pesos suman 500. En la encuesta A, todos los pesos valen 5. En la B, la mitad vale 1 y la otra mitad, 9. Si los pesos no tienen relación con la respuesta, ¿cuál tiene menor error?
:::opciones
- La encuesta A :: Correcto. Con pesos iguales, las 100 entrevistas cuentan como 100. Las de B equivalen a 61.
- La encuesta B :: Los pesos de 9 no agregan información. Concentran el resultado en 50 personas.
- Las dos tienen el mismo :: Coinciden en el número de entrevistas y en la suma de los pesos, pero no en la suma de sus cuadrados.
:::
:::pista
Compara $\left(\sum w\right)^2/\sum w^2$ en cada encuesta.
:::
:::solución
En A es $500^2/2500=100$. En B, $\sum w^2=50\cdot1+50\cdot81=4100$ y $500^2/4100=61$.
:::

## Cuándo no vale
- **Si los pesos van con lo que mides,** la fórmula sobrestima el efecto. Dar más probabilidad a las empresas grandes al medir ventas desiguala los pesos y baja el error.
- **No incluye los conglomerados.** Para el error completo usa el diseño: [[ultimo|último conglomerado]].
- **Este costo no basta para dejar de ponderar.** Quitar los pesos baja el error, pero puede agregar un sesgo mucho mayor.

:::anota
$$\text{error total}^2=\n{1}{\text{varianza}}+\n{2}{\text{sesgo}^2}$$
1 arriba | baja si quitas los pesos
2 abajo | sube, y no baja con más entrevistas
:::

## En R
```r
w <- c(rep(225/70, 70), rep(22.5, 30))
sum(w)^2 / sum(w^2)                 # 50.9
```

## Para el informe
:::anota
"El efecto de la ponderación fue de {1:1.96}, por lo que la muestra efectiva para el total es de {2:51 casos}."
1 arriba | la varianza casi se duplica; no es el 1.96 del intervalo
2 abajo | 100 entrevistas entre 1.96
:::

## Dónde leerlo
@lohr(7.4) reúne los efectos de diseño. La cuenta se atribuye a Kish, y Spencer (2000) muestra qué pasa cuando los pesos sí van con la variable.
