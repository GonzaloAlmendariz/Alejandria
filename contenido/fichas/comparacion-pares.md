---
en: paired comparisons, Bradley-Terry model
simbolos: ["p_ij", "a_i", "g_i"]
alias: [comparaciones por parejas, modelo de bradley-terry, bradley-terry, paired comparisons, votación por parejas, comparación pareada de opciones]
preguntas: ["¿Cómo ordeno veinte ideas sin pedir que las ordenen todas?", "¿Qué hago si cada persona solo comparó algunas?"]
respuesta: "La persona ve dos opciones y elige una. Con muchos votos, cada opción recibe una fuerza que dice qué tan seguido le ganaría a las demás."
formula: |
  $$p_{ij}=\frac{\n{1}{a_i}}{\n{2}{a_i+a_j}}$$
  1 arriba | fuerza de la opción que miras
  2 abajo | las fuerzas de las dos
  lee | la parte de las veces que se elige la primera es su fuerza, dividida entre la suma de las dos fuerzas.
figura: comparacion-pares
apuesta:
  p: "El agua le gana al parque 3 de cada 4 veces, y a la luz también 3 de cada 4. ¿Cada cuánto le ganaría el parque a la luz?"
  o: ["La mitad de las veces", "3 de cada 4", "Nunca"]
  x: "Las dos pierden igual contra el agua, así que el modelo les da la misma fuerza."
confunde:
  - [mejor-peor, "**\"La que ganó más votos es siempre la más fuerte.\"** Es falso si no todas se enfrentaron lo mismo: ganar contra opciones débiles vale menos. En la otra ficha se ven cuatro o cinco opciones a la vez y se marcan dos. Aquí se ven dos y se marca una."]
---
## Notación
Las cuatro casas votan entre parejas de obras: agua, luz y parque. Cada pareja recibe 4 votos.

- $p_{ij}$ | **Parte de las veces que se elige $i$** cuando compite con $j$. | $3/4$, agua contra luz
- $a_i$ | **Fuerza de la opción $i$.** Es un número positivo. | agua $3$, luz $1$, parque $1$
- $n_{ij}$ | **Votos** que recibió la pareja. | $4$
- $x_{ij}$ | **Veces que $i$ le ganó a $j$.** | $3$, agua a luz
- $g_i$ | **Victorias de $i$,** contra todas. | agua $6$, luz $3$, parque $3$

### Símbolos de fichas anteriores
- $\sum_j$ | **Suma** por todas las rivales de $i$. |
- $\log$ | **Logaritmo.** Convierte productos en sumas. |
- $L$ | **Verosimilitud:** qué tan probables son los votos que se vieron, con unas fuerzas dadas. |

## Definición y supuestos
1. Cada opción tiene una sola fuerza, la misma para toda la gente.
1. Los votos son independientes.
1. No hay empates: siempre se elige una.
1. Ningún grupo de opciones le ganó todos los votos al resto.

**Solo cuentan las razones entre fuerzas.** Con 3, 1 y 1 sale lo mismo que con 60, 20 y 20. Por eso se escriben para que sumen 100.

## Teorema
### a. Las demás no importan
$$\frac{p_{ij}}{p_{ji}}=\frac{a_i}{a_j}$$
### b. Las mejores fuerzas
Las de máxima verosimilitud cumplen, para cada opción,
:::anota
$$\n{1}{g_i}=\n{2}{\sum_jn_{ij}\,p_{ij}}$$
1 arriba | victorias que hubo
2 abajo | victorias que se esperan
:::
### c. Todas contra todas
Si cada pareja recibió los mismos votos, el orden de las fuerzas es el orden de las victorias.

## Demostración
**El plan.** Se escribe la probabilidad de los votos, se busca su punto más alto con la derivada y se lee lo que dice la ecuación. De ella sale también el orden.

### 1. La razón
$p_{ij}$ y $p_{ji}$ tienen el mismo denominador, $a_i+a_j$. Al dividirlas se cancela. **Queda probado (a).**
:::usa si-no ficha
Una probabilidad dividida entre la contraria son los momios.
:::
:::cuenta Agua contra luz
$p=\frac{3}{3+1}=0.75$ y la contraria es $0.25$. La razón es $3$, igual que $3/1$.
:::
### 2. La probabilidad de todos los votos
Los votos son independientes, así que se multiplican. Cada victoria de $i$ pone $a_i$ arriba, y cada voto de la pareja pone $a_i+a_j$ abajo. Con logaritmos:
$$\log L=\sum_ig_i\log a_i-\sum_{\text{parejas}}n_{ij}\log(a_i+a_j)$$
:::usa verosimilitud ficha
Se buscan los valores que hacen más probable lo que se vio.
:::
:::cuenta Las cuatro casas
$6\log a_1+3\log a_2+3\log a_3$, menos $4\log(a_1+a_2)$, $4\log(a_1+a_3)$ y $4\log(a_2+a_3)$.
:::
### 3. El punto más alto
Se deriva respecto a $a_i$ y se iguala a cero:
$$\frac{g_i}{a_i}-\sum_j\frac{n_{ij}}{a_i+a_j}=0$$
Al multiplicar por $a_i$, cada término de la suma es $n_{ij}\,p_{ij}$. **Queda probado (b).** Escrita con $\log a_i$, la curva tiene una sola cumbre, así que ese punto es el máximo.
:::usa derivada ficha
La derivada de $\log a$ es $1/a$.
:::
:::cuenta Agua, y después luz
Agua: $4\cdot\frac34+4\cdot\frac34=6$. Luz: $4\cdot\frac14+4\cdot\frac12=3$. Son sus victorias.
:::
### 4. El orden
Si $a_i>a_j$, entonces $i$ le gana a cada tercera opción más seguido que $j$, y también le gana a $j$ más de la mitad de las veces. Con los mismos votos por pareja, sus victorias esperadas son más. Por (b), las que hubo también. **Queda probado (c).**
:::usa sumatorias ficha
Si cada término es mayor, la suma es mayor.
:::
:::cuenta Agua contra luz
Contra el parque, el agua gana $\frac34$ y la luz $\frac12$. Entre las dos, el agua gana $\frac34$.
:::

## Un ejemplo resuelto
Son datos inventados. Una municipalidad compara tres obras, con 50 votos por pareja:

| | Le ganó a A | A B | A C | Victorias |
|:--|--:|--:|--:|--:|
| A, agua | | 30 | 40 | 70 |
| B, luz | 20 | | 35 | 55 |
| C, parque | 10 | 15 | | 25 |

No hay fórmula directa. Se empieza con fuerzas iguales y se repite este paso:
:::anota
$$\text{nueva }a_i=\frac{\n{1}{g_i}}{\n{2}{\sum_j\frac{n_{ij}}{a_i+a_j}}}$$
1 arriba | victorias
2 abajo | con las fuerzas de ahora
:::

| Paso | A | B | C |
|:--|--:|--:|--:|
| Inicio | 33.3 | 33.3 | 33.3 |
| 1 | 46.7 | 36.7 | 16.7 |
| 2 | 50.1 | 35.5 | 14.4 |
| Final | 52.5 | 33.7 | 13.8 |

**La fuerza del agua es 52 y la de la luz, 34.** Entre las dos, el agua ganaría $\frac{52.5}{52.5+33.7}=61$ % de las veces. Hubo 30 de 50, el 60 %: el modelo describe bien estos votos.

## Problemas
### De fuerzas a votos
Una idea tiene fuerza 60 y otra, 20. ¿En qué porcentaje de las veces se elige la primera?
:::respuesta 75 %
Correcto.
:::
:::si 60
Es su fuerza. Falta compararla con la de la rival.
:::
:::si 40
Restaste las fuerzas. Se divide entre la suma.
:::
:::pista
La suma es 80.
:::
:::solución
$$\frac{60}{60+20}=0.75$$
:::
### De votos a fuerzas
La idea A ganó 80 de 100 votos contra B. La fuerza de B es 10. ¿Cuál es la de A?
:::respuesta 40
Correcto.
:::
:::si 80
Es su porcentaje de votos. La fuerza se compara con la de B.
:::
:::si 8
Sacaste el 80 % de la fuerza de B. A ganó más, así que su fuerza es mayor.
:::
:::pista
A ganó 80 y B ganó 20. ¿Cuántas veces más?
:::
:::solución
$$10\cdot\frac{80}{20}=40$$
:::
### Cantidad de parejas
Hay 8 ideas. ¿Cuántas parejas distintas se pueden formar?
:::respuesta 28
Correcto.
:::
:::si 56
Contaste A con B y también B con A.
:::
:::si 64
Contaste cada idea contra sí misma, y cada pareja dos veces.
:::
:::pista
Cada idea tiene 7 rivales, y cada pareja sale dos veces.
:::
:::solución
$$\frac{8\cdot7}{2}=28$$
Nadie vota las 28. A cada persona se le muestran unas 8 al azar.
:::
### Una idea que siempre ganó
Una idea ganó sus 12 votos, contra varias rivales. El programa le da una fuerza enorme. ¿Qué pasó?
:::opciones
- Con lo que hay, ninguna fuerza es suficiente: hacen falta más votos :: Correcto. Cada vez que se le sube la fuerza, sus 12 victorias resultan más probables. No hay un máximo.
- Es la mejor idea, por mucho :: Con 12 votos se puede ganar siempre por suerte.
- El programa tiene un error :: Hace lo que se le pide. Falta el supuesto 4.
:::
:::pista
¿Qué fuerza explica mejor un 100 %?
:::
:::solución
La primera. Algunos programas agregan una victoria y una derrota imaginarias a cada idea para que haya un máximo.
:::
### Gustos distintos
El 70 % prefiere A sobre B, el 70 % B sobre C, y el 70 % C sobre A. ¿Qué hace el modelo?
:::opciones
- Les da la misma fuerza a las tres, y esconde lo que pasa :: Correcto. Las tres ganan lo mismo. Conviene mirar la tabla de votos por pareja.
- Pone primero a A :: C le gana a A.
- No se puede calcular :: Se calcula, y sale empate.
:::
:::pista
¿Cuántas victorias tiene cada una?
:::
:::solución
La primera. Pasa cuando hay grupos con gustos distintos. Se calculan las fuerzas en cada grupo.
:::

## Cuándo no vale
- **Hay grupos con gustos opuestos.** Una sola fuerza por opción es un promedio que no describe a nadie.
- **Hay ideas repetidas.** "Más policías" y "más patrullas" gastan votos en una pareja que no dice nada. Se juntan antes de empezar.
- **La persona no conoce las dos.** Elige al azar y acerca las fuerzas. Se ofrece "No puedo decidir" y se cuenta aparte.
- **Vota quien quiere.** Una consulta abierta ordena lo que piensan los que entraron. Ve [[pesos-participacion|pesos por participación]].

## En R
```r
votos <- matrix(c(0, 30, 40,  20, 0, 35,  10, 15, 0), 3, byrow = TRUE)
n <- votos + t(votos); g <- rowSums(votos); a <- rep(1/3, 3)
for (paso in 1:60) {
  a <- g / rowSums(n / outer(a, a, "+"));  a <- a / sum(a)
  if (paso %in% c(1, 2, 60)) print(round(100 * a, 1))
}
a[1] / (a[1] + a[2])                          # 0.6088225
c(60 / 80, 10 * 80 / 20, choose(8, 2))        # 0.75 40 28
# Con muchas opciones: BradleyTerry2::BTm()
```

## Para el informe
:::anota
"Participaron 400 personas, {1:con 8 parejas al azar cada una}. {2:El agua obtuvo la fuerza más alta, 52 de 100}. {3:Frente a la luz se eligió 6 de cada 10 veces}."
1 arriba | cómo se mostraron
2 abajo | la fuerza, con su escala
3 abajo | lo mismo, en votos
:::

## Dónde leerlo
- <a href="https://web.stanford.edu/class/stats200/Lecture24.pdf" target="_blank" rel="noreferrer">Clase 24 de STATS 200, Stanford</a>, abierta y en inglés. El modelo con un ejemplo de básquet.
- <a href="https://arxiv.org/pdf/math/0412232" target="_blank" rel="noreferrer">Butler y Whelan</a>, abierto y en inglés. Cuándo existe el máximo y qué hacer si no.
- <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4439069" target="_blank" rel="noreferrer">Salganik y Levy (2015)</a>, abierto y en inglés. Encuestas donde la gente también propone ideas. En Nueva York votaron 1436 personas, y ocho de las diez ideas más votadas las propuso el público.

## Explícalo sin mirar
1. Qué es la fuerza y qué dice de dos opciones.
1. Qué cumplen las mejores fuerzas.
1. Cuándo basta con contar victorias.
1. Cuándo no hay solución.
:::modelo Cuándo basta con contar victorias.
Cuando todas las parejas recibieron los mismos votos. Ahí la que ganó más es la más fuerte.
- Si una opción se enfrentó sobre todo con las débiles, gana mucho y no es tan fuerte.
- La fuerza corrige eso, porque mira contra quién ganó.
falta | Decir que contar victorias da el orden y no las distancias. Para saber cuánto más fuerte es una, hace falta la fuerza.
:::
