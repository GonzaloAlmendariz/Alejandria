---
en: series victimization, capping
simbolos: []
alias: [delitos en serie, victimización repetida, tope de incidentes, hechos que se repiten, violencia repetida, series victimization, capping]
preguntas: ["¿Qué hago si alguien dice que le pasó cien veces?", "¿Por qué dos encuestas dan distinta cantidad de delitos?"]
respuesta: "Es un hecho que le pasa a alguien tantas veces que no puede separarlas. Se cuentan hasta un tope, porque sin tope unas pocas personas deciden la cifra."
formula: |
  $$T=\n{1}{u}+\sum\n{2}{\min(v,\,10)}$$
  1 abajo | hechos contados uno por uno
  2 abajo | veces que dijo cada persona, hasta diez
  lee | el total son los hechos sueltos, más las veces de cada serie con un tope de diez.
figura: delitos-serie
confunde:
  - [atipicos, "**\"Cien veces es un valor atípico: lo borro.\"** Es falso: borrar la serie quita a quienes más sufren. La otra ficha enseña a detectar valores raros. Aquí el valor raro es verdad, y se limita lo que pesa."]
---
## La idea
A la mayoría de las víctimas le roban una vez. Pero a un cobrador lo amenazan cada semana, y a una mujer la golpean "siempre". Si se pregunta cuántas veces, dicen "cien", "todos los días", "no sé, muchas".

**Hay tres maneras de contarlo, y dan cifras muy distintas:**
- **Dejarlas fuera.** El total sale bajo, y desaparece la violencia más constante.
- **Contarlas todas.** Una sola persona que dice 365 pesa más que cien víctimas de un robo.
- **Contar hasta un tope.**

**La encuesta de delitos de Estados Unidos cambió de regla.** Llama serie a seis hechos parecidos o más en seis meses que la persona no puede contar uno por uno. Durante años los dejó fuera. Desde 2010 cuenta las veces que dice la víctima, hasta diez. Con eso, la tasa de delitos violentos sale entre 23 y 37 % más alta.

**¿Por qué diez?** Era la respuesta del medio, y por encima la gente se contradice al repetir la pregunta. Es una decisión, y por eso se publica.

**Las víctimas no cambian.** Quien sufrió una serie es una víctima con cualquier regla. Por eso el porcentaje de víctimas es más firme que el número de delitos.

## Un ejemplo resuelto
Son datos inventados, de 1000 personas. Hay 100 con un hecho y 30 con dos. Otras cinco dicen 12, 20, 50, 100 y 365:

| Regla | Hechos | Por cada 1000 |
|---|--:|--:|
| Sin las series | 160 | 160 |
| Con tope de diez | 160 + 50 | 210 |
| Sin tope | 160 + 547 | 707 |

:::anota
$$\n{1}{160}+\n{2}{5\cdot10}=210$$
1 arriba | los hechos sueltos
2 abajo | cinco personas, diez cada una
:::
**Sin tope, una persona aporta más de la mitad de los delitos del distrito.** Si en la próxima encuesta no sale nadie así, el delito "cae a la mitad".

**Víctimas: 135 de 1000, con las tres reglas.**

## Problemas
### Hechos con tope
En una encuesta hay 80 hechos sueltos y cuatro series de 8, 15, 40 y 200 veces. ¿Cuántos hechos son con un tope de diez?
:::respuesta 118
Correcto. La de 8 no llega al tope.
:::
:::si 120
Contaste diez por la serie de 8.
:::
:::si 343
Esos son sin tope.
:::
:::pista
$80+8+10+10+10$.
:::
:::solución
$$80+38=118$$
:::
### Peso de una persona
De 500 hechos sin tope, una persona declaró 300. ¿Qué porcentaje de los hechos bajaría el total si ella no hubiera salido en la muestra?
:::respuesta 60
Correcto.
:::
:::si 0.33
Ella es una de 300 de sus propios hechos. Se pide su parte del total.
:::
:::si 150
Dividiste 300 entre los 200 restantes.
:::
:::pista
$300/500$.
:::
:::solución
$$\frac{300}{500}=60\,\%$$
:::
### Violencia de pareja
En una encuesta sobre violencia, el 40 % de los hechos está en series que la regla deja fuera. ¿Qué se informa?
:::opciones
- El porcentaje de mujeres afectadas, y cuántas sufrieron seis hechos o más :: Correcto. Dice a cuántas y con qué constancia, sin depender del tope.
- Solo el número de hechos, sin series :: Haría invisible la violencia más frecuente.
- El número de hechos sin tope :: Lo decidirían unas pocas respuestas como "todos los días".
:::
:::pista
¿Qué cifra no cambia con la regla?
:::
:::solución
La primera. Si además se da el total de hechos, se dice el tope.
:::

## Cuándo no vale
- **Comparar años con reglas distintas.** Antes de unir la serie se recalcula todo con la misma.
- **Preguntar detalles de cada vez.** Solo se piden los de la última, y se supone que las demás fueron parecidas.
- **Usar el tope con cualquier dato.** En gastos o visitas se elige otro, mirando los datos. Está en [[atipicos|valores atípicos]].

## En R
```r
sueltos <- 100 * 1 + 30 * 2; serie <- c(12, 20, 50, 100, 365)
c(sin = sueltos, tope = sueltos + sum(pmin(serie, 10)), todo = sueltos + sum(serie))   # 160 210 707
round(100 * 365 / (sueltos + sum(serie)))                                              # 52
```

## Para el informe
:::anota
"Hubo {1:210 delitos por cada 1000 personas}. {2:Los hechos en serie se contaron hasta un máximo de diez por persona}. {3:El 0.5 % de la población sufrió una serie}."
1 arriba | la tasa
2 abajo | la regla
3 abajo | quiénes son, dicho aparte
:::

## Dónde leerlo
- <a href="https://bjs.ojp.gov/content/pub/pdf/mchfrv.pdf" target="_blank" rel="noreferrer">Oficina de Estadísticas de Justicia de Estados Unidos, cómo contar hechos que se repiten</a>, abierto, en inglés. Las reglas posibles, y cuánto cambia la tasa con cada una.
