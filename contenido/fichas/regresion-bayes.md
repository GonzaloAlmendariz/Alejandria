---
en: Bayesian regression, regularizing prior
simbolos: ["τ"]
alias: [regresión bayesiana, previa sobre un coeficiente, brms, rstanarm, regularización bayesiana, bayesian regression]
preguntas: ["¿Qué gano con una regresión bayesiana?", "¿Qué previa le pongo a un coeficiente?"]
respuesta: "Cada coeficiente parte de una idea de qué tamaños son creíbles. Los imprecisos se acercan a cero y los que tienen buenos datos casi no cambian."
formula: |
  $$b^*=\n{1}{b}\cdot\frac{\n{2}{\tau^2}}{\tau^2+\n{3}{\text{EE}^2}}$$
  1 arriba | el coeficiente de siempre
  2 arriba | qué tamaños eran creíbles, al cuadrado
  3 abajo | su error, al cuadrado
  lee | el coeficiente final es el estimado por tau dos entre tau dos más el error al cuadrado.
figura: regresion-bayes
confunde:
  - [contraccion, "Ridge hace lo mismo con otro nombre: su penalización equivale a una previa normal centrada en cero. Aquí queda además una distribución para cada coeficiente."]
  - [multinivel, "Ahí $\\tau$ se estima con los grupos. Aquí la pone el analista."]
---
## La idea
Una regresión común acepta cualquier coeficiente. Con pocos casos puede decir que un año más de estudio sube el ingreso 900 soles, con un error de 700.

Antes de ver los datos ya sabías algo: un efecto de 900 no es creíble, y uno de 100 sí. Eso se escribe como una previa normal centrada en cero, con desviación $\tau$. Quiere decir: "el 95 % de los efectos razonables está entre $-2\tau$ y $2\tau$".

El resultado es la misma mezcla de [[media-bayes|la estimación bayesiana de un promedio]], con cero como punto de partida:
- **Mucho error:** el coeficiente se acerca a cero.
- **Poco error:** queda casi igual.

**Dónde se nota más:**
- Con pocos casos o muchas variables.
- En una [[si-no|logística]] en la que un grupo no tuvo ningún sí. La común da un coeficiente infinito. Con previa sale uno grande y razonable.
- Al comparar muchos subgrupos: los que salieron extremos por azar bajan.

## Un ejemplo resuelto
El efecto de una beca en las notas, por región, en puntos. Los efectos de programas parecidos rara vez pasan de 6, así que $\tau=3$.

| Región | Estimado | Error | Peso de los datos | Con previa |
|:--|--:|--:|--:|--:|
| Costa | 4 | 1 | 0.90 | 3.6 |
| Sierra | 5 | 3 | 0.50 | 2.5 |
| Selva | 12 | 6 | 0.20 | 2.4 |

:::anota
$$\text{Selva: }12\cdot\frac{\n{1}{9}}{9+\n{2}{36}}=\n{3}{2.4}$$
1 arriba | $3^2$
2 abajo | $6^2$: muy pocos casos
3 arriba | puntos
:::

En la tabla común, la selva era el gran éxito. Sus 12 puntos salen de pocos alumnos. Con la previa, la región con el efecto mejor documentado es la costa.

## Problemas
### Coeficiente con previa
Un coeficiente es 8, con error 4. La previa está centrada en cero con $\tau=4$. ¿Cuánto queda?
:::respuesta 4
Correcto.
:::
:::si 8
Ese es el de la regresión sin previa.
:::
:::pista
$16/(16+16)$.
:::
:::solución
$8\cdot0.5=4$. Cuando el error es igual a $\tau$, se queda a la mitad.
:::
### Desviación de la previa
Una consultora dice que ningún programa de este tipo ha pasado de 10 puntos, y casi todos están entre $-10$ y $10$. Si eso es el 95 %, ¿cuánto vale $\tau$, con la regla de dos desviaciones?
:::respuesta 5
Correcto.
:::
:::si 10
Diez son dos desviaciones, no una.
:::
:::pista
$2\tau=10$.
:::
:::solución
$\tau=5$. Conviene repetir el análisis con 2.5 y con 10, y mostrar si algo cambia.
:::
### Variables en otra escala
Un analista usa $\tau=1$ para todos los coeficientes. El ingreso está en soles y la edad en años. ¿Qué problema hay?
:::opciones
- "Uno" no significa lo mismo en cada variable :: Correcto. Para el ingreso en soles es una previa enorme y para otra variable puede ser muy estrecha. Se estandarizan antes.
- Ninguno, así se tratan todas igual :: Se tratan igual en el número y muy distinto en lo que supone.
- Que debería usar una previa plana :: Eso quita la ayuda justo donde los datos son pocos.
:::
:::pista
¿Qué cambia si el ingreso se mide en miles?
:::
:::solución
Al pasar el ingreso a miles, su coeficiente se multiplica por mil y la misma previa pasa a ser mil veces más fuerte.
:::

## Cuándo no vale
- **Centrar la previa en cero también es una opinión.** Con un estudio previo sólido se centra en su resultado.
- **El coeficiente que interesa** a veces se deja con una previa más ancha que los controles, para no achicar justo lo que se quiere medir.
- **No arregla una variable omitida** ni una muestra mal elegida.
- **La cuenta de la fórmula vale para un coeficiente a la vez.** Con variables parecidas entre sí se mueven juntas, y eso lo resuelve el programa.

## En R
```r
b <- c(costa = 4, sierra = 5, selva = 12); ee <- c(1, 3, 6); tau <- 3
round(b * tau^2 / (tau^2 + ee^2), 1)                       # 3.6 2.5 2.4
round(1 / sqrt(1 / tau^2 + 1 / ee^2), 1)                   # errores: 0.9 2.1 2.7
# con una base: brms::brm(nota ~ beca * region, data = d, prior = prior(normal(0, 3), class = b))
```

## Para el informe
"Los coeficientes se estimaron con una previa normal centrada en cero y desviación de 3 puntos, porque en programas parecidos el efecto rara vez pasa de 6. En la selva, con pocos alumnos, el efecto pasa de 12 a 2.4 puntos. Con una previa el doble de ancha sería de 6."

## Dónde leerlo
<a href="https://www.bayesrulesbook.com/chapter-9.html" target="_blank" rel="noreferrer">Bayes Rules!, capítulo 9</a>, de Johnson, Ott y Dogucu, en inglés, para la regresión normal con previas y su código. Sobre por qué una previa depende del modelo y de la escala, <a href="https://arxiv.org/pdf/1708.07487.pdf" target="_blank" rel="noreferrer">el artículo de Gelman, Simpson y Betancourt</a>.
