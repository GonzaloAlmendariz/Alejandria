---
en: normal distribution, z-score, percentile
simbolos: ["N(μ, σ²)", "Φ", "z", "φ"]
alias: [distribución normal, curva normal, campana de Gauss, gaussiana, puntaje z, puntuación z, puntaje estándar, estandarizar, regla empírica, regla 68-95]
preguntas: ["¿Qué quiere decir un puntaje z de −2?", "¿Qué parte de la gente queda por debajo de este valor?", "¿Cuándo puedo suponer que algo es normal?"]
respuesta: "La normal es una curva simétrica que queda descrita por su media y su desviación. El puntaje z dice qué parte de los casos queda bajo un valor."
formula: |
  $$\n{1}{z}=\frac{\n{2}{x-\mu}}{\n{3}{\sigma}}$$
  1 arriba | a cuántas desviaciones de la media está
  2 arriba | la distancia, con su signo
  3 abajo | la desviación estándar
  lee | z es la distancia del valor a la media, dividida entre la desviación estándar.
figura: normal
calculadora: densidad
apuesta:
  p: "En una población sana, 2 de cada 100 niños están por debajo de z = −2 en talla. Si la talla media de otra población es una desviación menor, ¿cuántos de cada 100 quedan por debajo?"
  o: ["16", "4", "3"]
  x: "El corte queda ahora a una sola desviación de la media. Por debajo está el 15.9 %, siete veces más."
confunde:
  - [limite-central, "**\"Con más de 30 casos, los datos son normales.\"** Es falso. Con muchos casos, el promedio se acerca a una normal. Los datos siguen con la forma que tengan: los ingresos no se vuelven simétricos por preguntar a más gente."]
  - [t-no-z, "La t se usa cuando la desviación también se estima con pocos casos. Con muchos, las dos son iguales."]
  - [densidad, "La normal es una densidad entre muchas. La otra ficha explica qué es una densidad y qué es la acumulada."]
---
## Notación
Se mide la talla de niñas de 5 años. En la referencia, la media es 110 cm y la desviación, 5 cm. Son cifras inventadas y redondas.
- $x$ | **Un valor cualquiera.** | $98$ cm
- $z$ | **El puntaje z:** el valor, medido en desviaciones desde la media. | $-2.4$
- $\varphi(z)$ | **La altura de la curva** con media 0 y desviación 1. Se lee "fi". |
- $\Phi(z)$ | **El área a la izquierda** de $z$: qué parte queda por debajo. | $\Phi(-2.4)=0.008$
- $z_p$ | **El percentil** de la curva estándar: deja una parte $p$ por debajo. | $z_{0.95}=1.645$
- $x_p$ | **El mismo percentil,** en la unidad de los datos. | $x_{0.95}=118.2$ cm
- $N(\mu,\sigma^2)$ | **La normal** con esa media y esa varianza. | $N(110,\,25)$

### Símbolos de fichas anteriores
- $\mu$ | **La media.** | $110$ cm
- $\sigma$ | **La desviación estándar.** | $5$ cm
- $X$ | **El número que depende del azar:** la talla de una niña elegida al azar. |
- $f'(x),\;f''(x)$ | **La pendiente** de la curva y cuánto cambia esa pendiente. |

## Definición y supuestos
La altura de la curva en cada punto es:
:::anota
$$f(x)=\n{1}{\frac1{\sigma\sqrt{2\pi}}}\;e^{-\n{2}{\frac{(x-\mu)^2}{2\sigma^2}}}$$
1 abajo | hace que el área total sea 1
2 arriba | cae rápido al alejarse, igual a los dos lados
:::

Una variable se parece a una normal cuando resulta de sumar muchos efectos pequeños: la talla, un error de medición, el promedio de una muestra. No se parece cuando los efectos se multiplican, como en los ingresos, ni cuando hay topes o dos grupos.

En una encuesta casi nunca hace falta que los datos sean normales. Lo que se supone normal es la estimación, y de eso se ocupa el [[limite-central|límite central]].

## Teorema
### a. Una sola curva para todas
:::anota
$$P(X\le x)=\Phi\Bigl(\n{1}{\frac{x-\mu}\sigma}\Bigr)$$
1 abajo | basta saber el puntaje z
:::
### b. Percentil
:::anota
$$x_p=\n{1}{\mu}+\n{2}{z_p}\,\sigma$$
1 abajo | se empieza en la media
2 arriba | cuántas desviaciones hay que moverse
:::
### c. Lugar de la desviación en la curva
:::anota
$$f''(x)=0\ \text{ solo en }\ x=\n{1}{\mu\pm\sigma}$$
1 abajo | donde la curva deja de doblar hacia abajo
:::

## Demostración
**El plan.** En (a) se cambia la unidad de medida: en lugar de centímetros, desviaciones. La curva cambia de ancho y de alto a la vez, y el área no cambia. Los percentiles salen de leer (a) al revés. En (c) se deriva dos veces y se busca dónde la segunda derivada es cero.

### 1. Cambio de unidad
En el área hasta $x$ se reemplaza $u=(t-\mu)/\sigma$. Cada tramo $dt$ mide $\sigma\,du$:
:::anota
$$\int_{-\infty}^{x}\frac1{\n{1}{\sigma}\sqrt{2\pi}}e^{-\frac{(t-\mu)^2}{2\sigma^2}}dt=\int_{-\infty}^{\n{2}{(x-\mu)/\sigma}}\frac1{\sqrt{2\pi}}e^{-u^2/2}\,du$$
1 abajo | se cancela con la $\sigma$ de $dt$
2 arriba | el tope, en la unidad nueva
:::

A la derecha ya no hay $\mu$ ni $\sigma$, salvo en el tope. Es $\Phi$ del puntaje z. **Queda probado (a).**
:::usa cambio ficha
Al cambiar de variable, el ancho de cada tramo cambia y su área se conserva.
:::
:::cuenta En las tallas
$98$ cm es $z=(98-110)/5=-2.4$. Por debajo queda el 0.8 %.
:::
### 2. Lectura al revés
Se busca el $x_p$ que deja $p$ por debajo. Por (a), su puntaje z tiene que ser $z_p$. Se despeja:
:::anota
$$\frac{x_p-\mu}\sigma=z_p\quad\Rightarrow\quad x_p=\n{1}{\mu+z_p\sigma}$$
1 abajo | de desviaciones a centímetros
:::

**Queda probado (b).**
:::usa densidad ficha
El percentil es el valor donde la acumulada llega a $p$.
:::
:::cuenta En las tallas
El percentil 95 es $110+1.645\cdot5=118.2$ cm.
:::
### 3. Los puntos donde cambia la curvatura
Al derivar, la exponencial se repite y sale un factor:
:::anota
$$\begin{aligned}f'(x)&=-\n{1}{\frac{x-\mu}{\sigma^2}}\,f(x)\\[16pt]f''(x)&=\frac{f(x)}{\sigma^2}\Bigl[\n{2}{\frac{(x-\mu)^2}{\sigma^2}-1}\Bigr]\end{aligned}$$
1 derecha | cero solo en la media: ahí está el punto más alto
2 derecha | cero cuando $x$ está a una $\sigma$ de la media
:::

La altura $f(x)$ nunca es cero. El corchete se anula solo en $\mu-\sigma$ y $\mu+\sigma$. **Queda probado (c).** Por eso se puede ver la desviación en el dibujo: está donde la curva es más empinada.
:::usa reglas
La derivada de $e^{g(x)}$ es $e^{g(x)}\,g'(x)$.
:::

## Un ejemplo resuelto
Una niña mide 98 cm. Con la referencia de 110 y 5:
:::anota
$$z=\frac{98-\n{1}{110}}{\n{2}{5}}=-2.4$$
1 arriba | la media de su edad y sexo
2 abajo | la desviación de la referencia
:::

En nutrición se llama desnutrición crónica a una talla por debajo de $z=-2$. En la referencia queda por debajo el 2.3 %.

Ahora se miden las niñas de una provincia y el promedio de z es −1, con desviación 1. El corte de −2 está a una sola desviación de esa media: por debajo queda $\Phi(-1)=0.159$, el 15.9 %.

Ese es el uso más importante del puntaje z en un estudio. Una diferencia de una desviación en el promedio multiplica por siete a quienes quedan bajo el corte.

| Entre | Parte de los casos |
|:--|--:|
| $\mu-\sigma$ y $\mu+\sigma$ | 68.3 % |
| $\mu-2\sigma$ y $\mu+2\sigma$ | 95.4 % |
| $\mu-1.96\sigma$ y $\mu+1.96\sigma$ | 95.0 % |
| $\mu-3\sigma$ y $\mu+3\sigma$ | 99.7 % |

## Problemas
### Puntaje z
En una prueba, la media es 50 y la desviación, 8. ¿Qué puntaje z tiene un alumno con 62?
:::respuesta 1.5
Correcto.
:::
:::si 12
Esa es la distancia en puntos. Falta dividir entre la desviación.
:::
:::si -1.5
Está por encima de la media: el signo es positivo.
:::
:::pista
La distancia, entre la desviación.
:::
:::solución
$(62-50)/8=1.5$. Por debajo queda el 93 % si la prueba es normal.
:::
### Corte de una beca
Un puntaje tiene media 500 y desviación 100, con forma normal. La beca es para el 5 % más alto. ¿Desde qué puntaje se entra?
:::respuesta 664.5 1
Correcto.
:::
:::si 696
Usaste 1.96, que deja 2.5 % a cada lado. Aquí el 5 % está de un solo lado: 1.645.
:::
:::si 335.5
Ese deja el 5 % más bajo.
:::
:::pista
El percentil 95 de la curva estándar es 1.645.
:::
:::solución
$500+1.645\cdot100=664.5$ puntos.
:::
### Rango intercuartílico de una normal
Una variable normal tiene desviación 10. ¿Cuánto mide su rango intercuartílico?
:::respuesta 13.5
Correcto. Por eso el rango intercuartílico entre 1.35 aproxima la desviación.
:::
:::si 6.7
Esa es la distancia de la media a un cuartil. Van las dos mitades.
:::
:::si 20
Entre una desviación a cada lado está el 68 %, no el 50 %.
:::
:::pista
Los cuartiles están en $z=\pm0.6745$.
:::
:::solución
$2\cdot0.6745\cdot10=13.5$.
:::
### Ingresos con forma normal
En una encuesta, el ingreso medio es 1500 soles y la desviación, 1500. ¿Puede ser normal?
:::opciones
- No: una normal pondría al 16 % con ingresos negativos :: Correcto. El cero está a una desviación de la media, y por debajo queda el 15.9 %.
- Sí, porque la muestra tiene miles de casos :: El tamaño acerca a la normal al promedio, no a los ingresos.
- No, porque la media y la desviación son iguales :: Una normal puede tener media 1500 y desviación 1500. El problema es que el ingreso no puede ser negativo.
:::
:::pista
¿Qué puntaje z tiene un ingreso de cero?
:::
:::solución
$z=(0-1500)/1500=-1$, y $\Phi(-1)=0.159$. Una desviación tan grande frente a la media, en algo que no puede ser negativo, indica una cola a la derecha. La [[lognormal]] suele servir mejor.
:::
### Suma de dos mediciones
Dos observadores miden el mismo largo. Sus errores son independientes, con media 0 y desviación 3 cm. Demuestra que el promedio de los dos tiene desviación $3/\sqrt2$.
:::pista
Las varianzas de errores independientes se suman.
:::
:::solución
$$V\!\left(\tfrac{E_1+E_2}2\right)=\tfrac14(9+9)=\tfrac92$$
La raíz es $3/\sqrt2=2.12$ cm. Si los errores son normales, su promedio también lo es, y el 95 % cae a menos de $1.96\cdot2.12=4.2$ cm.
:::

## Cuándo no vale
- **En ingresos, gastos, tiempos y conteos,** que tienen cola a la derecha y no bajan de cero.
- **En las colas.** Aunque el centro se parezca a una normal, los valores muy lejanos suelen aparecer más de lo que ella dice.
- **En escalas con pocos valores,** como una de 1 a 5, o con muchos casos en el tope.
- **Con datos propios** se compara primero la forma: [[ajuste-distribucion|ajuste a una distribución]].
- **Un puntaje z no dice si los datos son normales.** Restar y dividir no cambia la forma. Lo que depende de la forma es pasar de z a un porcentaje.
- **Para dos campanas relacionadas entre sí** está [[normal-dos]].

## En R
```r
pnorm(98, 110, 5)                    # 0.0082
pnorm(-2); pnorm(-2, mean = -1)      # 0.0228 y 0.159
qnorm(0.95, 500, 100)                # 664.5
2 * qnorm(0.75) * 10                 # 13.49
```

## Para el informe
"El promedio de talla para la edad fue de −1.0 puntajes z (DE 1.0). El 16 % de las niñas estuvo por debajo de −2, frente al 2.3 % esperado en la población de referencia."

## Dónde leerlo
<a href="https://openintro-ims.netlify.app/foundations-mathematical" target="_blank" rel="noreferrer">Introduction to Modern Statistics</a>, capítulo 13, en inglés: puntajes z, percentiles y cuándo no conviene la normal.

## Explícalo sin mirar
1. Qué quiere decir un puntaje z de −2.4.
1. Dónde se ve la desviación estándar en el dibujo de la curva.
1. Por qué un cambio chico en el promedio cambia mucho a quienes quedan bajo un corte.
1. Qué se vuelve normal con una muestra grande y qué no.
:::modelo Qué se vuelve normal con una muestra grande y qué no.
Si preguntas el ingreso a 2000 personas, el histograma de esas respuestas tiene cola a la derecha, igual que la población. Lo que se acerca a una normal es el promedio: si repitieras la encuesta muchas veces, los promedios formarían una campana. Por eso el intervalo usa 1.96 aunque los ingresos no sean normales.
- Los datos conservan la forma de la población.
- El promedio de muchas muestras tiende a la normal.
- El intervalo usa la forma del promedio.
falta | Decir que con más de 30 casos los datos son normales.
:::
