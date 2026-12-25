---
en: Markov chain Monte Carlo, Metropolis algorithm
simbolos: ["π", "α", "R̂"]
alias: [MCMC, cadenas de Markov, algoritmo de Metropolis, Metropolis-Hastings, muestras efectivas, R-hat, diagnóstico de cadenas, Stan, brms, Markov chain Monte Carlo, trace plot]
preguntas: ["¿Qué hacen Stan o brms por dentro?", "¿Cómo sé si las cadenas llegaron al resultado?"]
respuesta: "Un paseo que sube siempre y baja a veces. Bien hecho, pasa por cada valor tantas veces como probabilidad tiene, y basta con contar."
formula: |
  $$\alpha=\min\!\left(1,\ \frac{\n{1}{\pi(j)}}{\n{2}{\pi(i)}}\right)$$
  1 arriba | altura del lugar propuesto
  2 abajo | altura del lugar donde estás
  lee | la probabilidad de aceptar el paso es la razón entre las dos alturas, con tope en uno.
figura: cadenas
apuesta:
  p: "Un paseo entre valores acepta siempre subir y nunca bajar. ¿Dónde termina?"
  o: ["Pegado a la cima más cercana", "Repartido según la altura de cada valor", "En cualquier parte, al azar"]
  x: "Sin bajar no puede recorrer la distribución. Tiene que aceptar bajadas algunas veces, y la regla dice cuántas."
confunde:
  - [remuestreo, "**\"Con más iteraciones tengo más datos.\"** Es falso. Las iteraciones describen mejor la distribución que ya fijaron tus datos y tu previa. No la angostan."]
---
## Notación
Las cuatro casas están en fila y tienen 1, 3, 4 y 8 personas. Se quiere un paseo que visite cada casa en proporción a su gente.
- $i,\;j$ | **Dónde estás** y adónde se propone ir. | casa de 3, casa de 4
- $\pi(i)$ | **La altura:** qué tan probable debe ser cada lugar. Se puede escribir sin dividir entre el total. | $3$ y $4$
- $q(i,j)$ | **La propuesta:** con qué probabilidad se propone $j$ estando en $i$. | $\tfrac12$ a cada lado
- $\alpha(i,j)$ | **La probabilidad de aceptar** ese paso. | subir, $1$; bajar de 4 a 3, $\tfrac34$
- $T(i,j)$ | **La probabilidad de pasar** de $i$ a $j$: proponer y aceptar. | $q\,\alpha$
- $n_{\text{ef}}$ | **Las muestras efectivas:** a cuántos sorteos independientes equivale el paseo. |
- $\hat R$ | **Una comparación entre cadenas** que empezaron en lugares distintos. Vale 1 si coinciden. Se lee "erre sombrero". |
- $\rho$ | **Cuánto se parece un paso al anterior,** entre 0 y 1. |

## Definición y supuestos
**El problema.** Con diez parámetros, multiplicar la previa por la verosimilitud es fácil. Dividir entre el área total para que sume 1 exige una integral en diez dimensiones. No se puede.

**La salida.** No calcular la distribución, sino pasearse por ella:
1. Estás en $i$. Se propone un lugar $j$, cercano, al azar.
1. Si $j$ es más alto, vas. Si es más bajo, vas con probabilidad $\pi(j)/\pi(i)$.
1. Si no vas, **te quedas y cuentas otra vez** el lugar donde estás.
1. Se repite miles de veces. La parte del tiempo que pasas en cada lugar estima su probabilidad.

Se supone que:
1. La propuesta es pareja: ir de $i$ a $j$ se propone tanto como volver, $q(i,j)=q(j,i)$.
1. Se puede llegar de cualquier lugar a cualquier otro.

## Teorema
### a. Flujo igual en los dos sentidos
:::anota
$$\n{1}{\pi(i)\,T(i,j)}=\n{2}{\pi(j)\,T(j,i)}$$
1 abajo | los que pasan de $i$ a $j$
2 abajo | los que vuelven
:::
### b. La distribución no se mueve
Si en un paso la gente está repartida según $\pi$, en el siguiente también:
:::anota
$$\n{1}{\sum_i\pi(i)\,T(i,j)}=\pi(j)$$
1 abajo | todos los que llegan a $j$, y los que se quedan
:::
### c. No hace falta el total
Multiplicar todas las alturas por una misma constante no cambia el paseo.

## Demostración
**El plan.** (a) se revisa para un par de lugares: siempre uno es más alto, y basta escribir las dos probabilidades de aceptar. (b) suma ese equilibrio sobre todos los lugares de partida. (c) se ve en la regla, donde solo aparece una razón.

### 1. Un par de lugares
Sea $\pi(j)\ge\pi(i)$. Subir se acepta siempre; bajar, con probabilidad $\pi(i)/\pi(j)$:
:::anota
$$\pi(i)\,q\cdot\n{1}{1}\qquad\text{y}\qquad\pi(j)\,q\cdot\n{2}{\frac{\pi(i)}{\pi(j)}}=\pi(i)\,q$$
1 arriba | sube siempre
2 abajo | baja a veces
:::

Son iguales, porque $q$ es la misma en los dos sentidos. Si $\pi(j)$ es el menor, se cambian los nombres. **Queda probado (a).**
:::casas
Entre las casas de 1 y 3: $1\cdot\tfrac12\cdot1=\tfrac12$ y $3\cdot\tfrac12\cdot\tfrac13=\tfrac12$.
:::
### 2. Todos los que llegan
Por (a), cada término $\pi(i)T(i,j)$ se cambia por $\pi(j)T(j,i)$:
:::anota
$$\sum_i\pi(i)T(i,j)=\pi(j)\n{1}{\sum_iT(j,i)}=\pi(j)$$
1 abajo | desde $j$ se va a algún lado o se queda: suma 1
:::

**Queda probado (b).** Con el segundo supuesto, además, el paseo llega a ese reparto desde cualquier inicio. Esa parte se usa aquí sin demostrarla.
:::usa condicional
Las probabilidades de todo lo que puede pasar desde un lugar suman 1.
:::
:::casas
A la casa de 3 llegan $\tfrac12$ desde la de 1 y $4\cdot\tfrac12\cdot\tfrac34=1.5$ desde la de 4. Se quedan $3\cdot\tfrac12\cdot\tfrac23=1$. Suman 3.
:::
### 3. Solo razones
Si $\pi$ se cambia por $c\,\pi$, la regla usa $c\,\pi(j)/c\,\pi(i)=\pi(j)/\pi(i)$. Es el mismo paseo. **Queda probado (c).** Por eso basta previa por verosimilitud, sin la integral.
:::casas
Con 1, 3, 4 y 8, o con $\tfrac1{16},\tfrac3{16},\tfrac4{16},\tfrac8{16}$, se acepta igual.
:::

## Un ejemplo resuelto
**Cuánto vale un paseo.** Cada paso se parece al anterior, así que mil pasos no son mil sorteos. Si el parecido baja por igual en cada paso:
:::anota
$$n_{\text{ef}}\approx n\cdot\frac{\n{1}{1-\rho}}{\n{2}{1+\rho}}$$
1 arriba | pasos parecidos: vale poco
2 abajo | con $\rho=0$ se cuentan todos
:::

Con 4000 iteraciones y $\rho=0.9$ quedan $4000\cdot0.1/1.9=211$. El tamaño del paso decide:

| Paso | Acepta | $\rho$ | Efectivas, de 5000 |
|:--|--:|--:|--:|
| Muy corto | 97 % | 0.99 | cerca de 20 |
| Mediano | 58 % | 0.62 | cerca de 1200 |
| Muy largo | 6 % | 0.92 | cerca de 200 |

Corto acepta casi todo y no avanza. Largo propone lugares imposibles y se queda pegado.

**Qué se mira en una salida de Stan o de brms:**
1. **El trazo** de las cadenas: una franja pareja, sin subidas ni tramos planos, y todas mezcladas.
1. **$\hat R$ de 1.01 o menos** en todos los parámetros.
1. **Más de 400 muestras efectivas** en total, también en las colas.
1. **Los avisos.** "Divergent transitions" quiere decir que hay una zona que el paseo no pudo recorrer.

## Problemas
### Probabilidad de aceptar
Estás en un punto de altura 0.8 y te proponen uno de altura 0.2. ¿Con qué probabilidad vas?
:::respuesta 0.25
Correcto.
:::
:::si 0.2
Falta dividir entre la altura donde estás.
:::
:::si 1
Eso vale para subir. Este paso baja.
:::
:::pista
$0.2/0.8$.
:::
:::solución
$0.25$. Las otras tres veces de cada cuatro te quedas, y el lugar actual se cuenta de nuevo.
:::
### Muestras efectivas
Una cadena de 10 000 pasos tiene $\rho=0.6$. ¿A cuántas muestras independientes equivale?
:::respuesta 2500
Correcto.
:::
:::si 4000
Falta dividir entre $1+\rho$.
:::
:::pista
$0.4/1.6$.
:::
:::solución
$10\,000\cdot0.25=2500$.
:::
### Tiempo en cada lugar
Un paseo bien hecho recorre las cuatro casas, de 1, 3, 4 y 8 personas. Después de 8000 pasos, ¿cuántos se esperan en la casa de 3?
:::respuesta 1500
Correcto.
:::
:::si 2000
Eso sería con todas las casas iguales.
:::
:::pista
$3/16$.
:::
:::solución
$8000\cdot3/16=1500$.
:::
### Cadenas que no coinciden
Dos cadenas quedan cerca de 2 y otras dos, cerca de 7. $\hat R$ es 1.8. Un analista promedia todo e informa 4.5. ¿Qué debió hacer?
:::opciones
- No usar el resultado y buscar por qué no se mezclan :: Correcto. Puede haber dos soluciones, una previa muy vaga o un error en el modelo.
- Correr más iteraciones y promediar igual :: A veces ayuda, pero 4.5 es un valor en el que ninguna cadena estuvo.
- Quedarse con las dos cadenas que dan 7 :: Elegir a mano la que gusta no es un análisis.
:::
:::pista
¿Estuvo alguna cadena en 4.5?
:::
:::solución
$\hat R$ compara lo que varía entre cadenas con lo que varía dentro de cada una. Con 1.8, el lugar de partida todavía decide el resultado.
:::
### Regla que siempre acepta
Supón que se acepta cualquier paso. Demuestra que con una propuesta pareja entre las cuatro casas el paseo no respeta $\pi$, e indica qué reparto sí conserva.
:::pista
Prueba el equilibrio de (a) con $T=q$.
:::
:::solución
Haría falta $\pi(i)\,q=\pi(j)\,q$, o sea $\pi(i)=\pi(j)$ para todo par. El reparto que se conserva es el parejo: un cuarto del tiempo en cada casa. Lo que lleva el paseo hacia las alturas correctas es la regla de aceptar.
:::

## Cuándo no vale
- **Si el modelo está mal,** las cadenas dan con mucha precisión la respuesta equivocada. Ve [[comprobar-modelo|comprobación del modelo]].
- **Con dos cimas separadas,** una cadena puede quedarse en una sin avisar. Por eso se usan cuatro, desde lugares distintos.
- **Para una proporción o un promedio** no hace falta: hay fórmula exacta.
- **Los programas de hoy no usan esta regla tal cual.** Proponen pasos más listos. El equilibrio que la justifica es el mismo.

## En R
```r
set.seed(3); casas <- c(1, 3, 4, 8); i <- 1; visita <- integer(200000)
for (t in seq_along(visita)) {
  j <- i + sample(c(-1, 1), 1)
  if (j %in% 1:4 && runif(1) < casas[j] / casas[i]) i <- j
  visita[t] <- i
}
round(16 * prop.table(table(visita)), 1)        # cerca de 1 3 4 8
# con un modelo: fit <- brms::brm(y ~ x, data = d); summary(fit) da Rhat y ESS
```

## Para el informe
"El modelo se estimó con cuatro cadenas de 2000 iteraciones, la mitad de calentamiento. En todos los parámetros $\hat R$ fue de 1.01 o menos y hubo más de 1000 muestras efectivas."

## Dónde leerlo
<a href="https://www.bayesrulesbook.com/chapter-7" target="_blank" rel="noreferrer">Bayes Rules!, capítulo 7</a>, de Johnson, Ott y Dogucu, en inglés: el paseo paso a paso y el tamaño del paso. Sobre los límites de 1.01 y 400, <a href="https://avehtari.github.io/rhat_ess/rhat_ess.html" target="_blank" rel="noreferrer">una guía de Aki Vehtari</a>.

## Explícalo sin mirar
1. Por qué no se calcula la distribución directamente.
1. Cuál es la regla para aceptar un paso.
1. Por qué mil pasos no son mil sorteos.
1. Qué cuatro cosas se revisan en una salida.
:::modelo Cuál es la regla para aceptar un paso.
Si el lugar propuesto es más alto, voy. Si es más bajo, voy solo a veces: con probabilidad igual a la altura de allá entre la altura de acá. Si no voy, me quedo y cuento otra vez donde estoy. Así, entre dos lugares pasan tantos en un sentido como en el otro, y el tiempo en cada uno queda en proporción a su altura.
- Subir se acepta siempre.
- Bajar se acepta con la razón de alturas.
- Quedarse también cuenta.
falta | Decir que solo se aceptan los pasos que suben.
:::
