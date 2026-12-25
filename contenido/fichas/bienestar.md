---
en: subjective well-being, life satisfaction
simbolos: [k, p]
alias: [bienestar subjetivo, satisfacción con la vida, felicidad, escalera de Cantril, calidad de vida, life satisfaction, subjective well-being]
preguntas: ["¿Cómo se mide la felicidad?", "¿Dónde pongo la pregunta de satisfacción con la vida?", "¿Basta con el promedio?"]
respuesta: "Es lo que una persona dice de su propia vida, casi siempre en una escala de 0 a 10. El resultado cambia con lo que se preguntó justo antes."
formula: |
  $$\bar y=\sum_{k=0}^{10}\n{1}{k}\,\n{2}{p_k}$$
  1 abajo | la nota, de 0 a 10
  2 arriba | qué parte puso esa nota
  lee | cada nota por la parte de la gente que la puso, y se suma.
figura: bienestar
confunde:
  - [orden-preguntas, "**\"La gente sabe qué tan bien está, así que el orden no importa.\"** Es falso. Es una pregunta difícil, y quien contesta usa lo que tiene en la cabeza en ese momento. Por eso esta pregunta es de las que más sufren el efecto del orden."]
---
## La idea
Hay tres maneras de preguntar, y miden cosas distintas:

- **Evaluación:** "¿Qué tan satisfecho está con su vida en general?", de 0 a 10. Piensa en todo.
- **Emociones:** "¿Cuánta tristeza sintió ayer?". Habla de un día.
- **Sentido:** "¿Siente que lo que hace vale la pena?".

El dinero se nota más en la primera que en la segunda. No se cambian de nombre: "felicidad" en un titular suele ser la primera.

**El lugar de la pregunta.** En 2009, una encuestadora de Estados Unidos sorteó a quién le preguntaba antes por la política del país. A la mitad que contestó eso primero, la nota de su vida le salió **0.67 puntos más baja**, desde una base de 6.45. El estudio comparó esa caída con la que produjo la crisis financiera. Casi toda venía de quienes estaban descontentos con el rumbo del país.

**Qué hacer:** ponerla al inicio, justo después de los datos básicos, y siempre en el mismo sitio en todas las rondas.

**El promedio no alcanza.** Dos distritos con la misma nota pueden ser muy distintos. Se muestra también qué parte puso 4 o menos.

## Un ejemplo resuelto
Son datos inventados, con el porcentaje que puso cada nota:

| Nota | 2 | 4 | 5 | 6 | 7 | 8 | 9 | Promedio |
|:--|--:|--:|--:|--:|--:|--:|--:|--:|
| Distrito A | | | 10 | 40 | 40 | 10 | | 6.5 |
| Distrito B | 10 | 20 | | | 30 | 20 | 20 | 6.5 |

:::anota
$$\n{1}{2\cdot0.1+4\cdot0.2}+\n{2}{7\cdot0.3+8\cdot0.2+9\cdot0.2}=6.5$$
1 abajo | tres de cada diez están mal
2 arriba | y el resto lo compensa
:::
**El promedio es el mismo, y en B el 30 % puso 4 o menos.** En A, nadie.

## Problemas
### Promedio de las notas
Diez personas ponen 2, 5, 5, 6, 7, 7, 8, 8, 8 y 10. ¿Cuál es el promedio?
:::respuesta 6.6
Correcto.
:::
:::si 7
Esa es la mediana: la nota del medio. La nota de 2 baja el promedio.
:::
:::si 8
Esa es la que más se repite.
:::
:::pista
Suman 66.
:::
:::solución
$$\frac{2+5+5+6+7+7+8+8+8+10}{10}=\frac{66}{10}=6.6$$
:::
### Caída entre dos rondas
La satisfacción baja de 6.8 a 6.2. En la segunda ronda se agregó un bloque sobre la delincuencia, justo antes de esa pregunta. ¿Qué concluyes?
:::opciones
- No se puede saber si bajó la satisfacción o fue el orden :: Correcto. La caída es del tamaño que otro estudio encontró solo por cambiar la pregunta anterior.
- La delincuencia bajó la satisfacción de la gente :: Pudo hacerlo la delincuencia, o pudo hacerlo hablar de ella un minuto antes.
- Bajó, porque la muestra es grande :: El tamaño reduce el azar. Un cambio de cuestionario afecta igual a todos.
:::
:::pista
¿Qué más cambió entre las dos rondas?
:::
:::solución
La primera. Una salida es sortear el orden en la ronda siguiente: la mitad con el bloque antes y la mitad después.
:::

## Cuándo no vale
- **Comparar países con cuidado.** La gente usa la escala de maneras distintas, y en algunos lugares casi nadie pone los extremos.
- **En persona se contesta más alto** que por internet. No se mezclan modos sin medir esa diferencia. Ve [[modo|modo y encuestador]].
- **Un programa bueno puede no moverla.** Las notas dependen de muchas cosas, y la gente se acostumbra. Conviene medir también lo que el programa toca de cerca.
- **Preguntar a cuatro personas del mismo hogar** no son cuatro datos sueltos. Se parecen.
- **La nota no es un termómetro.** Pasar de 3 a 4 puede no ser lo mismo que pasar de 8 a 9.

## En R
```r
k <- 0:10
A <- c(0, 0, 0, 0, 0, 10, 40, 40, 10, 0, 0) / 100
B <- c(0, 0, 10, 0, 20, 0, 0, 30, 20, 20, 0) / 100
rbind(promedio = c(sum(k * A), sum(k * B)), hasta4 = c(sum(A[k <= 4]), sum(B[k <= 4])))  # 6.5 6.5; 0 0.3
```

## Para el informe
:::anota
"La satisfacción con la vida es de {1:6.5 en una escala de 0 a 10, y el 30 % puso 4 o menos}. {2:La pregunta se hizo al inicio, en el mismo lugar que en la ronda anterior}."
1 arriba | promedio y parte que está mal
2 abajo | lo que permite comparar
:::

## Dónde leerlo
- <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5679282" target="_blank" rel="noreferrer">El efecto de las preguntas políticas</a>, abierto y en inglés. El experimento de 2009.
- <a href="https://www.ncbi.nlm.nih.gov/books/NBK179225/" target="_blank" rel="noreferrer">Academias Nacionales de Estados Unidos (2013)</a>, abierto y en inglés. Distingue las tres medidas y trae los textos que usan la OCDE y el Reino Unido.
