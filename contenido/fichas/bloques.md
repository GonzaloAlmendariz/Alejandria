---
en: randomized block design
simbolos: ["Y_ij", "τ_i", "b_j", "σ_b²"]
alias: [diseño en bloques, experimento en bloques, bloques completos al azar, RCBD, randomized block design, bloquear, factor de molestia, nuisance factor, análisis de varianza de dos vías]
preguntas: ["¿Cómo comparo versiones si las oficinas son muy distintas entre sí?", "¿Para qué sirve probar todas las versiones en cada lugar?"]
respuesta: "Cada lugar prueba todas las versiones, en orden sorteado. Así lo que distingue a un lugar de otro sale de la comparación y queda solo lo que cambia dentro."
formula: |
  $$\operatorname{Var}(\bar Y_A-\bar Y_B)=\frac{\n{2}{2}\,\n{1}{\sigma^2}}{\n{3}{b}}$$
  1 arriba | lo que varía dentro de un mismo lugar
  2 abajo | una parte por cada versión
  3 abajo | los lugares, o bloques
  lee | la varianza de la diferencia es dos veces sigma cuadrado entre el número de bloques. Lo que varía entre lugares no aparece.
figura: bloques
apuesta:
  p: "Tres formularios se prueban en cuatro oficinas, unas rápidas y otras lentas. La misma tabla se analiza sin decir de qué oficina es cada dato. ¿Qué pasa con la diferencia entre formularios?"
  o: ["La diferencia es igual y su margen crece", "La diferencia cambia", "No pasa nada"]
  x: "El promedio de cada formulario no cambia. Lo que varían las oficinas entra en el error."
confunde:
  - [sorteo-estratos, "Allí se sortean personas a programa o control dentro de cada estrato, y el resultado se junta. Aquí cada lugar prueba todas las versiones, una vez cada una."]
  - [conglomerados, "**\"Bloque y conglomerado son lo mismo.\"** Es falso. En un bloque hay todas las versiones y se comparan por dentro. Un conglomerado sorteado recibe una sola, y su parecido interno quita información."]
  - [pareadas, "Es el mismo experimento con solo dos versiones."]
---
## Notación
Una entidad prueba tres formularios. Cada una de sus cuatro oficinas usa los tres, un día cada uno, en orden sorteado. Se anotan los minutos por trámite.

| Oficina | A | B | C | Promedio |
|:--|--:|--:|--:|--:|
| 1 | 5 | 5 | 8 | 6 |
| 2 | 7 | 10 | 13 | 10 |
| 3 | 12 | 15 | 15 | 14 |
| 4 | 16 | 18 | 20 | 18 |
| Promedio | 10 | 12 | 14 | 12 |

- $k$ | **Las versiones.** | $3$
- $b$ | **Los bloques,** aquí oficinas. | $4$
- $Y_{ij}$ | **El resultado de la versión $i$ en el bloque $j$.** | $Y_{C1}=8$
- $\tau_i$ | **Lo que suma o resta la versión $i$.** |
- $b_j$ | **Lo que suma o resta el bloque $j$.** Una oficina lenta suma en las tres versiones. |
- $\sigma_b^2$ | **La varianza entre bloques.** |

### Símbolos de fichas anteriores
- $\sigma^2$ | **La varianza de lo que no se explica,** dentro de un mismo bloque. |
- $\bar Y_A$ | **El promedio de la versión A** en todos los bloques. | $10$
- $\bar Y$ | **El promedio de todos los datos.** | $12$

## Definición y supuestos
:::anota
$$Y_{ij}=\mu+\n{1}{\tau_i}+\n{2}{b_j}+\n{3}{\varepsilon_{ij}}$$
1 arriba | la versión
2 abajo | la oficina
3 arriba | lo demás
:::

1. **Cada bloque prueba todas las versiones,** y el orden se sortea en cada uno por separado.
1. **El bloque suma lo mismo a todas.** Si una versión sirve en unas oficinas y no en otras, este modelo no lo cuenta.
1. Los $\varepsilon_{ij}$ son independientes y varían lo mismo.

Un bloque puede ser una oficina, un día, un encuestador o una persona. Sirve lo que hace parecidos a los datos de adentro.

## Teorema
### a. El bloque se cancela
La diferencia entre dos versiones no depende de los bloques, y su varianza es $2\sigma^2/b$.
### b. Sin bloques
Si cada versión se probara en $b$ oficinas distintas, elegidas al azar, la varianza sería $2(\sigma^2+\sigma_b^2)/b$.
### c. La variación se reparte en tres
:::anota
$$\text{Total}=\n{1}{\text{versiones}}+\n{2}{\text{bloques}}+\n{3}{\text{resto}}$$
1 arriba | la pregunta
2 abajo | se aparta
3 arriba | contra esto se compara
:::

## Demostración
**El plan.** Se resta dentro de cada bloque, y lo que es común desaparece. Para el reparto se escribe cada dato como una suma de cuatro partes y se ve que los términos cruzados suman cero.

### 1. Resta dentro de un bloque
En la oficina $j$, las versiones A y B comparten $b_j$:
:::anota
$$Y_{Aj}-Y_{Bj}=\tau_A-\tau_B+\n{1}{(\varepsilon_{Aj}-\varepsilon_{Bj})}$$
1 abajo | varianza $2\sigma^2$
:::
La diferencia de promedios es el promedio de esas $b$ restas, que son independientes. Su varianza es $2\sigma^2/b$. **Queda probado (a).**
:::usa var-combinacion
Al restar dos cantidades independientes, sus varianzas se suman.
:::
:::cuenta A y C en las cuatro oficinas
$C-A$ vale 3, 6, 3 y 4. El promedio es 4, igual que $14-10$.
:::
### 2. Oficinas distintas
Si A y B se prueban en oficinas distintas, el $b_j$ de una no es el de la otra y no se cancela. Cada dato varía $\sigma^2+\sigma_b^2$, y cada promedio, eso entre $b$. **Queda probado (b).**
:::usa esperanza ficha
Es el mismo cálculo del error estándar de un promedio, con dos fuentes de azar.
:::
### 3. Reparto de la variación
Cada distancia al promedio general se parte en la de su versión, la de su bloque y lo que falta:
:::anota
$$Y_{ij}-\bar Y=(\bar Y_{i}-\bar Y)+(\bar Y_{j}-\bar Y)+\n{1}{(Y_{ij}-\bar Y_{i}-\bar Y_{j}+\bar Y)}$$
1 abajo | el resto
:::
Al elevar al cuadrado y sumar aparecen tres términos cruzados. En cada uno, al sumar por una fila o por una columna, una de las partes da cero: las distancias a un promedio propio suman cero. Quedan los tres cuadrados. **Queda probado (c).**
:::usa anova
Es el reparto del análisis de varianza, con una parte más.
:::
:::cuenta En la tabla
Versiones: $4\,(4+0+4)=32$. Bloques: $3\,(36+4+4+36)=240$. Resto: 6. Total: 278.
:::

## Un ejemplo resuelto
Son los datos inventados de la tabla.

| Parte | Suma de cuadrados | Grados de libertad | División |
|:--|--:|--:|--:|
| Formularios | 32 | $k-1=2$ | 16 |
| Oficinas | 240 | $b-1=3$ | 80 |
| Resto | 6 | $(k-1)(b-1)=6$ | 1 |

:::anota
$$F=\frac{\n{1}{16}}{\n{2}{1}}=16$$
1 arriba | formularios
2 abajo | resto
:::

Lo que pasa de 5.14 ocurre por azar menos del 5 % de las veces. El formulario C tarda 4 minutos más que A, con un intervalo de 2.3 a 5.7.

**Si se olvidan las oficinas,** los 240 van al error. Este pasa de 1 a $246/9=27.3$, y $F$ baja a 0.6. Los mismos doce datos ya no muestran nada.

## Problemas
### Grados de libertad del resto
Cinco versiones de una carta se prueban en seis agencias, una vez cada una. ¿Cuántos grados de libertad tiene el resto?
:::respuesta 20 0
Correcto.
:::
:::si 30
Ese es el número de datos.
:::
:::si 24
Falta apartar las agencias, que usan 5.
:::
:::pista
$(k-1)(b-1)$.
:::
:::solución
$4\cdot5=20$. Los 29 en total se reparten en 4 de las cartas, 5 de las agencias y 20 del resto.
:::
### Margen de una diferencia
Se prueban dos guiones de llamada en 16 operadores, cada uno con los dos. Dentro de un mismo operador, el resultado varía con una desviación de 6 puntos. ¿Cuál es el error estándar de la diferencia entre guiones?
:::respuesta 2.12 0.02 puntos
Correcto.
:::
:::si 1.5
Ese es el error de un solo promedio. La diferencia tiene dos.
:::
:::si 4.5
Esa es la varianza. Falta la raíz.
:::
:::pista
$\sqrt{2\sigma^2/b}$.
:::
:::solución
$\sqrt{2\cdot36/16}=\sqrt{4.5}=2.12$. No importa cuánto se diferencian los operadores entre sí.
:::
### Elección del bloque
Se compararán tres horarios de atención en 12 locales durante tres semanas. ¿Qué conviene usar como bloque?
:::opciones
- El local, que prueba los tres horarios en orden sorteado :: Correcto. Los locales se diferencian mucho, y cada horario queda comparado dentro del mismo local.
- El horario :: Eso es lo que se quiere comparar.
- La semana, con todos los locales en el mismo horario :: Cada horario caería en una sola semana, y no se podría saber si el cambio es del horario o de la semana.
:::
:::pista
Lo que más hace variar el resultado y no interesa.
:::
:::solución
El bloque es lo que se quiere apartar. Si además la semana pesa, se controlan las dos cosas con un [[cuadrado-latino]].
:::
### Bloques con dos versiones
Demuestra que con dos versiones la diferencia y su error son los de la prueba t pareada.
:::pista
Escribe la resta $D_j$ de cada bloque.
:::
:::solución
Con dos versiones, cada bloque da una resta $D_j=Y_{Aj}-Y_{Bj}$. La diferencia de promedios es $\bar D$. En el bloque $j$, los dos restos son $\pm(D_j-\bar D)/2$, así que la suma de cuadrados del resto es $\sum(D_j-\bar D)^2/2$. Entre sus $b-1$ grados de libertad es la mitad de la varianza de las restas: $s_D^2/2$. El error estándar $\sqrt{2\cdot(s_D^2/2)/b}$ es $s_D/\sqrt b$, el de la prueba pareada.
:::

## Cuándo no vale
- **Si el bloque no separa nada,** se gastan $b-1$ grados de libertad sin ganar precisión. Con pocos datos se nota.
- **Si la versión funciona distinto según el bloque,** la diferencia promedio esconde eso. Para verlo hace falta repetir cada versión dentro del bloque.
- **Si una versión deja huella** en la siguiente, el orden importa: [[diseno-cruzado]].
- **Si en un bloque no caben todas las versiones,** se usa un diseño de [[bloques-incompletos]].
- **El bloque se decide antes.** Elegirlo después de ver los datos, porque da mejor resultado, invalida la prueba.

## En R
```r
d <- data.frame(oficina = factor(rep(1:4, each = 3)), forma = factor(rep(c("A","B","C"), 4)),
                y = c(5,5,8, 7,10,13, 12,15,15, 16,18,20))
anova(lm(y ~ oficina + forma, d))       # forma: F = 16, p = 0.004
anova(lm(y ~ forma, d))                 # sin oficinas: F = 0.59
confint(lm(y ~ oficina + forma, d))["formaC", ]        # 2.3 a 5.7
```

## Para el informe
"Los tres formularios se probaron en las cuatro oficinas, en orden sorteado. El formulario C tardó 4 minutos más que A dentro de una misma oficina (IC 95 %: 2.3 a 5.7)."

## Dónde leerlo
El <a href="https://www.itl.nist.gov/div898/handbook/pri/section3/pri332.htm" target="_blank" rel="noreferrer">manual del NIST</a> da la regla: bloquear lo que se puede y sortear lo demás. El libro de <a href="https://people.math.ethz.ch/~meier/teaching/anova/block-designs.html" target="_blank" rel="noreferrer">Lukas Meier</a> lo resuelve en R. En inglés.

## Explícalo sin mirar
1. Por qué la oficina se cancela al comparar dos versiones.
1. Qué pasa si se analizan los datos sin decir de qué oficina son.
1. En qué se diferencia un bloque de un conglomerado.
:::modelo Por qué la oficina se cancela al comparar dos versiones.
Una oficina lenta suma los mismos minutos a todas las versiones que prueba. Al restar dos versiones dentro de esa oficina, esos minutos están en los dos lados y desaparecen. La comparación final es el promedio de esas restas, y solo queda lo que varía dentro de una misma oficina.
- La oficina suma lo mismo a todas sus versiones.
- Se resta dentro de cada oficina.
- Queda solo la variación de adentro.
falta | Suponer que la versión cambia lo mismo en todas las oficinas.
:::
