---
en: Oaxaca-Blinder decomposition
simbolos: ["Δx̄ β"]
alias: [descomposición de Oaxaca-Blinder, Oaxaca, brecha salarial, parte explicada y no explicada, brecha de género, wage gap decomposition]
preguntas: ["¿Qué parte de la brecha salarial se explica por la educación?", "¿Qué quiere decir la parte no explicada?"]
respuesta: "Con una regresión por grupo, parte una brecha de promedios en lo que viene de tener características distintas y lo que queda con las mismas."
formula: |
  $$\begin{aligned}\bar y_H-\bar y_M=&\ \n{1}{(\bar x_H-\bar x_M)\,b_H}\\[6pt]&+\n{2}{(a_H-a_M)+\bar x_M(b_H-b_M)}\end{aligned}$$
  1 arriba | explicada: características distintas
  2 abajo | no explicada: misma característica, otro pago
  lee | la brecha es la diferencia de características por su pago, más lo que cambia el pago con las mismas características.
figura: oaxaca
confunde:
  - [kitagawa, "Es la misma idea con una regresión. Kitagawa usa grupos y tasas; esta admite variables como los años de estudio."]
  - [omitida, "**\"La parte no explicada es la discriminación.\"** Es falso como regla: también recoge todo lo que no se midió, como la experiencia. Y la discriminación puede estar en la parte explicada, si a un grupo se le cierra el acceso a ciertos puestos."]
---
## La idea
En una encuesta, los hombres ganan 120 soles más que las mujeres. ¿Es porque tienen más estudios?

Se hace una regresión del ingreso con los años de estudio para cada grupo. La recta pasa por el punto de los promedios, así que cada promedio se puede escribir con sus coeficientes:
:::anota
$$\bar y_H=\n{1}{a_H}+\n{2}{b_H}\bar x_H$$
1 abajo | la constante de los hombres
2 arriba | lo que se paga cada año de estudio
:::

Después se hace una pregunta imaginaria: **¿cuánto ganarían las mujeres, con sus propios estudios, si se les pagara como a los hombres?** Sería $a_H+b_H\bar x_M$. Ese número parte la brecha en dos:
- De los hombres a ese número cambia solo $x$: es la parte **explicada**.
- De ese número a las mujeres cambia solo el pago: es la parte **no explicada**.

También se puede imaginar lo contrario, o usar un promedio de las dos rectas. El reparto cambia, y por eso se dice qué referencia se usó.

## Un ejemplo resuelto
Datos inventados, ingreso mensual en soles:

| | Constante | Por año de estudio | Años de estudio | Ingreso medio |
|:--|--:|--:|--:|--:|
| Hombres | 600 | 100 | 11 | 1700 |
| Mujeres | 500 | 90 | 12 | 1580 |

Con el pago de los hombres como referencia:
:::anota
$$\n{1}{(11-12)\cdot100}+\n{2}{(600-500)+12\cdot(100-90)}=-100+220=120$$
1 abajo | explicada
2 abajo | no explicada
:::

**La parte explicada es negativa.** Las mujeres estudiaron un año más. Con el mismo pago ganarían 100 soles más que los hombres. La brecha de 120 esconde una de 220 a igual educación.

Con el pago de las mujeres como referencia salen $-90$ y $210$.

## Problemas
### Parte explicada
Los trabajadores formales tienen 13 años de estudio y los informales 9. En la regresión de los formales, cada año vale 150 soles. ¿Cuántos soles de la brecha se explican por los estudios?
:::respuesta 600 soles
Correcto.
:::
:::si 1950
Multiplicaste todos los años de los formales. Va solo la diferencia.
:::
:::pista
$(13-9)\times150$.
:::
:::solución
$600$ soles, con el pago de los formales como referencia. Si los informales reciben 60 por año, con su pago serían 240.
:::
### Parte no explicada
La brecha es de 500 soles y la parte explicada, de 320. ¿Qué porcentaje queda sin explicar?
:::respuesta 36 %
Correcto.
:::
:::si 64
Esa es la parte explicada.
:::
:::pista
$180/500$.
:::
:::solución
$36\,\%$. Al agregar experiencia, ocupación o región suele cambiar.
:::
### Ocupación como control
Un estudio agrega el puesto que ocupa cada persona y la parte no explicada baja de 220 a 60 soles. Concluye que casi no hay discriminación. ¿Qué falta considerar?
:::opciones
- Que el acceso a los puestos altos puede ser parte del problema :: Correcto. Al poner el puesto como característica, esa desigualdad pasa a "explicada".
- Nada: con más controles el resultado es mejor :: Más controles explican más. No por eso responden la pregunta.
- Que 60 soles no es significativo :: Puede ser, y no cambia lo que mide cada parte.
:::
:::pista
¿Quién decide el puesto?
:::
:::solución
Es un [[malos|mal control]] si la pregunta es por la desigualdad total. "Explicada" quiere decir contada por las variables del modelo. No quiere decir justa.
:::

## Cuándo no vale
- **La parte no explicada recoge todo lo que falta en el modelo.** No se informa como discriminación sin más pruebas.
- **Con variables de categorías,** la parte no explicada de cada una depende de cuál se deja fuera. El total no.
- **Con pesos y conglomerados,** el error de cada parte se calcula con el diseño. Los programas lo hacen, y no siempre lo hacen por su cuenta.
- **Solo compara a quienes tienen ingreso.** Si trabajan menos mujeres, y no cualquiera, las que se ven no representan a todas.
- **Con un resultado de sí o no** se usa una versión para modelos no lineales.

## En R
```r
h <- c(a = 600, b = 100, x = 11); m <- c(a = 500, b = 90, x = 12)
explicada <- unname((h["x"] - m["x"]) * h["b"])
no <- unname(h["a"] - m["a"] + m["x"] * (h["b"] - m["b"]))
c(explicada, no, explicada + no)                       # -100 220 120
# con una base: paquete oaxaca, oaxaca(ingreso ~ estudios | mujer, data = d)
```

## Para el informe
"Los hombres ganan 120 soles más al mes. Las mujeres tienen un año más de estudio: con el pago de los hombres ganarían 100 soles más que ellos. A igual educación, la brecha es de 220 soles. Esta parte incluye diferencias que la encuesta no mide, como la experiencia."

## Dónde leerlo
<a href="https://ageconsearch.umn.edu/record/122615/files/sjart_st0151.pdf" target="_blank" rel="noreferrer">The Blinder-Oaxaca decomposition for linear regression models</a>, de Ben Jann, en inglés: cómo elegir la referencia, el problema de las categorías y el error de cada parte.
