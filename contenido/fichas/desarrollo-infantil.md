---
en: early childhood development index, ECDI2030
simbolos: []
alias: [desarrollo infantil temprano, desarrollo de los niños pequeños, ecdi2030, niños de 2 a 4 años, primera infancia, early childhood development]
preguntas: ["¿Cómo se mide el desarrollo de un niño en una encuesta?", "¿Sirve para saber si mi hijo va atrasado?"]
respuesta: "Es la parte de los niños de 2 a 4 años que hace lo que se espera a su edad. Son veinte preguntas, y el mínimo sube con los meses."
formula: |
  $$E=\frac{\n{1}{l}}{\n{2}{t}}$$
  1 arriba | niños que llegan al mínimo de su edad
  2 abajo | todos los de 24 a 59 meses
  lee | el porcentaje son los niños que llegan al mínimo de su edad entre todos.
figura: desarrollo-infantil
confunde:
  - [talla-edad, "**\"Tiene 10 puntos y su primo 14: va peor.\"** Es falso si el primo tiene un año más. En la otra ficha la talla se compara con una tabla de la edad. Aquí también, con las cosas que ya hace."]
---
## La idea
A una madre se le hacen veinte preguntas de sí o no sobre lo que su hijo **ya hace:** si camina en terreno desigual, si dice diez palabras, si se viste solo, si se lleva bien con otros niños. Cada "sí" vale un punto.

**El mínimo depende de la edad.** Un grupo de quince especialistas fijó cuánto se espera:

| Edad en meses | Mínimo de 20 |
|---|--:|
| 24 a 29 | 7 |
| 30 a 35 | 9 |
| 36 a 41 | 11 |
| 42 a 47 | 13 |
| 48 a 59 | 15 |

**Se informa el porcentaje que llega.** Es el indicador de las metas de desarrollo de Naciones Unidas, y se llama ECDI2030.

**Sirve para una población, y no para un niño.** Quienes lo hicieron dicen que no es una prueba de diagnóstico. Un niño con 6 puntos puede estar cansado ese día o tener una madre que contesta con cautela.

**La edad exacta importa mucho.** Un error de un mes cambia el mínimo en dos puntos. Se pide la fecha de nacimiento, con documento.

## Un ejemplo resuelto
Son datos inventados, de 600 niños:

| Edad en meses | Niños | Llegan |
|---|--:|--:|
| 24 a 29 | 100 | 72 |
| 30 a 35 | 100 | 70 |
| 36 a 41 | 100 | 68 |
| 42 a 47 | 100 | 66 |
| 48 a 59 | 200 | 150 |

:::anota
$$\frac{\n{1}{426}}{\n{2}{600}}=71\,\%$$
1 arriba | llegan al mínimo
2 abajo | todos
:::
**Tres de cada diez no llegan.** Lo útil viene después: con cuántos adultos juega, si va a un centro, si hay libros en la casa. Y comparar entre grupos **de la misma edad.**

**Un informe con el promedio de puntos** diría que los de 4 años están mejor que los de 2. Solo son mayores.

## Problemas
### Niños que llegan
De 250 niños de 36 a 41 meses, 175 tienen 11 puntos o más. ¿Qué porcentaje llega a lo esperado?
:::respuesta 70
Correcto.
:::
:::si 30
Esos son los que no llegan.
:::
:::si 175
Ese es el número de niños.
:::
:::pista
$175/250$.
:::
:::solución
$$\frac{175}{250}=70\,\%$$
:::
### Mínimo por edad
El mínimo es 7 de 24 a 29 meses, 9 de 30 a 35, 11 de 36 a 41, 13 de 42 a 47 y 15 de 48 a 59. Una niña de 43 meses tiene 12 puntos. ¿Cuántos puntos le faltan?
:::respuesta 1
Correcto. Con 41 meses, los mismos 12 puntos alcanzarían.
:::
:::si 3
Usaste el mínimo de 48 meses.
:::
:::si 8
Restaste de 20. No se espera que haga todo.
:::
:::pista
A los 43 meses se esperan 13.
:::
:::solución
$$13-12=1$$
:::
### Nota para los padres
Un municipio aplica las veinte preguntas y quiere mandar una carta a cada familia que no llegó. ¿Qué haces?
:::opciones
- No se manda: es para el total. Si hay sospecha, se deriva a una evaluación hecha para eso :: Correcto. Con un corte pensado para poblaciones, muchas cartas serían falsas alarmas.
- Se manda, con lenguaje amable :: El problema es la prueba, y no el tono.
- Se manda solo a los que tienen menos de 5 puntos :: Es otro corte inventado para lo que no se diseñó.
:::
:::pista
¿Para qué se construyó?
:::
:::solución
La primera. Lo que sí puede hacer el municipio es llevar el programa a los barrios donde menos niños llegan.
:::

## Cuándo no vale
- **Fuera de 24 a 59 meses.** Para bebés hay otras pruebas.
- **Comparar con el índice anterior.** Tenía diez preguntas y otras edades. No se juntan.
- **Preguntar a quien no convive con el niño.** Contesta la madre o quien lo cuida cada día.
- **Otras lenguas.** "Diez palabras" se cuenta en la lengua de la casa.

## En R
```r
minimo <- function(meses) c(7, 9, 11, 13, 15)[findInterval(meses, c(24, 30, 36, 42, 48))]
minimo(c(24, 29, 30, 43, 59))                                  # 7 7 9 13 15
100 * sum(c(72, 70, 68, 66, 150)) / 600                        # 71
```

## Para el informe
:::anota
"{1:El 71 % de los niños de 24 a 59 meses hace lo que se espera a su edad}, {2:según lo que cuentan sus madres en las veinte preguntas del ECDI2030}. {3:No identifica a niños con retraso}."
1 arriba | la cifra
2 abajo | cómo se midió
3 abajo | para qué no sirve
:::

## Dónde leerlo
- <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10717755/" target="_blank" rel="noreferrer">Cómo se fijaron los mínimos del ECDI2030</a>, abierto, en inglés. Las rondas de especialistas y los cinco cortes.
- <a href="https://data.unicef.org/resources/early-childhood-development-index-2030-ecdi2030/" target="_blank" rel="noreferrer">UNICEF, materiales del ECDI2030</a>, abierto, en inglés. El cuestionario y su guía.
