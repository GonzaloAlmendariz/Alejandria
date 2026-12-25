---
en: McNemar test, paired proportions
simbolos: ["b", "c"]
alias: [prueba de McNemar, McNemar test, proporciones pareadas, paired proportions, pares discordantes, discordant pairs, sí o no antes y después]
preguntas: ["Pregunté sí o no a las mismas personas dos veces. ¿Cambió el porcentaje?", "¿Por qué no sirve el chi cuadrado con un antes y después?"]
respuesta: "Con las mismas personas antes y después, solo informan quienes cambiaron de respuesta. Se compara cuántos pasaron a sí con cuántos pasaron a no."
formula: |
  $$\chi^2=\frac{(\n{1}{64}-\n{2}{36})^2}{\n{3}{64+36}}=7.84$$
  1 arriba | pasaron de no a sí
  2 arriba | pasaron de sí a no
  3 abajo | todos los que cambiaron
  lee | sesenta y cuatro menos treinta y seis, al cuadrado, entre cien: siete punto ocho cuatro.
figura: mcnemar
calculadora: mcnemar
apuesta:
  p: "De 400 personas entrevistadas dos veces, 300 respondieron igual en las dos. ¿Qué aportan esas 300 a saber si el porcentaje cambió?"
  o: ["Nada sobre la dirección del cambio", "La mayor parte de la información", "Lo mismo que las otras 100"]
  x: "Quien respondió igual suma lo mismo en los dos porcentajes, y se cancela al restar."
confunde:
  - [ji, "**\"Es una tabla de 2 por 2, así que va el chi cuadrado.\"** Ese pregunta si las dos respuestas están relacionadas. Entre un antes y un después lo están casi siempre. Aquí se pregunta si el porcentaje cambió."]
  - [kappa, "La tabla es la misma. Kappa mide cuánto coinciden las dos respuestas, y McNemar, si una dice sí más que la otra."]
---
## Notación
400 personas respondieron dos veces si separan su basura, antes y después de una campaña. Son datos inventados.

| | Después sí | Después no |
|:--|--:|--:|
| Antes sí | 120 | 36 |
| Antes no | 64 | 180 |

- $b$ | **Los que pasaron de no a sí.** | $64$
- $c$ | **Los que pasaron de sí a no.** | $36$
- $\hat p_1,\;\hat p_2$ | **El porcentaje de síes** antes y después. | $39\,\%$ y $46\,\%$
- $m$ | **Los que cambiaron,** $b+c$. | $100$
- $d_i$ | **El cambio de la persona $i$:** 1, 0 o −1. |

### Símbolos de fichas anteriores
- $n$ | **Las personas.** | $400$
- $\chi^2$ | **La distancia al cuadrado** a lo que se esperaría sin cambio. |
- $z$ | **La misma distancia,** en errores estándar. |
- $\text{EE}$ | **El error estándar.** |

## Definición y supuestos
Los que cambiaron se llaman **pares discordantes.** Si la campaña no movió nada, cada uno pudo cambiar hacia un lado o hacia el otro con la misma probabilidad.

Se supone que:
1. Cada persona respondió las dos veces.
1. Las personas son independientes entre sí. Las dos respuestas de una misma persona no lo son.
1. Para usar la $\chi^2$, $m$ es mayor que unos 25. Si no, se usa la binomial exacta.

## Teorema
### a. La diferencia solo depende de los que cambiaron
:::anota
$$\hat p_2-\hat p_1=\frac{\n{1}{b-c}}{n}$$
1 arriba | los que respondieron igual se cancelan
:::
### b. La prueba
Si no hay cambio, $z=(b-c)/\sqrt{b+c}$ sigue de cerca una normal, y $z^2$ es la $\chi^2$ de McNemar.
### c. El error de la diferencia
$$\text{EE}=\frac1n\sqrt{b+c-\frac{(b-c)^2}{n}}$$

## Demostración
**El plan.** Se escribe el cambio de cada persona como un número. El porcentaje cambia lo que cambia su promedio, y todo lo demás es la fórmula de siempre.

### 1. Los que no cambiaron se cancelan
Los síes de antes son los 120 más $c$. Los de después, los 120 más $b$. Al restar, los 120 desaparecen. **Queda probado (a).**
:::cuenta La campaña
$184/400-156/400=28/400=7$ puntos.
:::
### 2. Sin cambio, es una moneda
Entre los $m$ que cambiaron, $b$ es la cantidad de caras en $m$ monedas iguales. Su promedio es $m/2$ y su desviación, $\sqrt{m}/2$. Entonces
:::anota
$$z=\frac{b-m/2}{\sqrt m/2}=\frac{2b-m}{\sqrt m}=\frac{\n{1}{b-c}}{\sqrt{b+c}}$$
1 arriba | porque $m=b+c$
:::
**Queda probado (b).**
:::usa binomial
La cantidad de caras en $m$ tiros tiene varianza $m\cdot0.5\cdot0.5$.
:::
:::cuenta La campaña
$28/\sqrt{100}=2.8$, y $2.8^2=7.84$.
:::
### 3. El error, con o sin cambio
El cambio $d_i$ vale 1 en $b$ personas, −1 en $c$ y 0 en las demás. Su promedio es $(b-c)/n$. El promedio de sus cuadrados es $(b+c)/n$. La varianza es lo segundo menos lo primero al cuadrado, y se divide entre $n$ por ser un promedio. **Queda probado (c).**
:::usa error-estandar
El error de un promedio es la desviación entre la raíz de $n$.
:::
:::cuenta La campaña
$\sqrt{100-784/400}/400=\sqrt{98.04}/400=0.0248$. Son 2.5 puntos.
:::

## Un ejemplo resuelto
Separaban su basura 39 % antes y 46 % después: 7 puntos más.

:::anota
$$7\pm1.96\cdot\n{1}{2.48}=\n{2}{2.1\text{ a }11.9}$$
1 arriba | el error, en puntos
2 abajo | el intervalo no incluye 0
:::

**Con la tabla equivocada.** Si se tratan como dos encuestas de 400 personas distintas, el error es de 3.5 puntos y el intervalo va de 0.2 a 13.8. Se desperdicia que eran las mismas.

**En momios** la cuenta es la más corta de todas: $64/36=1.78$. Por cada persona que dejó de separar, 1.78 empezaron.

**Un aviso.** Que el porcentaje subiera no dice que fue por la campaña. No hay grupo de comparación.

## Problemas
### Prueba con pocos cambios
De 250 personas, 40 pasaron de no a sí y 24 de sí a no. ¿Cuánto vale la $\chi^2$ de McNemar?
:::respuesta 4 0.02
Correcto. Pasa de 3.84, por poco.
:::
:::si 1.02
Dividiste entre las 250. Se divide entre las 64 que cambiaron.
:::
:::si 2
Esa es $z$. Falta elevar al cuadrado.
:::
:::pista
$(40-24)^2/(40+24)$.
:::
:::solución
$256/64=4$.
:::
### Cambio en puntos
De 500 personas, 90 pasaron de no a sí y 60 de sí a no. ¿Cuántos puntos porcentuales subió el sí?
:::respuesta 6 0.05 puntos
Correcto.
:::
:::si 18
Esos son los que pasaron a sí. Faltan los que se fueron.
:::
:::si 20
Dividiste entre los 150 que cambiaron. El porcentaje es de las 500.
:::
:::pista
$(90-60)/500$.
:::
:::solución
$30/500=6$ puntos.
:::
### Dos preguntas en la misma encuesta
A las mismas 800 personas se les pregunta si confían en el alcalde y si confían en el gobernador. Se quiere saber si uno tiene más confianza que el otro. ¿Sirve McNemar?
:::opciones
- Sí, porque cada persona contestó las dos :: Correcto. Informan quienes confían en uno y no en el otro.
- No, porque no hay un antes y un después :: Lo que importa es que sean las mismas personas, no el tiempo.
- No, va la comparación de dos porcentajes :: Esa supone dos muestras distintas.
:::
:::pista
¿Qué hace que dos respuestas estén pareadas?
:::
:::solución
$b$ son quienes confían solo en el alcalde y $c$, solo en el gobernador. También sirve para dos encuestadores que calificaron los mismos hogares.
:::
### Acuerdo total
Demuestra que si $b=c$, los dos porcentajes son iguales, aunque muchas personas hayan cambiado.
:::pista
Usa (a).
:::
:::solución
$\hat p_2-\hat p_1=(b-c)/n=0$. Pueden haber cambiado 10 o 1000: si los que entran igualan a los que salen, el total no se mueve. Por eso conviene informar también cuántos cambiaron.
:::

## Cuándo no vale
- **Con menos de 25 cambios** se usa la binomial exacta sobre $b$ y $b+c$. Con 5 cambios o menos, ni siquiera un resultado de todos hacia un lado baja de 0.05.
- **Con tres o más mediciones** está la prueba Q de Cochran, o un modelo [[multinivel]].
- **Si mucha gente faltó la segunda vez,** los que quedan pueden ser los más interesados: [[perdidos]].
- **En una encuesta por manzanas,** las personas de una manzana se parecen. Se usa la diferencia $d_i$ con el diseño: [[promedio-grupo]].
- **Si el par es un caso con su control,** los pares distintos dan también la razón de momios: [[pares-casos]].

## En R
```r
tabla <- matrix(c(120, 64, 36, 180), 2)          # filas: antes; columnas: después
mcnemar.test(tabla, correct = FALSE)             # 7.84, p = 0.005
binom.test(64, 64 + 36)$p.value                  # exacta: 0.0066
b <- 64; c <- 36; n <- 400
100 * ((b - c) / n + c(-1.96, 1.96) * sqrt(b + c - (b - c)^2 / n) / n)   # 2.1 a 11.9
```

## Para el informe
"Separaba su basura el 39 % antes de la campaña y el 46 % después, 7 puntos más (IC 95 %: 2.1 a 11.9; n = 400, las mismas personas). Cambió de respuesta la cuarta parte."

## Dónde leerlo
<a href="https://en.wikipedia.org/wiki/McNemar%27s_test" target="_blank" rel="noreferrer">Wikipedia</a> compara la versión común, la exacta y la intermedia, y dice cuál se comporta mejor con pocos cambios. En inglés.

## Explícalo sin mirar
1. Por qué quienes respondieron igual no informan.
1. Qué tiene que ver la prueba con una moneda.
1. Qué sale mal al usar la comparación de dos encuestas.
:::modelo Por qué quienes respondieron igual no informan.
La diferencia entre los dos porcentajes es la resta de dos conteos. Quien dijo que sí las dos veces está en los dos, y al restar desaparece. Quien dijo que no las dos veces no está en ninguno. Solo quedan los que cambiaron, y lo que importa es si van más hacia un lado que hacia el otro.
- Suman igual en las dos mediciones.
- Al restar se cancelan.
- Importa la dirección de los que cambiaron.
falta | Decir que se deben borrar de la base. Siguen contando en el porcentaje.
:::
