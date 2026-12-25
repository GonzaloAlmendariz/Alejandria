---
en: Kitagawa decomposition, rate and composition effects
simbolos: ["Δt", "Δc"]
alias: [descomposición de Kitagawa, efecto composición, efecto tasa, descomposición de una diferencia, descomponer un cambio, decomposition of a difference between rates]
preguntas: ["¿La pobreza bajó o cambió la gente que vive aquí?", "¿Cuánto de la diferencia se debe a que hay más población rural?"]
respuesta: "Parte la diferencia entre dos tasas en dos: lo que viene de tener otra mezcla de gente y lo que viene de tasas distintas en grupos iguales."
formula: |
  $$T_A-T_B=\sum_k\n{1}{\bar c_k}\,\n{2}{\Delta t_k}+\sum_k\n{3}{\bar t_k}\,\n{4}{\Delta c_k}$$
  1 arriba | peso promedio del grupo en los dos lugares
  2 abajo | diferencia de tasas en ese grupo
  3 arriba | tasa promedio del grupo
  4 abajo | diferencia en cuánta gente hay
  lee | la diferencia es la suma de peso promedio por cambio de tasa, más tasa promedio por cambio de peso.
figura: kitagawa
calculadora: kitagawa
apuesta:
  p: "En una región bajó la pobreza urbana y bajó la rural. ¿Puede haber subido la pobreza total?"
  o: ["Sí, si creció mucho la parte más pobre", "No, nunca", "Solo si hubo un error"]
  x: "El total también depende de cuánta gente hay en cada zona."
confunde:
  - [did, "**\"La parte de composición es el efecto de la migración.\"** Es falso como afirmación causal. Es una cuenta que reparte una diferencia, y no dice qué la produjo."]
  - [ajuste-edad, "Ajustar compara los dos lugares con la misma mezcla y dice cuánto queda. Descomponer dice además cuánto venía de la mezcla."]
---
## Notación
Pobreza en dos regiones, por zona, con datos inventados.
- $k$ | **El grupo.** | urbano y rural
- $c_k$ | **La composición:** la parte de la gente que está en ese grupo. | región A: $0.4$ y $0.6$
- $t_k$ | **La tasa** dentro del grupo. | región A: $20\,\%$ y $55\,\%$
- $T$ | **La tasa total,** $\sum c_kt_k$. | A: $41\,\%$; B: $21\,\%$
- $\Delta c_k$, $\Delta t_k$ | **Las diferencias,** A menos B. | rural: $0.4$ y $10$ puntos
- $\bar c_k$, $\bar t_k$ | **Los promedios** de A y B. | rural: $0.4$ y $50\,\%$

## Definición y supuestos
La tasa total depende de dos cosas: cuánta gente hay en cada grupo y qué tasa tiene cada uno.
:::anota
$$T=\sum_k\n{1}{c_k}\,\n{2}{t_k}$$
1 arriba | la mezcla
2 abajo | lo que pasa dentro
:::

Hace falta que:
1. Cada persona esté en un solo grupo, y que las $c_k$ sumen 1 en cada lugar.
1. Los grupos se definan igual en los dos.
1. En los dos lugares haya gente en todos los grupos.

No supone nada sobre causas.

## Teorema
### a. Dos partes exactas
:::anota
$$T_A-T_B=\n{1}{\sum\bar c_k\,\Delta t_k}+\n{2}{\sum\bar t_k\,\Delta c_k}$$
1 abajo | por tasas distintas
2 abajo | por mezcla distinta
:::
### b. Tomando a B como punto de partida
:::anota
$$T_A-T_B=\sum c_k^B\Delta t_k+\sum t_k^B\Delta c_k+\n{1}{\sum\Delta c_k\Delta t_k}$$
1 abajo | interacción: las dos cosas cambian a la vez
:::
### c. Las partes de cada grupo
Sumar una misma cantidad a todas las tasas no cambia la parte de composición total, pero sí la que se atribuye a cada grupo.

## Demostración
**El plan.** (a) y (b) son maneras de escribir una diferencia de productos, $ct-c't'$. En (b) se parte de B y se deja que cada factor cambie. En (a) se usan los puntos medios, y la interacción se reparte a mitades. (c) sale de que las diferencias de composición suman cero.

### 1. Diferencia de dos productos
Para un grupo, con $c_A=c_B+\Delta c$ y $t_A=t_B+\Delta t$:
:::anota
$$c_At_A-c_Bt_B=c_B\Delta t+t_B\Delta c+\n{1}{\Delta c\,\Delta t}$$
1 abajo | la esquina del rectángulo
:::

Se suma sobre los grupos. **Queda probado (b).**
:::cuenta Grupo rural
$c_B=0.2$ y $t_B=45$; en A son 0.6 y 55. $0.2\cdot10+45\cdot0.4+0.4\cdot10=2+18+4=24$, y $0.6\cdot55-0.2\cdot45=24$.
:::
### 2. Los puntos medios
$c_B=\bar c-\tfrac12\Delta c$ y $t_B=\bar t-\tfrac12\Delta t$. Al reemplazarlos en el paso 1:
:::anota
$$\bar c\,\Delta t+\bar t\,\Delta c\;\n{1}{-\tfrac12\Delta c\Delta t-\tfrac12\Delta c\Delta t+\Delta c\Delta t}$$
1 abajo | se cancela
:::

La mitad de la interacción pasó a cada parte. **Queda probado (a).**
:::nota Con un rectángulo
La mezcla es la base y la tasa, la altura. Si crecen las dos, el área nueva son dos franjas y una esquina. La esquina es la interacción.
:::
:::cuenta Grupo rural otra vez
$\bar c=0.4$ y $\bar t=50$: $0.4\cdot10+50\cdot0.4=4+20=24$.
:::
### 3. Diferencias que suman cero
En cada lugar las $c_k$ suman 1, así que $\sum\Delta c_k=0$. Si todas las tasas suben $h$, el total de composición cambia en $h\sum\Delta c_k=0$. La parte de un solo grupo, $\bar t_k\Delta c_k$, sí cambia en $h\Delta c_k$. **Queda probado (c).**
:::usa sumatorias
Una constante sale de la suma.
:::
:::cuenta Consecuencia
Lo urbano "aporta" $17.5\cdot(-0.4)=-7$ y lo rural, $20$. Medido como "no pobres" los aportes son otros. Solo el total de 13 puntos se puede leer.
:::

## Un ejemplo resuelto
| | Región A: parte | Pobreza | Región B: parte | Pobreza |
|:--|--:|--:|--:|--:|
| Urbano | 40 % | 20 % | 80 % | 15 % |
| Rural | 60 % | 55 % | 20 % | 45 % |
| Total | | 41 % | | 21 % |

La diferencia es de 20 puntos.
:::anota
$$\n{1}{0.6\cdot5+0.4\cdot10}=7,\qquad\n{2}{17.5\cdot(-0.4)+50\cdot0.4}=13$$
1 abajo | por tasas más altas en cada zona
2 abajo | por tener más población rural
:::

El 65 % de la diferencia viene de que A es más rural. Si las dos tuvieran la misma mezcla, quedarían 7 puntos.

Con B como punto de partida saldrían 6, 12 y 2 de interacción. Ninguna de las dos formas es más correcta. Se dice cuál se usó.

## Problemas
### Parte por composición
Dos colegios. En A, el 70 % trabaja además de estudiar; en B, el 30 %. En los dos, repite el 20 % de los que trabajan y el 5 % de los demás. ¿Cuántos puntos de diferencia en repitencia hay?
:::respuesta 6 puntos
Correcto.
:::
:::si 15
Esa es la diferencia entre los que trabajan y los que no. Falta multiplicarla por cuánto cambia la mezcla.
:::
:::pista
$(0.7-0.3)\times(20-5)$.
:::
:::solución
$15.5-9.5=6$ puntos, y todos son de composición: las tasas de cada grupo son iguales.
:::
### Parte por tasas
La mezcla promedio es 0.5 y 0.5. La tasa del primer grupo bajó 4 puntos y la del segundo subió 10. ¿Cuántos puntos aportan las tasas?
:::respuesta 3 puntos
Correcto.
:::
:::si 7
Sumaste los dos cambios sin el signo y sacaste el promedio.
:::
:::si 6
Falta multiplicar cada cambio por el peso de su grupo.
:::
:::pista
$0.5\times(-4)+0.5\times10$.
:::
:::solución
$-2+5=3$. Un promedio puede esconder cambios en sentidos contrarios: conviene mostrar los dos.
:::
### Interacción
Partiendo de B: por tasas, 6 puntos; por composición, 12; interacción, 2. ¿Cuánto da la parte por composición con promedios?
:::respuesta 13 puntos
Correcto.
:::
:::si 14
Le diste toda la interacción. Se reparte en mitades.
:::
:::pista
La mitad de la interacción va a cada parte.
:::
:::solución
$12+1=13$, y las tasas quedan en $6+1=7$.
:::
### Lectura de una descomposición
"El 65 % de la brecha se debe a la ruralidad. Si la población se mudara a la ciudad, la brecha bajaría 65 %." ¿Qué falla?
:::opciones
- Supone que quien se muda tendría la pobreza de los urbanos de hoy :: Correcto. Quienes migran son distintos, y la ciudad también cambiaría.
- Nada, es lo que dice el cálculo :: El cálculo reparte una diferencia que ya existe. No simula una mudanza.
- El porcentaje, porque falta la interacción :: Con promedios la interacción ya está repartida.
:::
:::pista
¿Qué queda fijo en la cuenta y qué cambiaría en la realidad?
:::
:::solución
La descomposición dice dónde mirar. Una frase correcta es: "65 % de la brecha corresponde a que en A vive más gente en zona rural".
:::
### Tasas que bajan y total que sube
Da un ejemplo en que la tasa baje en los dos grupos y el total suba. Muestra con la fórmula qué condición hace falta.
:::pista
La parte por tasas es negativa. ¿Cuánto debe valer la otra?
:::
:::solución
Hace falta que $\sum\bar t_k\Delta c_k$ sea mayor que lo que bajan las tasas. Antes: 80 % urbano con 15 % de pobreza y 20 % rural con 45 %, total 21 %. Después: mitad y mitad, con 13 % y 42 %, total 27.5 %. Las tasas aportan $-0.65\cdot2-0.35\cdot3=-2.35$ y la mezcla $43.5\cdot0.3-14\cdot0.3=8.85$. Suman 6.5.
:::

## Cuándo no vale
- **Como prueba de una causa.** Reparte una diferencia, no explica por qué hay más gente en un grupo.
- **Depende de los grupos que se elijan.** Con urbano y rural sale una composición. Con edad y educación sale otra.
- **Las partes de cada categoría no se leen sueltas,** solo el total de la composición.
- **Con una encuesta, cada parte tiene error.** Se calcula con réplicas o con remuestreo. Una parte de 2 puntos puede ser azar.
- **En una planilla,** la misma cuenta separa la brecha de sueldos: [[caso-brecha]].
- **La misma cuenta separa si un promedio subió porque cada sector mejoró o porque la gente cambió de sector:** [[productividad-sectores]].

## En R
```r
ca <- c(.4, .6); ta <- c(20, 55); cb <- c(.8, .2); tb <- c(15, 45)
c(tasas = sum((ca + cb) / 2 * (ta - tb)), mezcla = sum((ta + tb) / 2 * (ca - cb)))   # 7 13
c(sum(cb * (ta - tb)), sum(tb * (ca - cb)), sum((ca - cb) * (ta - tb)))              # 6 12 2
```

## Para el informe
"La pobreza es 20 puntos mayor en la región A. De ellos, 13 corresponden a que tiene más población rural y 7 a que la pobreza es mayor en cada zona. Es un reparto descriptivo de la diferencia, con los promedios de las dos regiones como pesos."

## Dónde leerlo
<a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12074319/" target="_blank" rel="noreferrer">Oaxaca-Blinder meets Kitagawa: What is the link?</a>, en inglés: las dos partes, los pesos de referencia y su relación con la descomposición por regresión.

## Explícalo sin mirar
1. Cuáles son las dos partes y qué dice cada una.
1. De dónde sale la interacción.
1. Por qué no es un efecto causal.
1. Cómo puede subir el total si bajan todas las tasas.
:::modelo Cómo puede subir el total si bajan todas las tasas.
El total es un promedio de las tasas, con la gente de cada grupo como peso. Si crece mucho el grupo que tenía la tasa más alta, el promedio se acerca a él aunque ese grupo haya mejorado. La parte por tasas sale negativa, y la parte por composición, positiva y más grande.
- El total promedia con la gente de cada grupo.
- La mezcla puede moverse hacia el grupo con la tasa más alta.
- Las dos partes van con signos contrarios.
falta | Decir que en ese caso el programa fracasó, sin mirar los grupos.
:::
