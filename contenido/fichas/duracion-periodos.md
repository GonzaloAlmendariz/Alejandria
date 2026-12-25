---
en: discrete-time survival analysis, person-period data
simbolos: []
alias: [supervivencia en tiempo discreto, discrete-time survival, persona-periodo, persona periodo, deserción por grado, cohorte escolar, tasa de abandono por grado]
preguntas: ["¿En qué año de la secundaria se van más?", "¿Qué parte termina, si algunos se mudaron?"]
respuesta: "Para cada año se divide a quienes se van entre quienes lo empezaron. Multiplicar las partes que se quedan da cuántos llegarían al final."
formula: |
  $$\n{1}{0.90}\cdot0.90\cdot\n{2}{0.85}\cdot0.90\cdot0.90=56\,\%$$
  1 arriba | pasa el primer año
  2 abajo | el tercero, donde más se pierden
  lee | cero punto noventa, por cero punto noventa, por cero punto ochenta y cinco, por cero punto noventa, por cero punto noventa, es cincuenta y seis por ciento.
figura: duracion-periodos
confunde:
  - [supervivencia, "Kaplan-Meier usa la fecha de cada salida. Aquí solo se sabe en qué año ocurrió, y muchas personas salen en el mismo."]
  - [si-no, "Se usa la misma regresión, con una fila por persona y año en lugar de una por persona."]
---
## La idea
A veces no se sabe el día, solo el periodo: en qué grado dejó el colegio, en qué visita anual ya tenía empleo.

**Se mira cada año por separado.** De quienes lo empezaron, ¿qué parte se fue? Esa es la probabilidad de irse en ese año, si se llegó hasta él.
:::anota
$$h=\frac{\n{1}{\text{se van ese año}}}{\n{2}{\text{lo empezaron}}}$$
1 arriba | solo los del hecho, no los que se mudaron
2 abajo | cambia cada año
:::

Los que se mudaron cuentan en los años que se les vio. Después salen de la cuenta de abajo, sin contar como abandono.

**Para comparar grupos** se arma una base con una fila por persona y por año, con un 1 en el año en que se fue y 0 en los demás. Sobre ella se corre una [[si-no|regresión logística]] con el año como categoría.

## Un ejemplo resuelto
Doscientos alumnos empiezan la secundaria. Datos inventados.

| Año | Lo empiezan | Abandonan | Se mudan al terminar | Riesgo |
|--:|--:|--:|--:|--:|
| 1 | 200 | 20 | 10 | 10 % |
| 2 | 170 | 17 | 13 | 10 % |
| 3 | 140 | 21 | 9 | 15 % |
| 4 | 110 | 11 | 9 | 10 % |
| 5 | 90 | 9 | 0 | 10 % |

Terminan 81. Las cuentas simples fallan: 81 de 200 es 41 %, y trata a los 41 que se mudaron como abandonos. Restar los 78 que abandonaron da 61 %, y supone que ninguno de los que se mudaron abandonó después.
:::anota
$$\n{1}{0.90^4}\cdot\n{2}{0.85}=55.8\,\%$$
1 arriba | cuatro años con 10 %
2 abajo | el tercero, con 15 %
:::

**Y dice dónde actuar.** El tercer año pierde la mitad más que los otros. El primero pierde casi los mismos alumnos, 20 contra 21, porque tiene más. El riesgo muestra lo que la cantidad esconde.

## Problemas
### Filas de la base
Una alumna abandona en el año 2. Otra termina los 5. Un alumno se muda al acabar el año 3. ¿Cuántas filas ocupan los tres en la base por persona y año?
:::respuesta 10 0
Correcto.
:::
:::si 3
Eso es una fila por persona. Aquí va una por cada año observado.
:::
:::pista
Suma los años en que se vio a cada uno.
:::
:::solución
$2+5+3=10$ filas. Solo una lleva un 1: el año 2 de la primera alumna.
:::
### Dos años seguidos
En primero se va el 20 % y en segundo, el 10 % de los que lo empiezan. ¿Qué porcentaje pasa los dos años?
:::respuesta 72 0.1 %
Correcto.
:::
:::si 70
Restaste 20 y 10. El 10 % es de los que llegaron a segundo, no de todos.
:::
:::pista
$0.8\cdot0.9$.
:::
:::solución
$0.80\cdot0.90=0.72$.
:::
### Alumnos que se mudan
En un colegio, los que "se mudan" son casi siempre los que tenían notas bajas. ¿Qué pasa con la cuenta?
:::opciones
- Sale optimista, porque se retira de la cuenta a los de más riesgo :: Correcto. El método supone que a los que se fueron de la vista les iría como al resto.
- Sale bien, porque para eso se retiran de la cuenta :: Vale si se mudan por motivos ajenos a los estudios.
- Sale pesimista :: Los que quedan tienen mejores notas y abandonan menos.
:::
:::pista
¿Quiénes quedan en el denominador?
:::
:::solución
Conviene buscarlos en el registro nacional de matrícula para ver si siguieron en otro colegio.
:::

## Cuándo no vale
- **Si la salida de la vista da información,** como en el último problema.
- **Con periodos muy largos.** Quien se mudó a mitad del año estuvo expuesto medio año, y se cuenta como entero.
- **Con hermanos o alumnos del mismo colegio,** el error estándar necesita los [[agrupados|conglomerados]].

## En R
```r
empiezan <- c(200, 170, 140, 110, 90); abandona <- c(20, 17, 21, 11, 9)
h <- abandona / empiezan
round(100 * cumprod(1 - h), 1)             # 90.0 81.0 68.8 62.0 55.8
m <- glm(cbind(abandona, empiezan - abandona) ~ factor(1:5), family = binomial)
round(exp(coef(m))[3], 2)                  # 1.59: momios del tercer ano contra el primero
# family = binomial("cloglog") da razones de ritmos, como Cox
```

## Para el informe
"Al ritmo observado, terminaría la secundaria el 56 % de quienes la empiezan. El tercer año concentra el mayor riesgo: abandona el 15 % de quienes lo inician, contra 10 % en los demás."

## Dónde leerlo
Un <a href="https://bookdown.org/mpfoley1973/survival/discrete.html" target="_blank" rel="noreferrer">capítulo breve en línea</a> arma la base por persona y periodo en R, y compara las dos regresiones posibles. En inglés.
