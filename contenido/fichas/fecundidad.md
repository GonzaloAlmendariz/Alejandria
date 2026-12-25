---
en: total fertility rate
simbolos: ["TGF"]
alias: [tasa global de fecundidad, TGF, hijos por mujer, tasa de natalidad, tasas específicas de fecundidad, nivel de reemplazo, total fertility rate, TFR]
preguntas: ["¿Qué quiere decir 1.9 hijos por mujer?", "¿Cómo se calcula la tasa global de fecundidad con una encuesta?"]
respuesta: "Es cuántos hijos tendría una mujer si a cada edad los tuviera al ritmo de las mujeres que hoy tienen esa edad."
formula: |
  $$\text{TGF}=\n{1}{5}\cdot\sum_x\n{2}{f_x}$$
  1 arriba | años que pasa en cada grupo de edad
  2 abajo | nacimientos al año por mujer de ese grupo
  lee | la tasa global es cinco por la suma de las tasas de cada grupo de edad.
figura: fecundidad
confunde:
  - [tabla-vida, "**\"Las mujeres tienen 1.9 hijos.\"** Es falso como descripción: ninguna mujer vivió esas tasas juntas. Se arma con mujeres de edades distintas en un mismo año, igual que la esperanza de vida."]
  - [ajuste-edad, "La tasa de natalidad divide entre toda la población y depende de cuántas jóvenes haya. Esta no: pesa igual a todas las edades."]
---
## La idea
La **tasa de natalidad**, nacimientos por cada mil habitantes, tiene un problema: en el denominador hay niños, ancianos y hombres. Un país con muchas jóvenes tiene una natalidad alta aunque cada una tenga pocos hijos.

La **tasa global de fecundidad** evita eso en dos pasos:
1. Para cada grupo de edad, de 15 a 49, los nacimientos del año entre las mujeres de ese grupo. Es la **tasa específica** $f_x$.
1. Se suman y se multiplican por 5, porque una mujer pasa cinco años en cada grupo.

El resultado son hijos por mujer. Con **2.1**, cada generación deja otra del mismo tamaño: dos por la pareja y un poco más por las niñas que no llegan a ser madres.

**En una encuesta** se pregunta a cada mujer la fecha de cada nacimiento. Como hay pocos en un año, la ENDES junta los tres años anteriores a la entrevista.

## Un ejemplo resuelto
Tasas por cada mil mujeres, inventadas:

| Edad | 15 a 19 | 20 a 24 | 25 a 29 | 30 a 34 | 35 a 39 | 40 a 44 | 45 a 49 |
|:--|--:|--:|--:|--:|--:|--:|--:|
| Tasa | 40 | 90 | 100 | 80 | 50 | 18 | 2 |

:::anota
$$5\cdot\frac{\n{1}{40+90+100+80+50+18+2}}{\n{2}{1000}}=5\cdot0.38=1.9$$
1 arriba | suman 380 por mil
2 abajo | para volver a hijos por mujer
:::

Es menos de 2.1. Si se mantuviera durante décadas, y sin migración, la población terminaría bajando. Puede tardar mucho: mientras haya muchas jóvenes, seguirán naciendo más personas de las que mueren.

## Problemas
### Tasa específica en una encuesta
En una encuesta, las mujeres de 25 a 29 suman 1 200 años de exposición en los tres últimos años y tuvieron 108 hijos. ¿Cuál es su tasa, por mil?
:::respuesta 90
Correcto.
:::
:::si 30
La exposición ya suma los tres años. No se divide otra vez.
:::
:::pista
$108/1\,200$.
:::
:::solución
$0.09$: 90 nacimientos por cada mil mujeres y por año.
:::
### Tasa global
Las siete tasas específicas suman 460 por mil. ¿Cuántos hijos por mujer son?
:::respuesta 2.3
Correcto.
:::
:::si 0.46
Falta multiplicar por los cinco años de cada grupo.
:::
:::si 3.22
Multiplicaste por los siete grupos. Se multiplica por los años que dura cada uno.
:::
:::pista
$5\times0.46$.
:::
:::solución
$2.3$ hijos por mujer.
:::
### Mujeres que esperan
En cinco años, muchas mujeres deciden tener su primer hijo a los 31 y no a los 27. Al final tendrán los mismos hijos. ¿Qué pasa con la tasa global en esos años?
:::opciones
- Baja un tiempo, aunque cada una termine con los mismos :: Correcto. Los nacimientos se corren hacia adelante y en estos años faltan.
- No cambia, porque tendrán los mismos hijos :: La tasa cuenta los nacimientos de estos años, no los de toda la vida.
- Sube, porque se juntan con los de las mayores :: Eso puede pasar después, cuando lleguen los que se postergaron.
:::
:::pista
¿Cuántos nacimientos hay en los años en que ellas esperan?
:::
:::solución
Por eso una caída brusca no siempre quiere decir familias más chicas. Se compara con los hijos que tuvieron las mujeres que ya cumplieron 50.
:::

## Cuándo no vale
- **Cuando cambia la edad de tener hijos,** sube o baja sin que cambie el tamaño final de las familias.
- **En una provincia o un distrito,** una encuesta tiene muy pocos nacimientos por edad. Se usan registros.
- **No se compara con "hijos por mujer" de un censo,** que cuenta los que cada una ya tuvo, sin que haya terminado.

## En R
```r
f <- c(40, 90, 100, 80, 50, 18, 2) / 1000
5 * sum(f)                                     # 1.9
sum(f * seq(17.5, 47.5, 5)) / sum(f)           # edad media al tener hijos: 28.4
```

## Para el informe
"La tasa global de fecundidad de los tres años anteriores a la encuesta es de 1.9 hijos por mujer. Es el número de hijos que tendría una mujer si en cada edad los tuviera al ritmo observado en ese periodo."

## Dónde leerlo
<a href="https://proyectos.inei.gob.pe/endes/2024/departamentales/Endes15/pdf/Cap03.pdf" target="_blank" rel="noreferrer">ENDES 2024, Lima Metropolitana, capítulo 3</a>, del INEI: la definición, los tres años de referencia y un valor real, 1.2 hijos por mujer. Sobre las demás medidas y el efecto de esperar, <a href="https://www.un.org/development/desa/pd/sites/www.un.org.development.desa.pd/files/unpd_ws_201510_ppt_fertility.pdf" target="_blank" rel="noreferrer">una presentación de Naciones Unidas</a>, en inglés.
