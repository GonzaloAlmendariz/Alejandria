---
en: Cramér's V
simbolos: ["V"]
alias: [V de Cramér, V de Cramer, Cramér's V, coeficiente de contingencia, coeficiente phi, fuerza de asociación en una tabla, tamaño del efecto de chi cuadrado]
preguntas: ["¿Qué tan fuerte es la relación entre dos preguntas de categorías?", "¿Cómo comparo la fuerza de dos cruces con muestras distintas?"]
respuesta: "Mide de 0 a 1 qué tan fuerte es la relación en una tabla. A diferencia del chi cuadrado, no crece porque haya más entrevistas."
formula: |
  $$V=\sqrt{\frac{\n{1}{20.5}}{\n{2}{400}\cdot\n{3}{2}}}=0.16$$
  1 arriba | el chi cuadrado de la tabla
  2 abajo | personas
  3 abajo | la menor entre filas y columnas, menos 1
  lee | la raíz de veinte punto cinco entre ochocientos: cero punto uno seis.
figura: v-cramer
confunde:
  - [ji, "**\"El chi cuadrado de este cruce es mayor, así que la relación es más fuerte.\"** Solo si las muestras y las tablas tienen el mismo tamaño. Para comparar fuerza se usa V."]
  - [correlacion, "La correlación tiene signo y mide una recta. V no tiene signo ni dirección: las categorías no van de menos a más."]
---
## La idea
Con los mismos porcentajes y diez veces más gente, el chi cuadrado se multiplica por diez. Por eso no sirve para decir si una relación es fuerte. **La V de Cramér divide entre el mayor valor que el chi cuadrado podría alcanzar en esa tabla.** Queda un número de 0 a 1.

- **0:** los porcentajes son iguales en todos los grupos.
- **1:** saber una respuesta alcanza para saber la otra.

**No hay un corte universal.** En encuestas sociales, 0.10 o 0.15 es lo corriente entre dos opiniones y 0.30 ya llama la atención. Lo más útil es comparar los cruces de una misma encuesta entre sí: "la opinión se relaciona más con la edad que con el sexo".

**Con muestras chicas V sale mayor que cero aunque no haya relación,** porque el azar también mueve la tabla y V no puede ser negativa. Hay una versión corregida que resta lo que se espera por azar.

## Un ejemplo resuelto
400 personas dicen por dónde prefieren pagar, en tres regiones: costa, 120, 50 y 30; sierra, 40, 30 y 30; selva, 40, 40 y 20. Son datos inventados. El chi cuadrado es 20.5.

:::anota
$$V=\sqrt{\frac{20.5}{400\cdot\n{1}{(3-1)}}}=0.16$$
1 abajo | la tabla es de 3 por 3
:::

**Con 4000 personas y los mismos porcentajes,** el chi cuadrado sería 205 y V seguiría en 0.16. La relación es igual de fuerte. Lo que cambia es la seguridad de que existe.

**La corregida** da 0.14. Con 40 personas y los mismos porcentajes, la común sigue en 0.16 y la corregida baja a 0: con tan pocos casos, 0.16 es lo que sale por azar.

## Problemas
### V de una tabla de dos por tres
Una tabla de 2 por 3 con 500 personas tiene un chi cuadrado de 20. ¿Cuánto vale V?
:::respuesta 0.2 0.002
Correcto.
:::
:::si 0.04
Falta la raíz.
:::
:::si 0.141
Usaste 2, que sale de las columnas. Se usa la menor: dos filas menos 1.
:::
:::pista
La menor entre filas y columnas es 2. Menos 1, queda 1.
:::
:::solución
$\sqrt{20/(500\cdot1)}=\sqrt{0.04}=0.2$.
:::
### Más entrevistas
Un cruce con 300 personas dio un chi cuadrado de 6. Con 1200 personas y los mismos porcentajes, ¿cuánto daría el chi cuadrado?
:::respuesta 24 0.1
Correcto. V no se mueve.
:::
:::si 6
Ese es el que tenía. El chi cuadrado crece con la muestra.
:::
:::si 12
Crece igual que la muestra, no con su raíz.
:::
:::pista
Hay cuatro veces más personas.
:::
:::solución
$6\cdot4=24$.
:::
### Dos cruces de una encuesta
En una encuesta, el cruce de apoyo con edad tiene V de 0.24 y el de apoyo con sexo, 0.06. Los dos son significativos. ¿Qué se informa?
:::opciones
- El apoyo cambia bastante más según la edad que según el sexo :: Correcto. V permite comparar los dos cruces.
- Los dos importan igual, porque los dos son significativos :: La significancia dice que hay alguna relación, no cuánta.
- La edad causa el apoyo :: V describe una relación. No dice de dónde viene.
:::
:::pista
¿Qué número habla de fuerza?
:::
:::solución
Se acompaña con los porcentajes, que es lo que se entiende: 60 % entre los mayores y 35 % entre los jóvenes, por ejemplo.
:::

## Cuándo no vale
- **Si las dos preguntas tienen orden,** V no lo usa. Está [[gamma-ordinal]].
- **Para comparar tablas de formas muy distintas** hay que tener cuidado: una V de 0.2 no significa lo mismo en una tabla de 2 por 2 que en una de 6 por 6.
- **Con pocas personas y muchas casillas** sale alta por azar. Se usa la corregida.
- **V no dice dónde está la diferencia.** Para eso están los [[residuos-ajustados]].

## En R
```r
tabla <- matrix(c(120, 50, 30, 40, 30, 30, 40, 40, 20), 3, byrow = TRUE)
x <- unname(chisq.test(tabla)$statistic); n <- sum(tabla); k <- 3
sqrt(x / (n * (k - 1)))                                         # 0.160
f <- max(0, x / n - (k - 1)^2 / (n - 1)); kc <- k - (k - 1)^2 / (n - 1)
sqrt(f / (kc - 1))                                              # corregida: 0.144
# effectsize::cramers_v(tabla) da la corregida con su intervalo
```

## Para el informe
"La forma de pago preferida se relaciona con la región, aunque débilmente (V de Cramér = 0.16)."

## Dónde leerlo
<a href="https://en.wikipedia.org/wiki/Cram%C3%A9r%27s_V" target="_blank" rel="noreferrer">Wikipedia</a> da la fórmula, sus límites y la versión corregida de Bergsma. En inglés.
