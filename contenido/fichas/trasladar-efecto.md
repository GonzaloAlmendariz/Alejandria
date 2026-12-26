---
en: transportability of effects
simbolos: []
alias: [transportabilidad, transportability, generalizar un efecto, trasladar un resultado a otro país, pesos por momios de participar, external validity weights]
preguntas: ["El piloto funcionó en la ciudad. ¿Cuánto servirá en todo el país?", "¿Cómo ajusto un resultado a otra población?"]
respuesta: "Se calcula el efecto en cada grupo donde cambia y se promedia con el tamaño que esos grupos tienen en la población nueva."
figura: trasladar-efecto
confunde:
  - [otro-lugar, "Allí están las razones para dudar. Aquí, una cuenta para cuando la diferencia es de quiénes son."]
  - [ajuste-edad, "Es la misma cuenta de la estandarización. En lugar de tasas, se promedian efectos."]
---
## La idea
Un programa sirve más en el campo que en la ciudad. El piloto se hizo sobre todo en la ciudad. **Su promedio describe al piloto, no al país.**

Si se conoce el efecto en cada grupo, basta cambiar los pesos:
:::anota
$$\text{efecto allá}=\sum_g\n{1}{P_{\text{allá}}(g)}\cdot\n{2}{\text{efecto en }g}$$
1 abajo | tamaño del grupo en la población nueva
2 arriba | medido en el piloto
:::
También se puede dar a cada persona del piloto un peso: la parte de su grupo allá entre la parte de su grupo en el piloto.

**Solo importan las variables que cambian el efecto.** Si la población nueva tiene más mujeres, pero el efecto es igual en hombres y mujeres, no hay nada que ajustar.

## Un ejemplo resuelto
Piloto inventado con 70 % de escuelas urbanas. En el país son 40 %.

| Zona | Efecto | Parte en el piloto | Parte en el país | Peso |
|:--|--:|--:|--:|--:|
| Urbana | 4 | 0.70 | 0.40 | 0.57 |
| Rural | 10 | 0.30 | 0.60 | 2 |
| **Promedio** | | **5.8** | **7.6** | |

:::anota
$$\n{1}{0.40}\cdot4+\n{2}{0.60}\cdot10=7.6$$
1 abajo | urbanas en el país
2 abajo | rurales en el país
:::
En el país se espera un efecto mayor que en el piloto. Pero el efecto rural salió de pocas escuelas, y ahora pesa el doble. **El margen crece bastante** y hay que recalcularlo.

## Problemas
### Efecto en otra región
El efecto es 3 en la costa y 9 en la sierra. En la región nueva, 20 % vive en la costa y 80 %, en la sierra. ¿Qué efecto se espera?
:::respuesta 7.8 0.001
Correcto.
:::
:::si 6
Es el promedio simple.
:::
:::si 4.2
Pusiste los pesos al revés.
:::
:::pista
$0.2\cdot3+0.8\cdot9$.
:::
:::solución
$0.6+7.2=7.8$.
:::
### Peso de un grupo
Los mayores son 25 % del piloto y 60 % de la población. ¿Qué peso recibe cada uno?
:::respuesta 2.4 0.001
Correcto.
:::
:::si 0.417
Es al revés. Pesan más quienes estaban poco representados.
:::
:::pista
$0.60/0.25$.
:::
:::solución
$0.60/0.25=2.4$.
:::
### Grupo que no estuvo en el piloto
El piloto no incluyó comunidades sin electricidad, y en el país son 15 %. ¿Qué se informa?
:::opciones
- El efecto para el 85 % restante, y que del resto no se sabe :: Correcto. Ningún peso arregla un grupo vacío.
- El promedio del piloto, sin comentarios :: Esconde que hay un grupo sin medir.
- El mismo efecto para todos, porque es lo más probable :: Puede ser. Es una suposición y se dice.
:::
:::pista
¿Qué peso le tocaría a un grupo que no tiene a nadie?
:::
:::solución
Quizá el programa ni siquiera se puede aplicar igual allí.
:::

## Cuándo no vale
- **Cambia el programa.** Si en el país lo dará otra institución, con otro personal, el efecto de cada grupo ya no es el mismo.
- **No se midió lo que hace cambiar el efecto.** Se ajusta por zona, cuando lo que importaba era la distancia a la posta.
- **El efecto por grupo es muy incierto.** Con pocos casos, las diferencias entre grupos pueden ser azar: [[heterogeneidad]].

## En R
```r
efecto <- c(urbana = 4, rural = 10); piloto <- c(0.7, 0.3); pais <- c(0.4, 0.6)
c(sum(piloto * efecto), sum(pais * efecto))   # 5.8 y 7.6
round(pais / piloto, 2)                       # pesos: 0.57 y 2
0.2 * 3 + 0.8 * 9                             # 7.8
```

## Para el informe
"El piloto tuvo un efecto de 5.8 puntos. Con la proporción de escuelas rurales del país, se esperan 7.6. El cálculo supone que el programa se aplica igual y que el efecto solo cambia según la zona."

## Dónde leerlo
El <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5860052" target="_blank" rel="noreferrer">artículo de Daniel Westreich y otros</a> muestra que promediar por grupos y usar pesos da lo mismo, con un ejemplo que se sigue a mano. En inglés.
