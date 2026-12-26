---
en: constant-sum scale, ipsative data
simbolos: []
alias: [suma constante, constant sum, repartir 100 puntos, datos ipsativos, ipsative, elección forzada, forced choice]
preguntas: ["Pedí repartir 100 puntos entre atributos. ¿Qué puedo comparar?", "¿Puedo hacer un análisis factorial con esos puntos?"]
respuesta: "Los puntos ordenan las preferencias de cada persona. No dicen cuánto le importa todo en conjunto, así que comparar niveles entre personas lleva a error."
confunde:
  - [mejor-peor, "También obliga a elegir, sin pedir cuentas a la persona. Tiene el mismo límite: solo da importancia relativa."]
  - [escalas, "En una escala de 1 a 5 se puede poner 5 a todo. Aquí subir uno obliga a bajar otro."]
---
## La idea
"Reparta 100 puntos entre estos cuatro atributos." Obliga a elegir, y evita que todo sea "muy importante". El costo es que **se pierde el nivel:**
:::anota
$$\text{promedio de cada persona}=\frac{100}{\n{1}{4}}=25$$
1 abajo | número de atributos
:::
Es 25 para quien todo le importa mucho y para quien nada le importa.

**Se puede:**
- Ordenar los atributos de una persona.
- Comparar el promedio de cada atributo entre grupos, sabiendo que si uno sube, otro baja.

**No se debe:**
- Decir que a Ana el precio le importa más que a Beto. Solo pesa más dentro de lo suyo.
- Usar correlaciones, análisis factorial o alfa entre atributos. Salen negativas por la suma: [[suma-fija]].

## Un ejemplo resuelto
| | Precio | Sabor | Tamaño | Envase | Suma |
|:--|--:|--:|--:|--:|--:|
| Ana | 40 | 30 | 20 | 10 | 100 |
| Beto | 25 | 25 | 25 | 25 | 100 |

Después se les pidió calificar cada atributo de 0 a 10:

| | Precio | Sabor | Tamaño | Envase |
|:--|--:|--:|--:|--:|
| Ana | 4 | 3 | 2 | 1 |
| Beto | 9 | 9 | 9 | 9 |

:::anota
$$\frac{\n{1}{4}}{4+3+2+1}\cdot100=\n{2}{40}$$
1 arriba | nota de Ana al precio
2 abajo | sus puntos
:::
Ana le da más puntos al precio que Beto, y **le importa menos de la mitad.** Con cuatro atributos sin relación, las correlaciones entre puntos rondan $-1/3$.

**Lo práctico:** pedir el reparto y, además, una sola nota general de cuánto le importa la compra.

## Problemas
### Promedio obligado
Se reparten 100 puntos entre cinco atributos. ¿Cuál es el promedio de puntos por atributo de cualquier persona?
:::respuesta 20 0.001 puntos
Correcto. Por eso no distingue a nadie.
:::
:::si 25
Es con cuatro atributos.
:::
:::pista
$100/5$.
:::
:::solución
$100/5=20$.
:::
### Correlación esperada
Con cinco atributos sin relación propia y que varían igual, ¿qué correlación promedio aparece entre los puntos?
:::respuesta -0.25 0.001
Correcto.
:::
:::si -0.2
Se divide entre el número de atributos menos uno.
:::
:::pista
$-1/(5-1)$.
:::
:::solución
$-1/4$.
:::
### Comparación entre ciudades
En Lima, el precio recibe 38 puntos en promedio y en Tacna, 30. ¿Qué se escribe?
:::opciones
- Frente a los otros atributos, el precio pesa más en Lima :: Correcto. Es una comparación dentro de cada grupo.
- A los limeños les importa más el precio :: No se sabe cuánto les importa. Puede que todo les importe poco.
- En Tacna son menos exigentes :: Los puntos no miden exigencia.
:::
:::pista
¿Qué dato falta para hablar de cuánto importa?
:::
:::solución
Los 8 puntos que faltan en Tacna están en otros atributos, y conviene decir en cuáles.
:::

## Cuándo no vale
- **Hay muchos atributos.** Repartir entre más de siete u ocho cansa, y las sumas salen mal.
- **La encuesta es por teléfono.** Es difícil llevar la suma de memoria. Se usan comparaciones de a dos.
- **Interesa el nivel.** Se usa una escala: [[escalas]].

## En R
```r
ana <- c(4, 3, 2, 1); beto <- c(9, 9, 9, 9)
rbind(100 * ana / sum(ana), 100 * beto / sum(beto))    # 40 30 20 10 y 25 25 25 25
c(100 / 5, -1 / (5 - 1))                               # 20 y -0.25
```

## Para el informe
"El precio recibió 38 de 100 puntos, el mayor de los cuatro atributos. Los puntos indican importancia frente a los demás atributos, no cuánto importa la compra."

## Dónde leerlo
Un <a href="https://pure.tue.nl/ws/files/3936165/604045061875865.pdf" target="_blank" rel="noreferrer">artículo de la Universidad Tecnológica de Eindhoven</a> explica qué análisis fallan con respuestas que suman una cantidad fija. En inglés.
