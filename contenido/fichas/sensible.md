---
en: sensitive questions, randomized response, list experiment
simbolos: ["π"]
alias: [pregunta sensible, respuesta aleatorizada, randomized response, warner, experimento de lista, list experiment, conteo de ítems, item count technique, deseabilidad social, compra de votos, preguntas incómodas]
preguntas: ["¿Cómo pregunto algo que la gente no quiere admitir?", "¿Qué es un experimento de lista?"]
respuesta: "Haz que nadie, ni tú, pueda saber qué contestó cada persona. Con un sorteo adentro, igual recuperas el porcentaje del grupo."
formula: '\hat\pi=2\Bigl(\hat p-\frac14\Bigr)'
figura: sensible
confunde:
  - [sorteo, "Aquí el sorteo no reparte un programa. Reparte la pregunta."]
---
## La idea
**La moneda.** Pides a la persona que lance una moneda sin mostrarte. Si sale cara, contesta la verdad. Si sale sello, la lanza otra vez y dice que sí con cara y que no con sello.

Un "sí" ya no delata a nadie. Y como conoces el sorteo, puedes descontarlo. Si $\pi$ es el porcentaje verdadero, la probabilidad de oír "sí" es
$$p=\frac12\pi+\frac12\cdot\frac12$$
Despeja: $\pi=2(p-\tfrac14)$. Al usar el porcentaje que viste, $\hat p$, el resultado es insesgado, porque es una suma de constantes por $\hat p$. Su varianza se multiplica por $2^2$: $V(\hat\pi)=\dfrac{4\,p(1-p)}n$. **El secreto se paga con encuestas.**

**La lista.** A la mitad de la gente, elegida por sorteo, le muestras cuatro frases inofensivas. A la otra mitad, las mismas cuatro y la delicada. Cada quien dice **cuántas** se aplican a su caso, y no cuáles. La diferencia entre los dos promedios estima la parte a la que se aplica la delicada. Es una [[sorteo|diferencia de promedios]] de un experimento, con su mismo error estándar.

Después de las elecciones municipales de 2008 en Nicaragua, el 2 % admitió que le ofrecieron algo a cambio de su voto. Con una lista, la estimación fue de 24 %.

## Un ejemplo resuelto
Con la moneda, 340 de 1000 personas dicen que sí.
$$\hat\pi=2(0.34-0.25)=0.18$$
El error estándar es $2\sqrt{0.34\cdot0.66/1000}=0.030$. Si hubieran contestado la verdad a una pregunta directa, sería 0.012. Para igualarlo harían falta unas seis veces más encuestas.

## Problemas
### Con un dado
Si sale 1, la persona dice que sí. Si sale 2, dice que no. Con cualquier otro, contesta la verdad. El 30 % dijo que sí. ¿Cuál es el porcentaje verdadero estimado?
:::respuesta 20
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
$(0.30-0.1667)\cdot1.5=0.20$.
:::
### Una lista
Con cuatro frases, el promedio es 1.92. Con cinco, 2.11. En cada grupo hay 500 personas y la desviación es 1.0. ¿Cuál es el error estándar de la estimación, en puntos?
:::respuesta 6.32 0.05
Correcto. La estimación es 19 %, y va de 7 a 31.
:::
:::si 4.47
Ese es el error de un solo grupo. Son dos.
:::
:::pista
$\sqrt{\tfrac1{500}+\tfrac1{500}}$.
:::
:::solución
$0.0632$, o 6.3 puntos. Las listas necesitan muestras grandes.
:::

## Cuándo no vale
- **Si la gente no entiende o no confía en la moneda,** muchos dirán que no igual, y el resultado sale bajo o hasta negativo.
- **En la lista, si alguien marca todas las frases,** su secreto se descubre. Elige frases que casi nadie tenga todas a la vez.
- **Casi no sirve para saber quiénes son.** Se puede comparar grupos, con mucho error.

## En R
```r
p <- 340 / 1000
c(pi = 2 * (p - 1/4), se = 2 * sqrt(p * (1 - p) / 1000))   # 0.18 0.03

# experimento de lista
t.test(cuantas ~ lista_larga, data = base)
```

## Para el informe
"La pregunta se hizo con un experimento de lista. La proporción estimada es 19 % (IC 95 %: 7 a 31), frente a 6 % en la pregunta directa."

## Dónde leerlo
- @lohr(16.3) incluye las técnicas para preguntas delicadas.
- El estudio de Nicaragua es de González-Ocantos y otros (2012), <a href="https://ideas.repec.org/a/wly/amposc/v56y2012i1p202-217.html" target="_blank" rel="noreferrer">con su resumen aquí</a>.
