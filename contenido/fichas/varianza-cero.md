---
en: testing a variance component
simbolos: []
alias: [prueba de efectos aleatorios, prueba de varianza cero, likelihood ratio test random effect, valor p en el borde, boundary test]
preguntas: ["¿Cómo pruebo que las escuelas difieren?", "¿Quito el grupo del modelo si no sale significativo?"]
respuesta: "Se compara el modelo con el grupo y sin él. El valor p que da el programa se divide entre dos, porque una varianza no puede ser negativa."
confunde:
  - [tres-pruebas, "La comparación es la misma. Aquí el valor que se prueba está en el borde y la tabla usual falla."]
  - [una-cola, "También se parte el valor p entre dos. Allí es una decisión de quien analiza. Aquí lo obliga la forma del problema."]
---
## La idea
Se ajustan dos modelos, uno con el grupo y otro sin él. El estadístico es el doble de lo que sube el logaritmo de la verosimilitud:
:::anota
$$G=2\,(\n{1}{\ell_{\text{con}}}-\n{2}{\ell_{\text{sin}}})$$
1 abajo | con el grupo
2 abajo | sin el grupo
:::

**El problema está en el borde.** Si no hay diferencias, la varianza verdadera es cero. La mitad de las veces los datos sugieren un número positivo. La otra mitad sugieren uno negativo, que no se admite: queda en cero y $G=0$.

La tabla usual de ji-cuadrado con un grado de libertad no espera tantos ceros. Por eso:
:::anota
$$p=\n{1}{\tfrac12}\,P(\chi^2_1>\n{2}{G})$$
1 arriba | la mitad de las veces da cero
2 abajo | lo que se observó
:::

**No se quita el grupo por un valor p alto.** Si los datos vienen por escuelas, el modelo lleva la escuela. No hallar diferencias con 12 escuelas no prueba que no existan.

## Un ejemplo resuelto
Con 18 oficinas inventadas, el logaritmo de la verosimilitud es $-1204.30$ sin la oficina y $-1202.85$ con ella.
:::anota
$$G=2\cdot(\n{1}{-1202.85}+1204.30)=2.90$$
1 abajo | es mayor: ajusta mejor
:::

| Lectura | Valor p |
|:--|--:|
| Ji-cuadrado con 1 grado | 0.089 |
| La mitad, por el borde | 0.044 |

El primero diría que no hay evidencia al 5 %. El segundo, que sí. El correcto es el segundo.

## Problemas
### Valor p corregido
Un programa compara los modelos y da $G=3.2$, con valor p de 0.074. ¿Cuánto es el valor p para una varianza?
:::respuesta 0.037 0.0005
Correcto.
:::
:::si 0.148
Va dividido, no multiplicado.
:::
:::pista
La mitad.
:::
:::solución
$0.074/2=0.037$.
:::
### Valor crítico
Para rechazar al 5 % con la corrección, hay que buscar el valor que deja 10 % en la ji-cuadrado con un grado. Es el cuadrado de 1.645. ¿Cuánto vale?
:::respuesta 2.71 0.01
Correcto.
:::
:::si 3.84
Es el que deja 5 %. Se usa cuando no hay un borde.
:::
:::pista
$1.645^2$.
:::
:::solución
$1.645^2=2.706$.
:::
### Grupo no significativo
En una encuesta por manzanas, la varianza entre manzanas tiene un valor p de 0.30. ¿Se analiza como si fuera una muestra simple?
:::opciones
- No, el diseño fue por manzanas y el modelo lo respeta :: Correcto. Con pocas manzanas, la prueba detecta poco.
- Sí, la prueba dice que no hay diferencias :: Dice que no se detectaron.
- Sí, si el margen sale más chico :: Elegir por el margen es buscar el resultado que conviene.
:::
:::pista
¿Quién decide la estructura: los datos o cómo se recogieron?
:::
:::solución
Un parecido chico entre vecinos, multiplicado por muchas entrevistas por manzana, puede cambiar bastante el margen.
:::

## Cuándo no vale
- **Se prueban varias varianzas a la vez,** como la de una pendiente y su covarianza. La mitad ya no es la corrección exacta. Se simula.
- **Pocos grupos.** La mitad es una aproximación de muestras grandes. Con pocos se usa una prueba por simulación.
- **La pregunta es cuánto varían.** Un valor p no lo dice. Se informa la varianza con un intervalo.

## En R
```r
G <- 2 * (-1202.85 + 1204.30); G                       # 2.9
round(pchisq(G, 1, lower.tail = FALSE) * c(1, 0.5), 3) # 0.089 y 0.044
round(qchisq(0.90, 1), 2)                              # 2.71
# RLRsim::exactRLRT(m) hace la prueba por simulación
```

## Para el informe
"Las oficinas difieren en su tiempo de atención (prueba de razón de verosimilitud, G = 2.90, p = 0.044 con la corrección por varianza en el borde)."

## Dónde leerlo
La <a href="https://www.github.com/bbolker/mixedmodels-misc/blob/master/glmmFAQ.rmd" target="_blank" rel="noreferrer">lista de preguntas de Ben Bolker sobre modelos mixtos</a> explica por qué el valor p usual sale el doble y qué usar en su lugar. En inglés.
