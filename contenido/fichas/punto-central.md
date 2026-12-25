---
en: center points, curvature
simbolos: []
alias: [punto central, puntos centrales, curvatura, prueba de curvatura, center points, valor intermedio, relación no lineal en un experimento]
preguntas: ["Probé el mínimo y el máximo. ¿Y si lo mejor está en el medio?", "¿Cómo sé si basta con dos niveles?"]
respuesta: "Es agregar unas pruebas con todos los valores en la mitad. Si el resultado del medio no es el promedio de los extremos, la relación tiene una curva."
formula: |
  $$\text{curva}=\n{1}{\bar Y_{\text{centro}}}-\n{2}{\bar Y_{\text{extremos}}}$$
  1 arriba | promedio de las pruebas del medio
  2 abajo | promedio de las esquinas
  lee | la curva es el promedio del centro menos el promedio de los extremos.
confunde:
  - [mejor-punto, "El punto central avisa que hay una curva. No dice dónde está lo mejor: para eso hacen falta más valores."]
  - [curvas, "Busca la curva en datos que ya existen. Aquí se planean unas pruebas para poder verla."]
---
## La idea
Un descuento de 5 % vende poco. Uno de 25 % también, porque la gente desconfía. Con esos dos niveles, el experimento dice que el descuento **no importa**. Uno de 15 % habría vendido el doble.

Dos puntos siempre dan una recta. **Para ver una curva hace falta un tercero, y no hace falta cruzarlo con todo:** bastan unas pruebas con todos los factores en su valor medio.

Si la relación es recta, el centro queda en el promedio de las esquinas. Si no, hay curva.

**Esas pruebas hacen otro trabajo.** Como son iguales entre sí, lo que varían muestra el azar puro. Suelen ser de 3 a 5, repartidas al comienzo, en medio y al final. Si las del final salen distintas de las del comienzo, algo cambió durante el estudio.

## Un ejemplo resuelto
Un servicio prueba un descuento de 5 o 15 % y 1 o 3 recordatorios. Es el porcentaje que renueva, con datos inventados:

| | 1 recordatorio | 3 recordatorios |
|:--|--:|--:|
| 5 % | 20 | 28 |
| 15 % | 30 | 38 |

El promedio de las cuatro esquinas es 29. Con 10 % y 2 recordatorios se repitió cuatro veces: 34, 35, 37 y 38. Su promedio es 36, y su desviación, 1.83.
:::anota
$$t=\frac{\n{1}{36-29}}{\n{2}{1.83\sqrt{\tfrac14+\tfrac14}}}=5.4$$
1 arriba | siete puntos de curva
2 abajo | el error, con la variación del centro
:::

Con 3 grados de libertad el corte es 3.18. **Hay una curva.** El modelo de dos niveles predice 29 en el medio y se equivoca por 7. No se sabe si la curva es del descuento, de los recordatorios o de los dos.

## Problemas
### Tamaño de la curva
Las cuatro esquinas dan 40, 46, 50 y 56. Las tres pruebas del centro, 47, 48 y 49. ¿Cuánto vale la curva?
:::respuesta 0 0
Correcto. El centro está justo en el promedio de las esquinas.
:::
:::si 8
Eso es el centro menos la esquina más baja.
:::
:::pista
Promedia cada grupo y resta.
:::
:::solución
$48-192/4=48-48=0$. Dos niveles describen bien esta zona.
:::
### Error de la comparación
Hay ocho esquinas y cuatro pruebas en el centro, con una desviación de 3. ¿Cuál es el error estándar de la diferencia entre los dos promedios?
:::respuesta 1.84 0.01
Correcto.
:::
:::si 1.5
Ese es solo el error del centro. Las esquinas también tienen el suyo.
:::
:::si 0.87
Dividiste entre las 12 pruebas juntas.
:::
:::pista
$3\sqrt{1/8+1/4}$.
:::
:::solución
$3\cdot0.612=1.84$.
:::
### Curva encontrada
La prueba muestra una curva clara con tres factores. ¿Qué sigue?
:::opciones
- Agregar pruebas con más valores de cada factor :: Correcto. Con eso se sabe de qué factor es la curva y dónde está lo mejor.
- Elegir el centro, que salió mejor que las esquinas :: Es mejor que ellas. Puede haber un valor todavía mejor cerca.
- Repetir las esquinas con más casos :: Más datos en las esquinas no muestran lo que pasa entre ellas.
:::
:::pista
El centro mezcla las curvas de los tres.
:::
:::solución
Se agregan puntos sobre cada eje. Es el paso a la ficha [[mejor-punto]].
:::

## Cuándo no vale
- **Con factores que no son números,** como el color o el remitente, no hay valor medio. Se prueba el centro de los que sí lo tienen, en cada versión de los otros.
- **Dos curvas opuestas se pueden cancelar,** y el centro sale igual al promedio.
- **Con pocas pruebas** solo se ve una curva grande.
- **Si el efecto sube y se aplana,** el punto medio lo muestra, y una curva simétrica no lo describe bien.

## En R
```r
esq <- c(20, 28, 30, 38); cen <- c(34, 35, 37, 38)
t <- (mean(cen) - mean(esq)) / (sd(cen) * sqrt(1/4 + 1/4)); t        # 5.4
2 * pt(-abs(t), 3)                                                 # 0.012
```

## Para el informe
"Se agregaron cuatro pruebas con los valores intermedios. Su resultado superó en 7 puntos al promedio de los extremos, por lo que la relación no es una recta."

## Dónde leerlo
El <a href="https://www.itl.nist.gov/div898/handbook/pri/section3/pri337.htm" target="_blank" rel="noreferrer">manual del NIST</a> dice cuántos puntos centrales usar y cómo repartirlos. En inglés.
