---
en: grade-equivalent score
simbolos: []
alias: [equivalente de grado, grade equivalent, años de aprendizaje, meses de aprendizaje, años de escolaridad ganados, nivel de lectura de tercer grado, atraso en años]
preguntas: ["Mi hija de tercero lee como de sexto. ¿La paso de grado?", "¿Qué quiere decir que un programa dio cuatro meses de aprendizaje?"]
respuesta: "Es el grado cuyo promedio coincide con el puntaje del alumno. No dice que domine lo de ese grado, y exagera diferencias que dentro de su aula son normales."
confunde:
  - [puntajes, "Un percentil o una escala con centro 500 dicen lo mismo sin sugerir que el alumno está en otro grado."]
  - [presentar-efecto, "Pasar un efecto a meses de aprendizaje es la misma idea, con los mismos riesgos."]
---
## La idea
"Lee como un alumno de sexto" es fácil de entender y casi siempre se entiende mal.

**Cómo se calcula.** Se da la misma prueba a varios grados y se anota el promedio de cada uno. A un alumno se le asigna el grado cuyo promedio coincide con su puntaje.

**Lo que no dice:**
- **No dice que sepa lo de sexto.** Dio la prueba de tercero. Sacó lo que sacaría un alumno típico de sexto **en esa prueba.**
- **No dice que esté muy lejos de su grupo.** De un grado a otro el promedio sube cada vez menos, y dentro de un aula la variación es enorme.
- **No es una meta para todos.** Por definición, cerca de la mitad de los alumnos de tercero está por debajo del promedio de tercero.

**Con los programas pasa igual.** "Cuatro meses de aprendizaje" depende de cuánto se aprende en un mes en ese grado. El mismo efecto da pocos meses en primaria y muchos en secundaria.

## Un ejemplo resuelto
Promedios inventados de una prueba de lectura, con una desviación de 100 dentro de cada grado:

| Grado | Promedio | Sube |
|--:|--:|--:|
| 3 | 500 | |
| 4 | 540 | 40 |
| 5 | 565 | 25 |
| 6 | 580 | 15 |

Una alumna de tercero saca 580. Su equivalente es sexto grado. Suena a tres años de ventaja.
:::anota
$$z=\frac{\n{1}{580-500}}{\n{2}{100}}=0.8$$
1 arriba | sobre el promedio de su grado
2 abajo | la desviación dentro de tercero
:::

**Con 0.8 desviaciones, el 21 % de sus compañeros la supera.** Está bien, y no es un caso raro. En un aula de 30 hay unos seis como ella o mejores.

El mismo aumento de 20 puntos equivale a medio grado en tercero y a más de un grado en quinto.

## Problemas
### Equivalente entre dos grados
El promedio de cuarto es 540 y el de quinto, 565. ¿Qué equivalente de grado le corresponde a un puntaje de 552.5?
:::respuesta 4.5 0.01
Correcto.
:::
:::pista
Está a mitad de camino.
:::
:::solución
$4+12.5/25=4.5$. Se informa como "cuarto grado, quinto mes", y parece mucho más preciso de lo que es.
:::
### Compañeros con un grado de ventaja
El promedio de tercero es 500, con desviación de 100. El de cuarto es 540. ¿Qué porcentaje de los alumnos de tercero supera el promedio de cuarto?
:::respuesta 34.5 0.2 %
Correcto.
:::
:::si 65.5
Esos son los que no lo superan.
:::
:::pista
$z=0.4$.
:::
:::solución
$1-\Phi(0.4)=34.5$ %. Un tercio del aula tiene "un año de ventaja".
:::
### Titular de una nota
"Los alumnos perdieron ocho meses de aprendizaje." ¿Qué se pide antes de usar la cifra?
:::opciones
- El efecto en desviaciones y cuánto se avanza en un año en ese grado :: Correcto. Los meses salen de dividir uno entre otro, y el divisor cambia mucho según el grado.
- Cuántos meses estuvieron cerrados los colegios :: Es otro dato. No dice cómo se pasó el efecto a meses.
- Nada, porque los meses se entienden solos :: Parecen claros y esconden una conversión que se puede hacer de varias maneras.
:::
:::pista
¿De dónde salen los meses?
:::
:::solución
Con 0.2 desviaciones perdidas y un avance de 0.3 al año, son ocho meses. Con un avance de 0.8, tres.
:::

## Cuándo no vale
- **En los extremos se inventa.** Si nadie dio la prueba en segundo de secundaria, ese equivalente sale de alargar una línea.
- **No se comparan dos pruebas** por sus equivalentes. Cada una tiene su propia curva por grado.
- **No se promedian ni se restan.** Un grado no vale lo mismo en cada tramo.

## En R
```r
grado <- 3:6; prom <- c(500, 540, 565, 580)
approx(prom, grado, xout = c(552.5, 520, 580))$y      # 4.5, 3.5 y 6
1 - pnorm((c(540, 580) - 500) / 100)                  # 0.345 y 0.212
```

## Para el informe
"La alumna supera al 79 % de los estudiantes de tercer grado de la región." Si el cliente pide el equivalente de grado, se agrega al lado qué parte del aula tiene el mismo.

## Dónde leerlo
Los <a href="https://www1.udel.edu/educ/gottfredson/451/unit10-chap19.htm" target="_blank" rel="noreferrer">apuntes de Linda Gottfredson</a>, de la Universidad de Delaware, enumeran las malas lecturas de este puntaje y de los percentiles. En inglés.
