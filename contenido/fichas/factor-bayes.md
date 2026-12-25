---
en: Bayes factor, Lindley paradox
simbolos: ["BF"]
alias: [factor de Bayes, prueba de hipótesis bayesiana, paradoja de Lindley, evidencia a favor de la nula, momios a posteriori, bayes factor, posterior odds]
preguntas: ["¿Puedo tener evidencia a favor de que no hay efecto?", "¿Qué quiere decir un factor de Bayes de 6?"]
respuesta: "Dice cuántas veces mejor predijo los datos una hipótesis que la otra. No dice qué probabilidad tiene cada una: falta lo que se creía antes."
formula: |
  $$\n{1}{\text{momios después}}=\n{2}{\text{BF}}\times\n{3}{\text{momios antes}}$$
  1 abajo | cuánto más creíble es una que la otra
  2 arriba | lo que aportan los datos
  3 abajo | lo que se creía
  lee | los momios de después son el factor de Bayes por los momios de antes.
figura: factor-bayes
calculadora: factor-bayes
confunde:
  - [valor-p, "El valor p mira una sola hipótesis y qué tan raros son los datos con ella. El factor compara dos, y por eso puede favorecer a la de \"no hay efecto\"."]
  - [condicional, "**\"BF de 6: el efecto existe con probabilidad de 6 a 1.\"** Es falso si no se creía 1 a 1 antes. Para una idea poco creíble, un 6 no alcanza. Es la misma trampa que olvidar la prevalencia en una prueba médica."]
---
## La idea
Dos hipótesis hacen cada una su predicción antes de ver los datos. El **factor de Bayes** divide las probabilidades que le dieron a lo que ocurrió:
:::anota
$$\text{BF}_{10}=\frac{\n{1}{P(\text{datos}\mid H_1)}}{\n{2}{P(\text{datos}\mid H_0)}}$$
1 arriba | qué tan bien lo predijo "hay efecto"
2 abajo | y "no hay efecto"
:::

- $\text{BF}_{10}=6$: los datos son 6 veces más probables si hay efecto.
- $\text{BF}_{10}=1/6$: son 6 veces más probables si no lo hay.
- Cerca de 1: los datos no distinguen. **No es una prueba de que no haya efecto.**

Como guía, algunos llaman débil a un factor de 1 a 3, moderado de 3 a 10 y fuerte de más de 10. Se informa el número y no solo la palabra.

**$H_1$ tiene que decir qué efectos espera.** "Cualquier valor entre 0 y 100 %, todos iguales" es una predicción muy repartida: apuesta un poco a todo, y le va mal cuando el resultado sale cerca de la nula. El factor depende de esa elección mucho más que un intervalo.

## Un ejemplo resuelto
Se pregunta a 100 personas cuál de dos logotipos prefieren y 60 eligen el nuevo.
- $H_0$: da igual, $p=0.5$.
- $H_1$: $p$ puede ser cualquiera, con previa plana.

Con previa plana, los 101 resultados posibles son igual de probables:
:::anota
$$\frac{P(60\mid H_0)}{P(60\mid H_1)}=\frac{\n{1}{0.0108}}{\n{2}{1/101}}=1.10$$
1 arriba | binomial con $p=0.5$
2 abajo | $0.0099$
:::

El valor p de esa prueba es 0.057, "casi significativo". El factor dice que los datos no favorecen a ninguna.

**Con más gente la distancia crece.** 5100 de 10 000 dan un valor p de 0.047 y un factor de 11 **a favor** de que da igual. Es la paradoja de Lindley. Un 51 % es raro si $p$ es 0.5, y es todavía más raro si $p$ podía ser cualquier cosa.

## Problemas
### Momios después
Antes del estudio, creías que la probabilidad de que un programa sirviera era 0.20. El factor a favor es 8. ¿Qué probabilidad tiene ahora?
:::respuesta 0.667 0.004
Correcto.
:::
:::si 0.89
Partiste de mitad y mitad. Antes era 1 contra 4.
:::
:::pista
Los momios de antes son $0.2/0.8=0.25$.
:::
:::solución
$8\times0.25=2$, y $2/(1+2)=0.667$. Con la mitad de creencia previa habría llegado a 0.89.
:::
### Factor contra una previa plana
En 20 lanzamientos salen 10 caras. $P(10\mid H_0)=0.176$. Con previa plana, ¿cuánto vale el factor a favor de que la moneda es justa?
:::respuesta 3.7 0.05
Correcto.
:::
:::si 3.52
Hay 21 resultados posibles, de 0 a 20.
:::
:::pista
$P(10\mid H_1)=1/21$.
:::
:::solución
$0.176\times21=3.7$. El resultado más favorable posible a la moneda justa da apenas un 3.7. Con 20 lanzamientos es difícil probar que no hay diferencia.
:::
### Resultado no significativo
Un estudio con 30 personas no encuentra diferencia y su factor es 0.8. El informe dice que "el análisis bayesiano confirma que no hay efecto". ¿Es correcto?
:::opciones
- No: 0.8 está cerca de 1, los datos no distinguen :: Correcto. Falta información para decir cualquiera de las dos cosas.
- Sí, porque es menor que 1 :: Es 1.25 a favor de la nula. Casi nada.
- Sí, si el valor p también es alto :: Dos resultados que no alcanzan no hacen uno que alcance.
:::
:::pista
¿Cuántas veces más probables son los datos con una que con la otra?
:::
:::solución
$1/0.8=1.25$. Para apoyar que el efecto es chico conviene una [[equivalencia|prueba de equivalencia]] o mostrar el intervalo.
:::

## Cuándo no vale
- **Si $H_1$ se eligió sin pensar.** Con una previa muy ancha, el factor favorece a la nula casi siempre.
- **Si ninguna de las dos hipótesis es buena.** El factor dice cuál es mejor, no si alguna sirve.
- **Si la pregunta es cuánto.** Un factor de 100 puede venir de un efecto minúsculo con mucha gente. Se informa la estimación con su intervalo.
- **Si nadie cree que el efecto pueda ser exactamente cero.** Entonces no hay nada que probar y se estima.

## En R
```r
bf01 <- function(k, n) dbinom(k, n, 0.5) * (n + 1)
round(c(bf01(60, 100), bf01(5100, 10000)), 1)                 # 1.1 y 10.8
c(binom.test(60, 100)$p.value, binom.test(5100, 10000)$p.value)   # 0.057 y 0.047
```

## Para el informe
"El 60 % prefirió el logotipo nuevo (60 de 100; intervalo creíble al 95 %: de 50 a 69). Los datos son casi igual de probables si no hay preferencia (factor de Bayes de 1.1 a favor de la igualdad, con previa plana para la alternativa), así que no permiten concluir."

## Dónde leerlo
<a href="https://link.springer.com/article/10.3758/s13423-020-01798-5" target="_blank" rel="noreferrer">The JASP guidelines for conducting and reporting a Bayesian analysis</a>, en inglés: cómo planear, leer y escribir. Los errores más comunes, contados en 167 artículos, están en <a href="https://orca.cardiff.ac.uk/163206/4/tendeiro-et-al-2024-diagnosing-the-misuse-of-the-bayes-factor-in-applied-research.pdf" target="_blank" rel="noreferrer">este estudio de Tendeiro y otros</a>.
