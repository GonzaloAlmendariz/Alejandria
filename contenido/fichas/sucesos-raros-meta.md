---
en: meta-analysis of rare events
simbolos: []
alias: [metaanálisis de eventos raros, celdas con cero, ceros en un metaanálisis, zero cells, método de Peto, corrección de 0.5, estudios sin casos]
preguntas: ["En un estudio nadie tuvo el problema. ¿Lo descarto?", "¿Por qué se suma 0.5 a las celdas?"]
respuesta: "Con muy pocos casos, muchos estudios tienen un cero y su razón de momios no existe. Se juntan las tablas antes de dividir, y así no hay que inventar casos."
confunde:
  - [mantel-haenszel, "Es la misma fórmula. Allí los estratos son edades y aquí, estudios."]
  - [ningun-caso, "Allí hay una sola muestra sin casos. Aquí, varias que se quieren juntar."]
---
## La idea
Efectos secundarios graves, accidentes, muertes: pasan poco, y por eso se juntan estudios. El problema es que en muchos hay cero casos en un grupo, y una razón con cero no se puede calcular o no tiene error estándar.

| Salida | Qué hace | Problema |
|:--|:--|:--|
| Sumar 0.5 a cada celda | La razón ya se puede calcular | Inventa casos. Con muchos estudios chicos, manda lo inventado |
| Mantel-Haenszel | Suma las tablas antes de dividir | Ninguno grave si hay casos en total |
| Peto | Compara casos observados y esperados | Falla si los grupos son muy desiguales o el efecto es grande |
| Diferencia de riesgos | Un cero no estorba | Suele cambiar más de un estudio a otro |

**La recomendación del manual Cochrane** es no usar el promedio con pesos de varianza inversa cuando los casos son pocos. Mantel-Haenszel es preferible, y Peto funciona bien si el problema le pasa a menos del 1 %.

**Los estudios sin ningún caso en los dos grupos** no dicen nada sobre la razón, y salen de la cuenta. Sí dicen que el problema es raro. Se mencionan.

## Un ejemplo resuelto
Tres estudios inventados sobre caídas graves con un equipo nuevo.

| Estudio | Con equipo | Sin equipo |
|:--|--:|--:|
| 1 | 0 de 100 | 2 de 100 |
| 2 | 1 de 200 | 3 de 200 |
| 3 | 0 de 50 | 0 de 50 |

:::anota
$$\frac{\n{1}{0\cdot98/200+1\cdot197/400}}{\n{2}{100\cdot2/200+199\cdot3/400}}=\frac{0.49}{2.49}=0.20$$
1 arriba | casos con equipo por sanos sin él
2 abajo | sanos con equipo por casos sin él
:::

El primer estudio aporta un cero arriba y un 1 abajo: cuenta, sin inventar nada. El tercero aporta cero en los dos lados.

**No es un resultado firme.** Son 6 casos en total. El intervalo, calculado en R, va de 0.02 a 1.7.

## Problemas
### Suma de 0.5
En un estudio hubo 0 casos entre 40 personas con el programa y 4 entre 40 sin él. ¿Cuál es la razón de momios si se suma 0.5 a cada celda?
:::respuesta 0.1 0.002
Correcto.
:::
:::si 0
Esa es la que sale sin sumar nada, y no tiene error estándar.
:::
:::pista
Las celdas quedan 0.5, 40.5, 4.5 y 36.5.
:::
:::solución
$0.5\cdot36.5/(40.5\cdot4.5)=0.100$. Si se sumara 0.1 en vez de 0.5, daría 0.02. El resultado depende de lo que se inventa.
:::
### Dos estudios con pocos casos
Con el programa hubo 1 caso de 100 y sin él, 4 de 100. En otro estudio, 0 de 100 y 3 de 100. ¿Cuál es la razón de Mantel-Haenszel?
:::respuesta 0.14 0.003
Correcto.
:::
:::si 0.24
Esa es la del primer estudio sola. El segundo también informa.
:::
:::pista
Arriba, $1\cdot96/200+0$. Abajo, $99\cdot4/200+100\cdot3/200$.
:::
:::solución
$0.48/(1.98+1.5)=0.138$.
:::
### Estudios sin casos
De 20 estudios, 12 no tuvieron ningún caso en ningún grupo. ¿Qué se hace en el informe?
:::opciones
- Decir que hubo 12 sin casos y dar también el riesgo total, contando a sus participantes :: Correcto. No informan sobre la razón y sí sobre qué tan raro es el problema.
- No mencionarlos, porque no entran en el cálculo :: El lector creería que solo hay ocho estudios y que el problema es más común.
- Sumarles 0.5 para que entren :: Empuja el resultado hacia "no hay diferencia" con datos inventados.
:::
:::pista
¿Qué sabe el lector si se omiten?
:::
:::solución
La razón y el riesgo absoluto contestan preguntas distintas. Para decidir, muchas veces importa más el segundo.
:::

## Cuándo no vale
- **Con tan pocos casos, un error de registro cambia todo.** Se revisa caso por caso.
- **Si los estudios buscaron el problema con distinto cuidado,** los que no lo buscaron informan cero.
- **Mantel-Haenszel supone una razón común.** Con pocos casos no se puede comprobar.

## En R
```r
library(metafor)
a <- c(0, 1, 0); n1 <- c(100, 200, 50); c0 <- c(2, 3, 0); n2 <- n1
m <- rma.mh(ai = a, n1i = n1, ci = c0, n2i = n2, measure = "OR", add = 0, drop00 = TRUE)
round(exp(c(m$b, m$ci.lb, m$ci.ub)), 2)      # 0.20, de 0.02 a 1.70
```

## Para el informe
"En tres estudios hubo 6 caídas graves entre 700 personas: 1 con el equipo y 5 sin él (OR 0.20, IC 95 %: 0.02 a 1.70). Son muy pocas para concluir."

## Dónde leerlo
El <a href="https://www.cochrane.org/authors/handbooks-and-manuals/handbook/current/chapter-10" target="_blank" rel="noreferrer">capítulo 10 del manual Cochrane</a> dedica una sección a los eventos raros. En inglés.
