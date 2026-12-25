---
en: dual-frame survey
simbolos: ["θ"]
alias: [marcos superpuestos, marco dual, marcos múltiples, dos listas, dos marcos, multiplicidad, celular y fijo, padrones combinados, dual frame, multiple frame]
preguntas: ["¿Puedo juntar dos listas para sortear?", "¿Qué hago con quien aparece en las dos listas?"]
respuesta: "Es una encuesta que sortea de dos listas para cubrir a más gente. A quienes están en las dos se les baja el peso, porque pudieron salir por cualquiera."
formula: |
  $$\hat Y=\n{1}{\hat Y_a}+\n{1}{\hat Y_b}+\n{2}{\theta\,\hat Y_{ab}^A}+\n{3}{(1-\theta)\hat Y_{ab}^B}$$
  1 arriba | quienes están en una sola lista
  2 abajo | los de ambas, según la muestra A
  3 arriba | los mismos, según la muestra B
  lee | los que solo están en A, más los que solo están en B, más un promedio de las dos medidas de quienes están en ambas.
figura: marco-doble
apuesta:
  p: "Sorteas de dos padrones que se superponen. Sumas los totales que da cada uno. ¿Qué pasa con quienes están en los dos?"
  o: [Se cuentan dos veces, Se cuentan una vez y media, "Se cuentan una vez, porque a cada persona se la entrevista una vez"]
  x: "Cada muestra representa a su lista entera. Los de ambas listas quedan representados por completo en las dos, aunque nadie haya sido entrevistado dos veces."
confunde:
  - [marco, "**\"Junto las dos listas en un Excel y sorteo.\"** Es correcto solo si puedes quitar los repetidos antes. Cuando no se pueden cruzar, por ejemplo teléfonos fijos y celulares, se sortea de cada una y se corrige con los pesos."]
---
## Notación
Hay dos listas de las cuatro casas. La lista A tiene a las casas 1, 2 y 3. La B, a la 2, la 3 y la 4. Gastan 2, 4, 6 y 8 soles: 20 en total.

- $a$ | **Quienes están solo en la lista A.** | casa 1: $2$
- $b$ | **Quienes están solo en la lista B.** | casa 4: $8$
- $ab$ | **Quienes están en las dos.** | casas 2 y 3: $10$
- $Y_a,\;Y_b,\;Y_{ab}$ | **El total de cada grupo.** | $2,\;8,\;10$
- $\hat Y_{ab}^A,\;\hat Y_{ab}^B$ | **El total de los de ambas,** estimado con la muestra A y con la muestra B. |
- $\theta$ | **Cuánto se le cree a la muestra A** para los de ambas listas, entre 0 y 1. Se lee "theta". | $0.5$
- $V_A,\;V_B$ | **Varianzas** de esas dos estimaciones. |

### Símbolos de fichas anteriores
- $\hat Y$ | **Total estimado.** | el real es $20$
- $E,\;V$ | **Esperanza y varianza** sobre todas las muestras posibles. |
- $w$ | **Peso** de una persona en su propia muestra. |

## Definición y supuestos
Se sortea una muestra de cada lista, por separado. A cada persona se le pregunta **si también está en la otra**.

:::anota
$$w^*=\begin{cases}w & \n{1}{\text{en una lista}}\\ \theta\,w\ \text{o}\ (1-\theta)\,w & \n{2}{\text{en las dos}}\end{cases}$$
1 arriba | no cambia nada
2 abajo | un pedazo por cada lista por la que podía salir
:::

Se supone que:
1. Cada persona de la población está al menos en una lista.
1. Se sabe, para cada entrevistado, en cuáles está.
1. Las dos muestras son independientes y sus pesos son correctos.
1. $\theta$ se fija sin mirar los resultados.

## Teorema
### a. Sin sesgo con cualquier reparto
:::anota
$$E(\hat Y)=Y_a+Y_b+\n{1}{Y_{ab}}$$
1 abajo | una sola vez, sea cual sea $\theta$
:::
### b. Error de sumar las dos listas
:::anota
$$E(\hat Y_A+\hat Y_B)=Y+\n{1}{Y_{ab}}$$
1 abajo | los de ambas, contados otra vez
:::
### c. Reparto que da menos varianza
Si los grupos se estiman por separado,
:::anota
$$\theta=\frac{\n{1}{V_B}}{V_A+V_B}$$
1 arriba | si B es imprecisa, se le cree más a A
:::

## Demostración
**El plan.** Cada muestra estima bien a los de ambas listas. Un promedio de dos estimaciones sin sesgo tampoco tiene sesgo, sea cual sea el reparto. Sumarlas en vez de promediarlas las cuenta dos veces. Para elegir el reparto se busca el mínimo de una parábola.

### 1. Los de ambas listas se estiman dos veces
La muestra A estima bien cualquier parte de su lista, y B, de la suya. Entonces
:::anota
$$E\bigl(\theta\hat Y_{ab}^A+(1-\theta)\hat Y_{ab}^B\bigr)=\n{1}{\theta Y_{ab}+(1-\theta)Y_{ab}}=Y_{ab}$$
1 abajo | las dos partes suman uno
:::
Se agregan $Y_a$ e $Y_b$, que se estiman una vez. **Queda probado (a).**
:::usa horvitz
Con pesos iguales a uno entre la probabilidad, el total estimado acierta en promedio.
:::
:::cuenta En las cuatro casas
Sorteas una casa de cada lista: cada una pesa 3. Con $\theta=0.5$, las casas 2 y 3 pesan $1.5$. Si salen la 1 y la 4, $3\cdot2+3\cdot8=30$. Si salen la 2 y la 3, $1.5\cdot4+1.5\cdot6=15$. El promedio de los nueve pares es 20.
:::
### 2. Suma de los dos totales
La muestra A estima $Y_a+Y_{ab}$ y la B, $Y_b+Y_{ab}$. Al sumarlas aparece $Y_{ab}$ dos veces. **Queda probado (b).**
:::cuenta En las cuatro casas
La lista A suma $2+4+6=12$ y la B, $4+6+8=18$. Juntas dan 30. Sobran 10, lo de las casas 2 y 3.
:::
### 3. El reparto que menos varía
Las muestras son independientes, así que las varianzas se suman, cada una por el cuadrado de su parte:
:::anota
$$\n{1}{\theta^2}V_A+\n{2}{(1-\theta)^2}V_B$$
1 arriba | constante al cuadrado
2 abajo | sin covarianza: son dos sorteos aparte
:::
La derivada es $2\theta V_A-2(1-\theta)V_B$. Es cero cuando $\theta V_A=(1-\theta)V_B$, y al despejar sale $V_B/(V_A+V_B)$. **Queda probado (c).**
:::usa var-combinacion ficha
La varianza de una combinación de estimaciones independientes es la suma de cada varianza por su coeficiente al cuadrado.
:::
:::cuenta Con dos medidas de los de ambas listas
Si $V_A=2$ y $V_B=6$, $\theta=6/8=0.75$. La varianza es $0.5625\cdot2+0.0625\cdot6=1.5$. Con mitad y mitad sería $2$, igual que usar solo A.
:::

## Un ejemplo resuelto
Quieres saber cuántos niños tienen anemia. Hay dos padrones sin un código común: el de la posta, con 6000 niños, y el de los programas de cuidado, con 5000. Sorteas 300 del primero y 250 del segundo. Cada uno pesa 20.

| | Entrevistas | Con anemia | Con peso 20 |
|:--|:--|:--|:--|
| Muestra A, solo en la posta | 180 | 36 | 720 |
| Muestra A, en los dos | 120 | 30 | 600 |
| Muestra B, en los dos | 100 | 24 | 480 |
| Muestra B, solo en cuidado | 150 | 15 | 300 |

:::anota
$$\hat Y=720+300+\n{1}{0.5\cdot600+0.5\cdot480}=\n{2}{1560}$$
1 arriba | dos medidas del mismo grupo, promediadas
2 abajo | niños con anemia
:::

Sumar las cuatro filas da 2100: **540 niños de más**. Con las mismas cuentas, el total de niños es $3600+3000+0.5(2400+2000)=8800$, y la anemia llega a $1560/8800=17.7\,\%$.

**Una revisión útil:** la muestra A dice que 2400 niños están en ambos padrones y la B, 2000. Si estuvieran muy lejos, alguien está contestando mal en qué padrón está.

## Problemas
### Total con dos listas
Los que están solo en la lista A suman 400. Solo en la B, 250. De los que están en ambas, la muestra A estima 300 y la B, 360. Con $\theta=0.5$, ¿cuál es el total?
:::respuesta 980
Correcto.
:::
:::si 1310
Sumaste las dos medidas de los de ambas listas. Es el mismo grupo contado dos veces.
:::
:::si 650
Dejaste fuera a los que están en ambas.
:::
:::pista
Promedia 300 y 360.
:::
:::solución
$$400+250+\tfrac12(300+360)=980$$
:::
### Peso de alguien en las dos listas
Una persona salió en la muestra A, donde cada entrevistado pesa 40. También está en la lista B. Se decidió usar $\theta=0.6$. ¿Con qué peso queda?
:::respuesta 24
Correcto. Los otros 16 los ponen quienes salieron por B y están en ambas.
:::
:::si 16
Ese es $1-\theta$, la parte de quienes salieron por la lista B.
:::
:::si 40
Ese es el peso de quien está solo en la lista A.
:::
:::pista
$\theta$ es la parte que le toca a la muestra A.
:::
:::solución
$$0.6\cdot40=24$$
:::
### La pregunta que faltó
En el campo no se preguntó si la persona estaba en la otra lista. ¿Qué se puede hacer?
:::opciones
- Volver a llamar para preguntarlo, o publicar cada lista por separado :: Correcto. Sin ese dato no se sabe a quién bajarle el peso.
- Bajar a la mitad el peso de todos :: Los que están en una sola lista quedarían contados a medias.
- Quitar a los entrevistados repetidos :: Eso arregla a quien salió dos veces, que son muy pocos. El problema es quien podía salir dos veces.
:::
:::pista
¿Quién necesita un peso distinto y cómo lo reconoces?
:::
:::solución
La primera.
:::
### Una salida más simple
Otra forma es entrevistar en la muestra B solo a quienes **no** están en la lista A. ¿Qué cambia?
:::opciones
- Los de ambas listas se miden solo con A, así que $\theta=1$ :: Correcto. Es fácil de explicar y de ponderar. Se gasta en descartar a varios de B.
- Se pierde a los de ambas listas :: Siguen en la muestra A, con su peso completo.
- Aparece un sesgo, porque la muestra B ya no representa a su lista :: Representa a los que están solo en B, y es lo único que se le pide.
:::
:::pista
¿Qué valor de $\theta$ deja fuera a la medida de B?
:::
:::solución
La primera. Conviene cuando descartar cuesta poco, por ejemplo con una pregunta al inicio de la llamada.
:::

## Cuándo no vale
- **La gente no sabe en qué lista está.** Un registro administrativo se comprueba en el registro, no en la memoria.
- **El reparto de (c) puede cambiar de una pregunta a otra.** Con un $\theta$ por pregunta, los totales de una tabla ya no cuadran. Lo usual es fijar uno, según el tamaño de cada muestra.
- **Las dos muestras pueden medir distinto.** Si una es por teléfono y la otra en casa, los de ambas listas difieren también por el [[modo]].
- **Con tres listas** el peso se divide entre las listas en que está cada persona. Es el **estimador de multiplicidad**.

## En R
```r
a <- 720; b <- 300; ab_A <- 600; ab_B <- 480
total <- function(t) a + b + t * ab_A + (1 - t) * ab_B
total(c(0, .5, 1))                       # 1500 1560 1620
```

## Para el informe
:::anota
"La muestra se sorteó de {1:dos padrones que no comparten código}. A quienes figuraban en ambos se les {2:dividió el peso entre dos}, según su propia respuesta y la revisión de los registros."
1 arriba | por qué no se depuró antes
2 abajo | para no contarlos dos veces
:::

## Dónde leerlo
- @lohr(14.1) presenta los marcos múltiples como una forma de llegar a poblaciones raras.
- <a href="https://www150.statcan.gc.ca/n1/pub/12-001-x/2021002/article/00008/03-eng.htm" target="_blank" rel="noreferrer">Statistics Canada, Survey Methodology (2021)</a>, abierto y en inglés, compara los estimadores de dos marcos.

## Explícalo sin mirar
1. Por qué sumar las dos listas da de más.
1. Por qué cualquier $\theta$ acierta en promedio.
1. Qué hay que preguntar en el campo.
1. Cómo se elige $\theta$.
:::modelo Por qué sumar las dos listas da de más.
La muestra de cada lista representa a todos los de su lista. Quien está en las dos queda representado en una y también en la otra. Al sumar, ese grupo entra dos veces.
- Cada muestra representa a su lista entera.
- Los de ambas quedan contados dos veces.
- Se corrige bajando su peso.
falta | Decir que hubo entrevistas repetidas. El problema aparece aunque nadie sea entrevistado dos veces.
:::
