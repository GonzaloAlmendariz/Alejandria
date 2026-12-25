---
en: duplication of purchase law, brand switching
simbolos: []
alias: [duplicación de compra, clientes en común, competidores directos, quién compite conmigo, duplication of purchase]
preguntas: ["¿Quién es mi verdadero competidor?", "¿Con qué marcas comparto clientes?"]
respuesta: "Los clientes de una marca también compran otras, y más las grandes. Se calcula cuánto se compartiría solo por tamaño. Lo que sobra señala a un competidor cercano."
formula: |
  $$\n{1}{E_j}=\n{2}{D}\cdot\n{3}{b_j}$$
  1 abajo | parte esperada de tus clientes que compra la marca $j$
  2 arriba | un número común a todo el rubro
  3 abajo | parte de toda la gente que la compra
  lee | lo que se espera compartir con una marca es su tamaño por un número igual para todas.
figura: clientes-compartidos
confunde:
  - [penetracion-marca, "**\"La mitad de mis clientes compra la líder: es mi rival directa.\"** Es falso: la mitad de los clientes de todos compra la líder. La otra ficha mira cuánta gente compra una marca. Aquí, cuánta compra dos."]
---
## La idea
En Estados Unidos, el 36 % de quienes compraron Nike también compró Adidas, el 18 % New Balance y el 4 % Asics. ¿Adidas es su rival más cercana? Puede ser. Pero Adidas también es la más grande de las tres, y por eso aparece más en cualquier lista.

**La regularidad.** En muchos rubros las marcas comparten clientes según el tamaño de la otra. A eso se le llama ley de la duplicación de compra. En ese estudio de zapatillas y ropa, el tamaño y lo compartido tuvieron una correlación cercana a 0.96.

**Cómo se usa:**

1. Se calcula la parte que compra cada marca: $b_j$.
2. Entre los clientes de cada marca, la parte que compra cada una de las otras.
3. $D$ es el promedio de lo compartido, dividido entre el promedio de los tamaños.
4. Se compara lo observado con $D\cdot b_j$. **Lo que se sale es la noticia.**

Un exceso entre dos marcas dice que las usa la misma gente para lo mismo. Un faltante dice que casi no se cruzan.

## Un ejemplo resuelto
Son datos inventados. Cuatro marcas de yogur llegan al 40, 30, 20 y 10 % de los hogares. La tabla dice, entre quienes compran la marca de la fila, qué porcentaje compra la de la columna.

| Compran | A | B | C | D |
|:--|--:|--:|--:|--:|
| A | | 36 | 24 | 12 |
| B | 48 | | 24 | 12 |
| C | 48 | 36 | | **30** |
| D | 48 | 36 | **60** | |

:::anota
$$D=\frac{\n{1}{34.5}}{\n{2}{25}}=1.38$$
1 arriba | promedio de las doce casillas
2 abajo | promedio de los cuatro tamaños
:::
A los clientes de C les tocaría comprar D en $1.38\cdot10=14\,\%$, y la compra el 30 %. **C y D comparten el doble de lo esperado.** Son las dos sin lactosa: ahí hay un mercado aparte.

La marca A aparece en casi la mitad de cada fila. Es por su tamaño.

## Problemas
### Parte esperada
Una marca llega al 25 % de los hogares y en ese rubro $D=1.4$. ¿Qué porcentaje de tus clientes se espera que también la compre?
:::respuesta 35
Correcto.
:::
:::si 25
Ese es su tamaño en toda la población. Tus clientes compran en el rubro, y por eso compran más de todo.
:::
:::si 18
Dividiste entre 1.4. Se multiplica.
:::
:::pista
$1.4\cdot25$.
:::
:::solución
$$1.4\cdot25=35\,\%$$
:::
### Número del rubro
En un rubro, lo compartido entre marcas es 30 % en promedio, y el tamaño promedio, 24 %. ¿Cuánto vale $D$?
:::respuesta 1.25
Correcto.
:::
:::si 0.8
Está al revés: lo compartido va arriba.
:::
:::si 6
Restaste. $D$ es una división.
:::
:::pista
30 entre 24.
:::
:::solución
$$\frac{30}{24}=1.25$$
:::
### Rival según una tabla
Tus clientes compran también la marca X (50 %, se esperaba 52) y la marca Z (18 %, se esperaba 9). ¿Cuál compite más de cerca contigo?
:::opciones
- La Z :: Correcto. Comparte el doble de lo que le toca por su tamaño.
- La X, porque comparte más clientes :: Comparte lo que comparte con todos.
- Las dos por igual :: Una está en lo esperado y la otra, muy por encima.
:::
:::pista
Compara cada una con lo que se esperaba.
:::
:::solución
La primera.
:::

## Cuándo no vale
- **La gente usa una sola.** En un banco o un seguro casi nadie tiene dos a la vez. Ahí se mira a dónde se van los que cambian.
- **El período es muy corto o muy largo.** En una semana casi nadie compra dos marcas, y en cinco años todos compraron todas. El valor de $D$ depende de eso.
- **Las marcas no están en las mismas tiendas.** El exceso puede venir de dónde se venden: [[presencia-tiendas|presencia en tiendas]].
- **Hay pocos clientes de la marca chica.** Con 20 compradores, 60 % tiene un margen de más de 20 puntos.

## En R
```r
b <- c(A = 40, B = 30, C = 20, D = 10)
o <- rbind(A = c(NA, 36, 24, 12), B = c(48, NA, 24, 12), C = c(48, 36, NA, 30), D = c(48, 36, 60, NA))
D <- mean(o, na.rm = TRUE) / mean(b)
D                                                   # 1.38
round(sweep(o, 2, D * b, "/"), 1)                   # C y D: 2.2 veces lo esperado
c(1.4 * 25, 30 / 24)                                # 35 1.25
```

## Para el informe
:::anota
"Las marcas comparten clientes {1:en proporción a su tamaño}, con una excepción. Las dos marcas sin lactosa {2:comparten el doble de lo esperado} y forman un mercado aparte. {3:Base: compras de tres meses}."
1 arriba | lo normal
2 abajo | la noticia
3 abajo | sin el período no se puede comparar
:::

## Dónde leerlo
- <a href="https://marketingweek.com/duplication-purchase-law/" target="_blank" rel="noreferrer">Artículo sobre la duplicación de compra, Marketing Week</a>, en inglés. La tabla de zapatillas y ropa.
- <a href="https://business.linkedin.com/content/dam/lem/business/en/advertise/resources/b2b-institute/b2b-duplication-of-purchase.pdf" target="_blank" rel="noreferrer">Informe del B2B Institute</a>, abierto y en inglés. La misma regularidad en seguros, combustible y bancos.
