---
en: changes-in-changes
simbolos: ["y", "k"]
alias: [cambios en cambios, doble resta por posición, doble resta con la distribución completa, changes-in-changes, CIC]
preguntas: ["¿Qué hago si la doble resta cambia al usar porcentajes?", "¿Cómo comparo si los grupos parten de ingresos muy distintos?"]
respuesta: "A cada persona del programa se le asigna el cambio que tuvo, en el grupo de comparación, quien empezó con su mismo valor."
formula: |
  $$\n{1}{y}\;\to\;\n{2}{k(y)}$$
  1 abajo | lo que tenía antes
  2 arriba | lo que hoy tiene su par
  lee | quien empezó con cierto valor habría terminado, sin programa, donde terminó quien ocupaba ese lugar en la comparación.
figura: cambios-en-cambios
confunde:
  - [did, "**\"Resto dos veces y da igual en soles que en porcentaje.\"** Es falso si los grupos parten de niveles distintos. La doble resta le suma a todos lo mismo. Esta le da a cada uno el cambio de quien empezó donde él."]
  - [efecto-cuantiles, "Allá hubo sorteo y se comparan las dos distribuciones de hoy. Aquí no hubo, y primero se arma la que habría habido."]
---
## La idea
El ingreso de la zona de comparación subió 200 soles en promedio. En la zona del programa la gente ganaba menos al empezar. ¿Habría subido también 200 soles, o el mismo 25 %? **La respuesta cambia el efecto,** y la doble resta no dice cuál elegir.

**Otra manera de verlo: buscar a quien empezó igual.** Una persona del programa ganaba 600. En la comparación, quien ganaba 600 estaba en cierto lugar de la fila, y quien está hoy en ese lugar gana 750. Entonces 750 es lo esperable para ella sin programa.

El método tiene tres pasos:

1. Ordena al grupo de comparación, antes y después.
1. Para cada valor $y$ de antes, mira qué valor ocupa hoy ese mismo lugar. Eso es $k(y)$.
1. Aplica $k$ a cada persona del programa y compara con lo que gana hoy.

**Da igual en soles que en porcentaje.** El lugar en la fila no cambia si se usa otra unidad. Es la ventaja principal sobre la doble resta.

## Un ejemplo resuelto
Cinco personas por grupo, con ingresos inventados. La comparación:

| | | | | | | Promedio |
|:--|--:|--:|--:|--:|--:|--:|
| Antes | 400 | 600 | 800 | 1000 | 1200 | 800 |
| Después | 500 | 750 | 1000 | 1250 | 1500 | 1000 |

El grupo del programa ganaba 400, 400, 600, 600 y 1000. Su promedio era 600 y hoy es 850.

**Con el lugar en la fila,** sin programa habrían llegado a 500, 500, 750, 750 y 1250:
:::anota
$$\n{1}{850}-\n{2}{750}=\n{3}{100}$$
1 arriba | lo que ganan hoy
2 abajo | el promedio de los cinco esperados
3 arriba | el efecto
:::

**Con la doble resta,** a todos se les suman 200: $850-(600+200)=50$. La mitad.

Quien ganaba poco subió menos soles en la comparación. La doble resta le pide al grupo pobre que crezca como el promedio, y por eso ve menos efecto.

## Problemas
### Valor esperado de una persona
En la comparación, los ingresos de antes eran 300, 500, 700 y 900. Después, 360, 650, 980 y 1350. Una persona del programa ganaba 700. ¿Cuánto ganaría hoy sin programa?
:::respuesta 980
Correcto. Era el tercer lugar, y hoy el tercer lugar gana 980.
:::
:::si 935
Le sumaste el cambio promedio, 235. Eso hace la doble resta.
:::
:::si 1350
Ese es el cuarto lugar.
:::
:::pista
¿Qué lugar ocupaba quien ganaba 700?
:::
:::solución
700 es el tercero de cuatro. Después, el tercero gana 980.
:::
### Efecto promedio
En la comparación, los ingresos de antes eran 300, 500, 700 y 900, y los de después, 360, 650, 980 y 1350. El programa tiene dos personas. Ganaban 500 y 900, y hoy ganan 800 y 1400. ¿Cuál es el efecto promedio?
:::respuesta 100
Correcto: 150 en una y 50 en la otra.
:::
:::si 165
Es la doble resta: 400 de cambio menos 235.
:::
:::si 400
Es todo el cambio. Falta quitar lo que habrían ganado igual.
:::
:::pista
Lo esperado es 650 y 1350.
:::
:::solución
$(800-650+1400-1350)/2=100$.
:::
### Alguien sin par
En el programa hay una persona que ganaba 150 soles y en la comparación nadie ganaba menos de 300. ¿Qué haces?
:::opciones
- Dices que para esa persona no hay con quién comparar y das el efecto de los demás :: Correcto. El método solo alcanza a quienes tienen a alguien en la comparación que empezó como ellos.
- Le asignas el cambio de quien ganaba 300 :: Estás suponiendo que los más pobres cambian como ese. Puede ser, y hay que decirlo.
- Vuelves a la doble resta para todos :: Resuelve el hueco suponiendo todavía más.
:::
:::pista
¿De dónde saldría su valor esperado?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Si el lugar en la fila no significa lo mismo en los dos grupos.** El supuesto es que quien ganaba 600 habría seguido el mismo camino en cualquiera de las dos zonas.
- **Si la gente que compone cada grupo cambia** entre una medición y la otra.
- **Con respuestas de sí o no,** muchos ocupan el mismo lugar y solo se obtienen límites.
- **Con pocos casos,** el lugar en la fila es inestable. El ejemplo de cinco personas sirve para ver la cuenta.

## Para el informe
:::anota
"La zona del programa partía de ingresos menores. {1:Por eso comparamos a cada persona con quien ganaba lo mismo en la otra zona}. El efecto es de {2:100 soles al mes}. {3:Con la doble resta usual sería de 50}."
1 arriba | por qué este método
2 abajo | el resultado principal
3 abajo | cuánto depende del método
:::

## Dónde leerlo
- Athey e Imbens, <a href="https://nber.org/system/files/working_papers/t0280/t0280.pdf" target="_blank" rel="noreferrer">Identification and Inference in Nonlinear Difference-in-Differences Models</a>, en inglés. Es el artículo que propone el método. Se leyó la parte de los supuestos y la fórmula, no la aplicación.
