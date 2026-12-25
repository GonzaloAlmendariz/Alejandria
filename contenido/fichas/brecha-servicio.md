---
en: SERVQUAL, gap score, difference score reliability
simbolos: []
alias: [servqual, servperf, expectativa y percepción, calidad de servicio, calidad de la atención, brecha de servicio]
preguntas: ["¿Qué esperaba la gente y qué recibió?", "¿Conviene preguntar por lo que esperaban?"]
respuesta: "Se pregunta qué se esperaba de un servicio y qué se recibió, y se resta. La brecha dice dónde se falla, aunque la resta trae más ruido que cada nota."
formula: |
  $$B=\sum \n{1}{w_d}\,(\n{2}{P_d}-\n{3}{E_d})$$
  1 abajo | peso de cada aspecto
  2 arriba | lo recibido
  3 abajo | lo esperado
  lee | la brecha suma, aspecto por aspecto, lo recibido menos lo esperado, por su peso.
figura: brecha-servicio
confunde:
  - [importancia-desempeno, "**\"La nota más baja es el problema mayor.\"** Es falso si nadie esperaba más. La otra ficha cruza la nota con la importancia. Aquí la nota se compara con lo que la persona esperaba."]
---
## La idea
Un 5 en limpieza y un 5 en puntualidad parecen iguales. No lo son si de lo primero se esperaba 5 y de lo segundo, 7.

En un estudio de seguros las notas de los cinco aspectos fueron casi iguales, entre 4.8 y 5.4. Las brechas no: el local estaba en cero y cumplir lo prometido, en $-1.6$. **La nota sola no mostraba dónde estaba el problema.**

**El cuestionario conocido, SERVQUAL,** tiene 22 frases en cinco aspectos: cumplir lo prometido, rapidez, confianza que da el personal, trato y local. Se contesta dos veces, una por lo esperado y otra por lo recibido.

**Las críticas pesan:**

- **Casi todos esperan lo máximo.** En una aplicación el promedio de lo esperado fue 6.22 de 7. Si todos esperan lo mismo, restar no agrega nada.
- **Los cinco aspectos no siempre salen.** En otros servicios se juntan o se separan.
- **Contestar dos veces cansa** y confunde.
- **La resta trae el ruido de las dos notas.** Con notas igual de variables:

$$\text{fiabilidad de la resta}=\frac{\n{1}{\frac{r_P+r_E}{2}}-r_{PE}}{1-\n{2}{r_{PE}}}$$

$r_P$ y $r_E$ son la [[fiabilidad|fiabilidad]] de cada nota, y $r_{PE}$, la correlación entre las dos.

**Qué se suele hacer.** Se pregunta solo lo recibido, y una sola vez qué aspectos importan más. Lo esperado se pregunta cuando el objetivo es decidir dónde mejorar.

## Un ejemplo resuelto
Son datos inventados, en escala de 1 a 7, de una municipalidad.

| Aspecto | Peso | Esperado | Recibido | Brecha |
|:--|--:|--:|--:|--:|
| Cumplir lo prometido | 0.40 | 6.6 | 5.4 | −1.2 |
| Rapidez | 0.25 | 6.2 | 5.6 | −0.6 |
| Trato | 0.20 | 5.8 | 5.9 | 0.1 |
| Local | 0.15 | 4.5 | 5.3 | 0.8 |

:::anota
$$B=\n{1}{-0.48}-0.15+0.02+\n{2}{0.12}=-0.49$$
1 abajo | casi toda la brecha
2 arriba | mejor de lo que se esperaba
:::
**Las cuatro notas están entre 5.3 y 5.9.** Por la nota, el local sería lo primero por mejorar. Es el único donde la gente recibió bastante más de lo que esperaba.

## Problemas
### Brecha de un aspecto
De la rapidez se esperaba 6.5 y se recibió 5.2. ¿Cuántos puntos por debajo de lo esperado quedó?
:::respuesta 1.3
Correcto. La brecha se escribe $-1.3$.
:::
:::si 5.2
Esa es la nota recibida.
:::
:::si 0.8
Dividiste. La brecha es una resta.
:::
:::pista
$5.2-6.5$.
:::
:::solución
$$6.5-5.2=1.3$$
:::
### Ruido de una resta
Las dos notas tienen fiabilidad 0.80 y una correlación entre ellas de 0.60. ¿Qué fiabilidad tiene la resta?
:::respuesta 0.5
Correcto. Dos notas buenas dan una resta regular.
:::
:::si 0.8
Esa es la de cada nota.
:::
:::si 0.2
Falta dividir entre $1-0.60$.
:::
:::pista
$(0.80-0.60)/0.40$.
:::
:::solución
$$\frac{0.80-0.60}{1-0.60}=0.5$$
:::
### Expectativas por las nubes
En una encuesta, lo esperado sale entre 6.8 y 7 en todos los aspectos. ¿Qué agrega preguntarlo?
:::opciones
- Casi nada: la brecha ordena los aspectos igual que la nota :: Correcto. Se resta casi el mismo número a todos.
- Muestra que el servicio es malo :: Muestra que la gente espera lo máximo, como en casi toda encuesta.
- Hace más precisa la nota :: Restar otra medición agrega ruido.
:::
:::pista
¿Qué pasa si a todas las notas se les resta 7?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Lo esperado se pregunta después.** Quien ya recibió un mal servicio recuerda haber esperado otra cosa.
- **Se usa la brecha en una regresión.** Conviene poner las dos notas por separado y ver cuánto pesa cada una.
- **La gente no sabe qué esperar.** En un trámite que se hace una vez en la vida, lo esperado es un invento del momento.
- **La brecha es cero porque se espera poco.** Un servicio malo de siempre puede salir sin brecha.

## En R
```r
w <- c(.40, .25, .20, .15)
esperado <- c(6.6, 6.2, 5.8, 4.5)
recibido <- c(5.4, 5.6, 5.9, 5.3)
round(c(recibido - esperado, total = sum(w * (recibido - esperado))), 2)   # -1.20 -0.60 0.10 0.80 -0.49
resta <- function(rp, re, r) ((rp + re) / 2 - r) / (1 - r)
round(c(resta(.8, .8, .6), resta(.96, .94, .34)), 2)                       # 0.50 0.92
```

## Para el informe
:::anota
"Las notas fueron parecidas, entre 5.3 y 5.9 de 7. {1:La mayor distancia con lo esperado está en cumplir lo prometido}, con 1.2 puntos. {2:Lo esperado se preguntó antes de la atención}."
1 arriba | dónde se falla
2 abajo | para que no lo cambie la experiencia
:::

## Dónde leerlo
- <a href="https://scispace.com/pdf/servqual-review-critique-research-agenda-szdkb329ik.pdf" target="_blank" rel="noreferrer">Buttle (1996)</a>, en inglés. Las críticas a SERVQUAL, una por una, con cifras.
- <a href="https://core.ac.uk/download/210590594.pdf" target="_blank" rel="noreferrer">Parasuraman, Berry y Zeithaml (1993)</a>, abierto y en inglés. La respuesta de sus autores y el ejemplo de los seguros.
