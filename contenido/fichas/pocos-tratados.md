---
en: inference with few treated units, placebo test
simbolos: ["Δ", "N₀", "p"]
alias: [pocos tratados, un solo distrito con programa, un solo colegio tratado, conley taber, prueba de placebo, few treated clusters, few treated units, placebo test, randomization inference]
preguntas: ["El programa está en un solo distrito, ¿puedo evaluarlo?", "¿Por qué mi resultado sale tan significativo con tan pocos lugares?"]
respuesta: "Con uno o dos lugares con programa, el error estándar usual sale demasiado chico. Se compara su cambio con el de los lugares donde no pasó nada."
formula: |
  $$p=\frac{1+\n{1}{\#\{\Delta_j\ge\Delta_1\}}}{\n{2}{N_0+1}}$$
  1 arriba | lugares sin programa que cambiaron tanto o más
  2 abajo | todos los lugares, con el del programa
  lee | uno más los lugares sin programa que cambiaron tanto o más que el tratado, entre todos los lugares.
figura: pocos-tratados
apuesta:
  p: "Un programa funciona en un solo distrito. Se compara con otros 100, que son muy parecidos, y el programa no hace nada. Con el error estándar usual, ¿cada cuánto saldrá significativo?"
  o: ["Más de 80 de cada 100 veces", "5 de cada 100 veces", "Cerca de 20 de cada 100 veces"]
  x: "Un distrito solo no muestra cuánto varían los distritos como él. El programa de estadística toma ese silencio como si no variara nada."
confunde:
  - [permutacion, "**\"Tengo 5000 encuestas, así que la muestra es grande.\"** Es falso si todas vienen de un solo distrito con programa. Lo que cuenta es cuántos distritos lo recibieron. En la otra ficha se barajan personas. Aquí, lugares."]
  - [agrupados, "Esa corrige el error cuando las personas vienen en grupos. Necesita muchos grupos de los dos lados."]
---
## Notación
Una municipalidad prueba un programa en un distrito y te pide evaluarlo. Hay datos de ese distrito y de otros que no lo tuvieron, antes y después. De cada uno se calcula cuánto cambió:
:::anota
$$\n{1}{\Delta_j}=\n{2}{\bar y_{j,\text{después}}}-\n{3}{\bar y_{j,\text{antes}}}$$
1 arriba | el cambio de un lugar
2 abajo | su promedio al final
3 abajo | su promedio al inicio
:::

- $\Delta_1$ | **El cambio del lugar con programa.** |
- $\Delta_j$ | **El cambio de cada lugar sin programa,** con $j=2,3,\dots$ |
- $N_0$ | **Cuántos lugares no tuvieron programa.** |
- $\hat\tau$ | **El efecto estimado:** el cambio del tratado menos el promedio de los demás. |
- $\sigma$ | **La desviación estándar de los cambios** cuando no hay programa. |
- $p$ | **El valor p.** |

## Definición y supuestos
La **prueba de placebo** pregunta en qué puesto queda el lugar tratado si se ordenan todos por su cambio. Se supone que:

1. Sin programa, cualquier lugar pudo tener cualquiera de los cambios. Ninguno es especial.
1. Los cambios de un lugar no dependen de los de otro.
1. No hubo otro hecho importante solo en el lugar tratado.

El primero falla si el tratado es mucho más chico que los demás, porque los lugares chicos cambian más por azar.

## Teorema
Si el programa no hace nada y valen los supuestos:
### a. La prueba no se equivoca de más
:::anota
$$P(\n{1}{p\le\alpha})\le\n{2}{\alpha}$$
1 arriba | dar por real un efecto que no existe
2 abajo | lo que se aceptó, por ejemplo 0.05
:::
### b. El valor p tiene un piso
$$p\ge\frac1{N_0+1}$$
### c. El error estándar usual sale chico
Con un solo lugar tratado, el error estándar verdadero es
:::anota
$$\sqrt{\n{1}{N_0+1}}$$
1 arriba | con 100 lugares, unas diez veces
:::
veces el que calcula la fórmula robusta usual.

## Demostración
**El plan.** Para (a) y (b) se cuenta en qué puesto puede quedar el tratado. Para (c) se compara la varianza verdadera con la que ve la fórmula.

### 1. Todos los puestos son igual de probables
Hay $N_0+1$ lugares. Si ninguno es especial, el tratado puede quedar primero, segundo o último con la misma probabilidad: $1/(N_0+1)$ cada puesto. Si hay empates, el valor p solo sube.

El valor p es su puesto entre $N_0+1$. Que sea menor o igual que $\alpha$ quiere decir que quedó en uno de los primeros $\alpha(N_0+1)$ puestos. **Queda probado (a).**
:::cuenta Con 20 lugares
Quedar primero tiene probabilidad $1/20=0.05$. Quedar entre los dos primeros, $2/20=0.10$.
:::
### 2. El piso
El mejor puesto es el primero. Ahí ningún otro cambió tanto y el valor p es $1/(N_0+1)$. **Queda probado (b).**
:::cuenta Con 9 lugares de comparación
$1/(9+1)=0.10$. Por más enorme que sea el efecto, nunca bajará de 0.05.
:::
### 3. La varianza verdadera
El efecto es una resta de dos cosas independientes, y [[var-combinacion|sus varianzas se suman]]:
:::anota
$$V(\hat\tau)=\n{1}{\sigma^2}+\n{2}{\frac{\sigma^2}{N_0}}$$
1 arriba | el tratado, que es uno solo
2 abajo | el promedio de los demás
:::
### 4. La que ve la fórmula
La fórmula robusta mide la variación de cada grupo con lo que se aparta cada lugar de su propio promedio. El tratado **es** su promedio, así que se aparta cero. Queda solo la segunda parte, $\sigma^2/N_0$. La razón es
$$\frac{\sigma^2(1+1/N_0)}{\sigma^2/N_0}=N_0+1$$
y la de los errores estándar, su raíz. **Queda probado (c).**
:::cuenta Con 19 lugares de comparación
$\sqrt{19+1}=4.47$. Un efecto que parece de 11 errores estándar es de 2.5.
:::

## Un ejemplo resuelto
Un distrito puso alumbrado nuevo. La percepción de seguridad subió 9 puntos. En 19 distritos parecidos los cambios fueron estos, con cifras inventadas:

−4, −3, −2, −2, −1, −1, 0, 0, 1, 1, 1, 1, 2, 2, 3, 3, 4, 4, 10

El promedio es 1 y la desviación, 3.14. El efecto estimado es $9-1=8$.

| Manera de calcular | Error estándar | Efecto entre error |
|:--|--:|--:|
| La fórmula usual | $3.14/\sqrt{19}=0.72$ | 11.1 |
| Contando que el tratado es uno | $3.14\sqrt{1+1/19}=3.23$ | 2.5 |

**El puesto.** Un distrito sin alumbrado subió 10, más que el tratado:
:::anota
$$p=\frac{1+\n{1}{1}}{\n{2}{20}}=0.10$$
1 arriba | el distrito que subió 10
2 abajo | los 20 distritos
:::
El informe con la fórmula usual diría que el efecto es seguro. La comparación honesta dice que uno de cada diez distritos sube así sin que nadie haga nada.

**Con dos a cinco tratados** el problema sigue. En una simulación con 100 lugares de comparación y sin ningún efecto, la fórmula usual lo dio por significativo así:

| Lugares tratados | Falsas alarmas |
|--:|--:|
| 1 | 84 % |
| 2 | 35 % |
| 3 | 22 % |
| 5 | 15 % |

Debían ser 5 %. Las cifras son de una revisión de 2026 que está al final.

## Problemas
### Valor p de un colegio
Un colegio prueba un método. Hay 24 colegios sin él, y 2 mejoraron tanto o más. ¿Cuánto vale p?
:::respuesta 0.12
Correcto: $3/25$.
:::
:::si 0.0833
Dividiste 2 entre 24. Falta contar al colegio tratado arriba y abajo.
:::
:::si 0.08
Lo sumaste abajo, pero no arriba.
:::
:::pista
El tratado cuenta como uno más de los que cambiaron tanto.
:::
:::solución
$(1+2)/(24+1)=0.12$.
:::
### Lugares que hacen falta
El programa estará en un solo distrito. ¿Cuántos distritos sin programa necesitas, como mínimo, para que el valor p pueda llegar a 0.05?
:::respuesta 19
Correcto. Con 19 y el tratado son 20.
:::
:::si 20
Son 20 en total, contando el tratado.
:::
:::pista
El valor más bajo es uno entre todos los lugares.
:::
:::solución
$1/(N_0+1)=0.05$ da $N_0+1=20$.
:::
### El error que falta
Un estudio tiene un hospital tratado y 15 de comparación. Usa la fórmula robusta usual. ¿Cuántas veces mayor es el error estándar verdadero?
:::respuesta 4
Correcto.
:::
:::si 16
Esa es la razón de las varianzas. Falta la raíz.
:::
:::si 3.873
Es la raíz de 15. Falta sumar el tratado.
:::
:::pista
$\sqrt{N_0+1}$.
:::
:::solución
$\sqrt{15+1}=4$.
:::
### Miles de encuestas
Un informe compara un distrito con programa y otro sin él. Encuestó a 3000 personas en cada uno. Dice que el efecto es significativo, con p menor que 0.001. ¿Qué responde un buen revisor?
:::opciones
- Que con un distrito por lado no se puede separar el programa de cualquier otra cosa del distrito :: Correcto. Las 6000 encuestas dicen con precisión que los distritos difieren. No dicen por qué.
- Que falta muestra en cada distrito :: Con más encuestas el problema es el mismo.
- Que el resultado es sólido, por el tamaño de la muestra :: La muestra mide bien la diferencia entre dos distritos, y dos distritos siempre difieren en algo.
:::
:::pista
¿Cuántos distritos recibieron el programa?
:::
:::solución
La primera. Hacen falta más distritos sin programa, y datos de antes.
:::
### Explicarlo a una alcaldesa
Explica en tres frases por qué no basta con ver que su distrito mejoró más que el promedio.
:::pista
¿Qué hacen los distritos por su cuenta?
:::
:::solución
Los distritos suben y bajan cada año sin que nadie haga nada. Para atribuirle la mejora al programa, tiene que ser mayor que casi todas esas subidas. Aquí, uno de cada diez distritos subió igual o más.
:::

## Cuándo no vale
- **El tratado no se parece a los demás.** Si es mucho más chico, su cambio varía más por azar. Hay versiones que lo ajustan según la población.
- **Más de un tratado.** Se comparan todas las maneras de elegir ese número de lugares: ve [[permutacion|prueba de permutación]].
- **El tratado se eligió porque ya mejoraba, o porque iba mal.** Ningún valor p corrige eso: ve [[regresion-media|regresión a la media]].
- **Con diez o menos lugares no se llega a 0.05.** Se informa el puesto y se busca otra evidencia, como más años de datos: ve [[sintetico|control sintético]].

## En R
```r
cambio  <- c(9, -4, -3, -2, -2, -1, -1, 0, 0, 1, 1, 1, 1, 2, 2, 3, 3, 4, 4, 10)
tratado <- c(1, rep(0, 19))
sin <- cambio[tratado == 0]
c(efecto = cambio[1] - mean(sin), p = mean(cambio >= cambio[1]))
round(c(usual = sd(sin) / sqrt(19), verdadero = sd(sin) * sqrt(1 + 1 / 19)), 2)
```

## Para el informe
:::anota
"El programa funcionó en {1:un solo distrito}. Su cambio fue el {2:segundo mayor entre 20 distritos comparables} (p = 0.10). {3:No presentamos el error estándar usual}, porque con un solo lugar tratado aparenta más seguridad de la que hay."
1 arriba | lo que manda, y va primero
2 abajo | un puesto que cualquiera entiende
3 abajo | por qué falta un número que esperan
:::

## Dónde leerlo
- Alvarez, Ferman y Wüthrich, <a href="https://arxiv.org/pdf/2504.19841" target="_blank" rel="noreferrer">Inference with few treated units</a>, en inglés. Compara los métodos y dice cuándo usar cada uno. De ahí salen las falsas alarmas de la tabla.
- MacKinnon, Nielsen y Webb, <a href="https://arxiv.org/pdf/2205.03285" target="_blank" rel="noreferrer">Cluster-robust inference: a guide</a>, en inglés. Qué revisar cuando hay pocos grupos o son muy desiguales.

## Explícalo sin mirar
1. Por qué miles de encuestas no arreglan que haya un solo lugar tratado.
1. Qué significa el valor p cuando se ordenan lugares.
1. Por qué la fórmula usual no ve la variación del tratado.
1. Cuántos lugares hacen falta para poder llegar a 0.05.
