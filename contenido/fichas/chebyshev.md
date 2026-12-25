---
en: Markov's and Chebyshev's inequalities
simbolos: ["k"]
alias: [desigualdad de Chebyshev, tchebycheff, Chebyshev inequality, desigualdad de Markov, Markov inequality, regla de las desviaciones, cota sin suponer normalidad]
preguntas: ["¿Qué puedo asegurar si los datos no tienen forma de campana?", "Solo tengo el promedio y la desviación. ¿Cuánta gente queda lejos?"]
respuesta: "Con el promedio y la desviación basta para una garantía, sea cual sea la forma de los datos. A dos desviaciones o más nunca hay más de la cuarta parte."
formula: |
  $$P(|X-\mu|\ge\n{1}{k\sigma})\le\n{2}{\frac1{k^2}}$$
  1 abajo | lejos: a tantas desviaciones o más
  2 arriba | el máximo posible, con cualquier forma
  lee | la probabilidad de quedar a ka desviaciones o más es, como mucho, uno entre ka al cuadrado.
figura: chebyshev
calculadora: chebyshev
apuesta:
  p: "Una variable tiene promedio 40 y desviación 8. No se sabe nada más. ¿Qué parte está entre 24 y 56?"
  o: ["Al menos 75 %", "Exactamente 95 %", "No se puede decir nada"]
  x: "95 % es de la campana. Sin conocer la forma se puede asegurar 75 %."
confunde:
  - [normal, "En una campana, 95 % está a menos de dos desviaciones. Chebyshev promete 75 % sin pedir que sea una campana."]
  - [atipicos, "**\"Está a más de tres desviaciones, así que es un error.\"** Con datos inclinados, hasta 1 de cada 9 puede estar ahí sin ningún error."]
---
## Notación
La duración de una entrevista tiene un promedio de 40 minutos y una desviación de 8. Son datos inventados.
- $k$ | **Cuántas desviaciones** se aleja un valor del promedio. | $2$
- $a$ | **Un límite fijo,** para una variable que no puede ser negativa. | $80$ minutos

### Símbolos de fichas anteriores
- $X$ | **La duración de una entrevista** cualquiera. |
- $\mu,\;\sigma$ | **El promedio y la desviación** en la población. | $40$ y $8$
- $P(\,),\;E(\,)$ | **La probabilidad y el promedio esperado.** |

## Definición y supuestos
Una **cota** es un máximo garantizado. No dice cuánto es, dice de cuánto no pasa.

Se supone solo que:
1. El promedio y la desviación son los de la población, no los de una muestra chica.
1. Para la primera parte, la variable no toma valores negativos.

No se pide campana, ni simetría, ni un solo pico.

## Teorema
### a. Markov
Si $X$ no es negativa,
:::anota
$$P(X\ge a)\le\frac{\n{1}{E(X)}}{\n{2}{a}}$$
1 arriba | el promedio
2 abajo | el límite
:::
### b. Chebyshev
$P(|X-\mu|\ge k\sigma)\le 1/k^2$.
### c. No se puede prometer más
Para cada $k$ mayor o igual que 1 hay una variable que llega justo a $1/k^2$.

## Demostración
**El plan.** Si mucha gente tuviera valores muy altos, el promedio no podría ser tan bajo. Chebyshev es esa misma idea, aplicada a la distancia al cuadrado.

### 1. Los que pasan del límite ya suman bastante
Se cambia cada valor por uno menor: 0 si está por debajo de $a$, y $a$ si lo alcanza o lo pasa. El promedio no puede subir:
$$E(X)\ge a\cdot P(X\ge a)$$
Se divide entre $a$. **Queda probado (a).**
:::cuenta Entrevistas de 80 minutos o más
$40/80=0.5$. Como mucho, la mitad. Si fueran más, solo ellas ya darían un promedio mayor que 40.
:::
### 2. Aplicarlo a la distancia
$(X-\mu)^2$ no es negativa y su promedio es $\sigma^2$. Estar a $k\sigma$ o más es lo mismo que $(X-\mu)^2\ge k^2\sigma^2$. Con (a):
$$P(|X-\mu|\ge k\sigma)\le\frac{\sigma^2}{k^2\sigma^2}=\frac1{k^2}$$
**Queda probado (b).**
:::usa varianzas
La varianza es el promedio de las distancias al cuadrado.
:::
:::cuenta A dos desviaciones
$k=16/8=2$ y $1/4=0.25$. Al menos 75 % dura entre 24 y 56 minutos.
:::
### 3. El caso que llega al máximo
Una variable vale $-k$ con probabilidad $\frac1{2k^2}$, $k$ con la misma, y 0 el resto de las veces. Su promedio es 0 y su varianza, $k^2\cdot\frac1{k^2}=1$. A distancia $k$ o más queda justo $1/k^2$. **Queda probado (c).**
:::cuenta Con k igual a 2
Valores −2, 0 y 2, con probabilidades de $1/8$, $3/4$ y $1/8$. La varianza es $4\cdot\frac14=1$, y a dos desviaciones queda $1/4$.
:::

## Un ejemplo resuelto
Entre qué valores está cada parte de las entrevistas:

| Distancia | Minutos | Garantía, cualquier forma | Si fuera una campana |
|:--|:--|--:|--:|
| 1.5 desviaciones | 28 a 52 | 55.6 % | 86.6 % |
| 2 | 24 a 56 | 75 % | 95.4 % |
| 3 | 16 a 64 | 88.9 % | 99.7 % |

:::anota
$$1-\frac{1}{\n{1}{3^2}}=88.9\,\%$$
1 abajo | tres desviaciones, al cuadrado
:::

**La garantía es débil a propósito.** Vale para la peor forma posible. Con datos reales suele haber mucha menos gente lejos.

**Para qué sirve.** Para defender una afirmación sin discutir la forma. Y es la pieza que demuestra que un promedio se acerca al valor real cuando crece la muestra: [[grandes-numeros]].

## Problemas
### Espera de 40 minutos
En una posta se espera 10 minutos en promedio. ¿Qué porcentaje de la gente, como mucho, espera 40 minutos o más?
:::respuesta 25 0.1 %
Correcto. No hizo falta la desviación.
:::
:::si 75
Esos son, por lo menos, los que esperan menos de 40.
:::
:::si 4
Eso es 40 entre 10. Va al revés.
:::
:::pista
El promedio entre el límite.
:::
:::solución
$10/40=25\,\%$.
:::
### Garantía de un rango
El gasto mensual en luz tiene un promedio de 150 soles y una desviación de 20. ¿Qué porcentaje de hogares gasta, por lo menos, entre 90 y 210 soles?
:::respuesta 88.9 0.2 %
Correcto.
:::
:::si 11.1
Esos son, como mucho, los que quedan fuera.
:::
:::si 99.7
Eso vale para una campana. Aquí no se dijo la forma.
:::
:::pista
90 y 210 están a 3 desviaciones de 150.
:::
:::solución
$1-1/9=88.9\,\%$.
:::
### Tamaño de muestra sin campana
La opinión tiene una desviación de 0.5 en el peor caso. Se quiere un error de 0.05 y como mucho 5 % de probabilidad de fallar. ¿Cuántas entrevistas pide Chebyshev?
:::respuesta 2000 5
Correcto. Con la campana bastan 385.
:::
:::si 385
Ese es el número con la campana. Es el que se usa, porque el promedio de muchas entrevistas sí tiene esa forma.
:::
:::pista
$\dfrac{0.5^2}{n\cdot0.05^2}=0.05$.
:::
:::solución
$n=\dfrac{0.25}{0.0025\cdot0.05}=2000$. Cinco veces más: es el precio de no usar el teorema del límite central.
:::
### Una sola cola
Demuestra que si $X$ no es negativa, no puede haber más de la mitad de los casos con un valor de dos veces el promedio o más.
:::pista
Usa (a) con $a=2E(X)$.
:::
:::solución
$P(X\ge2E(X))\le\dfrac{E(X)}{2E(X)}=\dfrac12$. Con ingresos se entiende bien: más de la mitad de la gente no puede ganar el doble del promedio. En cambio, menos del promedio sí puede ganar casi toda.
:::

## Cuándo no vale
- **Con el promedio y la desviación de una muestra chica** ya no es una garantía: los dos también varían.
- **Si la varianza es infinita,** como en algunas [[cola-larga|colas largas]], no dice nada.
- **Si se conoce la forma,** hay cuentas mucho más ajustadas. Un intervalo de confianza no se hace con Chebyshev.
- **Con menos de una desviación** la cota pasa de 100 % y no informa.

## En R
```r
k <- c(1.5, 2, 3)
round(100 * (1 - 1 / k^2), 1)          # garantía: 55.6 75.0 88.9
round(100 * (1 - 2 * pnorm(-k)), 1)    # campana: 86.6 95.4 99.7
x <- rexp(1e5); mean(abs(x - 1) >= 2)  # datos muy inclinados: cerca de 0.05
```

## Para el informe
"Sin suponer ninguna forma para los datos, al menos tres de cada cuatro entrevistas duran entre 24 y 56 minutos."

## Dónde leerlo
Las notas del curso CS109 de Stanford comparan <a href="https://web.stanford.edu/class/archive/cs/cs109/cs109.1212/lectureNotes/LN28_bounds.pdf" target="_blank" rel="noreferrer">las dos cotas con las notas reales de un examen</a>, y muestran lo holgadas que son. En inglés.

## Explícalo sin mirar
1. Por qué un promedio bajo limita cuántos valores altos hay.
1. Cómo se pasa de Markov a Chebyshev.
1. Por qué la garantía es tan floja.
:::modelo Por qué un promedio bajo limita cuántos valores altos hay.
Si nadie puede tener menos de cero, los valores altos no se compensan con negativos. Con un promedio de 40 minutos, si más de la mitad durara 80 o más, solo esa mitad ya sumaría más de 40 por entrevista. Entonces no pueden ser tantas. La cota es el promedio entre el límite.
- No hay valores negativos que compensen.
- Muchos valores altos subirían el promedio.
- La cota es el promedio entre el límite.
falta | Decir que los datos tienen forma de campana.
:::
