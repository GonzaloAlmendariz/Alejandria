---
en: audience rating and share
simbolos: []
alias: [rating, share, cuota de pantalla, audiencia de televisión, encendido, people meter, audímetro, audiencia de radio, puntos de rating]
preguntas: ["¿Qué diferencia hay entre rating y share?", "¿Un punto de rating es una diferencia de verdad?"]
respuesta: "El rating es la parte de toda la población que ve un programa. El share es la parte de quienes tienen el televisor prendido en ese momento."
formula: |
  $$\text{rating}=\n{1}{\text{encendido}}\cdot\n{2}{\text{share}}$$
  1 abajo | parte de la gente que ve televisión a esa hora
  2 abajo | de esos, los que ven el programa
  lee | la parte que está viendo televisión, por la parte de esa que ve el programa.
figura: rating-share
confunde:
  - [presion-publicitaria, "**\"El programa bajó de share, así que perdió público.\"** Es falso: puede haber ganado gente mientras más personas prendían el televisor. La otra ficha suma los puntos de una campaña entera. Aquí se lee un programa en un momento."]
---
## La idea
Un programa de medianoche tiene 40 % de share y 4 puntos de rating. Uno de las 8 p. m. tiene 25 % de share y 12 puntos. **El segundo tiene el triple de público.** El primero reina entre los pocos que siguen despiertos.

**Para vender publicidad importa el rating:** cuánta gente la verá. **Para juzgar un programa ayuda el share:** cómo le fue frente a lo que daban los otros a esa hora.

**De dónde sale.** En una muestra de hogares se conecta un aparato al televisor. Registra el canal minuto a minuto, y cada persona aprieta su botón cuando está mirando. En el Perú se usa desde 1996. Una publicación de la Universidad Católica hablaba de más de 800 hogares.

**El margen es grande para lo que se discute.** Con 3000 personas en la muestra, un programa de 8 puntos tiene un margen cercano a 1 punto. Y es mayor, porque los miembros de un hogar ven lo mismo. Los titulares de "ganó por tres décimas" son azar.

**El promedio de un mes es mucho más firme** que el de una noche, aunque no tanto como parece: son los mismos hogares cada día.

## Un ejemplo resuelto
Son datos inventados. A las 9 p. m., de 10 millones de personas, 4 millones están viendo televisión. Un programa lo ve 1 millón.
:::anota
$$\text{rating}=\frac{1}{\n{1}{10}}=10\,\%\qquad\text{share}=\frac1{\n{2}{4}}=25\,\%$$
1 abajo | toda la gente
2 abajo | solo quienes ven televisión
:::
La semana siguiente hay un partido y se prenden más televisores: 6 millones. El programa tiene 1.2 millones. **Su rating sube a 12 y su share baja a 20 %.** Ganó público y perdió parte del pastel.

## Problemas
### Rating con encendido y share
A una hora, el 35 % de la gente ve televisión. Un programa tiene 20 % de share. ¿Cuántos puntos de rating tiene?
:::respuesta 7
Correcto.
:::
:::si 57.1
Dividiste. El rating es una parte de otra parte: se multiplica.
:::
:::si 55
Sumaste. Son porcentajes de bases distintas.
:::
:::pista
El 20 % de 35.
:::
:::solución
$$0.35\cdot0.20=7\,\%$$
:::
### Margen de un programa
En una muestra de 2500 personas, un programa tiene 10 puntos de rating. ¿Cuál es su margen, en puntos, como si fuera una muestra simple?
:::respuesta 1.18 0.03 puntos
Correcto. El real es algo mayor.
:::
:::si 0.6
Ese es el error estándar. Falta multiplicar por 1.96.
:::
:::si 1.96
Usaste 50 % en lugar de 10 %.
:::
:::pista
$1.96\sqrt{10\cdot90/2500}$.
:::
:::solución
$$1.96\cdot0.6=1.18$$
:::
### Diferencia de medio punto
Un canal anuncia que su noticiero superó al rival, 8.4 a 7.9, el martes. ¿Qué se dice?
:::opciones
- Que están parejos: la diferencia es menor que el margen de una noche :: Correcto. Conviene mirar el promedio de varias semanas.
- Que el canal tiene razón, porque el aparato mide exacto :: Mide exacto a los hogares de la muestra. El azar está en qué hogares son.
- Que el rating no sirve :: Sirve para diferencias grandes y para tendencias.
:::
:::pista
¿Cuál es el margen de cada cifra?
:::
:::solución
La primera. Para comparar dos programas se usa el [[rondas|margen de una diferencia]].
:::

## Cuándo no vale
- **Lo que se ve después o en otra pantalla.** El celular, la repetición y las plataformas se miden aparte, o no se miden.
- **Con una base distinta.** "Rating de hogares" y "rating de personas" no se comparan. Tampoco el de una ciudad con el del país.
- **Aparato prendido no es atención.** Nadie apretó el botón al salir a la cocina.
- **Programas con muy poco público.** Con 5 personas en la muestra no hay nada que leer.

## En R
```r
ver <- function(prog, prendido, total) round(100 * c(rating = prog / total, share = prog / prendido), 1)
ver(1, 4, 10); ver(1.2, 6, 10)                                 # 10 25 y 12 20
round(1.96 * sqrt(c(10 * 90 / 2500, 8 * 92 / 3000)), 2)        # 1.18 0.97
```

## Para el informe
:::anota
"El programa tuvo {1:10 puntos de rating de personas} y {2:25 % de share}, {3:en promedio de cuatro semanas, en Lima}."
1 arriba | de personas o de hogares, siempre se dice
2 abajo | frente a los que miraban a esa hora
3 abajo | periodo y lugar
:::

## Dónde leerlo
- <a href="https://www.consumer.es/economia-domestica/sociedad-consumo/audiencia-en-television.html" target="_blank" rel="noreferrer">Consumer, audiencia en televisión</a>, abierto. Rating, share y cómo funciona el aparato.
- <a href="https://textos.pucp.edu.pe/textos/descargar/1214" target="_blank" rel="noreferrer">Universidad Católica del Perú, sobre la medición de audiencias</a>, abierto. Los aparatos y las muestras en el país. No dice la muestra de hoy.
