---
en: low birthweight prevalence, birthweight heaping
simbolos: []
alias: [bajo peso al nacer, peso al nacer, menos de 2500 gramos, 2.5 kilos, recién nacidos pequeños, low birthweight]
preguntas: ["¿Qué hago con los bebés que pesaron justo 2500 gramos?", "¿Y con los que nunca se pesaron?"]
respuesta: "Es la parte de los bebés que nace con menos de 2500 gramos. Muchos pesos se redondean justo a 2500, y una parte de ellos era menor."
formula: |
  $$B=\frac{\n{1}{b}+\n{2}{\frac14 r}}{\n{3}{p}}$$
  1 arriba | menos de 2500 gramos
  2 arriba | un cuarto de los de 2500 justos
  3 abajo | todos los pesados
  lee | el bajo peso son los que pesan menos, más la cuarta parte de los de dos mil quinientos justos, entre todos.
figura: bajo-peso-nacer
confunde:
  - [peso-declarado, "**\"Pesó 2500: no es bajo peso.\"** Es cierto para ese bebé y falso para el total, porque a muchos de 2480 se les anotó 2500. En la otra ficha la gente se quita kilos. Aquí se redondea justo en el corte."]
---
## La idea
Dos cosas bajan la cifra de una encuesta.

**Los pesos se redondean.** La madre recuerda "dos y medio", y en la tarjeta también se anota 2500 o 3000. Bajo peso es **menos de** 2500, así que todos los de 2500 justos quedan fuera, y algunos pesaban 2460.

Se midió con 88 encuestas: lo razonable es contar como bajo peso **a uno de cada cuatro** de los que dicen 2500 justos.

**No todos se pesaron.** Un bebé que nació en casa, lejos, no tiene peso. Y nacer lejos va junto con más riesgo. En 62 encuestas de distintos países, casi la mitad no se había pesado. Ahí se pregunta a la madre si nació "muy pequeño, pequeño, mediano o grande", y se usa para corregir.

**Con las dos correcciones,** el promedio de esas encuestas pasó de 11.2 a 14.0 %.

**En el Perú** casi todos los partos son en un establecimiento, y ahí se pesa. En 2024, el 7.3 % nació con bajo peso.

## Un ejemplo resuelto
Son datos inventados, de 500 bebés pesados: 35 con menos de 2500 gramos y 24 con 2500 justos:

:::anota
$$\frac{35}{500}=7.0\,\%\qquad\frac{35+\n{1}{\frac{24}{4}}}{500}=8.2\,\%$$
1 arriba | uno de cada cuatro
:::
**Sube 1.2 puntos sin que haya cambiado ningún bebé.**

**Cuidado con comparar.** Si otra región tiene balanzas digitales y anota 2480, su cifra no necesita corrección. Comparada con esta sin corregir, parecería peor.

**Hay 60 bebés más que no se pesaron.** Se informan aparte, con su porcentaje. Decir "7 % de los nacidos" es falso. Es 7 % **de los que se pesaron.**

## Problemas
### Corrección del redondeo
De 400 bebés pesados, 30 tienen menos de 2500 gramos y 40 tienen 2500 justos. ¿Qué porcentaje es el bajo peso corregido?
:::respuesta 10
Correcto.
:::
:::si 7.5
Falta un cuarto de los de 2500 justos.
:::
:::si 17.5
Sumaste a todos los de 2500.
:::
:::pista
$(30+10)/400$.
:::
:::solución
$$\frac{30+10}{400}=10\,\%$$
:::
### Bebés sin peso
De 600 nacidos se pesó a 480. De los pesados, 9 % tuvo bajo peso. Si entre los no pesados fuera 15 %, ¿cuál sería el total?
:::respuesta 10.2
Correcto.
:::
:::si 12
Promediaste los dos porcentajes. Hay cuatro veces más pesados.
:::
:::si 9
Ese es solo el de los pesados.
:::
:::pista
$(480\cdot0.09+120\cdot0.15)/600$.
:::
:::solución
$$\frac{43.2+18}{600}=10.2\,\%$$
:::
### Subida de un año a otro
El bajo peso pasó de 7.3 a 8.4 % entre un año y el primer semestre del siguiente, con la mitad de la muestra. ¿Qué se dice?
:::opciones
- Se mira el intervalo y se espera al año completo :: Correcto. Con media muestra, un punto puede ser azar.
- Que empeoró 15 % :: Puede que no haya cambiado nada.
- Que se revise a quienes pesan :: No hay ninguna señal de eso.
:::
:::pista
¿Con cuántos bebés salió cada cifra?
:::
:::solución
La primera. También se mira si el redondeo a 2500 cambió.
:::

## Cuándo no vale
- **Decidir sobre un bebé.** La corrección es para el total.
- **Balanzas que anotan de diez en diez gramos.** Si casi no hay montón en 2500, no se corrige.
- **Mezclar causas.** Un bebé puede ser pequeño por nacer antes de tiempo o por crecer poco. Hace falta la semana de embarazo.

## En R
```r
bajo <- 35; justo <- 24; pesados <- 500
100 * c(sin = bajo, con = bajo + justo / 4) / pesados          # 7.0 8.2
100 * weighted.mean(c(0.09, 0.15), c(480, 120))                # 10.2
```

## Para el informe
:::anota
"{1:El 8.2 % de los bebés que se pesaron nació con menos de 2500 gramos}, {2:contando a uno de cada cuatro de los anotados con 2500 justos}. {3:El 11 % de los nacidos no se pesó}."
1 arriba | de quiénes
2 abajo | la corrección
3 abajo | los que faltan
:::

## Dónde leerlo
- <a href="https://scielosp.org/article/bwho/2005.v83n3/178-185d" target="_blank" rel="noreferrer">Boletín de la OMS, estimación del bajo peso al nacer, 2005</a>, abierto, en inglés. De dónde salen el cuarto y la corrección por tamaño.
- <a href="https://proyectos.inei.gob.pe/endes/2024/ppr2/indicadores_de_resultados_de_los_programas_presupuestales_endes_2024.pdf" target="_blank" rel="noreferrer">INEI, indicadores de los programas presupuestales, ENDES 2024</a>, abierto. La cifra del Perú.
