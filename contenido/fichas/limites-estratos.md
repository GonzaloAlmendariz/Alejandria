---
en: stratum boundaries, cumulative root frequency
simbolos: [k, "m₁", "m₂"]
alias: [cortes de los estratos, límites de los estratos, raíz acumulada, regla de Dalenius y Hodges, Lavallée e Hidiroglou, estratos por tamaño, stratum boundaries, cum root f]
preguntas: ["¿Dónde corto los estratos por tamaño?", "¿Cuántos estratos conviene hacer?", "¿Pongo la misma cantidad de empresas en cada estrato?"]
respuesta: "Son los valores que separan un estrato de otro. Con dos estratos y reparto proporcional, el mejor corte queda cerca de la mitad entre sus dos promedios."
formula: |
  $$k=\frac{\n{1}{m_1}+\n{2}{m_2}}{\n{3}{2}}$$
  1 arriba | promedio del estrato de los chicos
  2 arriba | promedio del estrato de los grandes
  3 abajo | la mitad del camino
  lee | el corte está a la misma distancia de los dos promedios.
figura: limites-estratos
apuesta:
  p: "Diez talleres tienen 1, 1, 2, 2, 3, 3, 4, 8, 16 y 40 trabajadores. Harás dos estratos. ¿Dónde cortas?"
  o: ["El de 40, aparte", "Cinco y cinco", "Los de 16 y 40, aparte"]
  x: "El de 40 está tan lejos que cualquier estrato con él queda muy disparejo. Separarlo deja menos variación que las otras dos opciones."
confunde:
  - [reparto, "**\"Lo justo es poner la misma cantidad de empresas en cada estrato.\"** Es falso. Se buscan estratos parecidos por dentro, aunque uno tenga nueve empresas y el otro, una. En la otra ficha los estratos ya existen y se decide cuántas entrevistas van a cada uno."]
---
## Notación
Son cuatro casas, que gastan 2, 4, 6 y 8 soles. Se cortan en dos estratos: $\{2,4\}$ y $\{6,8\}$.

- $y$ | **El valor con el que se corta.** Se conoce para todos antes de sortear: trabajadores, ventas del año pasado. | $2,4,6,8$
- $k$ | **Corte.** Lo que queda debajo va al estrato 1, y lo que queda encima, al 2. | $5$
- $N_1,\;N_2$ | **Cuántas unidades** tiene cada estrato. | $2$ y $2$
- $m_1,\;m_2$ | **Promedio** de cada estrato. | $3$ y $7$
- $D$ | **Dispersión que queda dentro:** la suma de las distancias al promedio de su estrato, al cuadrado. | $2+2=4$
- $L$ | **Número de estratos.** | $2$

### Símbolos de fichas anteriores
- $N$ | **Unidades de la población.** | $4$
- $n$ | **Tamaño de la muestra.** |
- $V(\bar y)$ | **Varianza del promedio** sobre todas las muestras posibles. |

## Definición y supuestos
Los **mejores cortes** son los que dejan el menor $D$.

Se supone que:
1. El reparto es proporcional: cada estrato recibe entrevistas según su tamaño.
1. Dentro de cada estrato se sortea con reemplazo. Entonces $V(\bar y)=\dfrac{D}{N\,n}$, y achicar $D$ achica el error.
1. El valor con el que se corta se parece a lo que se quiere medir.

## Teorema
### a. Lo que pasa al mover una unidad
Una unidad con valor $y$ pasa del estrato 1 al 2. La dispersión cambia en:
:::anota
$$\n{1}{\frac{N_2(y-m_2)^2}{N_2+1}}-\n{2}{\frac{N_1(y-m_1)^2}{N_1-1}}$$
1 arriba | lo que agrega donde llega
2 abajo | lo que quita donde estaba
:::
Hace falta que el estrato 1 tenga al menos dos unidades.
### b. El mejor corte
En la mejor división, cada unidad está más cerca del promedio de su estrato que del otro. El corte cae entonces por el punto medio:
:::anota
$$\n{1}{y}<\frac{m_1+m_2}2<\n{2}{y'}$$
1 abajo | todos los del estrato 1
2 abajo | todos los del estrato 2
:::
### c. Cuántos estratos
Si los valores están repartidos parejo y los estratos miden lo mismo de ancho:
:::anota
$$V_L(\bar y)=\frac{V_1(\bar y)}{\n{1}{L^2}}$$
1 abajo | con 5 estratos, 25 veces menos
:::

## Demostración
**El plan.** Se calcula cuánto cambia la dispersión de un grupo cuando entra o sale una unidad. Con eso, si alguien estuviera más cerca del otro promedio, moverlo bajaría $D$, y la división no sería la mejor. La parte (c) usa la varianza de valores parejos.

### 1. Entra una unidad
El grupo tiene $N_2$ unidades y promedio $m_2$. Llega $y$, a una distancia $d=y-m_2$. El promedio se corre $\dfrac{d}{N_2+1}$. La dispersión crece por los que ya estaban y por el que llega:
:::anota
$$\n{1}{N_2\frac{d^2}{(N_2+1)^2}}+\n{2}{\frac{N_2^2d^2}{(N_2+1)^2}}=\frac{N_2}{N_2+1}d^2$$
1 arriba | su promedio se movió
2 abajo | la distancia del nuevo al promedio nuevo
:::
:::usa varianzas ficha
Al medir distancias desde otro punto, la suma de cuadrados crece en la cantidad de unidades por la distancia entre los dos puntos, al cuadrado.
:::
:::cuenta El 4 entra a $\{6,8\}$
La distancia es $4-7=-3$ y crece $\tfrac23\cdot9=6$. De hecho $\{4,6,8\}$ tiene dispersión $4+0+4=8$, y antes era $2$.
:::
### 2. Sale una unidad
Es lo mismo al revés. El grupo sin $y$ tiene $N_1-1$ unidades, y la distancia de $y$ a su promedio es $\dfrac{N_1}{N_1-1}(y-m_1)$. Se pone en el paso 1:
:::anota
$$\frac{N_1-1}{N_1}\Bigl(\n{1}{\frac{N_1}{N_1-1}(y-m_1)}\Bigr)^2=\frac{N_1}{N_1-1}(y-m_1)^2$$
1 abajo | la distancia al promedio de los otros
:::
La diferencia entre lo que entra y lo que sale es (a). **Queda probado (a).**
:::usa n-1
Al quitar un dato, el promedio de los demás se aleja de él.
:::
:::cuenta El 4 sale de $\{2,4\}$
Quita $\tfrac21\cdot1^2=2$: queda una sola casa, sin dispersión. En total, $D$ cambia en $6-2=4$ y pasa de 4 a 8. Moverlo empeora.
:::
### 3. En la mejor división no conviene mover a nadie
El cambio de (a) no puede ser negativo. Como $\dfrac{N_2}{N_2+1}<1<\dfrac{N_1}{N_1-1}$:
:::anota
$$(y-m_2)^2\n{1}{>}(y-m_1)^2$$
1 abajo | salvo que $y$ sea justo $m_1$, y entonces también está más cerca
:::
Cada unidad queda más cerca de su promedio. Como el estrato 1 es el de los chicos, eso es estar debajo del punto medio. Lo mismo vale para el estrato 2. Si un estrato tiene una sola unidad, su promedio es ella misma. **Queda probado (b).**
:::usa recta ficha
Está más cerca de $m_1$ que de $m_2$ todo lo que queda de su lado del punto medio.
:::
:::cuenta En las cuatro casas
El punto medio es $(3+7)/2=5$. El 2 y el 4 quedan debajo, el 6 y el 8, encima. Los otros dos cortes dan $D=8$.
:::
### 4. Valores parejos
Si los valores van parejos en un ancho $R$, su varianza es $R^2/12$. Cada estrato tiene ancho $R/L$:
:::anota
$$\frac{(\n{1}{R/L})^2}{12}=\frac{1}{L^2}\cdot\frac{R^2}{12}$$
1 arriba | el ancho de cada estrato
:::
Todos los estratos tienen la misma varianza, así que ese es también su promedio. **Queda probado (c).**
:::usa esperanza-cont ficha
La varianza de una uniforme es el ancho al cuadrado entre 12.
:::
:::cuenta En las cuatro casas
Sin estratos la varianza es 5, y con dos es $4/4=1$: un quinto. Con solo cuatro valores no sale el cuarto exacto. Con cientos, sí.
:::

## Un ejemplo resuelto
Son datos inventados. Diez talleres tienen 1, 1, 2, 2, 3, 3, 4, 8, 16 y 40 trabajadores. Sin estratos, la dispersión es 1324.

| Estrato 1 | Estrato 2 | Dispersión que queda | Parte del total |
|:--|:--|--:|--:|
| 1, 1, 2, 2, 3 | 3, 4, 8, 16, 40 | 939.6 | 71 % |
| 1 a 8 | 16, 40 | 324.0 | 24 % |
| 1 a 16 | 40 | 186.2 | 14 % |

**Conviene dejar solo al de 40.** Los promedios son 4.4 y 40, y el punto medio, 22.2:
:::anota
$$k=\frac{\n{1}{4.4}+\n{2}{40}}2=22.2$$
1 arriba | $40/9$
2 arriba | el taller grande
:::
Todos los chicos quedan debajo. Ese taller entra siempre a la muestra, con peso 1.

**Con miles de empresas** se usa la **raíz acumulada**, una regla de Dalenius y Hodges. Se hacen tramos, se saca la raíz de cuántas empresas hay en cada uno y se acumula. Para tres estratos se corta a un tercio y a dos tercios del total. Es una regla práctica, y aquí no se demuestra.

| Trabajadores | Empresas | Raíz | Acumulada |
|:--|--:|--:|--:|
| 1 a 4 | 400 | 20 | 20 |
| 5 a 9 | 225 | 15 | 35 |
| 10 a 14 | 100 | 10 | 45 |
| 15 a 19 | 64 | 8 | 53 |
| 20 a 24 | 36 | 6 | 59 |
| 25 a 29 | 25 | 5 | 64 |

El total es 64. Un tercio es 21.3, cerca de 20, y dos tercios, 42.7, cerca de 45. **Los cortes van después de 4 y después de 14.**

## Problemas
### Dispersión con un corte
Cinco tiendas venden 2, 3, 4, 10 y 11 cajas. Se corta entre 4 y 10. ¿Cuánta dispersión queda dentro de los estratos?
:::respuesta 2.5
Correcto.
:::
:::si 70
Esa es la dispersión sin estratos, con el promedio de todas, que es 6.
:::
:::si 67.5
Eso es lo que separa a los dos estratos. Se pide lo que queda dentro.
:::
:::si 2
Falta el estrato de 10 y 11.
:::
:::pista
Los promedios son 3 y 10.5.
:::
:::solución
$$(1+0+1)+(0.25+0.25)=2.5$$
Queda menos del 4 % de la dispersión total, que es 70.
:::
### Entrevistas que ahorra un listado
Las edades de un padrón van parejas de 18 a 78. Con 4 estratos de 15 años y 100 entrevistas mides la edad promedio. ¿Cuántas harían falta sin estratos para la misma precisión?
:::respuesta 1600
Correcto.
:::
:::si 400
La varianza baja con el cuadrado del número de estratos.
:::
:::si 25
Es al revés: sin estratos hacen falta más.
:::
:::si 200
Esa es la raíz del efecto. La varianza baja 16 veces.
:::
:::pista
Con $L=4$, la varianza es $1/16$.
:::
:::solución
$$100\cdot4^2=1600$$
Vale para la edad, que es con lo que se cortó. Para una pregunta de opinión que cambia poco con la edad se gana mucho menos.
:::
### Taller cerca del corte
Los talleres chicos tienen en promedio 4 trabajadores y los grandes, 12. Uno de 9 está entre los chicos, que son 50. ¿Conviene moverlo?
:::opciones
- Sí, porque está más cerca de 12 que de 4 :: Correcto. El punto medio es 8. Después se recalculan los promedios y se revisa otra vez.
- No, porque 9 está más cerca de los demás talleres chicos :: Se compara con los promedios de los estratos, y está a 5 de uno y a 3 del otro.
- No, porque los estratos quedarían desiguales :: No hace falta que tengan la misma cantidad.
:::
:::pista
¿Cuál es el punto medio entre 4 y 12?
:::
:::solución
La primera. El programa que busca los cortes hace esto muchas veces, hasta que nadie cambia de estrato.
:::
### Corte con la raíz acumulada
Cinco tramos de tamaño tienen 100, 64, 36, 16 y 4 empresas. Quieres dos estratos. ¿Después de qué tramo cortas? Escribe su número.
:::respuesta 2
Correcto.
:::
:::si 1
Ahí está casi la mitad de las empresas. La regla usa las raíces.
:::
:::si 3
Esa es la mitad de los tramos. Hay que mirar el acumulado.
:::
:::pista
Las raíces son 10, 8, 6, 4 y 2, y suman 30.
:::
:::solución
El acumulado es 10, 18, 24, 28 y 30. La mitad de 30 es 15, y lo más cercano es 18: después del segundo tramo.
:::

## Cuándo no vale
- **El reparto no es proporcional.** Con el reparto de Neyman los mejores cortes son otros. La raíz acumulada se pensó para ese caso.
- **Se corta con un dato viejo.** Si las ventas son de hace cinco años, hay empresas en el estrato equivocado. El estimador sigue siendo insesgado, con menos ganancia.
- **Hay varias preguntas.** El corte es bueno para lo que se parece al tamaño. Para lo demás no ayuda mucho.
- **Unas pocas concentran casi todo.** Van en un estrato donde se entrevista a todas. El método de Lavallée e Hidiroglou busca ese corte junto con los demás. Ve [[encuesta-empresas|encuestas a empresas]].
- **Hay que publicar por región.** Los estratos de publicación mandan, y los de tamaño van dentro de cada uno.
- **Demasiados estratos.** Con (c) parece que siempre conviene uno más. En la práctica la ganancia se acaba pronto, y con una sola unidad por estrato [[estrato-solo|no se puede estimar el error]].

## En R
```r
y <- c(1, 1, 2, 2, 3, 3, 4, 8, 16, 40)
dentro <- function(g) sum((y - ave(y, g))^2)
sapply(1:9, function(i) dentro(seq_along(y) <= i))              # el menor es el 9: 186.2
f <- c(400, 225, 100, 64, 36, 25)
a <- cumsum(sqrt(f)); sapply(c(1, 2) / 3, function(p) which.min(abs(a - p * max(a))))  # 1 y 3
```

## Para el informe
:::anota
"El directorio se dividió en {1:cuatro estratos por número de trabajadores}, con cortes por el método de la {2:raíz acumulada}. Las 18 empresas con más de 500 trabajadores {3:entraron todas}."
1 arriba | la variable del corte
2 abajo | cómo se decidieron
3 abajo | las que no se sortean
:::

## Dónde leerlo
- <a href="https://www150.statcan.gc.ca/n1/pub/12-001-x/2004002/article/7749-eng.pdf" target="_blank" rel="noreferrer">Gunning y Horgan (2004)</a>, abierto y en inglés. Comparan la raíz acumulada, el método de Lavallée e Hidiroglou y una regla más corta en cuatro poblaciones.
- <a href="https://insee.fr/en/statistiques/fichier/5398341/3-stratification-and-allocations.pdf" target="_blank" rel="noreferrer">Instituto de estadística de Francia</a>, abierto y en inglés. Cómo se decide qué empresas entran siempre.
- @lohr(3.5) trata cómo definir los estratos.

## Explícalo sin mirar
1. Por qué no hace falta que los estratos tengan la misma cantidad de unidades.
1. Qué le pasa a la dispersión de un grupo cuando entra alguien lejano.
1. Por qué el corte cae en el punto medio de los dos promedios.
1. Cuándo la raíz acumulada es útil.
:::modelo Por qué el corte cae en el punto medio de los dos promedios.
Si alguien está más cerca del promedio del otro estrato, moverlo baja la dispersión. En la mejor división ya no queda nadie así.
- Se compara a cada unidad con los dos promedios.
- Quien está del otro lado del punto medio se mueve.
- Los promedios cambian y se vuelve a mirar.
falta | Decir que el corte es el promedio de todos. Ese se corre hacia los muy grandes de otra manera.
:::
