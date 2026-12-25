---
en: overfitting
simbolos: ["σ²(1 ± p/n)"]
alias: [sobreajuste, overfitting, sobreajustar, stepwise, selección por pasos, demasiadas variables, muestra de entrenamiento, muestra de prueba]
preguntas: ["¿Cuántas variables puedo poner en el modelo?", "¿Sirve la selección automática de variables?"]
respuesta: "Un modelo con demasiadas variables aprende también el azar de su muestra. Se ve excelente con los datos que usó y predice peor en los nuevos."
formula: |
  $$\n{1}{\sigma^2\Bigl(1-\frac pn\Bigr)}\qquad\text{y}\qquad\n{2}{\sigma^2\Bigl(1+\frac pn\Bigr)}$$
  1 abajo | error al cuadrado en los datos usados
  2 abajo | error al cuadrado en datos nuevos
  lee | con p coeficientes y n casos, el error aparente es sigma cuadrado por uno menos p entre n, y el real, por uno más p entre n.
figura: sobreajuste
confunde:
  - [r-cuadrado, "**\"Este modelo es mejor porque tiene mayor $R^2$.\"** Con los mismos datos, el $R^2$ sube siempre que se agrega algo. Solo cuenta el error en datos que el modelo no vio."]
  - [muchas, "Elegir las variables que salieron significativas es buscar entre muchas pruebas. Los valores p del modelo final ya no son verdaderos."]
---
## La idea
Los datos tienen dos cosas: una regularidad que se repite y un azar que no. Cada coeficiente que se agrega usa las dos. Con pocos casos y muchos coeficientes, casi todo lo que se aprende es azar.

Con $n$ casos y $p$ coeficientes, contando el intercepto, el error se separa en dos direcciones. En los datos usados parece menor que el real, y en los nuevos es mayor. Con $p=n$ el modelo pasa por todos los puntos y su error aparente es cero.

**Cuántas variables.** Una regla usual pide unos 15 casos por cada coeficiente que se probó. Lo que cuenta como caso depende del resultado:

| Resultado | Casos que cuentan |
|:--|:--|
| Una cantidad | todas las personas |
| Sí o no | el grupo menos frecuente |
| Tiempo hasta que algo ocurre | las personas a las que les ocurrió |

Se cuentan los coeficientes **probados**, no solo los que quedaron.

**La selección automática por pasos** agrega o quita variables según su valor p. Es mala costumbre: deja variables que no importan y saca otras que sí, infla los coeficientes que quedan y da intervalos demasiado angostos. Es mejor elegir por conocimiento del tema, o usar un [[contraccion|castigo]] y [[validacion-cruzada|validación cruzada]].

## Un ejemplo resuelto
Con 40 distritos se predice la pobreza con 10 variables, es decir 11 coeficientes. La varianza real alrededor del modelo es 100:
:::anota
$$100\,(1-\n{1}{\tfrac{11}{40}})=72.5\qquad 100\,(1+\tfrac{11}{40})=\n{2}{127.5}$$
1 abajo | más de un cuarto de coeficiente por distrito
2 abajo | el error al cuadrado en distritos nuevos
:::

El error típico parece 8.5 puntos y en realidad es 11.3. Con 400 distritos las dos cifras serían 9.9 y 10.1.

## Problemas
### Error en datos nuevos
Un modelo con 20 coeficientes se ajusta con 100 casos. La varianza real es 100. ¿Cuál es el error cuadrático esperado en datos nuevos?
:::respuesta 120
Correcto.
:::
:::si 80
Ese es el de los datos que se usaron.
:::
:::si 100
Ese sería sin tener que estimar nada.
:::
:::pista
$100\,(1+20/100)$.
:::
:::solución
$100\cdot1.2=120$. La distancia entre 80 y 120 es lo que engaña al mirar solo la muestra.
:::
### Cantidad de coeficientes
Una encuesta tiene 300 personas y 45 dejaron de estudiar. Con la regla de 15, ¿cuántos coeficientes se pueden probar para predecir quién deja de estudiar?
:::respuesta 3
Correcto.
:::
:::si 20
Usaste las 300. En un resultado de sí o no manda el grupo menos frecuente.
:::
:::si 17
Usaste a los 255 que siguen estudiando.
:::
:::pista
45 casos entre 15.
:::
:::solución
$45/15=3$. Con más variables hace falta un método que achique los coeficientes.
:::
### Selección por pasos
Un equipo probó 40 variables, dejó las 6 que salieron significativas e informa sus valores p. ¿Cuál es el problema?
:::opciones
- Los valores p no cuentan las 34 que se descartaron :: Correcto. Entre 40 variables sin ninguna relación, dos saldrían significativas por azar.
- Ninguno, porque las seis son significativas :: Salieron significativas porque se las eligió por eso.
- Que seis son pocas :: El problema es cómo se eligieron.
:::
:::pista
¿Cuántas de 40 pasan el 5 % por azar?
:::
:::solución
$40\cdot0.05=2$. Además, los coeficientes de las elegidas suelen salir más grandes que los reales. Se informan las 40 que se probaron, o se validan las seis con otros datos.
:::

## Cuándo no vale
- **En una evaluación con pocos controles y muchos casos,** el sobreajuste casi no existe. Se controla lo decidido antes.
- **Las fórmulas** suponen que las $X$ de los datos nuevos son como las de la muestra. Si cambian más, el error real es mayor.
- **Un modelo demasiado simple** también falla: no aprende la regularidad. Se nota porque se equivoca igual en los dos conjuntos de datos.
- **Los métodos automáticos** (bosques, redes) no siguen esta cuenta de $p$. El control sigue siendo el mismo: datos que no vieron.
- **Ganarle a un modelo muy simple** es la prueba que falta: [[comparar-simple]].
- **Dejar que el programa elija las variables** es una manera segura de sobreajustar: [[seleccion-por-pasos]].
- **Cuántos casos hacen falta** para que el sobreajuste sea chico se calcula antes: [[muestra-modelo]].

## En R
```r
set.seed(1); n <- 40; p <- 11
e <- replicate(2000, {
  X <- cbind(1, matrix(rnorm(n * 10), n)); y <- rnorm(n, 0, 10); f <- X %*% qr.solve(X, y)
  c(mean((y - f)^2), mean((rnorm(n, 0, 10) - f)^2)) })
rowMeans(e)          # cerca de 72.5 y 127.5
```

## Para el informe
"El modelo se ajustó con el 80 % de los hogares y se evaluó con el 20 % restante. El error típico fue de 310 soles en los primeros y de 335 en los segundos."

## Dónde leerlo
<a href="https://stat20.berkeley.edu/fall-2026/5-prediction/03-overfitting/notes.html" target="_blank" rel="noreferrer">Notas del curso Stat 20</a>, de la Universidad de California en Berkeley, en inglés. Sobre la regla de 15 y la selección por pasos: <a href="https://biostat.app.vumc.org/wiki/pub/Main/BioMod/notes.pdf" target="_blank" rel="noreferrer">notas de Frank Harrell</a>, capítulo 4.
