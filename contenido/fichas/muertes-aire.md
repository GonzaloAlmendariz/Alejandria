---
en: health burden of air pollution
simbolos: ["M", "RR", "c", "c_0"]
alias: [contaminación del aire, calidad del aire, PM2.5, partículas finas, muertes por contaminación, muertes atribuibles, smog, air pollution, AirQ]
preguntas: ["¿Cuántas muertes causa el aire sucio?", "¿Cómo se calculan las muertes por contaminación?"]
respuesta: "Son las muertes que no ocurrirían con aire limpio. Dependen de cuánto sube el riesgo por cada 10 microgramos y de cuánto se pasa la ciudad del nivel recomendado."
formula: |
  $$\n{1}{M}\left(1-\frac1{\n{2}{\text{RR}}^{\,(\n{3}{c-c_0})/10}}\right)$$
  1 arriba | muertes del año
  2 abajo | riesgo por cada 10 microgramos más
  3 arriba | lo que se pasa del nivel de referencia
  lee | las muertes atribuibles son las del año por uno menos uno entre RR elevado a lo que se pasa, entre diez.
figura: muertes-aire
confunde:
  - [fraccion-atribuible, "Allí una parte de la gente está expuesta y otra no. Aquí todos respiran el mismo aire, y lo que cambia es la dosis."]
  - [exceso-muertes, "**\"Se contaron 1400 muertos por el aire.\"** Es falso. Nadie las contó una por una: se calcularon con una fórmula. El exceso de muertes sí parte de las que hubo."]
---
## La idea
Ningún certificado de defunción dice "aire sucio". Mueren más personas del corazón y de los pulmones, y se calcula cuántas de más.

Hacen falta tres datos:

- **Las muertes** de adultos en un año.
- **El aire:** el promedio anual de partículas finas, llamadas **PM2.5**, en microgramos por metro cúbico.
- **El riesgo:** la Organización Mundial de la Salud usa **1.08** por cada 10 microgramos más, con un margen de 1.06 a 1.09. Es 8 % más de muertes.

La referencia es el nivel que recomienda la misma organización, **5 microgramos.**

El riesgo se multiplica: con 20 microgramos por encima no es 16 % más, es $1.08\cdot1.08=1.166$.

## Un ejemplo resuelto
Una ciudad inventada con 10 mil muertes de adultos al año y un promedio de 25 microgramos.
:::anota
$$\n{1}{10\,000}\left(1-\frac1{\n{2}{1.08}^{\,\n{3}{2}}}\right)\approx1427$$
1 arriba | muertes del año
2 abajo | riesgo por cada 10
3 arriba | se pasa 20, dos veces 10
:::
Con el margen del riesgo, de 1.06 a 1.09, salen entre **1100 y 1583.** Se informa el rango. Dar 1427 exactas promete una precisión que no hay.

## Problemas
### Riesgo de una ciudad
El aire de una ciudad pasa la referencia en 30 microgramos. El riesgo es 1.08 por cada 10. ¿Por cuánto se multiplica en total? Usa tres decimales.
:::respuesta 1.26
Correcto.
:::
:::si 1.24
Sumaste 8 % tres veces. El riesgo se multiplica.
:::
:::si 3.24
Es 1.08 elevado a 3, no por 3.
:::
:::pista
Son tres veces 10.
:::
:::solución
$1.08^3=1.260$.
:::
### Muertes evitables
En una ciudad mueren 4000 adultos al año y el riesgo con ese aire es 1.25 veces el de referencia. ¿Cuántas muertes son atribuibles?
:::respuesta 800
Correcto.
:::
:::si 1000
Usaste el 25 % sobre todas. Hay que dividir entre 1.25.
:::
:::si 3200
Son las que ocurrirían igual.
:::
:::pista
¿Cuántas habría sin ese riesgo?
:::
:::solución
Sin el riesgo habría $4000/1.25=3200$. Sobran 800.
:::
### Un solo sensor
El promedio de la ciudad viene de un sensor en la avenida más cargada. ¿Qué le pasa al cálculo?
:::opciones
- Sale demasiado alto :: Correcto. Casi nadie vive con el aire de esa avenida.
- Nada, es un dato medido :: Mide bien un lugar que no representa al resto.
- Sale demasiado bajo :: La avenida cargada tiene más partículas, no menos.
:::
:::pista
¿Dónde respira la mayoría?
:::
:::solución
La primera. Se busca el promedio donde vive la gente, con varios puntos.
:::

## Cuándo no vale
- **Muy por encima de lo estudiado.** La recta de 8 % viene sobre todo de ciudades con aire moderado. Con niveles muy altos exagera, y existen curvas para eso.
- **Con el promedio de un mes.** El riesgo es de años respirando ese aire.
- **Sumando contaminantes.** Vienen de los mismos motores. Sumar sus muertes cuenta a las mismas personas dos veces.

## Para el informe
:::anota
"Con aire en el nivel recomendado habría {1:entre 1100 y 1580 muertes menos al año}. {2:Es un cálculo con el riesgo de la OMS, no un conteo}."
1 arriba | rango, sin cifra exacta
2 abajo | de dónde sale
:::

## Dónde leerlo
- OMS, <a href="https://www.ncbi.nlm.nih.gov/books/NBK574591/" target="_blank" rel="noreferrer">guías de calidad del aire de 2021</a>, en inglés. De ahí salen el nivel de 5 y el riesgo de 1.08.
