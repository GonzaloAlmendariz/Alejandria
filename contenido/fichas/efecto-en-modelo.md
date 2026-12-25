---
en: partial dependence plot, ICE curves
simbolos: []
alias: [dependencia parcial, partial dependence, PDP, curvas ICE, gráfico de efectos de un modelo, qué forma tiene la relación, ALE, efecto de una variable en un bosque]
preguntas: ["¿Cómo cambia la predicción si sube la edad?", "¿Cómo dibujo lo que aprendió un bosque?"]
respuesta: "Se le pone a todos la misma edad, se promedian las predicciones y se repite con otras edades. La línea que sale muestra qué aprendió el modelo."
formula: |
  $$\frac{\n{1}{20}+\n{2}{50}+80}{3}=\n{3}{50}$$
  1 arriba | predicción para Ana si tuviera 30 años
  2 abajo | para Beto si tuviera 30
  3 arriba | altura de la línea en 30 años
  lee | veinte más cincuenta más ochenta, entre tres, da cincuenta.
figura: efecto-en-modelo
confunde:
  - [efecto-promedio, "Es la misma idea con un modelo que sí tiene fórmula. Ahí se resume en un número; aquí se dibuja la línea completa."]
  - [importancia-desordenar, "Dice cuánto usa el modelo una variable. Esta línea dice de qué forma la usa."]
---
## La idea
Para ver qué aprendió un modelo sobre la distancia al colegio, se le pregunta caso por caso:

1. Se pone distancia 1 km **a todos** los alumnos, sin tocar lo demás, y se promedian las predicciones.
1. Se repite con 2 km, 3 km y así.
1. Se unen los promedios con una línea.

**Una línea por persona.** Antes de promediar conviene dibujar la línea de cada una. Si todas van parecido, el promedio las representa. Si unas suben y otras bajan, el promedio puede salir plano y esconderlo todo.

**Cuidado con los datos que no existen.** Al poner 20 km a todos, se los pone también a quienes viven en una ciudad donde nadie vive a 20 km. El modelo inventa ahí. Se dibuja la línea solo donde hay datos, y se muestran abajo.

**Qué describe.** El modelo, no el mundo. Si el modelo confunde la distancia con la pobreza, la línea también.

## Un ejemplo resuelto
Un bosque predice la probabilidad de faltar al colegio según la distancia. Son dos tipos de alumno, datos inventados, con la misma cantidad de cada uno.

| Distancia | Va a pie | Va en bus | Promedio |
|--:|--:|--:|--:|
| 1 km | 5 % | 25 % | 15 % |
| 3 km | 15 % | 15 % | 15 % |
| 5 km | 25 % | 5 % | 15 % |

**La línea del promedio es plana.** Un informe diría que la distancia no importa.

:::anota
$$\n{1}{25-5}=20\qquad\n{2}{5-25}=-20$$
1 arriba | a pie, faltan más si viven lejos
2 abajo | en bus, faltan menos: el bus pasa por fuera
:::

Con las líneas de cada alumno se ven los dos grupos cruzarse.

## Problemas
### Altura de la línea
Al poner 40 años a cuatro personas, el modelo predice 10, 14, 20 y 8. ¿Qué altura tiene la línea en 40 años?
:::respuesta 13 0.05
Correcto.
:::
:::si 52
Falta dividir entre cuatro.
:::
:::si 12
Esa es la mediana. La línea usa el promedio.
:::
:::pista
Suma y divide entre cuatro.
:::
:::solución
$52/4=13$.
:::
### Grupos que se cancelan
En el 70 % de los hogares, un bono de 100 soles sube la predicción de gasto en 30. En el resto la baja en 20. ¿Cuánto sube la línea del promedio?
:::respuesta 15 0.1
Correcto.
:::
:::si 5
Promediaste 30 y $-20$ como si fueran mitad y mitad.
:::
:::si 21
Falta contar al 30 % al que le baja.
:::
:::pista
$0.7\cdot30-0.3\cdot20$.
:::
:::solución
$21-6=15$ soles. Se informa el promedio y también que en 3 de cada 10 hogares baja.
:::
### El final de la línea
En la base, los hogares tienen entre 1 y 8 personas, y casi ninguno más de 7. La línea sube mucho de 8 a 15. ¿Qué haces?
:::opciones
- Cortarla en 7 u 8 :: Correcto. Después no hay datos, y el modelo responde sin haber aprendido nada.
- Contarlo como un hallazgo :: Es un invento del modelo donde no hay hogares.
- Suavizar la línea :: Quedaría más bonita e igual de falsa.
:::
:::pista
¿Cuántos hogares de 12 personas vio el modelo?
:::
:::solución
Se marca abajo del gráfico dónde están los hogares, y se dibuja solo entre el 5 % y el 95 % de ellos.
:::

## Cuándo no vale
- **Con variables que van muy juntas,** como peso y talla, se promedian personas imposibles. Los gráficos de efectos locales acumulados, o ALE, evitan eso.
- **No es un efecto causal.** Lo sería solo con los supuestos de siempre: [[causas]].
- **Dos variables como máximo.** Con más no se puede dibujar.
- **Un modelo que predice mal** da una línea sin interés.

## En R
```r
pie <- c(5, 15, 25); bus <- c(25, 15, 5)
colMeans(rbind(pie, bus))                            # 15, 15 y 15
0.7 * 30 - 0.3 * 20                                  # 15
# con un modelo m y una base:
# sapply(1:5, function(k) mean(predict(m, transform(base, distancia = k))))
# pdp::partial(m, pred.var = "distancia", ice = TRUE)
```

## Para el informe
"Según el modelo, vivir lejos va con más faltas entre quienes caminan y con menos entre quienes usan el bus. El promedio de los dos grupos no cambia con la distancia."

## Dónde leerlo
El <a href="https://christophm.github.io/interpretable-ml-book/pdp.html" target="_blank" rel="noreferrer">capítulo sobre dependencia parcial</a> del libro abierto de Christoph Molnar trae ejemplos y explica qué pasa con las variables que van juntas. En inglés.
