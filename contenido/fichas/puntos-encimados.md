---
en: overplotting, jitter, transparency, hexbin
simbolos: [a]
alias: [puntos encimados, nube con muchos puntos, overplotting, transparencia, jitter, temblor, hexágonos, mapa de densidad, hexbin]
preguntas: ["¿Por qué mi nube de puntos es una mancha negra?", "¿Por qué veo 20 puntos si hay 500 personas?"]
respuesta: "Cuando muchos puntos caen en el mismo lugar, el gráfico esconde cuántos son. Se hacen transparentes, se mueven un poco al azar o se cuentan por casillas."
formula: |
  $$\text{oscuridad}=1-(1-\n{1}{a})^{\n{2}{k}}$$
  1 abajo | tinta de cada punto, de 0 a 1
  2 arriba | puntos encimados
  lee | la oscuridad de un lugar es uno menos la parte de luz que dejan pasar todos los puntos encimados.
figura: puntos-encimados
confunde:
  - [correlacion, "La correlación usa todos los puntos, se vean o no. Aquí se arregla el dibujo para que el ojo vea lo mismo que el cálculo."]
---
## La idea
Se cruza la satisfacción (de 1 a 5) con la confianza (de 1 a 5) de 500 personas. En el gráfico hay 25 lugares posibles y se ven 25 puntos, todos iguales. Uno representa a 80 personas y otro, a una.

| Arreglo | Cuándo | Cuidado |
|:--|:--|:--|
| Transparencia | Unos cientos de puntos | Con miles, todo se vuelve negro otra vez |
| Mover un poco al azar | Escalas con pocos valores | Se dice en la nota. El punto ya no está en su valor |
| Contar por casillas y pintar | Miles de puntos | Se pierden los casos sueltos |
| Un número en cada lugar | Pocas combinaciones | Es una tabla, y a veces es lo mejor |

**La transparencia** funciona porque la tinta se acumula. Con $a=0.2$, cada punto deja pasar el 80 % de la luz. Tres encimados dejan pasar $0.8^3=51\,\%$.

**El movimiento al azar** es solo para el dibujo. Los cálculos se hacen con los datos originales. Si se mueve demasiado, un 3 parece un 4.

## Un ejemplo resuelto
Con $a=0.2$, ¿cuánto se oscurece un lugar con 1, 3 y 10 puntos?
:::anota
$$\begin{aligned}1-0.8^{1}&=\n{1}{20\,\%}\\1-0.8^{3}&=49\,\%\\1-0.8^{10}&=\n{2}{89\,\%}\end{aligned}$$
1 arriba | un punto solo
2 abajo | de aquí en adelante ya no se distingue
:::

Entre 10 y 50 puntos casi no hay diferencia a la vista. Si los lugares más llenos tienen cientos, se necesita $a=0.01$ o contar por casillas.

## Problemas
### Dos puntos encimados
Cada punto tiene una tinta de 0.5. ¿Qué porcentaje de oscuridad tiene un lugar con dos?
:::respuesta 75 % 0.1
Correcto.
:::
:::si 100
Las sumaste. El segundo punto tapa la mitad de la luz que quedaba, no la mitad del total.
:::
:::pista
¿Cuánta luz deja pasar cada uno?
:::
:::solución
$1-0.5^2=0.75$.
:::
### Dos escalas de 1 a 5
Se dibuja la relación entre dos preguntas de 1 a 5 con 600 personas. ¿Qué gráfico deja ver cuántas hay en cada combinación?
:::opciones
- Una cuadrícula de 5 por 5 con el número y un color de fondo :: Correcto. Solo hay 25 combinaciones, y se lee el número exacto.
- Una nube de puntos sin cambios :: Se verían 25 puntos iguales.
- Una línea por persona :: Son 600 líneas encimadas.
:::
:::pista
¿Cuántos lugares distintos puede ocupar un punto?
:::
:::solución
Mover los puntos al azar también sirve, y da una idea más rápida. La cuadrícula da el dato.
:::
### Cincuenta mil compras
Hay 50 000 compras con su monto y su hora. ¿Qué se hace?
:::opciones
- Dividir el plano en casillas y pintar cada una según cuántas compras tiene :: Correcto. El gráfico muestra dónde se concentran.
- Transparencia de 0.5 :: Con tres puntos encimados ya está casi negro.
- Dibujar solo las primeras 500 :: Quizá son todas del mismo día. Una muestra al azar sí podría servir.
:::
:::pista
¿Cuántos puntos caerían en el mismo lugar?
:::
:::solución
Se prueban varios tamaños de casilla. Muy grandes esconden el patrón y muy chicas lo llenan de ruido.
:::

## Cuándo no vale
- **Con pocos puntos,** cualquier arreglo agrega ruido. Treinta puntos se ven bien solos.
- **El color por grupo y la transparencia se estorban.** Dos grupos encimados dan un tercer color que no está en la leyenda. Mejor un gráfico por grupo: [[graficos-repetidos]].
- **En una casilla casi vacía** se puede reconocer a una persona, si el tema es delicado. Vale lo mismo que en una tabla: [[anonimizar]].

## En R
```r
1 - .8^c(1, 3, 10)                                                       # 0.20, 0.488 y 0.893
set.seed(5); x <- sample(1:5, 500, TRUE); y <- pmin(5, pmax(1, x + sample(-1:1, 500, TRUE)))
c(nrow(unique(cbind(x, y))), max(table(x, y)))                           # lugares ocupados y el más lleno
plot(jitter(x), jitter(y), pch = 16, col = rgb(0, 0, 0, .2))
```
En `ggplot2`: `geom_point(alpha = 0.2)`, `geom_jitter(width = 0.2, height = 0.2)` y `geom_hex()`.

## Para el informe
"Cada punto es una persona. Los puntos se movieron un poco al azar para que no se tapen."

## Dónde leerlo
<a href="https://clauswilke.com/dataviz/overlapping-points.html" target="_blank" rel="noreferrer">Fundamentals of Data Visualization, capítulo 18</a>, de Claus Wilke, en inglés: transparencia, movimiento, casillas y curvas de nivel, cada una con su límite.
