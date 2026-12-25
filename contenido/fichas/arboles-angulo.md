---
en: angle-count sampling, point sampling, Bitterlich relascope
simbolos: []
alias: [relascopio, bitterlich, conteo angular, área basal, inventario forestal, prisma forestal, factor de área basal, basal area factor, angle count, variable radius plot]
preguntas: ["¿Cómo mido un bosque sin trazar parcelas?", "¿Por qué basta contar árboles?"]
respuesta: "Desde un punto se cuentan los árboles que se ven más anchos que un ángulo fijo. Cada árbol contado vale los mismos metros cuadrados de tronco por hectárea."
formula: |
  $$G=\n{1}{F}\,\n{2}{m}$$
  1 arriba | lo que vale cada árbol contado
  2 abajo | árboles contados
  lee | el área de troncos por hectárea es el factor del instrumento por los árboles contados.
figura: arboles-angulo
apuesta:
  p: "Cuentas 7 árboles desde un punto. Uno mide 50 cm de ancho y otro, 20. ¿Cuál suma más área de troncos por hectárea?"
  o: ["Los dos lo mismo", "El de 50, seis veces más", "El de 20"]
  x: "El grueso tiene más tronco y también se cuenta desde más lejos. Las dos cosas se compensan justo."
confunde:
  - [horvitz, "**\"Se cuentan más árboles gruesos, así que el resultado sale inflado.\"** Es falso. Salen más, y cada uno representa a menos árboles por hectárea. Es la idea de la otra ficha, con el peso puesto por el ángulo."]
---
## Notación
Una consultora mide un bosque de tornillo y cedro para un plan de manejo. Son datos inventados.

- $d_i$ | **Diámetro del árbol** $i$, a 1.30 m del suelo. | $0.40$ m
- $g_i$ | **Área basal:** superficie del tronco cortado a esa altura, $\frac\pi4d_i^2$. | $0.1257$ m²
- $k$ | **Alcance del instrumento:** a cuántos diámetros se cuenta un árbol. | $25$
- $R_i$ | **Distancia límite** del árbol, $k\,d_i$. | $10$ m
- $F$ | **Factor del instrumento,** en m² por hectárea. | $4$
- $m$ | **Árboles contados** desde el punto. | $7$
- $A$ | **Superficie del bosque,** en m². |
- $G$ | **Área basal por hectárea.** Lo que se busca. | $28$ m²

### Símbolos de fichas anteriores
- $\pi_i$ | **Probabilidad de contar** al árbol $i$. Sin subíndice, $\pi$ es 3.1416. |
- $Z_i$ | **Vale 1** si el árbol se cuenta y 0 si no. |

## Definición y supuestos
Se para uno en un punto y mira cada árbol a la altura del pecho con un instrumento de ángulo fijo. **Si el tronco se ve más ancho que el ángulo, se cuenta.** Eso equivale a estar a menos de $k$ diámetros.
1. El punto se elige al azar en el bosque.
1. Los troncos son redondos y se ven todos.
1. El círculo de cada árbol cae entero dentro del bosque. En el borde hace falta una corrección.

## Teorema
### a. Valor de un árbol
Todo árbol contado vale lo mismo, sea delgado o grueso:
$$F=\frac{10\,000}{4k^2}$$
### b. Área basal
$F\,m$ acierta en promedio con $G$.
### c. Número de árboles
Sumar $F/g_i$ entre los contados acierta en promedio con los árboles por hectárea.

## Demostración
**El plan.** Se busca con qué probabilidad se cuenta cada árbol. Luego se divide su área entre esa probabilidad, y el diámetro se cancela.

### 1. Probabilidad de contarlo
El árbol $i$ se cuenta si el punto cae en un círculo de radio $k\,d_i$ alrededor de él:
:::anota
$$\pi_i=\frac{\n{1}{\pi k^2d_i^2}}{\n{2}{A}}$$
1 arriba | círculo desde donde se cuenta
2 abajo | todo el bosque
:::
:::usa altura-prob ficha
Si un punto cae al azar en una superficie, la probabilidad de que caiga en una parte es el tamaño de esa parte entre el total.
:::
:::cuenta En un árbol de 40 cm
El radio es $25\cdot0.40=10$ m y el círculo, $\pi\cdot10^2=314.2$ m².
:::
### 2. Lo que vale cada árbol
Se divide su área basal entre su probabilidad, y se pasa a una hectárea con $10\,000/A$:
:::anota
$$\frac{\n{1}{\pi d_i^2/4}}{\n{2}{\pi k^2d_i^2/A}}\cdot\frac{10\,000}A=\n{3}{\frac{10\,000}{4k^2}}$$
1 arriba | área del tronco
2 abajo | su probabilidad
3 abajo | ya no aparece el diámetro
:::
Se cancelan $\pi$, $A$ y $d_i^2$. **Queda probado (a).**
:::usa horvitz ficha
La suma de cada dato entre su probabilidad de salir acierta en promedio con el total.
:::
:::cuenta En dos árboles
El de 40 cm: $\frac{0.1257}{314.2}\cdot10\,000=4$. El de 20 cm: $\frac{0.0314}{78.5}\cdot10\,000=4$.
:::
### 3. El promedio de los puntos
$F\,m$ suma $F$ por cada árbol contado, o sea $F\,Z_i$ entre todos. El promedio de $Z_i$ es $\pi_i$. Por el paso 2, $F\pi_i=g_i\cdot10\,000/A$:
:::anota
$$\sum_iF\,\n{1}{\pi_i}=\frac{10\,000}A\n{2}{\sum_ig_i}=G$$
1 arriba | promedio de contar al árbol
2 abajo | todos los troncos del bosque
:::
**Queda probado (b).**
:::cuenta En un árbol de 40 cm, en un bosque de 1 hectárea
$4\cdot\frac{314.2}{10\,000}=0.1257$: su propia área basal.
:::
### 4. Número de árboles
Es la misma cuenta con un 1 en lugar del área del tronco:
$$\frac1{\pi_i}\cdot\frac{10\,000}A=\frac{F}{g_i}$$
**Queda probado (c).**
:::cuenta En los dos árboles
El de 40 cm representa a $4/0.1257=31.8$ por hectárea. El de 20 cm, a $4/0.0314=127.3$.
:::

## Un ejemplo resuelto
Con un factor de 4 se paran en tres puntos sorteados y cuentan 7, 5 y 9 árboles. El promedio es 7:
$$G=4\cdot7=28\text{ m}^2\text{ por hectárea}$$
**El margen sale de los puntos.** La desviación estándar de los conteos es 2, así que el error estándar es $4\cdot2/\sqrt3=4.6$ m². Con tres puntos se sabe poco. Un inventario usa muchos más.

**Para saber cuántos árboles hay, se miden los diámetros.** En un punto salieron cinco:

| Diámetro | Representa a |
|--:|--:|
| 20 cm | 127.3 árboles |
| 25 cm | 81.5 |
| 30 cm | 56.6 |
| 40 cm | 31.8 |
| 50 cm | 20.4 |

Suman 318 árboles y $4\cdot5=20$ m² por hectárea.

**El instrumento puede ser un pulgar.** Una pieza de 2 cm sostenida a 50 cm del ojo da un factor muy cercano a 4. Se usan prismas y relascopios porque cansan menos y se equivocan menos.

## Problemas
### Área basal de un bosque
Con un factor de 4 se cuentan 6, 8, 4 y 6 árboles en cuatro puntos. ¿Cuántos metros cuadrados de tronco hay por hectárea?
:::respuesta 24
Correcto.
:::
:::si 96
Sumaste los cuatro puntos. Cada uno ya estima la hectárea: se promedian.
:::
:::si 6
Ese es el promedio de árboles contados. Falta el factor.
:::
:::pista
Promedia los conteos y multiplica por 4.
:::
:::solución
$$4\cdot\frac{6+8+4+6}4=24$$
:::
### Árbol dudoso
El instrumento cuenta un árbol si está a menos de 25 diámetros. Uno mide 36 cm de diámetro. ¿Hasta cuántos metros se cuenta?
:::respuesta 9
Correcto. Los árboles dudosos se miden con cinta, y no se deciden a ojo.
:::
:::si 18
Ese es el ancho del círculo completo. La distancia es la mitad.
:::
:::si 900
Quedó en centímetros.
:::
:::pista
$25\cdot0.36$.
:::
:::solución
$$25\cdot0.36=9\text{ m}$$
:::
### Lo que representa un árbol
Con un factor de 4 se cuenta un árbol cuyo tronco tiene 0.08 metros cuadrados de área basal. ¿A cuántos árboles por hectárea representa?
:::respuesta 50
Correcto. Uno más grueso representa a menos.
:::
:::si 0.32
Multiplicaste. Se divide el factor entre el área del árbol.
:::
:::si 12.5
Dividiste 1 entre 0.08. Falta el factor.
:::
:::pista
$F/g$.
:::
:::solución
$$\frac4{0.08}=50$$
:::
### El árbol escondido
Desde el punto se ven siete árboles que se cuentan. Detrás de uno asoma la mitad de otro tronco. ¿Qué se hace?
:::opciones
- Dar un paso al costado sin cambiar la distancia a ese árbol, medirlo y volver al punto :: Correcto. Lo que decide es la distancia al árbol, y así se conserva.
- No contarlo, porque no se ve entero :: Se perderían árboles justo en los bosques más tupidos, y el resultado saldría bajo.
- Cambiar el punto a un lugar más despejado :: El punto se sorteó. Moverlo a los claros hace parecer que hay menos bosque.
:::
:::pista
¿Qué distancia hay que respetar?
:::
:::solución
La primera. Al volver al punto se sigue con los demás, siempre en el mismo sentido y desde el mismo árbol de partida.
:::

## Cuándo no vale
- **Bosque muy tupido.** Con muchos troncos tapados conviene un factor mayor, que cuenta menos árboles y más cercanos.
- **Terreno inclinado.** La distancia que vale es la horizontal. En ladera se corrige.
- **Contar árboles.** Para el número por hectárea, las parcelas fijas suelen dar menos error que el ángulo.
- **Plántulas y arbustos.** Se cuentan en una [[forma-parcela|parcela]] chica.

## En R
```r
factor <- 4
conteos <- c(7, 5, 9)
c(area = factor * mean(conteos), error = factor * sd(conteos) / sqrt(3))   # 28.0 4.6
d <- c(20, 25, 30, 40, 50) / 100
representa <- factor / (pi * d^2 / 4)
round(c(representa, total = sum(representa)), 1)    # 127.3 81.5 56.6 31.8 20.4 317.6
```

## Para el informe
:::anota
"En {1:40 puntos sorteados} se contaron árboles con {2:un factor de 4 m² por hectárea}. {3:El área basal es 28 m² por hectárea, con un margen de 2.5}."
1 arriba | cuántos y cómo se eligieron
2 abajo | sin el factor no se puede rehacer
3 abajo | el margen sale de comparar los puntos
:::

## Dónde leerlo
- <a href="https://www.aces.edu/wp-content/uploads/2022/02/Chapter-15_FOR-2082_021622L-G.pdf" target="_blank" rel="noreferrer">Extensión de Alabama, inventario con prisma</a>, abierto, en inglés. Cómo se cuenta, los árboles dudosos y un ejemplo completo en pies y acres.
- <a href="https://tidyecology.com/posts/angle-count-sampling-basal-area/" target="_blank" rel="noreferrer">Tidy Ecology, conteo por ángulo</a>, abierto, en inglés. Simulaciones en R que lo comparan con parcelas fijas.

## Explícalo sin mirar
1. Qué se hace desde el punto.
1. Por qué dos árboles distintos valen lo mismo.
1. Qué se mide para saber el número de árboles.
1. Qué se hace con un árbol tapado.
:::modelo Por qué dos árboles distintos valen lo mismo.
Un árbol se cuenta si el punto cae en un círculo a su alrededor.
- El área del tronco crece con el cuadrado del diámetro.
- El radio del círculo es un número fijo de diámetros, así que su área también crece con el cuadrado.
- Al dividir una entre otra, el diámetro se cancela.
falta | Decir que el círculo crece igual que el tronco: por eso se compensan.
:::
