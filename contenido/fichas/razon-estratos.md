---
en: separate and combined ratio estimators
simbolos: ["Xₕ", "B̂ₕ"]
alias: [razón separada, razón combinada, estimador de razón por estrato, cociente por estrato, separate ratio estimator, combined ratio estimator]
preguntas: ["¿Calculo un cociente por región o uno solo?", "¿Uso el dato del censo dentro de cada estrato?", "¿Qué hago si hay estratos con pocos casos?"]
respuesta: "Con estratos, un total conocido se puede usar de dos maneras: un cociente en cada estrato, o uno solo para todos. Depende de cuánta muestra tiene cada uno."
formula: |
  $$\hat t=\sum_h\n{1}{X_h}\cdot\n{2}{\hat B_h}$$
  1 abajo | total conocido del estrato $h$
  2 arriba | cociente calculado en ese estrato
  lee | en cada estrato, lo que toca por unidad, por las unidades que se sabe que hay.
figura: razon-estratos
confunde:
  - [estratos, "**\"Más cocientes, uno por estrato, siempre es más preciso.\"** Es falso si los estratos tienen pocos casos. Cada cociente trae un sesgo chico y todos se suman. La otra ficha explica cómo sortear por estratos. Aquí, cómo usar un dato del censo en cada uno."]
---
## La idea
Se quiere saber cuánta agua consume una provincia. Se midió una muestra en la costa y otra en la sierra, y el censo dice cuántas familias hay en cada una.

**Razón separada.** Agua por familia en la costa, por las familias de la costa. Lo mismo en la sierra. Se suman.

**Razón combinada.** Con los pesos se estima el agua total y las familias totales. Se divide una vez, y se multiplica por todas las familias.

**Cuál usar:**

| Situación | Conviene |
|:--|:--|
| El cociente cambia mucho de un estrato a otro, y hay buena muestra en cada uno | Separada |
| Pocos casos por estrato | Combinada |
| Solo se conoce el total general | Combinada |

**El riesgo de la separada.** Cada cociente tiene un [[sesgo-razon|sesgo]] chico. Los sesgos suelen ir hacia el mismo lado y se suman. Los errores al azar se cancelan en parte. Con $H$ estratos parecidos:
:::anota
$$\frac{\text{sesgo total}}{EE\text{ total}}=\frac{\n{1}{H\cdot\text{sesgo}}}{\n{2}{\sqrt H\cdot EE}}=\sqrt H\cdot\frac{\text{sesgo}}{EE}$$
1 arriba | se suman todos
2 abajo | crece más despacio
:::
Un sesgo de 10 % del error en cada uno de 25 estratos se vuelve 50 % en el total.

## Un ejemplo resuelto
Son datos inventados. El censo cuenta 1000 familias en la costa y 500 en la sierra.

| Estrato | Agua estimada | Familias estimadas | Agua por familia |
|:--|--:|--:|--:|
| Costa | 2700 | 900 | 3 |
| Sierra | 3000 | 600 | 5 |

:::anota
$$\n{1}{1000\cdot3+500\cdot5}=5500\qquad\n{2}{1500\cdot\frac{5700}{1500}}=5700$$
1 abajo | separada
2 abajo | combinada
:::
**La muestra trajo familias de más en la sierra,** 600 en vez de 500, y de menos en la costa. En total suman 1500, igual que el censo, y la combinada no nota el problema. La separada lo corrige.

Aquí los cocientes son muy distintos, 3 y 5, y conviene la separada si hay buena muestra en cada estrato.

## Problemas
### Sesgo acumulado
Hay 36 estratos parecidos. En cada uno el sesgo del cociente es 5 % de su error estándar. ¿A qué porcentaje del error estándar llega en el total con la razón separada?
:::respuesta 30
Correcto.
:::
:::si 5
Los sesgos se suman, y los errores al azar crecen más despacio.
:::
:::si 180
El error estándar también crece: por 6.
:::
:::pista
$\sqrt{36}=6$.
:::
:::solución
$$6\cdot5=30$$
Ya no se puede ignorar.
:::
### Veinticinco distritos con tres casos
Una muestra tiene 25 distritos como estratos, con 3 comunidades en cada uno. Se conoce la población de cada distrito. ¿Qué razón conviene?
:::opciones
- La combinada, o agrupar distritos parecidos y usar la separada :: Correcto. Con 3 casos cada cociente es inestable y sus sesgos se suman. Al agrupar hay más casos en cada uno.
- La separada, porque usa más información :: La usa, pero con cocientes de 3 casos.
- Ninguna, se usa el total con los pesos :: Se perdería el dato del censo, que suele bajar el error.
:::
:::pista
¿Cuántos cocientes habría que calcular, y con cuántos casos cada uno?
:::
:::solución
La primera. Es lo mismo que se cuida al [[calibracion|calibrar]] con muchos grupos.
:::

## Cuándo no vale
- **El total conocido es viejo.** Si el censo tiene diez años y la sierra perdió gente, la separada lleva ese error adentro.
- **Se definen distinto.** Las familias del censo y las de la encuesta tienen que contarse igual.
- **El dato no pasa por el origen.** Si hay un consumo que no depende de las familias, es mejor el [[estimador-regresion|estimador de regresión]].
- **El resultado que se pide es un cociente.** El agua por familia de toda la provincia es una razón combinada.

## En R
```r
X <- c(costa = 1000, sierra = 500); ty <- c(2700, 3000); tx <- c(900, 600)
c(separada = sum(X * ty / tx), combinada = sum(X) * sum(ty) / sum(tx), solo_pesos = sum(ty))   # 5500 5700 5700
sqrt(c(25, 36)) * c(10, 5)                                                                   # 50 30
```

## Para el informe
:::anota
"El consumo total se estimó {1:con una razón por estrato}, usando las familias del censo de 2017. Se agruparon los estratos {2:con menos de 20 casos} para {3:evitar que se acumule el sesgo}."
1 arriba | separada
2 abajo | la condición
3 abajo | el motivo
:::

## Dónde leerlo
- @lohr(4.1) y @lohr(4.4), la razón y el ajuste por grupos.
- <a href="https://trobinj.github.io/stat422/lecture-09-30-2024.html" target="_blank" rel="noreferrer">Johnson, curso de muestreo</a>, abierto y en inglés. Las dos razones calculadas con los mismos datos.
