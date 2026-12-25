---
en: triple differences, DDD
simbolos: [DDD, "DD_A", "DD_B"]
alias: [triple diferencia, diferencias triples, triple differences, difference-in-difference-in-differences, DDD]
preguntas: ["En el distrito del programa pasó otra cosa a la vez, ¿cómo la descuento?", "¿Para qué restar otra doble diferencia?"]
respuesta: "Resta dos diferencias en diferencias: la de quienes podían recibir el programa y la de vecinos que no podían. Descuenta lo que cambió solo en ese lugar."
formula: |
  $$\text{DDD}=\n{1}{\text{DD}_A}-\n{2}{\text{DD}_B}$$
  1 arriba | la doble resta entre quienes podían recibirlo
  2 abajo | la misma cuenta, entre quienes no podían
  lee | la diferencia en diferencias del grupo elegible menos la del grupo no elegible.
figura: triple-diferencia
confunde:
  - [did, "**\"Restar una vez más siempre mejora el resultado.\"** Es falso. Agrega otro supuesto y casi siempre aumenta el error estándar. Conviene cuando hay una razón concreta para dudar de la doble resta."]
  - [efectos-grupo, "También se restan dos efectos. Ahí se pregunta si el programa ayudó más a unos que a otros; aquí el segundo grupo no recibió nada y solo mide lo que cambió en el lugar."]
---
## La idea
Una pensión para mayores de 65 años empezó en la región Norte. Al comparar el gasto de los mayores del Norte con los del Sur, antes y después, sale que subió 50 soles más. Pero ese año el Norte tuvo una gran cosecha, que subió el gasto de todos.

Las personas de 55 a 64 años no reciben la pensión y también vivieron la cosecha. Con ellas se hace la misma cuenta. Lo que salga ahí es el cambio del Norte sin pensión, y se resta. Esa es la **triple diferencia** (*triple differences*).

:::anota
$$\n{1}{50}-\n{2}{30}=\n{3}{20}$$
1 arriba | mayores de 65: pensión y cosecha
2 abajo | de 55 a 64: solo cosecha
3 arriba | la pensión
:::

**El supuesto.** No hace falta que las dos dobles restas estén libres de sesgo. Hace falta que tengan **el mismo sesgo**. En el ejemplo, que la cosecha haya subido el gasto de los dos grupos de edad en la misma cantidad de soles.

## Un ejemplo resuelto
Gasto mensual promedio, en soles. Datos inventados.

| Grupo | Región | Antes | Después | Cambio |
|---|---|---|---|---|
| Mayores de 65 | Norte | 300 | 380 | 80 |
| Mayores de 65 | Sur | 310 | 340 | 30 |
| De 55 a 64 | Norte | 400 | 455 | 55 |
| De 55 a 64 | Sur | 420 | 445 | 25 |

- **Mayores:** $\text{DD}_A=80-30=50$.
- **De 55 a 64:** $\text{DD}_B=55-25=30$.
- **Triple:** $50-30=20$ soles.

Se puede calcular también en otro orden: primero mayores menos menores dentro de cada región, $80-55=25$ y $30-25=5$, y después Norte menos Sur, $25-5=20$. El resultado es el mismo.

En una regresión es el coeficiente de la interacción de las tres variables: región, periodo y edad. Van también las tres variables solas y las interacciones de dos en dos.

## Problemas
### Triple diferencia de un bono escolar
Entre alumnos de colegios públicos, que podían recibir el bono, la doble resta da 9 puntos. Entre alumnos de privados, que no podían, da 4. ¿Cuánto da la triple diferencia?
:::respuesta 5
Correcto.
:::
:::si 13
Sumaste. El cambio del lugar sin bono se descuenta.
:::
:::si 9
Esa todavía incluye lo que cambió en ese distrito para todos los alumnos.
:::
:::pista
Elegibles menos no elegibles.
:::
:::solución
$9-4=5$ puntos.
:::
### Error estándar
Las dos dobles restas usan personas distintas y tienen error estándar de 3 y 4 puntos. ¿Cuál es el error estándar de la triple?
:::respuesta 5
Correcto. Es mayor que cualquiera de los dos.
:::
:::si 7
Se suman las varianzas, no los errores estándar.
:::
:::si 1
Las varianzas se suman también cuando los valores se restan.
:::
:::pista
$\sqrt{3^2+4^2}$.
:::
:::solución
$\sqrt{9+16}=5$. Si las mismas regiones entran en las dos restas, los errores pueden estar relacionados. En la práctica se calcula con la regresión y errores por conglomerado.
:::
### Vecinos que también se benefician
Los mayores que reciben la pensión comparten el dinero con sus hijos de 55 a 64 años. ¿Qué le pasa a la triple diferencia?
:::opciones
- Sale menor que el efecto :: Correcto. El segundo grupo también subió por la pensión, y esa subida se resta como si fuera de la región.
- Sale mayor que el efecto :: Al subir el segundo grupo, se resta más, no menos.
- No cambia, porque ellos no reciben la pensión :: No la cobran, pero su gasto cambió por ella.
:::
:::pista
¿Qué pasa con $\text{DD}_B$?
:::
:::solución
La primera. El segundo grupo tiene que vivir lo mismo que el primero, salvo el programa. Si le llega parte del beneficio, deja de servir. Ve [[derrames]].
:::

## Cuándo no vale
- **Si lo que cambió en el lugar afecta distinto a los dos grupos,** esa diferencia queda en el resultado. Una cosecha que da trabajo a los de 55 y no a los de 70 no se cancela.
- **La unidad importa.** Subir "lo mismo" en soles no es subir lo mismo en porcentaje. Hay que elegir una y justificarla.
- **Con pocas regiones** el error estándar común sale demasiado chico. Ve [[agrupados|errores por conglomerado]].
- **No hace falta si la doble resta ya es creíble.** Se pierde precisión sin ganar nada.

## En R
```r
d <- expand.grid(norte = 0:1, despues = 0:1, mayor = 0:1)
d$gasto <- c(420, 400, 445, 455, 310, 300, 340, 380)
coef(lm(gasto ~ norte * despues * mayor, data = d))["norte:despues:mayor"]     # 20
```

## Para el informe
:::anota
"El gasto de los mayores del Norte subió 50 soles más que en el Sur. {1:Entre personas de 55 a 64 años, que no reciben la pensión, la diferencia fue de 30}. {2:Se atribuyen 20 soles a la pensión}."
1 arriba | lo que cambió en la región para todos
2 abajo | si la cosecha benefició igual a los dos grupos
:::

## Dónde leerlo
- Olden y Møen, 2020, <a href="https://swopec.hhs.se/nhhfms/abs/nhhfms2020_001.htm" target="_blank" rel="noreferrer">The triple difference estimator</a>, en inglés. Explica por qué basta que los dos sesgos sean iguales. Aquí solo se leyó su resumen.
