---
en: index weights, effective weights
simbolos: []
alias: [ponderación de un índice, pesos iguales, peso efectivo, importancia de un indicador, tasa de intercambio, doble conteo, weighting]
preguntas: ["¿Pesos iguales quiere decir igual importancia?", "¿Cómo se eligen los pesos de un índice?"]
respuesta: "El peso escrito no es la influencia. Un indicador que casi no varía entre distritos casi no mueve el índice, aunque pese lo mismo que otro."
formula: |
  $$\frac{\n{1}{0.3^2}}{0.3^2+\n{2}{0.1^2}}=\n{3}{90\,\%}$$
  1 arriba | lo que varía el primer indicador
  2 abajo | lo que varía el segundo
  3 arriba | influencia del primero, con pesos iguales
  lee | cero punto tres al cuadrado, dividido entre eso más cero punto uno al cuadrado, da noventa por ciento.
figura: pesos-indice
confunde:
  - [peso, "Ese peso dice a cuántas personas representa cada entrevista. Este dice cuánto cuenta un indicador dentro de un índice."]
---
## La idea
Dos indicadores con peso 0.5 cada uno. ¿Importan lo mismo? Depende de qué se entienda por importar:

- **Como tasa de intercambio, sí.** En un promedio, los pesos dicen cuánto de uno compensa a otro. Con 0.6 y 0.2, perder un punto del primero se compensa con tres del segundo.
- **Como influencia en el resultado, puede que no.** Lo que ordena a los distritos es lo que **varía** entre ellos. Si todos tienen casi la misma cobertura de vacunas, las vacunas no deciden nada.

**Cómo elegirlos.** Hay cuatro caminos y ninguno es neutral:
- **Iguales.** Es fácil de explicar y también es una decisión. Si hay cuatro indicadores de salud y uno de educación, la salud pesa 80 %.
- **Iguales por dimensión,** y dentro de cada una, repartidos. Corrige ese problema.
- **Con personas expertas o la población.** Se reparten cien puntos entre las dimensiones.
- **Con los datos,** como en [[componentes]]. Da más peso a lo que varía junto, que no es lo mismo que lo que más importa.

## Un ejemplo resuelto
Dos indicadores en escala de 0 a 1, con pesos iguales y sin relación entre sí. Entre distritos, el primero tiene desviación estándar 0.3 y el segundo, 0.1.
:::anota
$$V(\text{índice})=\n{1}{0.5^2\cdot0.3^2}+\n{2}{0.5^2\cdot0.1^2}=0.0225+0.0025$$
1 abajo | lo que pone el primero
2 arriba | lo que pone el segundo
:::
El primero explica $0.0225/0.025=90\,\%$ de las diferencias entre distritos. El otro casi no cuenta.

**Qué se puede hacer.** Dividir cada indicador entre su desviación estándar iguala la influencia. O dejarlo así y decirlo: si todos los distritos van bien en algo, está bien que eso no los distinga.

## Problemas
### Influencia de un indicador
Dos indicadores sin relación entre sí pesan lo mismo. Sus desviaciones estándar entre distritos son 8 y 4. ¿Qué porcentaje de la varianza del índice viene del primero?
:::respuesta 80 %
Correcto.
:::
:::si 66.7
Usaste las desviaciones. Lo que se suma son las varianzas, 64 y 16.
:::
:::si 50
Ese es el peso escrito. La influencia depende de cuánto varía cada uno.
:::
:::pista
Eleva al cuadrado antes de comparar.
:::
:::solución
$64/(64+16)=80\,\%$. Con pesos iguales, se cancelan.
:::
### Compensación entre dos indicadores
En un índice con promedio ponderado, el agua pesa 0.6 y los caminos, 0.2. Un distrito pierde 1 punto en agua. ¿Cuántos puntos debe ganar en caminos para quedar igual?
:::respuesta 3 puntos
Correcto.
:::
:::si 0.33
Está al revés. Caminos pesa menos, así que hace falta ganar más ahí.
:::
:::si 0.4
Esa es la diferencia entre los pesos. La compensación es su cociente.
:::
:::pista
Lo que se pierde es 0.6. ¿Cuántas veces 0.2 lo cubre?
:::
:::solución
$0.6/0.2=3$. Si a nadie le parece razonable ese cambio, los pesos no dicen lo que se quería.
:::
### Cinco indicadores iguales
Un índice de bienestar infantil promedia vacunas, talla, anemia, controles de salud y asistencia escolar, con el mismo peso. ¿Qué crítica es la más importante?
:::opciones
- La salud termina pesando 80 % :: Correcto. Nadie lo decidió: sale de haber encontrado más indicadores de salud.
- Los pesos iguales siempre están mal :: Pueden ser razonables. Aquí el problema es que se repartieron entre indicadores y no entre dimensiones.
- Faltan indicadores para que sea estadístico :: Agregar más de salud lo empeoraría.
:::
:::pista
Cuenta cuántos son de salud.
:::
:::solución
Son cuatro de cinco. Una salida es dar la mitad a salud y la mitad a educación, y repartir la mitad de salud entre sus cuatro indicadores.
:::

## Cuándo no vale
- **La cuenta de la varianza** supone indicadores sin relación. Si van juntos, se refuerzan, y su influencia es mayor que la que da esta cuenta.
- **En la media geométrica** el intercambio no es constante: mientras menos se tiene de algo, más vale.
- **No se eligen después de ver el orden.** Con los pesos a la vista de los resultados es fácil subir a un distrito.

## En R
```r
s <- c(0.3, 0.1); w <- c(0.5, 0.5)
(w * s)^2 / sum((w * s)^2)                           # 0.9 y 0.1, influencia de cada uno
0.6 / 0.2                                            # 3, compensación
# Con datos: cor(z, z %*% w)^2 dice cuánto va cada indicador con el índice
```

## Para el informe
"Las tres dimensiones pesan lo mismo. Dentro de salud, el peso se reparte entre sus cuatro indicadores. El anexo muestra cuánto va cada indicador con el índice final."

## Dónde leerlo
El <a href="https://knowledge-for-policy.ec.europa.eu/sites/default/files/jrc47008_handbook_final.pdf" target="_blank" rel="noreferrer">manual de la OCDE y la Comisión Europea</a> dedica un paso a los pesos y explica por qué en un promedio son una tasa de intercambio. En inglés.
