---
en: concentration curve, benefit incidence, Kakwani index
simbolos: []
alias: [curva de concentración, coeficiente de concentración, incidencia del gasto, incidencia de un subsidio, progresivo, regresivo, progresividad, kakwani, benefit incidence, a quién llega el gasto público]
preguntas: ["¿Este subsidio favorece a los pobres?", "¿Cuándo un gasto es progresivo?"]
respuesta: "Ordena a la gente por ingreso y muestra qué parte del dinero de un programa recibe cada tramo. Comparada con la curva del ingreso, dice si reduce la desigualdad."
formula: |
  $$\n{1}{-0.30}<\n{2}{0.28}<\n{3}{0.41}$$
  1 arriba | un bono para los más pobres
  2 abajo | una pensión que llega a todos
  3 arriba | el Gini del ingreso
  lee | menos cero treinta es menor que cero veintiocho, que es menor que cero cuarenta y uno.
figura: curva-concentracion
confunde:
  - [gini, "La curva de Lorenz ordena a la gente por ingreso y suma ingreso. Esta la ordena por ingreso y suma otra cosa, como un subsidio. Por eso puede pasar por encima de la diagonal."]
  - [cobertura, "La cobertura cuenta personas: quién recibe y quién no. Esta curva cuenta dinero: cuánto recibe cada grupo."]
---
## La idea
Un subsidio se reparte entre toda la población. Se ordena a la gente **por su ingreso**, de menor a mayor, y se va sumando lo que recibe. La curva que sale se compara con dos referencias:

- **La diagonal.** Todos reciben lo mismo en soles.
- **La curva de Lorenz del ingreso.** Cada uno recibe en proporción a lo que gana.

| La curva pasa | El gasto es | Efecto |
|:--|:--|:--|
| por encima de la diagonal | a favor de los pobres | les da más soles a ellos, y reduce la desigualdad |
| entre la diagonal y la de Lorenz | progresivo | da más soles a los ricos, y aun así reduce la desigualdad |
| por debajo de la de Lorenz | regresivo | aumenta la desigualdad |

**El coeficiente de concentración** resume la curva como el Gini resume la de Lorenz. Es negativo si la curva pasa por encima de la diagonal.

El caso del medio es el que más se discute. Que el quintil más rico reciba más soles no basta para llamarlo regresivo: a los pobres les llega menos dinero, y ese dinero es una parte mucho mayor de lo que tienen.

## Un ejemplo resuelto
Qué porcentaje recibe cada quintil, con datos inventados:

| | 1 (pobre) | 2 | 3 | 4 | 5 (rico) | Coeficiente |
|:--|--:|--:|--:|--:|--:|--:|
| Ingreso | 5 | 9 | 14 | 22 | 50 | 0.41 |
| Bono focalizado | 35 | 28 | 20 | 12 | 5 | −0.30 |
| Pensión para todos | 8 | 13 | 18 | 24 | 37 | 0.28 |
| Subsidio a la gasolina | 2 | 5 | 10 | 20 | 63 | 0.55 |

El área debajo de cada curva se suma con trapecios. Para el bono, los acumulados son 35, 63, 83, 95 y 100 %:
:::anota
$$\n{1}{0.2}\Bigl(\n{2}{\tfrac{0+0.35}2}+\tfrac{0.35+0.63}2+\tfrac{0.63+0.83}2+\tfrac{0.83+0.95}2+\tfrac{0.95+1}2\Bigr)=0.652$$
1 abajo | el ancho de cada quintil
2 arriba | altura promedio del primer tramo
:::
$1-2(0.652)=-0.30$.

**La pensión** da 37 % al quintil rico y solo 8 % al pobre. Como el quintil pobre tenía 5 % del ingreso, su parte sube, y la desigualdad baja. **El subsidio a la gasolina** la aumenta.

## Problemas
### Coeficiente de un bono
La mitad más pobre recibe 70 % de un bono. Dentro de cada mitad, todos reciben igual. ¿Cuánto vale el coeficiente de concentración?
:::respuesta -0.2
Correcto. Es negativo: el bono favorece a los pobres.
:::
:::si 0.2
El tamaño es ese. Falta el signo: la curva pasa por encima de la diagonal.
:::
:::si 0.6
Esa es el área bajo la curva. Falta calcular $1-2A$.
:::
:::pista
La curva pasa por (0, 0), (0.5, 0.7) y (1, 1). Son dos trapecios de ancho 0.5.
:::
:::solución
El área es $0.5\cdot\tfrac{0.7}2+0.5\cdot\tfrac{0.7+1}2=0.175+0.425=0.6$. El coeficiente es $1-1.2=-0.2$.
:::
### Peso del subsidio en cada quintil
Un subsidio reparte 100 soles: 8 al quintil más pobre y 37 al más rico. Sus ingresos eran 50 y 500. ¿En qué porcentaje sube el ingreso del quintil más pobre?
:::respuesta 16 %
Correcto. Al más rico le sube 7.4 %, aunque recibe más soles.
:::
:::si 8
Esa es su parte del subsidio. Falta compararla con lo que tenía.
:::
:::si 7.4
Ese es el quintil más rico.
:::
:::pista
8 soles sobre los 50 que tenía.
:::
:::solución
$8/50=16\,\%$. Para el más rico, $37/500=7.4\,\%$. Por eso la distancia relativa se acorta.
:::
### Lectura de un coeficiente
El Gini del ingreso es 0.45 y el coeficiente de concentración de un gasto es 0.20. ¿Qué hace ese gasto?
:::opciones
- Reduce la desigualdad, y da más soles a los de mayor ingreso :: Correcto. Está entre cero y el Gini.
- Aumenta la desigualdad, porque es positivo :: Positivo solo dice que los ricos reciben más soles. Se compara con el Gini, no con cero.
- Da lo mismo a todos :: Eso sería cero.
:::
:::pista
Hay dos referencias: 0 y 0.45.
:::
:::solución
Es menor que el Gini, así que el gasto está menos concentrado que el ingreso y reduce la desigualdad. Es mayor que cero, así que en soles reciben más los de arriba.
:::

## Cuándo no vale
- **Mira quién recibe el dinero, no cuánto le sirve.** Un sol en una escuela mala cuenta igual que un sol en una buena.
- **Supone el costo promedio.** Suele repartirse el gasto entre los usuarios por igual, y una posta rural no cuesta lo que un hospital.
- **Un gasto no se juzga solo.** Un impuesto que parece regresivo puede pagar un bono que reduce mucho la desigualdad. Se mira cuánto cambia el Gini con y sin él.
- **No dice qué pasaría si se quita.** La gente cambiaría lo que compra o adónde va.

## En R
```r
conc <- function(p) { a <- cumsum(c(0, p)) / sum(p); 1 - sum(head(a, -1) + tail(a, -1)) / length(p) }
conc(c(5, 9, 14, 22, 50))                            # 0.41, el ingreso
conc(c(35, 28, 20, 12, 5))                           # -0.30, el bono
conc(c(8, 13, 18, 24, 37))                           # 0.28, la pensión
conc(c(2, 5, 10, 20, 63))                            # 0.55, la gasolina
```

## Para el informe
"El 37 % del gasto en la pensión llega al quintil de mayores ingresos. Aun así reduce la desigualdad, porque está menos concentrado que el ingreso (0.28 frente a 0.41)."

## Dónde leerlo
El proyecto Compromiso con la Equidad mide esto en decenas de países. Sus <a href="https://thedocs.worldbank.org/en/doc/7517e777d9e72aeef49fca4140e06e8f-0050012021/related/WB-Ethiopia-CEQ-training-2022-Day-2-CEQ4-Assessments-Indicators.pdf" target="_blank" rel="noreferrer">láminas de un curso con el Banco Mundial</a> explican los casos con gráficos, en inglés.
