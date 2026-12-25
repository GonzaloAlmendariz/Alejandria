---
en: repeated blood pressure measurements
simbolos: ["σ_b", "σ_w"]
alias: [presión arterial, hipertensión, varias tomas de presión, tensiómetro, tomas repetidas, medir la presión en casa, blood pressure, hypertension prevalence]
preguntas: ["¿Cuántas veces se toma la presión en un estudio?", "¿Por qué sale más hipertensión con una sola toma?"]
respuesta: "La presión sube y baja de un minuto a otro. Con una sola toma, más gente pasa el límite por casualidad. Promediar varias acerca el porcentaje al verdadero."
formula: |
  $$V(\bar y_k)=\n{1}{\sigma_b^2}+\n{2}{\frac{\sigma_w^2}k}$$
  1 abajo | lo que cambia de una persona a otra
  2 arriba | lo que cambia en una misma persona
  lee | con k tomas por persona, el vaivén de cada una se divide entre k.
figura: presion-tomas
apuesta:
  p: "Un distrito tiene una presión promedio de 120. Se mide a todos una vez y sale que 9 % pasa de 140. Si se promediaran tres tomas por persona, ¿qué saldría?"
  o: ["Menos de 9 %", "Lo mismo, 9 %", "Más de 9 %"]
  x: "Algunos pasaron de 140 solo en ese momento. Al promediar, muchos vuelven a su nivel de siempre."
confunde:
  - [regresion-media, "**\"Bajó el porcentaje en la segunda visita: la charla sirvió.\"** Es falso: baja aunque no se haga nada. La otra ficha sigue a los que salieron altos. Aquí se mira a toda la población y qué porcentaje pasa un límite."]
---
## Notación
Se mide la presión máxima de los adultos de un distrito, en milímetros de mercurio. Son datos inventados.

- $T_i$ | **Nivel habitual de la persona $i$.** Es lo que se quiere saber. | $120$ en promedio
- $e_{ij}$ | **Vaivén de la toma $j$:** el susto, la caminata, el aparato. | $+8$, $-5$
- $y_{ij}$ | **Lo que marca el aparato** en esa toma. | $T_i+e_{ij}$
- $k$ | **Cuántas tomas** se promedian por persona. | $1$ o $3$
- $\bar y_k$ | **Promedio de las $k$ tomas** de una persona. |
- $\bar e_k$ | **Promedio de los $k$ vaivenes** de una persona. |
- $\sigma_b$ | **Cuánto cambia el nivel** de una persona a otra. | $12$
- $\sigma_w$ | **Cuánto cambia una misma persona** entre tomas. | $9$
- $L$ | **Límite** desde el que se cuenta un caso. | $140$

### Símbolos de fichas anteriores
- $\mu$ | **Promedio de toda la población.** | $120$
- $\Phi$ | **Área a la izquierda** de un valor en la curva normal. | $\Phi(1.33)=0.909$

## Definición y supuestos
$$y_{ij}=T_i+e_{ij}$$
1. **El vaivén promedia cero.** Las tomas se equivocan hacia arriba y hacia abajo por igual.
1. **Las tomas son independientes** entre sí y del nivel de la persona.
1. Para la parte (c), el nivel y el vaivén siguen la curva normal.

El primer supuesto falla con la primera toma, que suele salir alta. Por eso muchos estudios la descartan.

## Teorema
### a. El promedio no cambia
Con una toma o con diez, la media de la población es $\mu$.
### b. La dispersión sí
:::anota
$$V(\bar y_k)=\n{1}{\sigma_b^2}+\n{2}{\sigma_w^2/k}$$
1 abajo | no baja con más tomas
2 arriba | esta parte sí
:::
### c. El porcentaje de casos se exagera
Si el límite está por encima de la media, el porcentaje que lo pasa es mayor que el verdadero, y baja con cada toma que se agrega.

## Demostración
**El plan.** Se escribe el promedio de las tomas como nivel más vaivén promedio. Para (a) y (b) se toma la esperanza y la varianza de esa suma. Para (c) se mira a cuántas desviaciones estándar queda el límite.

### 1. El promedio de una persona
Al promediar $k$ tomas, el nivel se repite y sale igual. Queda:
$$\bar y_k=T_i+\bar e_k$$
:::usa sumatorias ficha
El promedio de un número que se repite es ese número.
:::
:::cuenta Una persona de nivel 130
Marca 138, 126 y 129. El promedio es $131$: su nivel, 130, más un vaivén promedio de 1.
:::
### 2. La media
La esperanza de una suma es la suma de las esperanzas, y el vaivén promedia cero:
$$E(\bar y_k)=\mu+0$$
**Queda probado (a).**
:::usa esperanza ficha
La esperanza de una suma es la suma de las esperanzas.
:::
:::cuenta En el distrito
$120$ con una toma y $120$ con tres.
:::
### 3. La varianza
El nivel y el vaivén son independientes, así que sus varianzas se suman. La varianza de un promedio de $k$ vaivenes independientes es $\sigma_w^2/k$:
:::anota
$$V(\bar y_k)=\n{1}{V(T_i)}+\n{2}{V(\bar e_k)}=\sigma_b^2+\frac{\sigma_w^2}k$$
1 abajo | entre personas
2 abajo | dentro de cada una
:::
**Queda probado (b).**
:::usa var-combinacion ficha
Si dos cantidades son independientes, la varianza de su suma es la suma de sus varianzas.
:::
:::cuenta Con una y con tres tomas
$144+81=225$, desviación estándar $15$. Con tres, $144+27=171$, desviación estándar $13.1$.
:::
### 4. Los que pasan el límite
La suma de dos normales es normal. El porcentaje que pasa $L$ depende de a cuántas desviaciones estándar está de la media:
:::anota
$$P(\bar y_k>L)=1-\Phi\Bigl(\frac{\n{1}{L-\mu}}{\n{2}{\sqrt{V(\bar y_k)}}}\Bigr)$$
1 arriba | positivo si el límite está sobre la media
2 abajo | más tomas, menor
:::
Más tomas achican lo de abajo. La división crece, el límite queda más lejos y el porcentaje baja. El valor verdadero usa $\sigma_b$, que es menor que cualquier $\sqrt{V(\bar y_k)}$, así que siempre queda por debajo. **Queda probado (c).**
:::usa normal ficha
En una curva normal, el área a la derecha de un punto depende solo de su distancia a la media en desviaciones estándar.
:::
:::cuenta En el distrito
Una toma: $20/15=1.33$, y pasa el $9.1\,\%$. Tres: $20/13.1=1.53$, y pasa el $6.3\,\%$. Con el nivel verdadero: $20/12=1.67$, y pasa el $4.8\,\%$.
:::

## Un ejemplo resuelto
Con los números del distrito:

| Tomas por persona | Desviación estándar | Pasan de 140 |
|:--|--:|--:|
| 1 | 15.0 | 9.1 % |
| 2 | 13.6 | 7.0 % |
| 3 | 13.1 | 6.3 % |
| Infinitas | 12.0 | 4.8 % |

**Con una toma se cuenta casi el doble de casos.** La segunda ayuda mucho y las siguientes, cada vez menos.

**En India** una encuesta nacional de 2015 y 2016 tomó tres veces la presión. Con la primera, la hipertensión salía 63 % más alta que con el promedio de la segunda y la tercera. Entre una y otras, la presión máxima bajaba 3.6 milímetros en promedio. Ahí se suman las dos causas: el vaivén y una primera toma alta.

**Otro día cambia otra vez.** En Seychelles, 33.8 % salió hipertenso en una visita. Al volver a medir a los altos días después, quedó 29.5 %.

## Problemas
### Dispersión con cuatro tomas
Entre personas la desviación estándar es 10. En una misma persona es 8. Se promedian cuatro tomas. ¿Cuál es la desviación estándar de los promedios?
:::respuesta 10.8 0.05
Correcto.
:::
:::si 12.8
Esa es la de una sola toma. Falta dividir 64 entre 4.
:::
:::si 10.2
Dividiste entre 16. La varianza se divide entre $k$, no entre su cuadrado.
:::
:::pista
$100+64/4$ y raíz.
:::
:::solución
$$\sqrt{100+16}=10.8$$
:::
### Porcentaje sobre el límite
La media es 125, y la desviación estándar de los promedios, 10. Siguen la curva normal. ¿Qué porcentaje pasa de 140?
:::respuesta 6.7 0.1
Correcto.
:::
:::si 93.3
Ese es el porcentaje que queda por debajo.
:::
:::si 15
Eso son los milímetros de distancia entre la media y el límite.
:::
:::pista
El límite está a 1.5 desviaciones estándar.
:::
:::solución
$$1-\Phi(1.5)=0.067$$
:::
### Tomas que hacen falta
Entre personas la varianza es 144 y dentro de cada una, 81. Se quiere que la parte de las tomas sea como mucho 14.4, la décima parte de la varianza entre personas. ¿Cuántas tomas se necesitan?
:::respuesta 6
Correcto. Pocas encuestas llegan a tantas: con dos o tres se gana casi todo.
:::
:::si 5
Con cinco la parte de las tomas es 16.2. Se redondea hacia arriba.
:::
:::si 5.6
Las tomas son enteras. Se redondea hacia arriba.
:::
:::pista
$81/k\le14.4$.
:::
:::solución
$$81/14.4=5.6$$
Se redondea a 6.
:::
### Dos encuestas con tomas distintas
En 2022 se tomó la presión una vez y salió 9 % sobre el límite. En 2026 se promediaron tres tomas y salió 6 %. ¿Qué se escribe?
:::opciones
- Que no se puede hablar de una baja: cambió la forma de medir :: Correcto. Se puede recalcular 2026 con su primera toma y comparar eso.
- Que la hipertensión bajó un tercio :: Una baja así aparece solo por pasar de una toma a tres.
- Que 2022 estuvo mal y se descarta :: Sirve para compararse con otra encuesta de una toma.
:::
:::pista
¿Qué pasa con el porcentaje cuando solo se agregan tomas?
:::
:::solución
La primera. La base de 2026 guarda las tres tomas, y con la primera se puede hacer una comparación pareja.
:::

## Cuándo no vale
- **Para saber si una persona es hipertensa.** Eso lo decide un profesional con mediciones de varios días. La encuesta da un porcentaje de "presión elevada ese día".
- **El límite está por debajo de la media.** Entonces una toma da de menos, por la misma cuenta.
- **El aparato está mal calibrado o la manga queda chica.** Ese error es igual en todas las tomas, y promediar no lo quita.
- **Quien toma medicinas sale con presión normal.** Se pregunta por el tratamiento y se suma como caso.

## En R
```r
pasa <- function(k, b = 12, w = 9) 100 * (1 - pnorm((140 - 120) / sqrt(b^2 + w^2 / k)))
round(c(pasa(1), pasa(2), pasa(3), pasa(Inf)), 1)                               # 9.1 7.0 6.3 4.8
round(c(sqrt(100 + 64 / 4), 100 * (1 - pnorm(1.5)), 81 / 14.4), 1)              # 10.8 6.7 5.6
```

## Para el informe
:::anota
"El {1:6 % de los adultos tuvo presión elevada el día de la visita}, {2:con el promedio de la segunda y la tercera toma}. {3:Incluye a quienes toman medicinas para la presión}."
1 arriba | ese día, sin hablar de diagnóstico
2 abajo | cuántas y cuáles tomas
3 abajo | qué cuenta como caso
:::

## Dónde leerlo
- <a href="https://www.nature.com/articles/s41371-019-0200-4" target="_blank" rel="noreferrer">Estudio sobre la primera toma en India</a>, resumen abierto. El 63 % de diferencia.
- <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7765379/" target="_blank" rel="noreferrer">Estudio de Seychelles y revisión</a>, abierto. Qué cambia con una segunda visita.
- <a href="https://www.who.int/docs/default-source/ncds/ncd-surveillance/steps/part1.pdf" target="_blank" rel="noreferrer">OMS, manual de las encuestas STEPS</a>, abierto. El límite de 140 sobre 90.

## Explícalo sin mirar
1. Por qué el promedio no cambia y el porcentaje sí.
1. Qué parte de la varianza baja con más tomas.
1. Por qué una toma da más casos.
1. Qué revisar antes de comparar dos encuestas.
:::modelo Por qué una toma da más casos.
La presión de cada persona sube y baja. Con una sola toma se mezcla su nivel con ese vaivén.
- Los números quedan más dispersos que los niveles verdaderos.
- Hay mucha más gente un poco por debajo del límite que por encima.
- Entonces son más los que lo cruzan hacia arriba por casualidad que los que lo cruzan hacia abajo.
falta | Decir qué hacer: promediar varias tomas, y no comparar encuestas con distinto número de tomas.
:::
