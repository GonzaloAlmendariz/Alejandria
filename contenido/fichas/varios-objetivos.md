---
en: multi-objective optimization, Pareto frontier
simbolos: []
alias: [varios objetivos, frontera de Pareto, Pareto frontier, óptimo de Pareto, opción dominada, multiobjetivo, tasa de intercambio]
preguntas: ["¿Cómo elijo si dos metas compiten?", "¿Qué planes puedo descartar sin discutir?"]
respuesta: "Se descartan los planes que otro supera en todo. Entre los que quedan, mejorar una meta cuesta algo de la otra, y alguien tiene que elegir."
figura: varios-objetivos
confunde:
  - [criterios-multiples, "Pone pesos y da un ganador. Esto va antes: muestra qué se cede al elegir, sin fijar pesos."]
  - [umbral-costo, "Es el mismo descarte con dos metas fijas: gastar menos y lograr más."]
---
## La idea
Un programa quiere llegar a mucha gente y también a zonas rurales, que cuestan más. Las dos metas compiten.

**Un plan está dominado si otro es igual o mejor en todo y mejor en algo.** Ese se descarta sin discutir. Los demás forman la **frontera:** en ella no se gana en una meta sin perder en la otra.

Lo que se muestra a quien decide es el **intercambio:**
:::anota
$$\frac{\n{1}{\text{lo que se pierde en una meta}}}{\n{2}{\text{lo que se gana en la otra}}}$$
1 arriba | personas urbanas menos
2 abajo | personas rurales más
:::

**Dos maneras de elegir en la frontera:**

1. **Poner un mínimo** a una meta y buscar lo mejor en la otra. Se entiende y se defiende bien.
1. **Poner pesos** y sumar. Puede saltarse planes buenos, como se ve abajo.

## Un ejemplo resuelto
Seis planes inventados con el mismo presupuesto:

| Plan | Urbanas | Rurales | Suma |
|:--|--:|--:|--:|
| A | 900 | 100 | 1000 |
| B | 850 | 250 | 1100 |
| C | 700 | 300 | 1000 |
| D | 650 | 450 | 1100 |
| E | 400 | 500 | 900 |
| F | 380 | 420 | 800 |

**F se descarta:** D y E llegan a más gente en los dos lados.

De B a D se deja de llegar a 200 personas urbanas y se llega a 200 rurales más: uno por uno. De D a E el cambio es mucho más caro:
:::anota
$$\frac{\n{1}{650-400}}{\n{2}{500-450}}=5$$
1 arriba | urbanas que se pierden
2 abajo | rurales que se ganan
:::

**C no gana con ningún peso.** Si lo rural pesa poco, gana B. Si pesa más, gana D. Aun así, C no está dominado: si alguien exige 300 rurales y quiere el máximo de urbanas, C es el plan.

## Problemas
### Tasa de intercambio
Un plan llega a 500 hogares y 80 son indígenas. Otro llega a 440 y 110 son indígenas. ¿Cuántos hogares del total se dejan por cada hogar indígena que se gana?
:::respuesta 2 0.001 hogares
Correcto.
:::
:::si 0.5
Es al revés: hogares indígenas por cada hogar que se deja.
:::
:::pista
Lo que se pierde entre lo que se gana.
:::
:::solución
$60/30=2$.
:::
### Planes que quedan
Cuatro planes, con su costo en miles y su nota: P (10, 60), Q (12, 58), R (15, 80) y S (20, 80). Se quiere gastar poco y tener buena nota. ¿Cuántos quedan después de descartar los dominados?
:::respuesta 2 0.001 planes
Correcto. Quedan P y R.
:::
:::si 3
Falta uno. S tiene la misma nota que R y cuesta más.
:::
:::si 1
P es más barato y R tiene mejor nota. Ninguno domina al otro.
:::
:::pista
Compara Q con P y S con R.
:::
:::solución
P cuesta menos que Q y tiene mejor nota. R cuesta menos que S con la misma nota.
:::
### Papel del analista
En la frontera quedan cuatro planes. ¿Qué le toca a quien hace el análisis?
:::opciones
- Mostrar qué se cede al pasar de uno a otro :: Correcto. Cuánto vale cada meta lo decide quien tiene el mandato.
- Elegir el que suma más :: Sumar supone que las dos metas valen lo mismo. Eso ya es una decisión.
- Elegir el del medio :: Estar en medio no lo hace mejor en nada.
:::
:::pista
¿Quién responde por esa decisión?
:::
:::solución
Un gráfico con los cuatro planes y sus intercambios suele bastar para la reunión.
:::

## Cuándo no vale
- **Las diferencias caben en el error de la estimación.** Un plan con 2 personas menos no está dominado de verdad.
- **Hay cinco o más metas.** Casi ningún plan queda dominado y la frontera no ayuda. Primero se juntan o se quitan metas.
- **Falta una meta que nadie dijo.** Un plan descartado puede ser el único que la gente acepta.

## En R
```r
urb <- c(A = 900, B = 850, C = 700, D = 650, E = 400, F = 380)
rur <- c(100, 250, 300, 450, 500, 420)
dominado <- sapply(1:6, function(i) any(urb >= urb[i] & rur >= rur[i] & (urb > urb[i] | rur > rur[i])))
names(urb)[!dominado]                          # A, B, C, D y E
pesos <- seq(0, 1, 0.01)
unique(names(urb)[sapply(pesos, function(w) which.max((1 - w) * urb + w * rur))])   # A, B, D y E: falta C
```

## Para el informe
"Cinco de los seis planes evaluados son defendibles. Pasar de B a D deja de atender a 200 personas urbanas y atiende a 200 rurales más. Pasar de D a E cuesta cinco personas urbanas por cada rural."

## Dónde leerlo
Una <a href="https://www.lancaster.ac.uk/stor-i-student-sites/peter-greenstreet/?p=607" target="_blank" rel="noreferrer">nota de la Universidad de Lancaster</a> muestra con un dibujo por qué los pesos pueden saltarse opciones buenas. En inglés.
