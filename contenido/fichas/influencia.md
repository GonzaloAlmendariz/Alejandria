---
en: leverage, influential observation, Cook's distance
simbolos: ["h", "D"]
alias: [casos influyentes, punto influyente, palanca, apalancamiento, leverage, distancia de Cook, observación influyente]
preguntas: ["¿Un solo caso puede cambiar mi resultado?", "¿Puedo quitar un distrito que se sale de la nube?"]
respuesta: "Un caso es influyente si la recta cambia mucho al quitarlo. Hace falta que esté lejos en X y que además no siga a los otros."
formula: |
  $$h_i=\n{1}{\frac1n}+\n{2}{\frac{(x_i-\bar x)^2}{\sum(x_j-\bar x)^2}}$$
  1 abajo | lo que le toca a cualquiera
  2 abajo | cuánto pesa su distancia al centro
  lee | la palanca del caso i es uno entre n, más su distancia al centro al cuadrado entre la suma de todas.
figura: influencia
confunde:
  - [atipicos, "**\"Un valor atípico siempre distorsiona la regresión.\"** Es falso. Un valor raro en $Y$ con una $X$ del centro casi no mueve la pendiente. Uno lejano en $X$ que sigue la recta la vuelve más precisa."]
  - [diagnostico, "Los residuos no siempre lo muestran. Un punto muy influyente atrae a la recta y queda con un residuo chico."]
---
## La idea
La recta se apoya en los puntos como un sube y baja en su eje. Los del centro pueden empujar mucho sin moverlo. Los de los extremos lo mueven con poco. Esa ventaja se llama **palanca**, se escribe $h$ y depende solo de $X$.

Tener palanca no es malo. Importa lo que se hace con ella:

| | Sigue a los demás | No los sigue |
|:--|:--|:--|
| **Cerca del centro en $X$** | un caso común | residuo grande, pendiente casi igual |
| **Lejos del centro en $X$** | la recta gana precisión | **influyente** |

La distancia de Cook junta las dos cosas. Con una sola variable:
:::anota
$$D_i=\frac{\n{1}{r_i^2}}2\cdot\n{2}{\frac{h_i}{1-h_i}}$$
1 arriba | el residuo estandarizado, al cuadrado
2 abajo | la palanca
:::

Un valor mayor que 1 pide atención. Con muchos casos se miran los que se separan del resto.

Lo más directo es repetir la regresión sin el caso y comparar el coeficiente. Eso es lo que se informa.

## Un ejemplo resuelto
Las cuatro casas tienen 1, 3, 2 y 6 personas y gastan 2, 4, 6 y 8. La casa D tiene la mayor palanca:
:::anota
$$h_D=\n{1}{\tfrac14}+\frac{\n{2}{(6-3)^2}}{14}=0.89$$
1 abajo | igual para las cuatro
2 arriba | 6 personas, y el promedio es 3
:::

La pendiente es 1 sol por persona. Sin D, también es 1: tiene mucha palanca y no influye, porque está en la línea de las demás.

Supón ahora que D gasta 2 en lugar de 8. La pendiente pasa a −0.29. Una sola casa cambió el signo del resultado.

## Problemas
### Palanca de un distrito
Hay 10 distritos. El promedio de $X$ es 4 y la suma de las distancias al cuadrado es 90. ¿Qué palanca tiene el distrito con $X=10$?
:::respuesta 0.5
Correcto.
:::
:::si 0.4
Falta sumar $1/n$.
:::
:::si 0.17
La distancia va al cuadrado.
:::
:::pista
$1/10+36/90$.
:::
:::solución
$0.1+0.4=0.5$. El promedio de las diez palancas es $2/10=0.2$: este distrito tiene más del doble.
:::
### Distancia de Cook
Un caso tiene residuo estandarizado 2 y palanca 0.5, en una regresión con una variable. ¿Cuánto vale su distancia de Cook?
:::respuesta 2
Correcto. Pasa de 1.
:::
:::si 1
El residuo va al cuadrado.
:::
:::si 4
Falta dividir entre 2, los dos coeficientes estimados.
:::
:::pista
$\tfrac42\cdot\tfrac{0.5}{0.5}$.
:::
:::solución
$\dfrac{2^2}2\cdot\dfrac{0.5}{1-0.5}=2$.
:::
### La capital en la regresión
Entre 25 regiones, Lima tiene un ingreso muy superior y cambia la pendiente de 0.8 a 0.3. El dato es correcto. ¿Qué se hace?
:::opciones
- Informar los dos resultados y decir que Lima cambia la conclusión :: Correcto. Quien lee tiene que saber que el resultado depende de un solo caso.
- Quitarla, porque distorsiona :: Es un dato correcto y un tercio de la población. Quitarla cambia a quién describe el resultado.
- Dejarla sin comentar, porque el dato es correcto :: Se escondería que las otras 24 cuentan otra historia.
:::
:::pista
¿Qué querría saber quien va a usar el resultado?
:::
:::solución
Se presentan las dos pendientes. También conviene revisar la forma: con el logaritmo del ingreso, Lima suele acercarse a las demás.
:::

## Cuándo no vale
- **Si hay dos casos influyentes juntos,** quitar uno por vez no los descubre: el otro sigue sosteniendo la recta. Un gráfico sí los muestra.
- **Un dato mal digitado** se corrige o se quita. No es un problema de influencia.
- **En una encuesta con pesos,** un caso con mucho peso puede influir aunque su $X$ sea común.
- **Los cortes** de $h$ y de $D$ sirven para saber a quién mirar, no para borrar.
- **Se busca una tendencia que no dependa de un punto.** La [[recta-medianas]] resiste hasta 29 % de puntos malos.

## En R
```r
x <- c(1, 3, 2, 6); y <- c(2, 4, 6, 8)
hatvalues(lm(y ~ x))                      # 0.54 0.25 0.32 0.89
coef(lm(y[-4] ~ x[-4]))[2]                # 1: sin D no cambia
coef(lm(c(2, 4, 6, 2) ~ x))[2]            # -0.29
max(cooks.distance(lm(mpg ~ wt, data = mtcars)))   # 0.53
```

## Para el informe
"La relación depende en buena parte de Lima: la pendiente es 0.3 con las 25 regiones y 0.8 sin ella."

## Dónde leerlo
<a href="https://stats.oarc.ucla.edu/wp-content/uploads/2019/02/R_reg_part2.html" target="_blank" rel="noreferrer">Regresión con R, parte 2</a>, de la Universidad de California en Los Ángeles, en inglés: palanca, residuos y distancia de Cook.
