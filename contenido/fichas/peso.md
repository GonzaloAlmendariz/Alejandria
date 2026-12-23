---
en: design weight and weighted mean
simbolos: [w, "1/π"]
alias: [peso de diseño, media ponderada, ponderar, factor de elevación, sobremuestra, sobremuestreo, ponderación, weighted mean, design weight, base weight, factor de expansión básico]
preguntas: ["Hice más encuestas en una región, ¿cómo junto todo?", "¿Los pesos tienen que sumar la población?", "¿Cómo calculo el factor de expansión?"]
respuesta: "Es el inverso de la probabilidad de salir. Multiplicar por él devuelve a cada grupo el tamaño que tiene en la población."
formula: '\bar y_w=\frac{\sum_{\mathcal S}w_iy_i}{\sum_{\mathcal S}w_i},\quad w_i=\frac1{\pi_i}'
figura: peso-ciudad
calculadora: peso
ejercicios: [c02-pesos-11]
apuesta:
  p: "Los cuatro distritos tienen 225 hogares. Haces 70 entrevistas en el que más gasta y 10 en cada uno de los otros. Si promedias las cien respuestas tal como llegaron, ¿qué sale?"
  o: [Más que el gasto real, "El gasto real, porque hubo sorteo", Menos que el gasto real]
  x: "Siete de cada diez voces vienen del distrito que más gasta. Sale cerca de 27.7 y el real es 21.6. El sorteo fue justo dentro de cada distrito, no entre distritos."
confunde:
  - [peso-idea, "Allí está la idea y el total. Aquí, el promedio ponderado, el sesgo de no ponderar y los pesos por etapas."]
  - [calibracion, "Calibrar ajusta estos pesos con datos de fuera, como un censo."]
---
## Notación
De las cuatro casas, D entra siempre y se sortea una de las otras tres.
- $\pi_i$ | **La probabilidad de salir.** | $\tfrac13,\tfrac13,\tfrac13,1$
- $w_i=1/\pi_i$ | **El peso de diseño.** A cuántas casas representa. | $3,3,3,1$
- $\mathcal S$ | **La muestra que salió.** | por ejemplo, B y D
- $\hat t=\sum_{\mathcal S}w_iy_i$ | **El total estimado.** | $3\cdot4+1\cdot8=20$
- $\hat N=\sum_{\mathcal S}w_i$ | **La población estimada.** | $3+1=4$
- $\bar y_w=\hat t/\hat N$ | **La media ponderada.** | $20/4=5$
- $\bar y$ | **El promedio sin peso.** | $(4+8)/2=6$

## Definición y supuestos
El **peso de diseño** de una unidad es $w_i=1/\pi_i$. La **media ponderada** divide el total estimado entre la suma de los pesos.

Se supone que:
1. Conoces $\pi_i$ de cada unidad que salió.
1. Ninguna unidad de la población tenía $\pi_i=0$.
1. Todos los elegidos respondieron. Si no, hace falta un ajuste.

## Teorema
### a. El total es insesgado
$$E(\hat t\,)=t,\qquad E(\hat N)=N$$
### b. Lo que pasa sin pesos
Con tamaño fijo $n$ y $\bar\pi=n/N$,
$$E(\bar y)-\bar y_{\mathcal U}=\frac{\operatorname{Cov}(\pi,y)}{\bar\pi}$$
Hay sesgo cuando la probabilidad de salir va con lo que mides.
### c. Por etapas se multiplican
Si primero sale el grupo y después la persona,
$$w_i=w_{\text{grupo}}\cdot w_{\text{persona en el grupo}}$$
### d. La escala no importa
Multiplicar todos los pesos por el mismo número no cambia $\bar y_w$.

## Demostración
### 1. Cada probabilidad se cancela
Escribe la suma sobre toda la población, con las indicadoras: $\hat t=\sum_{i=1}^N\tfrac{y_i}{\pi_i}Z_i$. Lo único que cambia de un sorteo a otro es $Z_i$, y su esperanza es $\pi_i$:
$$E(\hat t\,)=\sum_{i=1}^N\frac{y_i}{\pi_i}\,\pi_i=\sum_{i=1}^Ny_i=t$$
Con $y_i=1$ para todos, la misma cuenta da $E(\hat N)=N$. **Queda probado (a).**
:::usa inclusion
$E(Z_i)=\pi_i$, con cualquier diseño.
:::
:::cuenta En las cuatro casas
Los totales posibles son $3\cdot2+8=14$, $20$ y $26$. Promedian 20.
:::
### 2. Sin pesos cada quien cuenta según su probabilidad
$\bar y=\tfrac1n\sum_iy_iZ_i$, así que $E(\bar y)=\tfrac1n\sum_i\pi_iy_i$. Resta el promedio real, que es $\tfrac1N\sum_iy_i$, y usa que $\bar\pi=n/N$:
$$E(\bar y)-\bar y_{\mathcal U}=\frac1n\sum_{i=1}^N(\pi_i-\bar\pi)\,y_i=\frac N n\cdot\frac1N\sum_{i=1}^N(\pi_i-\bar\pi)(y_i-\bar y_{\mathcal U})$$
En el último paso se resta $\bar y_{\mathcal U}$ sin cambiar nada, porque $\sum(\pi_i-\bar\pi)=0$. Lo que queda es la covarianza, dividida entre $\bar\pi$. **Queda probado (b).**
:::usa covarianza
Aquí divide entre $N$: recorre la población completa.
:::
:::cuenta En las cuatro casas
Sin peso, los promedios son 5, 6 y 7, y su centro es 6. El real es 5. La covarianza es $\tfrac12$ y $\bar\pi=\tfrac12$: el sesgo es 1.
:::
### 3. Dos etapas
La probabilidad de salir es la del grupo por la de la persona dentro de su grupo: $\pi_i=\pi_g\,\pi_{i\mid g}$. El inverso de un producto es el producto de los inversos. **Queda probado (c).**
### 4. El factor se cancela
Con pesos $c\,w_i$, la $c$ sale de la suma de arriba y de la de abajo:
$$\frac{\sum c\,w_iy_i}{\sum c\,w_i}=\frac{\sum w_iy_i}{\sum w_i}$$
**Queda probado (d).** Los totales sí cambian: para un total, los pesos tienen que sumar cerca de $N$.
:::nota La media ponderada no es exactamente insesgada
Es una división entre dos números que cambian con la muestra. En las cuatro casas da 3.5, 5 y 6.5, que promedian 5, porque ahí $\hat N$ siempre es 4. En general le queda un sesgo chico, que se apaga al crecer la muestra: ve [[razon|razón]].
:::

## Un ejemplo resuelto
Una encuesta entrevista a 600 personas en la zona A, que tiene 800 000 adultos, y a 600 en la zona B, que tiene 200 000. Aprueba al alcalde el 40 % en A y el 60 % en B.

**Sin peso:** $(0.40+0.60)/2=50$ %. Es lo que respondieron tus 1200 personas, no lo que piensa la provincia.

**Pesos:** $800\,000/600=1333.3$ en A y $200\,000/600=333.3$ en B.

**Con peso:**
$$\frac{600\cdot1333.3\cdot0.40+600\cdot333.3\cdot0.60}{1\,000\,000}=0.44$$
La zona A tiene cuatro veces más gente y debe contar cuatro veces más.
:::nota Dentro de una zona no hace falta
En la zona A todos pesan igual. Su 40 % es el mismo con peso o sin él.
:::

## Problemas
### Un distrito
Un distrito tiene 225 hogares y entrevistas a 15, sorteados. ¿Cuánto pesa cada uno?
:::respuesta 15
Correcto: cada uno habla por él y por otros 14.
:::
:::si 0.0667
Esa es la probabilidad de salir. El peso es su inverso.
:::
:::pista
¿Entre cuántos se reparten los 225?
:::
:::solución
$\pi=15/225=1/15$ y $w=15$.
:::
### Aulas de distinto tamaño
Sorteas 40 aulas de 200 y 10 alumnos en cada una. ¿Cuánto pesa un alumno de un aula de 40?
:::respuesta 20
Correcto. Uno de un aula de 25 pesa 12.5.
:::
:::si 9
Sumaste 5 y 4. Las probabilidades de cada etapa se multiplican, y los pesos también.
:::
:::si 4
Falta el peso del aula, que es 200/40.
:::
:::pista
Peso del aula por peso del alumno dentro del aula.
:::
:::solución
$\dfrac{200}{40}\cdot\dfrac{40}{10}=5\cdot4=20$.
:::
### ¿Cuánto te equivocas?
En una región vive el 80 % de la gente y el 30 % usa un servicio. En la otra vive el 20 % y lo usa el 70 %. Encuestaste al mismo número en cada una. ¿Cuántos puntos de sesgo tiene el promedio sin peso?
:::respuesta 12
Correcto: 50 en vez de 38.
:::
:::si 38
Ese es el porcentaje correcto. Falta compararlo con el que sale sin peso.
:::
:::si 50
Ese es el promedio sin peso.
:::
:::pista
Calcula los dos promedios y resta.
:::
:::solución
Sin peso, $(30+70)/2=50$. Con peso, $0.8\cdot30+0.2\cdot70=38$. La diferencia es 12.
:::
### Pesos que suman un millón
Tu base tiene 1200 encuestas y los pesos suman 1 000 000. ¿Qué tamaño tiene tu muestra?
:::opciones
- 1200 :: Correcto. Los pesos dicen a quién representa cada encuesta. No crean encuestas nuevas.
- 1 000 000 :: Con ese $n$, casi todo saldría significativo. Es un error frecuente al usar los pesos como si fueran frecuencias.
- Entre 1200 y 1 000 000, según los pesos :: Puede valer menos de 1200, si los pesos son muy desiguales, pero nunca más.
:::
:::pista
¿A cuánta gente entrevistaste?
:::
:::solución
1200. En R, `svydesign()` lo sabe. `lm()` con `weights` no calcula bien los errores de una encuesta.
:::
### Cuándo da lo mismo
Usa el teorema (b) para explicar en qué dos situaciones ponderar no cambia lo que esperas del promedio.
:::pista
¿Cuándo es cero una covarianza?
:::
:::solución
Cuando $\pi$ no varía, porque todos tenían la misma probabilidad. Y cuando varía sin relación con $y$: por ejemplo, si sobremuestreas un distrito cuyo gasto es igual al de los demás. En el segundo caso ponderar cuesta precisión sin corregir nada, pero solo lo sabes para las variables que ya mediste.
:::

## Cuándo no vale
- **Con cuotas en la última etapa** no hay probabilidades conocidas. El peso descansa en suponer que quienes aceptaron se parecen a los demás.
- **No recupera a quien no podía salir.** Si el distrito que más gasta no está en la lista, la Ciudad da 18.2 por más que ponderes.
- **No trae el error.** Para eso hacen falta los estratos y los conglomerados.
- **Pesos muy desiguales cuestan precisión:** ve [[desiguales|el costo de pesos desiguales]].

## Figura mismo-peso | Mismo peso, distinto error
Los cuatro diseños dan a cada hogar un peso de 9. Compara las montañas.

## En R
```r
zona <- data.frame(N = c(800000, 200000), n = c(600, 600), p = c(0.40, 0.60))
zona$w <- zona$N / zona$n
weighted.mean(zona$p, zona$n)            # 0.50
weighted.mean(zona$p, zona$n * zona$w)   # 0.44

library(survey)      # con una base real, el peso va junto con el diseño
d <- svydesign(ids = ~manzana, strata = ~estrato, weights = ~peso, data = base)
svymean(~aprueba, d)
```

## Para el informe
"Los resultados se ponderaron por el inverso de la probabilidad de selección, porque la zona B fue sobremuestreada."

## Dónde leerlo
- @lohr(2.4) introduce los pesos con la muestra simple. @lohr(3.3) los usa con estratos.
- La ficha técnica de la ENAHO define su factor básico de la misma manera, y luego lo ajusta.

## Explícalo sin mirar
1. Por qué el total ponderado acierta en promedio, con cualquier diseño.
1. Cuándo el promedio sin peso tiene sesgo y hacia dónde.
1. Por qué los pesos de cada etapa se multiplican.
1. Por qué pesos que suman un millón no dan un millón de encuestas.
