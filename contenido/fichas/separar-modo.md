---
en: mixed-mode surveys, selection and measurement effects
simbolos: [D, S, M, w]
alias: [mezcla de modos, modos mixtos, encuesta mixta, efecto de medición, efecto de selección, mixed mode, mixed-mode, cambio de modo]
preguntas: ["¿Puedo juntar entrevistas telefónicas y por internet?", "¿El cambio es real o es porque cambié de modo?", "¿Cómo separo quién contesta de cómo contesta?"]
respuesta: "Es partir en dos la diferencia entre modos: quiénes eligieron cada uno, y cuánto cambia la respuesta de una misma persona según el medio."
formula: |
  $$\n{1}{D}=\n{2}{S}+\n{3}{M}$$
  1 abajo | internet menos teléfono, como sale
  2 arriba | son personas distintas
  3 abajo | las mismas contestan distinto
  lee | la diferencia que ves es la de las personas más la del medio.
figura: separar-modo
apuesta:
  p: "Por internet 14 % declara un consumo y por teléfono 8 %. Cada persona eligió su modo. ¿Cuánto de esos 6 puntos se debe al medio?"
  o: ["No se puede saber", "Los 6", "3"]
  x: "Quizá quienes eligieron internet consumen más. Con esos dos números no se distingue una cosa de la otra."
confunde:
  - [modo, "**\"Ofrecer varios modos siempre mejora la encuesta.\"** Es falso. Llega a más gente, y a cambio mezcla dos maneras de medir. La ficha sobre el modo dice qué cambia con cada medio. Esta, cómo saber cuánto."]
---
## Notación
Son seis personas. Cada una tiene dos respuestas posibles: la que daría por teléfono y la que daría por internet. Los números son las copas al mes que declararía.

| | Eligió | Por teléfono | Por internet |
|:--|:--|--:|--:|
| Ana | Teléfono | 2 | 3 |
| Beto | Teléfono | 4 | 5 |
| Carla | Teléfono | 3 | 4 |
| Dina | Internet | 5 | 7 |
| Elio | Internet | 7 | 8 |
| Flor | Internet | 6 | 9 |

- $Y_T,\ Y_I$ | **Las dos respuestas posibles** de una persona: por teléfono y por internet. En la práctica se ve una sola. | $5$ y $7$, en Dina
- $D$ | **La diferencia que se ve:** promedio de quienes contestaron por internet menos el de quienes contestaron por teléfono. | $8-3=5$
- $S$ | **Selección.** Cuánto difieren los dos grupos si a todos se les preguntara por teléfono. | $6-3=3$
- $M$ | **Medición.** Cuánto cambia la respuesta de quienes eligieron internet, por usar ese medio. | $8-6=2$
- $w$ | **Qué parte de la muestra** contesta por internet. | $\tfrac12$

### Símbolos de fichas anteriores
- $E(\,\cdot\mid\text{internet})$ | **El promedio** de quienes eligieron internet. |

:::anota
$$M=\frac{(\n{1}{7}-\n{2}{5})+(8-7)+(9-6)}3=2$$
1 arriba | Dina por internet
2 abajo | Dina por teléfono
:::

## Definición y supuestos
Se toma un modo como **referencia**. Aquí es el teléfono. No quiere decir que sea el que acierta: es el que se mantuvo hasta ahora, o con el que se quiere comparar.

Se supone que:
1. Cada persona tiene una respuesta en cada modo, y la suya no cambia por el modo que usen otras.
1. La pregunta y sus opciones son las mismas en los dos.

## Teorema
### a. La diferencia se parte en dos
:::anota
$$D=\n{1}{S}+\n{2}{M}$$
1 abajo | quiénes son
2 arriba | cómo se midió
:::
### b. Con el modo sorteado queda solo la medición
:::anota
$$E(D)=\n{1}{\bar M}$$
1 abajo | promedio de $Y_I-Y_T$ entre todos
:::
### c. En una encuesta mixta, el promedio se mueve con la mezcla
:::anota
$$\bar y_{\text{mixta}}=\n{1}{\bar y_T}+\n{2}{w}\,M$$
1 abajo | todos por teléfono
2 arriba | la parte por internet
:::

## Demostración
**El plan.** Se suma y se resta una cantidad que no se ve: lo que habrían dicho por teléfono quienes eligieron internet. Es la misma maniobra que separa el efecto de un programa del sesgo de selección.

### 1. Sumar y restar lo que no se ve
:::anota
$$D=\underbrace{E(Y_I\mid\text{i})-\n{1}{E(Y_T\mid\text{i})}}_{M}+\underbrace{\n{2}{E(Y_T\mid\text{i})}-E(Y_T\mid\text{t})}_{S}$$
1 abajo | se resta
2 arriba | y se suma lo mismo
:::
La letra i marca a quienes eligieron internet, y la t, a quienes eligieron teléfono. El primer par son las mismas personas con dos medios. El segundo son personas distintas con el mismo medio. **Queda probado (a).**
:::usa contrafactual
Cada persona tiene dos respuestas posibles y se observa una.
:::
:::cuenta En las seis personas
$(8-6)+(6-3)=2+3=5$.
:::
### 2. Si el modo se sortea
El sorteo no mira quién es cada persona. En promedio, los dos grupos habrían dicho lo mismo por teléfono, y $S$ vale cero. Lo que queda es el promedio de $Y_I-Y_T$ entre todas. **Queda probado (b).**
:::usa sorteo
Con sorteo, la diferencia de promedios no se desvía del efecto promedio.
:::
:::cuenta En las seis personas
Las diferencias son 1, 1, 1, 2, 1 y 3: promedio 1.5. Entre los 20 sorteos posibles de tres y tres, la diferencia promedio también es 1.5.
:::
### 3. El promedio de la encuesta mixta
Quienes eligieron teléfono contestan $Y_T$. Los demás, que son una parte $w$, contestan $Y_T$ más su cambio. Al promediar, ese cambio entra con peso $w$. **Queda probado (c).**
:::usa promedio-grupo ficha
El promedio general es el de cada grupo por su peso.
:::
:::cuenta En las seis personas
La mixta da $\tfrac{9+24}6=5.5$. Todos por teléfono darían $\tfrac{27}6=4.5$. La diferencia es $\tfrac12\cdot2=1$.
:::

## Un ejemplo resuelto
Son datos inventados. En una encuesta, el 60 % contestó por teléfono y el 40 % por internet. Declara un consumo el 8 % de los primeros y el 14 % de los segundos. En una prueba aparte se sorteó el modo, y por internet salieron 4 puntos más.
:::anota
$$\n{1}{14-8}=\n{2}{4}+2$$
1 abajo | lo que se ve
2 arriba | lo que salió en la prueba
:::
**Cuatro puntos son del medio y dos, de las personas.** Aquí se supone que el efecto de la prueba vale también para quienes eligieron internet.

**Para comparar con el año pasado,** cuando todo fue por teléfono, se quita la parte del medio:
:::anota
$$0.6\cdot8+0.4\cdot(\n{1}{14-4})=8.8\,\%$$
1 abajo | lo que habrían dicho por teléfono
:::
El promedio sin corregir es 10.4 %. Los 1.6 puntos de más son $0.4\cdot4$.

## Problemas
### Parte que se debe a las personas
Por internet la satisfacción sale 9 puntos más baja que cara a cara. En una prueba con el modo sorteado sale 5 puntos más baja. ¿Cuántos puntos se deben a que contestaron personas distintas?
:::respuesta 4 puntos
Correcto.
:::
:::si 5
Esa es la parte del medio, la que midió la prueba.
:::
:::si 14
Los sumaste. Los 9 puntos ya incluyen las dos partes.
:::
:::pista
$9=S+5$.
:::
:::solución
$$9-5=4$$
:::
### Más respuestas por internet
Contestar por internet sube una respuesta 6 puntos. La parte de la muestra que lo usa pasa de 20 a 70 %. Si nadie cambió de opinión, ¿cuántos puntos sube el resultado?
:::respuesta 3 puntos
Correcto.
:::
:::si 6
Eso subiría si todos pasaran de teléfono a internet.
:::
:::si 4.2
Usaste el 70 % completo. Un 20 % ya contestaba así el año anterior.
:::
:::pista
¿Cuánto cambió la mezcla?
:::
:::solución
$$(0.70-0.20)\cdot6=3$$
Una encuesta que cada año recibe más respuestas por internet muestra una tendencia aunque nada cambie.
:::
### Manera de separar las dos partes
¿Cuál permite saber cuánto se debe al medio?
:::opciones
- Sortear el modo entre una parte de la muestra :: Correcto. El sorteo deja grupos parecidos, y lo que queda es el medio.
- Ponderar para que los dos grupos tengan la misma edad y sexo :: Ayuda con lo que se midió. Quienes eligen internet pueden diferir en otras cosas.
- Aumentar la muestra de los dos :: Da la misma mezcla con menos azar.
:::
:::pista
¿Qué haría que los dos grupos fueran comparables?
:::
:::solución
La primera. Si no se pudo, la ponderación es un intento, y se dice qué supone.
:::
### Modo más cercano a la verdad
Por internet, 14 % declara que bebe todos los días. Por teléfono, 8 %, con el modo sorteado. ¿Qué cifra está más cerca de la verdad?
:::opciones
- Es probable que la de internet, y el sorteo por sí solo no lo prueba :: Correcto. Frente a una persona se calla lo que da vergüenza. Esa es una razón de afuera; el sorteo solo mide la diferencia.
- La de teléfono, porque era la referencia :: La referencia es con quién se compara, no quién acierta.
- El promedio, 11 % :: Promediar dos medidas no las corrige.
:::
:::pista
¿Qué compara el sorteo del modo?
:::
:::solución
La primera. Para saber quién acierta haría falta un dato externo, como un registro.
:::

## Cuándo no vale
- **El efecto del medio no es uno solo.** Cambia con la pregunta: casi nulo en la edad, grande en lo delicado. Se mide en las preguntas que importan.
- **La prueba con sorteo mide a quienes aceptan cualquiera de los dos modos.** Quien no tiene internet no está ahí.
- **Diseñar para celular y leer por teléfono** cambia la pregunta. Una lista larga se ve completa en la pantalla y se olvida al oírla.
- **Corregir agrega error.** La corrección sale de una prueba con su propio margen. Si el efecto es chico, conviene avisar y no corregir.

## En R
```r
tel <- c(2, 4, 3, 5, 7, 6); int <- c(3, 5, 4, 7, 8, 9); elige_int <- c(0, 0, 0, 1, 1, 1) == 1
D <- mean(int[elige_int]) - mean(tel[!elige_int])
S <- mean(tel[elige_int]) - mean(tel[!elige_int])
M <- mean((int - tel)[elige_int])
c(D = D, S = S, M = M)                                                 # 5 3 2
sorteos <- combn(6, 3, function(i) mean(int[i]) - mean(tel[-i]))
c(con_sorteo = mean(sorteos), efecto = mean(int - tel))                # 1.5 1.5
```

## Para el informe
:::anota
"El {1:40 % de las entrevistas se hizo por internet}. En una prueba con el modo asignado al azar, ese medio subió la respuesta en 4 puntos. {2:Descontado ese efecto, el resultado comparable con 2025 es 8.8 %}."
1 arriba | la mezcla, siempre a la vista
2 abajo | qué se corrigió y para qué
:::

## Dónde leerlo
- <a href="https://documentserver.uhasselt.be/bitstream/1942/16746/1/jos-2014-0001.pdf" target="_blank" rel="noreferrer">Vannieuwenhuyze y otros (2014), Journal of Official Statistics</a>, abierto y en inglés. Define las dos partes y muestra cuánto depende el resultado de los supuestos cuando no hubo sorteo.

## Explícalo sin mirar
1. Por qué la diferencia entre dos modos mezcla dos cosas.
1. Qué cantidad se suma y se resta en la demostración, y por qué nadie la vio.
1. Qué hace el sorteo con la parte de la selección.
1. Por qué una encuesta mixta puede mostrar una tendencia que no existe.
:::modelo Por qué una encuesta mixta puede mostrar una tendencia que no existe.
Si por internet la gente contesta distinto, el promedio depende de qué parte contestó por ahí. Cuando esa parte crece cada año, el promedio se mueve aunque nadie haya cambiado de opinión.
- El medio cambia la respuesta de una misma persona.
- La parte que usa ese medio cambia de un año a otro.
- El movimiento es el cambio en la mezcla por el efecto del medio.
falta | Decir solo que contestan personas distintas. Aquí el promedio se mueve aunque sean las mismas.
:::
