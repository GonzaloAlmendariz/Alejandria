---
en: change versus baseline, mathematical coupling
simbolos: ["X_1", "X_2", "\\rho", "\\sigma"]
alias: [cambio y valor inicial, los que empezaron peor mejoraron más, change versus baseline, mathematical coupling, acoplamiento matemático, método de Oldham, Oldham, avanzaron más los rezagados, convergencia]
preguntas: ["¿El programa sirvió más a los que empezaron peor?", "¿Puedo correlacionar el avance con la nota inicial?"]
respuesta: "La nota inicial está dentro del cambio, con signo menos. Por eso los que empiezan abajo casi siempre parecen avanzar más, aunque nadie haya recibido nada."
formula: |
  $$-\sqrt{\frac{1-\n{1}{0.5}}{2}}=\n{2}{-0.5}$$
  1 arriba | correlación entre las dos pruebas
  2 abajo | correlación entre inicio y cambio, sin programa
  lee | menos la raíz de uno menos cero punto cinco entre dos, menos cero punto cinco.
figura: cambio-inicial
calculadora: cambio-inicial
apuesta:
  p: "Se toman dos pruebas parecidas a los mismos alumnos y nadie recibe clases. ¿Qué relación habrá entre la primera nota y el avance?"
  o: ["Negativa: los de abajo avanzan más", "Ninguna", "Positiva: los de arriba avanzan más"]
  x: "Quien tuvo mala suerte en la primera sube en la segunda, y al revés."
confunde:
  - [regresion-media, "Es la misma causa, mirada en un grupo elegido. Aquí se mira la correlación en todos."]
  - [a-quien-sirve, "**\"La correlación negativa muestra que sirvió más a los rezagados.\"** Eso se prueba con un grupo de comparación, no con el cambio contra el inicio."]
---
## Notación
A 200 alumnos se les toma una prueba en marzo y otra en junio. No hubo ningún programa. Las dos pruebas tienen la misma varianza. Son datos inventados.

- $X_1$ | **La nota de marzo.** |
- $X_2$ | **La nota de junio.** |
- $X_2-X_1$ | **El cambio:** cuánto subió o bajó cada alumno. |

### Símbolos de fichas anteriores
- $\sigma$ | **La desviación estándar** de las notas, igual en las dos pruebas. | $10$ puntos
- $\rho$ | **La correlación entre las dos pruebas.** | $0.5$
- $\operatorname{Cov},\;V$ | **La covarianza y la varianza.** |

## Definición y supuestos
Se quiere saber si el cambio depende de dónde se empezó. Lo que muchos calculan es la correlación entre $X_1$ y $X_2-X_1$.

Se supone que:
1. Las dos notas tienen la misma varianza $\sigma^2$, mayor que cero.
1. Su correlación $\rho$ es menor que 1: las pruebas no son idénticas.
1. No se supone nada sobre el promedio. Puede haber subido para todos.

## Teorema
### a. El inicio y el cambio
$$\operatorname{Cov}(X_1,\;X_2-X_1)=-(1-\rho)\,\sigma^2$$
### b. La correlación que sale sin que pase nada
:::anota
$$-\sqrt{\frac{\n{1}{1-\rho}}{2}}$$
1 arriba | cuanto menos se parecen las pruebas, más fuerte
:::
### c. La salida de Oldham
El cambio y el promedio de las dos notas no tienen correlación:
$$\operatorname{Cov}\Bigl(\frac{X_1+X_2}{2},\;X_2-X_1\Bigr)=0$$

## Demostración
**El plan.** Se abre cada covarianza en pedazos. En (a) aparece $X_1$ contra sí misma con signo menos. En (c) los pedazos se cancelan.

### 1. Abrir la covarianza
$$\operatorname{Cov}(X_1,X_2-X_1)=\n{1}{\operatorname{Cov}(X_1,X_2)}-\n{2}{V(X_1)}=\rho\sigma^2-\sigma^2$$
**Queda probado (a).**
:::usa covarianza
La covarianza se reparte sobre una resta, y la de una variable consigo misma es su varianza.
:::
:::casas
$0.5\cdot100-100=-50$.
:::
### 2. Dividir entre las desviaciones
La varianza del cambio es $\sigma^2+\sigma^2-2\rho\sigma^2=2(1-\rho)\sigma^2$. La correlación divide la covarianza entre las dos desviaciones:
$$\frac{-(1-\rho)\sigma^2}{\sigma\cdot\sigma\sqrt{2(1-\rho)}}=-\sqrt{\frac{1-\rho}{2}}$$
**Queda probado (b).**
:::casas
$-50/(10\cdot10)=-0.5$. La varianza del cambio es $2\cdot0.5\cdot100=100$.
:::
### 3. Contra el promedio
Al abrir quedan cuatro pedazos. Los dos con $X_1$ y $X_2$ se cancelan, y falta $\tfrac12\bigl(V(X_2)-V(X_1)\bigr)$. Con varianzas iguales es cero. **Queda probado (c).**
:::casas
$\tfrac12(100-100)=0$.
:::
:::cuenta Si las varianzas cambian
Si en junio las notas están más juntas, con varianza 64, queda $\tfrac12(64-100)=-18$. El signo menos ahora sí dice algo: los de abajo se acercaron a los de arriba.
:::

## Un ejemplo resuelto
Un programa de nivelación informa: "La correlación entre la nota inicial y el avance es $-0.45$. El programa benefició más a los rezagados". Las dos pruebas tienen correlación de 0.6 y la misma dispersión. Son datos inventados.

Sin programa se esperaría:
:::anota
$$-\sqrt{\frac{1-\n{1}{0.6}}{2}}=\n{2}{-0.45}$$
1 arriba | correlación entre las dos pruebas
2 abajo | lo mismo que informa el programa
:::

**La cifra es la que saldría sin hacer nada.** Hay dos comprobaciones mejores:

| Comprobación | Qué diría si ayudó más a los rezagados |
|:--|:--|
| Dispersión de las notas, antes y después | Baja |
| Grupo de comparación: diferencia final según la nota inicial | Mayor entre los que empezaron abajo |

## Problemas
### Correlación esperada
Dos pruebas de igual varianza tienen correlación de 0.68. Sin ningún programa, ¿cuánto se espera que valga la correlación entre la nota inicial y el cambio?
:::respuesta -0.4 0.005
Correcto.
:::
:::si 0.4
Falta el signo. La nota inicial entra restando en el cambio.
:::
:::si -0.16
Falta la raíz.
:::
:::si 0
Eso se espera contra el promedio de las dos notas, no contra la inicial.
:::
:::pista
$(1-0.68)/2=0.16$.
:::
:::solución
$-\sqrt{0.16}=-0.4$.
:::
### Oldham con números
La varianza de las notas es 16 en marzo y 10 en junio. ¿Cuánto es la covarianza entre el promedio de las dos notas y el cambio?
:::respuesta -3 0.02
Correcto.
:::
:::si 3
Restaste al revés. Es la varianza final menos la inicial.
:::
:::si -6
Falta el medio, que viene del promedio de dos notas.
:::
:::pista
$\tfrac12(10-16)$.
:::
:::solución
$-3$. Las notas se juntaron. Es un indicio de que los de abajo avanzaron más, y falta ver qué pasó en un grupo sin programa.
:::
### Regiones que convergen
Un informe divide a los distritos en cinco grupos según su pobreza de 2015 y muestra que el grupo más pobre bajó más hasta 2020. Las dos cifras son estimaciones de encuesta. ¿Qué parte de esa bajada puede ser falsa?
:::opciones
- La que viene del error de 2015 :: Correcto. En el grupo "más pobre" hay distritos que salieron pobres por azar de la muestra.
- Ninguna, son datos oficiales :: También las estimaciones oficiales tienen error, y más en distritos chicos.
- Toda :: Puede haber una bajada real. Solo no se puede leer directamente de esa tabla.
:::
:::pista
¿Con qué dato se armaron los grupos?
:::
:::solución
Se agrupa con una medición distinta de la que se resta, por ejemplo la de 2014. O se compara cuánto varían los distritos en 2015 y en 2020.
:::
### Nunca positiva
Con varianzas iguales, demuestra que la correlación entre el inicio y el cambio va de $-1$ a 0.
:::pista
¿Entre qué valores está $\rho$?
:::
:::solución
$\rho$ va de $-1$ a 1, y aquí es menor que 1. Entonces $(1-\rho)/2$ está entre 0 y 1, sin llegar a 0, y su raíz también. Con el signo menos, el resultado va de $-1$ a 0. Con varianzas iguales, un informe siempre encontrará que "los de abajo avanzaron más".
:::

## Cuándo no vale
- **Si las varianzas son distintas,** la parte (b) cambia. Puede hasta salir positiva, cuando las notas se separan mucho.
- **El método de Oldham no prueba una causa.** Las notas se juntan también cuando la prueba tiene un techo que los mejores ya alcanzaron.
- **Con porcentajes de cambio** el problema es parecido y la cuenta, distinta.
- **Con sorteo y grupo de comparación** no hace falta nada de esto: se usa [[ancova]] y una interacción.

## En R
```r
r <- c(0.5, 0.6, 0.68)
round(-sqrt((1 - r) / 2), 2)                         # -0.50 -0.45 -0.40
set.seed(6); n <- 1e5; h <- rnorm(n)
marzo <- 50 + 10 * (h + rnorm(n)) / sqrt(2)
junio <- 50 + 10 * (h + rnorm(n)) / sqrt(2)
round(cor(marzo, junio - marzo), 2)                  # -0.50, sin programa
round(cor((marzo + junio) / 2, junio - marzo), 2)    # 0
```

## Para el informe
"Los alumnos con menor nota inicial subieron más. Una relación de ese tamaño se espera aunque no haya programa, porque la nota inicial forma parte del cambio. La dispersión de las notas no varió."

## Dónde leerlo
Un <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6330413" target="_blank" rel="noreferrer">artículo abierto</a> muestra que el cambio siempre está relacionado con el inicio y recomienda ajustar por la medición inicial. En inglés.

## Explícalo sin mirar
1. Por qué la nota inicial y el cambio están atados.
1. Cuándo es más fuerte esa relación.
1. Por qué el promedio de las dos notas no tiene ese problema.
:::modelo Por qué la nota inicial y el cambio están atados.
El cambio es la nota final menos la inicial. Si la inicial salió baja por mala suerte, se resta poco y el cambio sale grande. Si salió alta por buena suerte, se resta mucho. La misma casualidad mueve las dos cosas en sentidos opuestos.
- La nota inicial se resta.
- Su azar entra en las dos.
- Sale una relación negativa.
falta | Atribuir la relación a que el programa ayudó a los rezagados.
:::
