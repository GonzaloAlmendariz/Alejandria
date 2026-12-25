---
en: Will Rogers phenomenon, stage migration
simbolos: ["n_A", "n_B", "\\bar a", "\\bar b", "x"]
alias: [fenómeno de Will Rogers, Will Rogers, stage migration, migración de etapa, reclasificación, cambio de definición de una categoría, mejoraron los dos grupos, los dos promedios suben]
preguntas: ["¿Cómo suben los dos promedios si nadie mejoró?", "Cambiamos la definición de una categoría, ¿puedo comparar con el año pasado?"]
respuesta: "Si alguien pasa de un grupo a otro, los dos promedios pueden subir sin que nadie cambie. Ocurre cuando su valor está entre los dos promedios."
formula: |
  $$\n{1}{15\to16}\qquad\n{2}{6\to7.5}$$
  1 arriba | promedio del grupo A, que pierde a Rita
  2 abajo | promedio del grupo B, que la recibe
  lee | de quince a dieciséis en uno y de seis a siete punto cinco en el otro.
figura: cambio-de-grupo
apuesta:
  p: "Una alumna pasa del salón A al B. ¿Puede subir el promedio de los dos salones?"
  o: ["Sí", "No, si uno sube el otro baja", "Solo si ella mejora sus notas"]
  x: "Puede ser la peor de un salón y la mejor del otro."
confunde:
  - [promedio-grupo, "Ahí cambia cuánto pesa cada grupo en el total. Aquí cambia quién está en cada grupo."]
  - [deteccion-temprana, "**\"Mejoró en todas las etapas, así que mejoró.\"** Un examen más fino mueve casos de una etapa a otra y mejora las dos."]
---
## Notación
El salón A tiene notas 12, 14, 16 y 18. El salón B, 4, 6 y 8. Rita, que tiene 12, pasa de A a B.

- $n_A,\;n_B$ | **Cuántas personas hay** en cada grupo antes del cambio. | $4$ y $3$
- $\bar a,\;\bar b$ | **El promedio** de cada grupo antes del cambio. | $15$ y $6$
- $x$ | **El valor de quien se mueve.** | $12$

## Definición y supuestos
Una persona pasa del grupo A al B. Nada más cambia.

Se supone que:
1. En A hay al menos dos personas.
1. El valor $x$ es el mismo antes y después.

## Teorema
### a. El grupo que pierde a alguien
:::anota
$$\text{A pasa a }\;\bar a+\frac{\n{1}{\bar a-x}}{n_A-1}$$
1 arriba | sube si quien se va estaba bajo el promedio
:::
### b. El grupo que recibe
:::anota
$$\text{B pasa a }\;\bar b+\frac{\n{1}{x-\bar b}}{n_B+1}$$
1 arriba | sube si quien llega está sobre el promedio
:::
### c. Los dos a la vez
Los dos promedios suben si y solo si $\bar b<x<\bar a$. El promedio de todos juntos no cambia.

## Demostración
**El plan.** Se escribe la suma de cada grupo, se quita o agrega $x$ y se compara con el promedio anterior.

### 1. Quitar a alguien
La suma de A es $n_A\bar a$. Sin $x$, el promedio es
$$\frac{n_A\bar a-x}{n_A-1}=\frac{(n_A-1)\bar a+\bar a-x}{n_A-1}=\bar a+\frac{\bar a-x}{n_A-1}$$
**Queda probado (a).**
:::casas
$15+\dfrac{15-12}{3}=16$. En efecto, $(14+16+18)/3=16$.
:::
### 2. Agregar a alguien
Con $x$, la suma de B es $n_B\bar b+x$, entre $n_B+1$ personas:
$$\frac{n_B\bar b+x}{n_B+1}=\frac{(n_B+1)\bar b+x-\bar b}{n_B+1}=\bar b+\frac{x-\bar b}{n_B+1}$$
**Queda probado (b).**
:::casas
$6+\dfrac{12-6}{4}=7.5$. En efecto, $(4+6+8+12)/4=7.5$.
:::
### 3. Juntar los signos
A sube si $\bar a-x>0$ y B sube si $x-\bar b>0$. Las dos cosas juntas son $\bar b<x<\bar a$. La suma de todos y el número de personas son los mismos, así que el promedio general no se mueve. **Queda probado (c).**
:::casas
Doce está entre 6 y 15. El promedio de los siete alumnos es $78/7=11.1$, antes y después.
:::

## Un ejemplo resuelto
Una región clasifica sus hogares en "pobres" y "pobres extremos". Este año baja la línea de pobreza extrema, y algunos hogares pasan de extremos a pobres. Los ingresos no cambiaron. Son datos inventados, en soles por persona.

| | Pobres extremos | Pobres |
|:--|:--|:--|
| Año pasado | 100, 140, 180, 220 | 280, 320, 360 |
| Promedio | 160 | 320 |
| Este año | 100, 140, 180 | 220, 280, 320, 360 |
| Promedio | **140** | **295** |

:::anota
$$160+\frac{\n{1}{160-220}}{3}=140$$
1 arriba | se fue quien estaba sobre el promedio
:::

**Los dos grupos "empeoraron" y nadie perdió un sol.** Aquí quien se mueve va del grupo más pobre al menos pobre, y los dos promedios bajan. Si la línea hubiera subido, los dos habrían mejorado.

**Se rehace el año pasado con la definición nueva** antes de comparar. Si no se puede, se informa el total, que no depende de dónde se corta.

## Problemas
### Quien se va
Un grupo de 5 personas tiene promedio de 20. Se va una que tiene 10. ¿Cuál es el nuevo promedio?
:::respuesta 22.5 0.05
Correcto.
:::
:::si 18
Quitaste los 10 puntos y seguiste dividiendo entre 5.
:::
:::si 20
Eso pasaría si quien se va tuviera 20.
:::
:::pista
Quedan 90 puntos y 4 personas.
:::
:::solución
$90/4=22.5$. Con la parte (a): $20+10/4$.
:::
### Quien llega
Un grupo de 9 personas tiene promedio de 5. Llega una con 10. ¿Cuál es el nuevo promedio?
:::respuesta 5.5 0.02
Correcto.
:::
:::si 7.5
Promediaste 5 y 10, como si el grupo fuera una sola persona.
:::
:::si 6.1
Sumaste a la nueva y seguiste dividiendo entre 9.
:::
:::pista
$(45+10)/10$.
:::
:::solución
$55/10=5.5$.
:::
### Categorías nuevas
Una empresa cambia la regla de "cliente frecuente" de 10 a 8 compras al año. El gasto promedio baja en los frecuentes y también en los ocasionales. ¿Qué pasó?
:::opciones
- Puede que nadie haya cambiado su gasto :: Correcto. Los que pasaron gastaban más que los ocasionales y menos que los frecuentes.
- Las ventas cayeron en los dos segmentos :: Eso se ve en el total, no en los promedios de grupos que cambiaron.
- Hay un error, porque uno tendría que subir :: Los dos pueden bajar, si quien se mueve va hacia el grupo de promedio más alto.
:::
:::pista
¿Cuánto gastaban los clientes de 8 y 9 compras, frente a cada grupo?
:::
:::solución
Eran los mejores de un grupo y son los peores del otro. Se compara el gasto de todos los clientes juntos.
:::
### Cuándo es imposible
Demuestra que, si el grupo que recibe tenía un promedio igual o mayor que el que pierde, no pueden subir los dos.
:::pista
Usa la parte (c).
:::
:::solución
Para que suban los dos hace falta $\bar b<x$ y $x<\bar a$, y de ahí $\bar b<\bar a$. Si $\bar b\ge\bar a$, ningún $x$ cumple las dos cosas. Por eso el efecto necesita que la persona pase del grupo de promedio alto al de promedio bajo.
:::

## Cuándo no vale
- **Si además las personas cambiaron,** hay dos efectos mezclados. Se separan rehaciendo la clasificación con una sola regla.
- **Con la mediana** pasa algo parecido, sin una fórmula tan simple.
- **Si se compara el porcentaje de personas en cada grupo,** el cambio de regla se nota de inmediato. Conviene mostrarlo junto a los promedios.

## En R
```r
A <- c(12, 14, 16, 18); B <- c(4, 6, 8)
c(mean(A), mean(B), mean(c(A, B)))                   # 15, 6 y 11.1
A2 <- A[A != 12]; B2 <- c(B, 12)
c(mean(A2), mean(B2), mean(c(A2, B2)))               # 16, 7.5 y 11.1
```

## Para el informe
"La definición de pobreza extrema cambió este año. Las cifras del año pasado se recalcularon con la nueva definición, y con ella el ingreso promedio de los dos grupos no varió."

## Dónde leerlo
Un <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8127271/" target="_blank" rel="noreferrer">artículo abierto</a> lo aplica a las etapas del cáncer de mama, donde un examen más fino mejora la cifra de las dos etapas. En inglés.

## Explícalo sin mirar
1. Quién tiene que moverse para que suban los dos.
1. Qué cifra no cambia nunca.
1. Qué se hace cuando cambia una definición.
:::modelo Quién tiene que moverse para que suban los dos.
Alguien que está bajo el promedio de su grupo y sobre el promedio del grupo al que llega. Al irse, su grupo pierde a uno de los bajos y sube. Al llegar, el otro gana a uno de los altos y sube también.
- Bajo en el grupo que deja.
- Alto en el grupo al que llega.
- Nadie cambió su valor.
falta | Creer que la suma de todos también subió.
:::
