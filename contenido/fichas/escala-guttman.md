---
en: Guttman scale, scalogram, coefficient of reproducibility
simbolos: []
alias: [escalograma, escala acumulativa, guttman, coeficiente de reproducibilidad, preguntas escalonadas, guttman scale, scalogram]
preguntas: ["¿Estas preguntas forman una escalera?", "¿El total dice qué contestó cada persona?"]
respuesta: "Es un grupo de preguntas ordenadas de fácil a difícil. Quien dice sí a una difícil dice sí a las anteriores, y entonces el total cuenta todo lo que contestó."
formula: |
  $$R=1-\frac{\n{1}{e}}{\n{2}{c}}$$
  1 arriba | respuestas que no siguen la escalera
  2 abajo | todas las respuestas
  lee | la reproducibilidad es uno menos los errores entre el total de respuestas.
figura: escala-guttman
confunde:
  - [fiabilidad, "**\"Con 0.90 de reproducibilidad la escala es buena.\"** Es falso si casi todos contestan igual: el número sale alto solo. En la otra ficha se mira si las preguntas se parecen. Aquí, si van en orden."]
---
## La idea
Se quiere medir cuánto participa la gente en su barrio. Se pregunta si firmó una carta, si fue a una reunión, si trabajó en una faena, si organizó algo y si fue dirigente. **Cada paso cuesta más.** Quien fue dirigente casi seguro hizo lo demás.

Si el orden se cumple, **el total alcanza.** Un 3 quiere decir: firmó, fue y trabajó. En una suma común, un 3 pueden ser tres cosas cualesquiera.

**Nadie cumple el orden perfecto.** Se cuentan los errores: para cada persona se escribe la fila que le tocaría según su total, y se ve cuántas respuestas difieren. Con 0.90 o más se suele aceptar.

**Ese 0.90 hay que compararlo.** Si a una pregunta el 95 % dice que sí, se acierta 95 de 100 respondiendo siempre "sí". El promedio de esos aciertos fáciles es el **mínimo**. Una escala vale por lo que pasa de ahí.

## Un ejemplo resuelto
Son datos inventados, de ocho vecinos:

| | Firmó | Reunión | Faena | Organizó | Dirigente | Total | Errores |
|---|:-:|:-:|:-:|:-:|:-:|--:|--:|
| 1 | Sí | Sí | Sí | Sí | Sí | 5 | 0 |
| 2 | Sí | Sí | Sí | Sí | No | 4 | 0 |
| 3 | Sí | Sí | Sí | No | No | 3 | 0 |
| 4 | Sí | Sí | No | Sí | No | 3 | 2 |
| 5 | Sí | Sí | No | No | No | 2 | 0 |
| 6 | Sí | No | Sí | No | No | 2 | 2 |
| 7 | Sí | No | No | No | No | 1 | 0 |
| 8 | No | No | No | No | No | 0 | 0 |

:::anota
$$1-\frac{\n{1}{4}}{\n{2}{40}}=0.90$$
1 arriba | dos en la fila 4 y dos en la 6
2 abajo | ocho personas por cinco preguntas
:::
**El mínimo es 0.70.** Dicen que sí el 87.5, 62.5, 50, 37.5 y 12.5 %. Respondiendo siempre lo más común se acierta 87.5, 62.5, 50, 62.5 y 87.5 %: en promedio, 70 %.

**De los 30 puntos que faltaban, la escalera explica 20.** Son dos tercios. Se suele pedir más de 0.60.

## Problemas
### Reproducibilidad
Se hicieron 4 preguntas a 30 personas. Hay 12 respuestas fuera de orden. ¿Cuánto vale la reproducibilidad?
:::respuesta 0.9
Correcto.
:::
:::si 0.6
Dividiste entre las personas. Va el total de respuestas, 120.
:::
:::si 0.1
Esa es la parte de errores.
:::
:::pista
$1-12/120$.
:::
:::solución
$$1-\frac{12}{4\cdot30}=0.90$$
:::
### Mínimo que sale solo
A cuatro preguntas dicen que sí el 90, 80, 50 y 20 %. ¿Qué porcentaje se acierta, en promedio, respondiendo siempre lo más común?
:::respuesta 75
Correcto. Una reproducibilidad de 0.80 aquí diría muy poco.
:::
:::si 60
Promediaste los "sí". En la última, lo más común es "no", con 80 %.
:::
:::si 90
Ese es solo el de la primera.
:::
:::pista
$90$, $80$, $50$ y $80$.
:::
:::solución
$$\frac{90+80+50+80}4=75$$
:::
### El orden cambia
En los hombres, "organizó" es más difícil que "trabajó en una faena". En las mujeres es al revés. ¿Qué se hace?
:::opciones
- No sumar en una sola escala, o reemplazar una de las dos preguntas :: Correcto. Un 3 querría decir cosas distintas en cada grupo.
- Usar el orden promedio :: En ningún grupo se cumpliría.
- Nada, si la reproducibilidad pasa de 0.90 en total :: El total puede esconder que falla en un grupo.
:::
:::pista
¿Qué contó una mujer con total 3?
:::
:::solución
La primera. El cambio de orden también es un hallazgo: dice qué le cuesta más a cada grupo.
:::

## Cuándo no vale
- **Preguntas sin orden.** Síntomas, gustos u opiniones no forman una escalera.
- **El orden se buscó en los datos.** Probar todos los órdenes y quedarse con el mejor siempre mejora el número. Se comprueba con otra muestra.
- **Probabilidades en lugar de escalones.** Casi siempre es más realista que lo difícil sea menos probable, y no imposible. Eso hace la [[respuesta-item|teoría de respuesta al ítem]].

## En R
```r
x <- rbind(c(1,1,1,1,1), c(1,1,1,1,0), c(1,1,1,0,0), c(1,1,0,1,0),
           c(1,1,0,0,0), c(1,0,1,0,0), c(1,0,0,0,0), c(0,0,0,0,0))
ideal <- t(sapply(rowSums(x), function(s) as.numeric(1:5 <= s)))
R <- 1 - mean(x != ideal)
minimo <- mean(pmax(colMeans(x), 1 - colMeans(x)))
round(c(R, minimo, (R - minimo) / (1 - minimo)), 2)       # 0.90 0.70 0.67
```

## Para el informe
:::anota
"Las cinco acciones forman {1:una escala de participación de 0 a 5}, {2:con una reproducibilidad de 0.90 frente a un mínimo de 0.70}. {3:Un puntaje de 3 indica que la persona firmó, asistió y trabajó en una faena}."
1 arriba | qué mide
2 abajo | los dos números juntos
3 abajo | cómo se lee un total
:::

## Dónde leerlo
- <a href="https://en.wikipedia.org/wiki/Guttman_scale" target="_blank" rel="noreferrer">Wikipedia, escala de Guttman</a>, abierto, en inglés. La definición y lo que se confunde con ella.
- <a href="https://www.rasch.org/rmt/rmt142e.htm" target="_blank" rel="noreferrer">Linacre, coeficientes de Guttman</a>, abierto, en inglés. Las cuentas, los límites que se usan y por qué al autor no le convencen.
