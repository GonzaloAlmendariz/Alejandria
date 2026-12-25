---
en: current status estimation, mean duration of breastfeeding
simbolos: ["sₓ"]
alias: [duración de la lactancia, lactancia materna exclusiva, estado actual, duración promedio sin recuerdo, current status, breastfeeding duration]
preguntas: ["¿Cuánto dura la lactancia si no puedo preguntar por fechas?", "¿Cómo calculo una duración con una sola visita?"]
respuesta: "Se pregunta si el niño toma leche materna hoy, sin fechas. La parte que sigue a cada edad, sumada mes a mes, da la duración promedio."
formula: |
  $$\bar D=\sum_{x}\n{1}{a_x}\cdot\n{2}{s_x}$$
  1 abajo | meses que abarca cada grupo de edad
  2 arriba | parte que sigue tomando leche materna a esa edad
  lee | la duración promedio suma, edad por edad, los meses del grupo por la parte que sigue.
figura: duracion-lactancia
apuesta:
  p: "En Etiopía, el 52 % de los menores de seis meses tomaba solo leche materna. ¿Qué parte llega así hasta los seis meses?"
  o: ["Cerca del 23 %", "El 52 %", "Más del 52 %"]
  x: "El 52 % junta a recién nacidos, que casi todos siguen, con niños de cinco meses, que son muchos menos."
confunde:
  - [supervivencia, "**\"Si el 52 % de los menores de seis meses toma solo leche materna, el 52 % llega a los seis meses.\"** Es falso: ese porcentaje mezcla edades. La otra ficha usa cuándo empezó y terminó cada caso. Esta solo necesita saber cómo está cada niño hoy."]
---
## Notación
Cuatro niños inventados. Tomaron leche materna 1, 2, 2 y 3 meses.

- $D$ | **Duración,** en meses. | $1,2,2,3$
- $x$ | **Edad del niño,** en meses cumplidos. | $0,1,2,3$
- $s_x$ | **Parte que sigue a la edad $x$.** Es $P(D>x)$. | $1,\;0.75,\;0.25,\;0$
- $a_x$ | **Meses que abarca el grupo de edad.** | $1$
- $\bar D$ | **Duración promedio.** | $2$ meses
- $n_x$ | **Niños encuestados en ese grupo.** |
- $V$ | **Varianza** del promedio calculado. |

## Definición y supuestos
A una madre se le puede preguntar cuántos meses dio de lactar. Muchas contestan 6 o 12: la guía de las encuestas DHS advierte que las respuestas se amontonan en los múltiplos de 3 y de 6.

**La otra manera pregunta por hoy.** "¿Le está dando de lactar?" y la edad del niño. Con niños de todas las edades se arma la curva $s_x$.

Se supone:

1. La costumbre no cambió en los últimos años. Los de 20 meses y los de 2 pasan por lo mismo.
1. Los niños encuestados a cada edad se parecen a todos los de esa edad.
1. Dentro de un grupo de edad, la parte que sigue es pareja.

## Teorema
### a. Promedio como suma de los que siguen
:::anota
$$E(D)=\sum_{x\ge0}\n{1}{P(D>x)}$$
1 abajo | parte que pasa del mes $x$
:::
### b. Con el estado de hoy
Si se cumplen los supuestos, $\sum a_x\,s_x$ calcula la duración promedio sin preguntar fechas.
### c. Error estándar
Si los grupos de edad se sortean por separado:
:::anota
$$V=\sum_x \n{1}{a_x^2}\,\frac{s_x(1-s_x)}{\n{2}{n_x}}$$
1 arriba | grupos anchos pesan más
2 abajo | niños de ese grupo
:::

## Demostración
**El plan.** Una duración se cuenta mes por mes: un 1 por cada mes que el niño pasó. Al promediar esos unos entre los niños sale (a). Para (b) se reconoce que la encuesta mide justo esos promedios. Para (c) se suman varianzas.

### 1. Una duración como suma de unos
Quien tomó 3 meses pasó del mes 0, del 1 y del 2. Son tres unos:
$$D=\mathbf 1(D>0)+\mathbf 1(D>1)+\mathbf 1(D>2)+\dots$$
Aquí $\mathbf 1(\cdot)$ vale 1 si es cierto y 0 si no.
:::cuenta En los cuatro niños
El que tomó 2 meses: $1+1+0=2$.
:::
### 2. Promedio de cada uno
El promedio de una suma es la suma de los promedios, y el promedio de un uno o cero es la probabilidad de que sea uno. Queda $E(D)=\sum P(D>x)$. **Queda probado (a).**
:::usa esperanza a
La esperanza de una suma es la suma de las esperanzas.
:::
:::usa esperanza b
La esperanza de una indicadora es su probabilidad.
:::
:::cuenta En los cuatro niños
$1+0.75+0.25+0=2$. El promedio directo es $(1+2+2+3)/4=2$.
:::
### 3. Lo que ve la encuesta
Un niño de edad $x$ sigue tomando si su duración es mayor que $x$. Entre los de esa edad, la parte que sigue es entonces $P(D>x)$, siempre que la costumbre no haya cambiado. Si un grupo junta $a_x$ meses con la misma parte, esa parte se suma $a_x$ veces. **Queda probado (b).**
### 4. Varianza
Cada $s_x$ es un porcentaje de $n_x$ niños, con varianza $s_x(1-s_x)/n_x$. Multiplicar por $a_x$ multiplica la varianza por $a_x^2$, y las varianzas de grupos sorteados por separado se suman. **Queda probado (c).**
:::usa var-combinacion
La varianza de una suma con pesos lleva los pesos al cuadrado.
:::
:::cuenta En el ejemplo de abajo
$36\cdot0.7625/200=0.137$, y su raíz es 0.37 meses.
:::

## Un ejemplo resuelto
Son datos inventados: 200 niños en cada grupo de seis meses.

| Edad en meses | Sigue tomando |
|:--|--:|
| 0 a 5 | 0.95 |
| 6 a 11 | 0.90 |
| 12 a 17 | 0.70 |
| 18 a 23 | 0.40 |
| 24 a 29 | 0.15 |
| 30 a 35 | 0.05 |

:::anota
$$\bar D=\n{1}{6}\cdot(\n{2}{0.95+0.90+0.70+0.40+0.15+0.05})=18.9$$
1 abajo | meses por grupo
2 arriba | suma 3.15
:::
**La duración promedio es 18.9 meses, más o menos 0.7.**

**La mediana** es la edad a la que sigue la mitad. Entre el centro del tercer grupo (15 meses, 0.70) y el del cuarto (21 meses, 0.40) se cruza el 0.50:
$$15+6\cdot\frac{0.70-0.50}{0.70-0.40}=19$$

## Problemas
### Duración promedio con cuatro grupos
En grupos de tres meses, la parte que sigue es 0.9, 0.8, 0.5 y 0.2, y después nadie. ¿Cuántos meses dura en promedio?
:::respuesta 7.2
Correcto.
:::
:::si 2.4
Falta multiplicar por los tres meses de cada grupo.
:::
:::si 0.6
Promediaste las partes. Hay que sumarlas y multiplicar por los meses.
:::
:::pista
Las cuatro partes suman 2.4.
:::
:::solución
$$3\cdot(0.9+0.8+0.5+0.2)=7.2$$
:::
### Mediana entre dos grupos
En el grupo centrado en 9 meses sigue el 62 %, y en el centrado en 15, el 42 %. ¿A qué edad sigue la mitad?
:::respuesta 12.6
Correcto.
:::
:::si 12
Es el punto medio entre 9 y 15. El 50 % está más cerca de 42 que de 62.
:::
:::si 15
Ahí ya sigue menos de la mitad.
:::
:::pista
De 62 a 50 son 12 puntos, de los 20 que baja.
:::
:::solución
$$9+6\cdot\frac{62-50}{62-42}=12.6$$
:::
### Porcentaje de un grupo ancho
Entre los niños de 0, 1, 2, 3, 4 y 5 meses, toma solo leche materna el 80, 70, 60, 50, 40 y 30 %. Hay la misma cantidad de cada edad. ¿Qué porcentaje de los menores de seis meses toma solo leche materna?
:::respuesta 55
Correcto. Y a los cinco meses sigue apenas el 30 %.
:::
:::si 30
Ese es el de cinco meses. El indicador junta las seis edades.
:::
:::si 80
Ese es el de los recién nacidos.
:::
:::pista
El promedio de los seis.
:::
:::solución
$$\frac{80+70+60+50+40+30}{6}=55$$
:::
### Respuestas en 6 y en 12
Al preguntar cuántos meses dieron de lactar, el 40 % contesta exactamente 12. ¿Qué se hace?
:::opciones
- Usar si el niño toma hoy y su edad :: Correcto. Nadie tiene que recordar una fecha.
- Creerlo: el año es una edad natural para dejar :: Puede haber algo de eso, y también pasa con 6, 18 y 24. Es redondeo.
- Quitar a quienes contestan 12 :: Quitarías a mucha gente que dijo algo cercano a la verdad.
:::
:::pista
¿Qué se puede contestar sin hacer memoria?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **La costumbre está cambiando.** Si las madres de hoy dan de lactar más que las de hace dos años, la curva junta dos épocas.
- **La edad está mal.** Un error de un mes pesa mucho en los primeros seis.
- **Se corta la curva.** Las DHS miran hasta 36 meses. Si muchos siguen después, el promedio sale corto.
- **Se quiere saber de cada niño.** Esto da un promedio del grupo. Para comparar niños hacen falta sus fechas: [[supervivencia|curva de Kaplan-Meier]].

## En R
```r
s <- c(.95, .90, .70, .40, .15, .05); a <- 6; m <- 200
c(meses = sum(a * s), error = sqrt(sum(a^2 * s * (1 - s) / m)))     # 18.90 0.37
centro <- seq(3, 33, 6)
approx(s, centro, .5)$y                                             # 19
D <- c(1, 2, 2, 3); sum(sapply(0:3, function(x) mean(D > x)))       # 2
c(3 * sum(.9, .8, .5, .2), 9 + 6 * 12 / 20, mean(c(80, 70, 60, 50, 40, 30)))   # 7.2 12.6 55
```

## Para el informe
:::anota
"La lactancia dura {1:18.9 meses en promedio (± 0.7)}. Se calculó con {2:la parte de niños que tomaba leche materna el día de la encuesta}, por edad. {3:Supone que la costumbre no cambió en los últimos tres años}."
1 arriba | el resultado
2 abajo | sin memoria de fechas
3 abajo | lo que hay que creer
:::

## Dónde leerlo
- <a href="https://dhsprogram.com/Data/Guide-to-DHS-Statistics/Breastfeeding_and_Complementary_Feeding.htm" target="_blank" rel="noreferrer">Guía de estadísticas DHS, lactancia</a>, abierta y en inglés. Los grupos de edad y las dos cuentas.
- <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4168635" target="_blank" rel="noreferrer">Artículo sobre el indicador de lactancia exclusiva</a>, abierto y en inglés. El caso de Etiopía: 52 % y 23 %.

## Explícalo sin mirar
1. Por qué una duración es una suma de unos.
1. Qué se pregunta en la visita y qué no hace falta preguntar.
1. Por qué el 52 % no es la parte que llega a los seis meses.
1. Qué pasa si la costumbre está cambiando.
:::modelo Por qué el 52 % no es la parte que llega a los seis meses.
Porque ese porcentaje junta a niños de cero a cinco meses.
- Entre los recién nacidos casi todos siguen.
- Entre los de cinco meses siguen muchos menos.
- El 52 % es el promedio de esas edades, y la meta se mide al final.
falta | Decir qué número se necesita: la parte que sigue a los seis meses.
:::
