---
en: robust scale estimation
simbolos: []
alias: [dispersión robusta, robust scale, MAD, desviación absoluta mediana, rango intercuartílico normalizado]
preguntas: ["¿Cómo mido la variación si hay un valor absurdo?", "¿Por qué se multiplica por 1.4826?"]
respuesta: "Se mide a qué distancia de la mediana está el dato del medio. Al multiplicar por 1.4826 se puede comparar con una desviación común."
confunde:
  - [varianzas, "La varianza eleva las distancias al cuadrado. Un solo dato lejano puede poner casi todo el resultado."]
  - [atipicos, "Allí esta medida sirve para marcar datos raros. Aquí se usa como resumen de la variación."]
---
## La idea
Un dato mal digitado estira la desviación más que a la media, porque su distancia entra **al cuadrado**. Hay dos medidas que casi no lo notan.

**La MAD.** Es la mediana de las distancias a la mediana. **El rango intercuartílico** (RIC) es lo que mide la mitad central.

Las dos se llevan a la escala de la desviación, para poder compararlas:
:::anota
$$\n{1}{1.4826}\cdot\text{MAD}\qquad\frac{\text{RIC}}{\n{2}{1.349}}$$
1 arriba | $1/0.6745$
2 abajo | $2\cdot0.6745$
:::

**De dónde sale 0.6745.** En una curva normal, la mitad de la gente está a menos de 0.6745 desviaciones del centro. Entonces la MAD vale 0.6745 desviaciones, y el RIC, el doble. Los factores solo valen si el centro de los datos se parece a esa curva.

## Un ejemplo resuelto
Diez hogares inventados gastan por semana 40, 45, 50, 52, 55, 58, 60, 65, 70 y 405 soles. El 405 es un error. La mediana es 56.5.

Las distancias ordenadas son 1.5, 1.5, 3.5, 4.5, **6.5, 8.5,** 11.5, 13.5, 16.5 y 348.5. La del medio es 7.5:
:::anota
$$\n{1}{1.4826}\cdot\n{2}{7.5}=11.1$$
1 abajo | para comparar
2 arriba | MAD
:::

| Medida | Los diez | Sin el 405 |
|:--|--:|--:|
| Desviación | 111 | 9.5 |
| MAD por 1.4826 | 11.1 | 7.4 |
| RIC entre 1.349 | 9.8 | 7.4 |

La desviación se multiplica casi por doce. Las otras dos suben la mitad o menos.

## Problemas
### MAD de cinco datos
Los minutos de cinco entrevistas fueron 20, 22, 25, 29 y 90. ¿Cuánto vale la MAD, sin multiplicar?
:::respuesta 4 0.001 minutos
Correcto.
:::
:::si 5.93
Ya está multiplicada por 1.4826.
:::
:::si 15.4
Es el promedio de las distancias. Se toma la del medio.
:::
:::pista
La mediana es 25. Las distancias son 5, 3, 0, 4 y 65.
:::
:::solución
Ordenadas: 0, 3, 4, 5 y 65. La del medio es 4.
:::
### Del rango a la desviación
La mitad central de las notas va de 42 a 69, con forma casi normal. ¿Cuánto es la desviación, según el RIC?
:::respuesta 20 0.05 puntos
Correcto.
:::
:::si 27
Es el RIC. Falta dividir entre 1.349.
:::
:::pista
$(69-42)/1.349$.
:::
:::solución
$27/1.349=20.0$.
:::
### MAD igual a cero
En una pregunta sobre número de autos, 60 % de los hogares contestó 0. La MAD da 0. ¿Qué significa?
:::opciones
- Más de la mitad contestó lo mismo, y la medida no sirve aquí :: Correcto. Más de la mitad de las distancias a la mediana son cero.
- Todos los hogares tienen lo mismo :: El 40 % tiene al menos un auto.
- Hay un error de cálculo :: Es el resultado correcto de una medida mal elegida.
:::
:::pista
¿Cuál es la mediana? ¿A qué distancia está la mayoría?
:::
:::solución
Con conteos chicos conviene dar la tabla de frecuencias.
:::

## Cuándo no vale
- **Muchos valores repetidos.** La MAD puede dar cero aunque haya variación.
- **Forma muy estirada hacia un lado.** La MAD mide igual hacia los dos lados y mezcla dos distancias distintas. El RIC se presenta mejor con sus dos límites.
- **Se necesita el margen de una media.** Ese margen usa la desviación común, porque la media sí siente los valores extremos.

## En R
```r
g <- c(40, 45, 50, 52, 55, 58, 60, 65, 70, 405)
c(sd(g), mad(g), IQR(g) / 1.349)                         # 111, 11.1 y 9.8
c(sd(g[-10]), mad(g[-10]), IQR(g[-10]) / 1.349)          # 9.5, 7.4 y 7.4
mad(c(20, 22, 25, 29, 90), constant = 1)                 # 4
```

## Para el informe
"El gasto mediano es de 56.5 soles, con una dispersión típica de 11 soles (desviación absoluta mediana, en escala de desviación estándar)."

## Dónde leerlo
Los <a href="https://www.stat.berkeley.edu/~stark/Teach/S240/Notes/ch9.pdf" target="_blank" rel="noreferrer">apuntes de Philip Stark en Berkeley</a> comparan la resistencia de la desviación, del rango intercuartílico y de la MAD. En inglés.
