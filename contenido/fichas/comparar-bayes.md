---
en: Bayesian A/B comparison, probability of being better
simbolos: ["P(p₂ > p₁)"]
alias: [probabilidad de ser mejor, prueba A/B bayesiana, comparación bayesiana de dos proporciones, pérdida esperada, probability of superiority, expected loss, a/b testing]
preguntas: ["¿Qué probabilidad hay de que el mensaje B sea mejor?", "¿Cuánto pierdo si elijo mal?"]
respuesta: "Con la distribución de cada opción se calcula en qué parte de los casos una supera a la otra, y cuánto se perdería al equivocarse."
formula: |
  $$P(\n{1}{p_2}>\n{2}{p_1}\mid\text{datos})$$
  1 arriba | lo que se cree de la opción nueva
  2 abajo | y de la actual
  lee | la probabilidad de que p dos sea mayor que p uno, dados los datos.
figura: comparar-bayes
calculadora: comparar-bayes
confunde:
  - [valor-p, "**\"El valor p es 0.03, así que B es mejor con probabilidad de 97 %.\"** Es falso como lectura del valor p, que supone que no hay diferencia. Esa frase es de este método. Con previas planas y muestras medianas los números se parecen, y aun así cada uno responde otra cosa."]
---
## La idea
Dos mensajes invitan a un taller. ¿Cuál se envía a los demás?

Se saca la distribución de cada tasa, como en [[conjugados|distribuciones conjugadas]]. Después se sortea un valor de cada una, muchas veces, y se cuenta en qué parte gana B. No hace falta ninguna fórmula nueva.

Con esos mismos sorteos se responden tres preguntas más útiles que un sí o no:
- **¿Cuál es la probabilidad de que B sea mejor?**
- **¿Y de que sea mejor por lo menos en 5 puntos?** A veces ganar por medio punto no paga el cambio.
- **¿Cuánto se pierde si se elige B y era A?** Es la **pérdida esperada**: el promedio de lo que se deja de ganar, con cero cuando se acertó.

## Un ejemplo resuelto
De 200 personas con el mensaje A se inscribieron 40, y de 200 con el B, 56. Con previas planas:
:::anota
$$p_1\sim\text{Beta}(\n{1}{41},161),\qquad p_2\sim\text{Beta}(\n{2}{57},145)$$
1 arriba | $40+1$
2 abajo | $56+1$
:::

| Pregunta | Respuesta |
|:--|--:|
| B es mejor | 0.97 |
| B es mejor por más de 5 puntos | 0.76 |
| Diferencia, intervalo de 95 % | −0.4 a 16.2 puntos |
| Pérdida esperada al elegir B | 0.05 puntos |

Si enviar uno u otro cuesta lo mismo, se elige B: en el peor caso se pierde muy poco. Si B exige contratar a alguien, el 0.76 importa más que el 0.97.

## Problemas
### Lectura de una probabilidad
La probabilidad de que B sea mejor es 0.80. ¿Cuál es la de que sea mejor A?
:::respuesta 0.20
Correcto.
:::
:::pista
Una de las dos es mejor, y un empate exacto tiene probabilidad cero.
:::
:::solución
$1-0.80=0.20$. Una de cada cinco veces se elegiría la peor opción. Que eso sea mucho o poco depende de cuánto cueste equivocarse.
:::
### Cálculo con curva normal
La diferencia tiene promedio 3 puntos y error 2. ¿Qué probabilidad hay de que sea positiva?
:::respuesta 0.933 0.003
Correcto.
:::
:::si 0.067
Esa es la de que sea negativa.
:::
:::pista
El cero está a 1.5 errores del centro.
:::
:::solución
$\Phi(1.5)=0.933$. Con una previa plana, el valor p de un lado sería 0.067: lo que falta.
:::
### Revisión diaria
Un equipo mira el resultado todos los días y se detiene la primera vez que la probabilidad pasa de 95 %. "Con Bayes se puede mirar cuando uno quiera". ¿Tiene razón?
:::opciones
- En parte: la probabilidad se sigue leyendo igual, pero se equivocará más veces cuando no haya diferencia :: Correcto. Si importa ese error, hay que simular la regla antes de usarla.
- Sí, el método no tiene ese problema :: Al mirar muchas veces se le da al azar más oportunidades de pasar el límite.
- No, los resultados quedan inservibles :: La distribución después de los datos no cambia por haber mirado. Cambia cada cuánto se decide mal.
:::
:::pista
Imagina dos mensajes idénticos. ¿Qué pasa si miras diez veces?
:::
:::solución
Con dos opciones iguales al 20 % y mil personas en cada una, mirar una sola vez al final cruza el 95 % el 5 % de las veces. Mirando cada cien personas, cerca del 17 %.
:::

## Cuándo no vale
- **Si las personas no se asignaron al azar.** Dice cuál grupo tuvo más, no cuál mensaje causó más.
- **Con conglomerados,** los conteos exageran la información. Un aula entera recibe el mismo mensaje.
- **Con previas planas y pocos datos,** diferencias absurdas quedan como posibles. Una previa débil las frena.
- **Con diez opciones,** la que gana suele estar sobreestimada: [[regresion-media|regresión a la media]].

## En R
```r
set.seed(1); s <- 1e6
a <- rbeta(s, 41, 161); b <- rbeta(s, 57, 145); d <- b - a
c(mejor = mean(d > 0), cinco = mean(d > .05), pierde = 100 * mean(pmax(-d, 0)))   # 0.97 0.76 0.05
round(100 * quantile(d, c(.025, .975)), 1)                                        # -0.4 16.2
```

## Para el informe
"Con el mensaje B se inscribió el 28 % (56 de 200) y con el A, el 20 % (40 de 200). La probabilidad de que B sea mejor es 0.97, y de que lo sea por más de 5 puntos, 0.76. Se usaron previas planas."

## Dónde leerlo
<a href="https://www.r-bloggers.com/2015/08/is-bayesian-ab-testing-immune-to-peeking-not-exactly/" target="_blank" rel="noreferrer">Is Bayesian A/B Testing Immune to Peeking? Not Exactly</a>, de David Robinson, en inglés: una simulación con pérdida esperada, revisando cada día y sin revisar.
