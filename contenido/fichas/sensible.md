---
en: sensitive questions, randomized response, list experiment
simbolos: ["π"]
alias: [pregunta sensible, respuesta aleatorizada, randomized response, warner, experimento de lista, list experiment, conteo de ítems, item count technique, deseabilidad social, compra de votos, preguntas incómodas]
preguntas: ["¿Cómo pregunto algo que la gente no quiere admitir?", "¿Qué es un experimento de lista?"]
respuesta: "Haz que nadie, ni tú, pueda saber qué contestó cada persona. Como el azar que agregas es conocido, igual puedes calcular el porcentaje del grupo."
formula: |
  $$\n{1}{\hat\pi}=\n{2}{2}\Bigl(\n{3}{\hat p}-\n{4}{\frac14}\Bigr)$$
  1 arriba | a qué parte le pasó, estimada
  2 abajo | solo la mitad contestó la verdad
  3 arriba | los síes que oyes
  4 abajo | los síes que puso la moneda
  lee | a los síes que oíste, quítales los de la moneda y duplica lo que queda.
figura: sensible
confunde:
  - [sorteo, "**\"Si la respuesta lleva azar, el resultado no sirve.\"** Es falso. No sirve para saber de una persona, pero las probabilidades de la moneda se conocen y se descuentan en el grupo. Aquí se sortea la pregunta, y en un experimento, el programa."]
---
## La idea
**La moneda.** Pides a la persona que lance una moneda sin mostrarte. Si sale cara, contesta la verdad. Si sale sello, la lanza otra vez y dice que sí con cara y que no con sello.

Un "sí" ya no revela el secreto de nadie. Y como conoces las probabilidades de la moneda, puedes descontarlas. Si $\pi$ es el porcentaje verdadero, la probabilidad de oír "sí" es

:::anota
$$p=\n{1}{\frac12\pi}+\n{2}{\frac12\cdot\frac12}$$
1 arriba | salió cara y a la persona sí le pasó
2 abajo | salió sello, y la segunda moneda dijo que sí
:::

Despeja: $\pi=2(p-\tfrac14)$. Al usar el porcentaje que viste, $\hat p$, el resultado es insesgado, porque es una suma de constantes por $\hat p$. Su varianza es
:::anota
$$V(\hat\pi)=\n{1}{4}\cdot\n{2}{\frac{p(1-p)}n}$$
1 arriba | el 2 de antes, al cuadrado
2 abajo | la varianza de cualquier porcentaje
:::

**Proteger la respuesta exige más entrevistas.**

**La lista.** A la mitad de la gente, elegida por sorteo, le muestras cuatro frases inofensivas. A la otra mitad, las mismas cuatro y la delicada. Cada quien dice **cuántas** se aplican a su caso, y no cuáles. La diferencia entre los dos promedios estima la parte a la que se aplica la delicada. Es una [[sorteo|diferencia de promedios]] de un experimento, con su mismo error estándar.

Después de las elecciones municipales de 2008 en Nicaragua, el 2 % admitió que le ofrecieron algo a cambio de su voto. Con una lista, la estimación fue de 24 %.

## Un ejemplo resuelto
Con la moneda, 340 de 1000 personas dicen que sí.

:::anota
$$\hat\pi=2(\n{1}{0.34}-\n{2}{0.25})=\n{3}{0.18}$$
1 arriba | los que dijeron que sí
2 abajo | los que puso la moneda
3 arriba | 18 de cada 100, sin saber quiénes
:::

El error estándar es $2\sqrt{0.34\cdot0.66/1000}=0.030$. Si hubieran contestado la verdad a una pregunta directa, sería 0.012. Para igualarlo harían falta unas seis veces más entrevistas.

## Problemas
### Respuesta con un dado
Si sale 1, la persona dice que sí. Si sale 2, dice que no. Con cualquier otro, contesta la verdad. El 30 % dijo que sí. ¿Cuál es el porcentaje verdadero estimado?
:::respuesta 20 %
Correcto.
:::
:::si 45
Falta restar primero los que dijeron que sí por el dado.
:::
:::si 13.3
Restaste el sexto y olvidaste dividir entre 4/6.
:::
:::pista
$0.30=\tfrac16+\tfrac46\pi$.
:::
:::solución
:::anota
$$0.30=\n{1}{\tfrac16}+\n{2}{\tfrac46}\pi\quad\Longrightarrow\quad\pi=\bigl(0.30-\tfrac16\bigr)\cdot\n{3}{\tfrac64}=0.20$$
1 arriba | salió 1: dice que sí
2 abajo | del 3 al 6: la verdad
3 arriba | deshace los cuatro sextos
:::
:::
### Experimento de lista
Con cuatro frases, el promedio es 1.92. Con cinco, 2.11. En cada grupo hay 500 personas y la desviación es 1.0. ¿Cuál es el error estándar de la estimación, en puntos?
:::respuesta 6.32 0.05 puntos
Correcto. La estimación es 19 %, y va de 7 a 31.
:::
:::si 4.47 resta
Ese es el error de un solo grupo. Son dos.
:::
:::pista
La estimación es una resta de dos promedios independientes. ¿Qué pasa con las varianzas al restar?
:::
:::pista
$\sqrt{\tfrac1{500}+\tfrac1{500}}$.
:::
:::solución
:::anota
$$\sqrt{\n{1}{\tfrac1{500}}+\n{2}{\tfrac1{500}}}=0.0632$$
1 arriba | el grupo de cuatro frases
2 abajo | el grupo de cinco
:::

Son 6.3 puntos. Las listas necesitan muestras grandes.
:::
### Lectura de un sí
Cada persona lanza un dado en secreto. Si sale 1, dice que sí. Si sale 2, dice que no. Con otro número, contesta la verdad. Una persona dijo que sí. ¿Qué se sabe de ella?
:::opciones
- Que pudo decirlo por el dado o porque es verdad :: Correcto. Esa duda protege a la persona. El porcentaje del grupo sí se puede estimar.
- Que tiene la conducta por la que se pregunta :: Pudo salirle 1. En ese caso dice que sí aunque no sea verdad.
- Que tiene la conducta con probabilidad de 1/6 :: La probabilidad de 1/6 corresponde al dado. La de la persona depende además de lo frecuente que sea la conducta.
:::
:::pista
¿De cuántas maneras se puede llegar a un sí?
:::
:::solución
Si la conducta la tiene el 20 %, los que dicen que sí son $\tfrac16+\tfrac46\cdot0.20=0.30$. De ellos, la tienen $\tfrac56\cdot0.20/0.30=56$ %.
:::

## Cuándo no vale
- **Si la gente no entiende o no confía en la moneda,** muchos dirán que no igual, y el resultado sale bajo o hasta negativo.
- **En la lista, si alguien marca todas las frases,** su secreto se descubre. Elige frases que casi nadie tenga todas a la vez.
- **Casi no sirve para saber quiénes son.** Se puede comparar grupos, con mucho error.
- **Si interesa entender el tema y no contar cuántos,** conviene una [[entrevista-profunda|entrevista en profundidad]].
- **La gente ya respondió la verdad** y lo que falta es publicar sin exponerla. Ahí el azar se agrega al resultado: [[privacidad-diferencial]].

## En R
```r
p <- 340 / 1000
c(pi = 2 * (p - 1/4), se = 2 * sqrt(p * (1 - p) / 1000))   # 0.18 0.03

# experimento de lista
t.test(cuantas ~ lista_larga, data = base)
```

## Para el informe
:::anota
"La pregunta se hizo con un experimento de lista. La proporción estimada es {1:19 % (IC 95 %: 7 a 31)}, frente a {2:6 %} en la pregunta directa."
1 abajo | un intervalo ancho, propio de este método
2 abajo | lo que se admite en voz alta
:::

## Dónde leerlo
- @lohr(16.3) incluye las técnicas para preguntas delicadas.
- El estudio de Nicaragua es de González-Ocantos y otros (2012), <a href="https://ideas.repec.org/a/wly/amposc/v56y2012i1p202-217.html" target="_blank" rel="noreferrer">con su resumen aquí</a>.
