---
en: free listing, Smith's S
simbolos: ["S_i", "f_i", "w̄_i", "L_j"]
alias: [listado libre, freelisting, índice de relevancia, saliencia cultural, índice de smith, smith's s, lista espontánea, free listing]
preguntas: ["¿Qué es lo primero que menciona la gente?", "¿Cómo se analiza una lista de cosas que dijo cada persona?"]
respuesta: "Cada persona nombra todo lo que se le ocurre sobre un tema. El índice junta dos cosas: cuántos lo dijeron y qué tan pronto lo dijeron."
formula: |
  $$S=\n{1}{f}\cdot\n{2}{\bar w}$$
  1 arriba | parte de las personas que lo nombró
  2 abajo | peso promedio: 1 si va primero
  lee | la relevancia es la parte que lo nombró, por el peso promedio del lugar en que lo dijo.
figura: listado-libre
apuesta:
  p: "La seguridad la nombra el 45 %, casi siempre primero. Las pistas, el 60 %, casi siempre al final. ¿Cuál tiene un índice más alto?"
  o: ["La seguridad", "Las pistas", "Empatan"]
  x: "0.45 por 0.90 es 0.41. 0.60 por 0.35 es 0.21. Lo que sale primero pesa más."
confunde:
  - [codificacion-temas, "**\"Lo que más gente nombra es lo que más importa.\"** Es falso como regla: puede salir al final, cuando ya no queda qué decir. En la otra ficha se analizan relatos largos. Aquí, listas de palabras, con su orden."]
---
## Notación
Se pregunta a tres vecinos: "¿Qué problemas hay en su barrio?". Son datos inventados. Ana dice agua, luz y basura. Beto, luz y agua. Cora, agua, seguridad, luz y pistas.

- $n$ | **Personas.** | $3$
- $L_j$ | **Largo de la lista** de la persona $j$. | $3,\,2,\,4$
- $r$ | **Lugar** en que dijo algo: 1 es el primero. | La luz: $2,\,1,\,3$
- $w$ | **Peso de ese lugar,** entre 0 y 1. Si no lo dijo, es $0$. |
- $f_i$ | **Frecuencia:** parte de las personas que nombró la cosa $i$. | Basura: $\frac13$
- $\bar w_i$ | **Peso promedio** entre quienes la nombraron. |
- $S_i$ | **Índice de relevancia** de la cosa $i$. En los libros, índice de Smith. |

## Definición y supuestos
El peso baja en pasos iguales, del primero al último:
:::anota
$$w=\frac{\n{1}{L-r+1}}{L}$$
1 arriba | cuántos lugares quedan, contando el suyo
:::
El índice es el promedio de los pesos entre **todas** las personas, con cero para quien no la nombró:
$$S_i=\frac1n\sum_j w_{ij}$$

1. Cada persona dice todo lo que se le ocurre, sin lista leída ni ejemplos.
1. Cada cosa aparece una sola vez en la lista de una persona.
1. Lo que se dice antes está más presente. Es un supuesto razonable, no una medida.

## Teorema
### a. Frecuencia por peso
$$S_i=f_i\cdot\bar w_i$$
### b. El índice no pasa de la frecuencia
$$0\le S_i\le f_i$$
Son iguales solo si todos los que la nombraron la dijeron primero.
### c. Todos los índices suman
:::anota
$$\sum_iS_i=\frac{\n{1}{\bar L}+1}{2}$$
1 arriba | largo promedio de las listas
:::

## Demostración
**El plan.** Primero se separa el promedio entre quienes la nombraron y quienes no. Eso da (a), y (b) sale de que un peso no pasa de 1. Para (c) se suma por persona en vez de sumar por cosa.

### 1. Los ceros no suman
La cosa $i$ la nombraron $n\,f_i$ personas. Las demás aportan cero:
$$S_i=\frac{n\,f_i\cdot\bar w_i}{n}=f_i\,\bar w_i$$
**Queda probado (a).**
:::usa promedio-grupo ficha
Un promedio general es el de cada grupo, por su parte.
:::
:::cuenta La luz
Pesos $\frac23$, $1$ y $\frac24$. Los tres la nombraron: $S=1\cdot0.722=0.722$.
:::
### 2. Los límites
Un peso va de $\frac1L$ a $1$, así que su promedio está entre $0$ y $1$. Al multiplicar $f_i$ por algo que no pasa de $1$, no crece. Es igual solo si todos los pesos son $1$, es decir, si siempre fue la primera. **Queda probado (b).**
:::cuenta El agua
La nombraron los tres y $f=1$. Beto la dijo segunda: $S=\frac{1+0.5+1}{3}=0.833$, por debajo de $1$.
:::
### 3. Una sola lista
Los pesos de una lista de largo $L$ son $\frac LL,\frac{L-1}{L},\dots,\frac1L$. Se suman los números del 1 al $L$ y se divide entre $L$:
$$\frac{1}{L}\cdot\frac{L(L+1)}{2}=\frac{L+1}{2}$$
:::usa sumatorias
La suma de los números del 1 al $L$.
:::
:::cuenta La lista de Cora
$1+0.75+0.50+0.25=2.5$, y $\frac{4+1}{2}=2.5$.
:::
### 4. Todas las listas
Sumar por cosa o por persona da lo mismo. Al promediar entre personas queda $\frac{\bar L+1}{2}$. **Queda probado (c).**
:::usa sumatorias
Una doble suma se puede hacer en cualquier orden.
:::
:::cuenta Los tres vecinos
Agua $0.833$, luz $0.722$, seguridad $0.25$, basura $0.111$ y pistas $0.083$. Suman $2$, y $\frac{3+1}{2}=2$.
:::
**Para qué sirve (c).** Con listas más largas suben todos los índices. No se compara el 0.40 de un grupo que nombra diez cosas con el 0.40 de uno que nombra tres.

## Un ejemplo resuelto
Son datos inventados. En un barrio, 40 personas hicieron su lista:

| Problema | Lo nombró | Peso promedio | Índice |
|:--|--:|--:|--:|
| Agua | 80 % | 0.60 | 0.48 |
| Seguridad | 45 % | 0.90 | 0.41 |
| Pistas | 60 % | 0.35 | 0.21 |

:::anota
$$\n{1}{0.45}\cdot\n{2}{0.90}=0.405$$
1 abajo | menos de la mitad
2 arriba | casi siempre lo primero que dicen
:::
**Por frecuencia, las pistas van segundas. Por el índice, la seguridad.** El informe muestra las dos columnas. Conviene ver quiénes son ese 45 %: puede ser que vivan en la misma calle.

**¿Dónde se corta la lista?** Se ordenan los índices de mayor a menor y se busca el salto. De 0.21 para abajo suele quedar una cola larga de cosas que dijo una sola persona.

## Problemas
### Peso de un lugar
Una persona hizo una lista de 5 cosas y nombró "transporte" en segundo lugar. ¿Qué peso le toca?
:::respuesta 0.8
Correcto.
:::
:::si 0.4
Dividiste el lugar entre el largo. Así el último tendría el peso más alto.
:::
:::si 0.6
Falta contar su propio lugar. Algunos programas usan esa versión: se dice cuál se usó.
:::
:::pista
Con el suyo quedan 4 lugares de 5.
:::
:::solución
$$\frac{5-2+1}{5}=0.8$$
:::
### Índice de una cosa
De 10 personas, 4 nombraron "ruido", con pesos 1, 0.50, 0.75 y 0.75. ¿Cuánto vale su índice?
:::respuesta 0.3
Correcto.
:::
:::si 0.75
Es el promedio entre los 4. Las otras 6 personas cuentan con cero.
:::
:::si 0.4
Es la frecuencia, sin mirar el lugar.
:::
:::pista
La suma de los pesos es 3. ¿Entre cuántos se divide?
:::
:::solución
$$\frac{1+0.50+0.75+0.75}{10}=0.30$$
:::
### Lugar en que lo dicen
Una cosa tiene índice 0.45 y la nombró el 60 %. ¿Cuál es el peso promedio entre quienes la nombraron?
:::respuesta 0.75
Correcto. Sale entre las primeras.
:::
:::si 0.27
Multiplicaste. El índice ya es la frecuencia por el peso.
:::
:::si 0.15
Restaste los dos.
:::
:::pista
$0.60\cdot\bar w=0.45$.
:::
:::solución
$$\frac{0.45}{0.60}=0.75$$
:::
### Suma de los índices
En un grupo, las listas tienen 7 cosas en promedio. ¿Cuánto suman los índices de todo lo que se nombró?
:::respuesta 4
Correcto.
:::
:::si 7
Sería si todos los lugares pesaran 1.
:::
:::si 3.5
Falta sumar 1 antes de dividir.
:::
:::pista
Es la parte (c).
:::
:::solución
$$\frac{7+1}{2}=4$$
:::
### Un ejemplo antes de empezar
La encuestadora dice: "Nombre los problemas de su barrio, por ejemplo la basura". La basura sale primera en el índice. ¿Qué se hace?
:::opciones
- No se usa ese resultado: el ejemplo la puso ahí :: Correcto. Se practica antes con otro tema, como nombres de animales, y para el tema del estudio no se dan ejemplos.
- Se informa, porque la dijeron ellos :: Repitieron lo primero que escucharon.
- Se le baja el peso a la mitad :: Nadie sabe cuánto influyó el ejemplo.
:::
:::pista
¿Quién la nombró primero?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Se quiere un porcentaje de la población.** Suele hacerse con unas 20 personas por grupo parecido, elegidas a propósito. Sirve para saber qué existe y con qué palabras. El tamaño se mide después con una encuesta.
- **No se limpiaron las palabras.** "Agua", "agua potable" y "falta de agua" son una sola cosa. Lo deciden dos personas, sin ver de quién es cada lista.
- **Las listas salen muy cortas.** Con dos cosas por persona el orden dice poco. Se pregunta "¿qué más?" hasta que no haya otra.
- **El tema da vergüenza.** Lo que nadie nombra puede ser lo que todos saben y callan.

## En R
```r
listas <- list(ana = c("agua", "luz", "basura"), beto = c("luz", "agua"), cora = c("agua", "seguridad", "luz", "pistas"))
peso <- unlist(lapply(unname(listas), function(l) setNames((length(l) - seq_along(l) + 1) / length(l), l)))
S <- tapply(peso, names(peso), sum) / length(listas)
round(sort(S, decreasing = TRUE), 3)     # agua 0.833, luz 0.722, seguridad 0.250, basura 0.111, pistas 0.083
c(suma = sum(S), largo = (mean(lengths(listas)) + 1) / 2)          # 2 2
c((5 - 2 + 1) / 5, sum(1, .5, .75, .75) / 10, .45 / .60, (7 + 1) / 2)     # 0.80 0.30 0.75 4.00
```

## Para el informe
:::anota
"Se pidió a {1:40 vecinos que nombraran los problemas del barrio, sin darles ejemplos}. {2:El agua fue lo más nombrado (80 %) y también lo más relevante (0.48)}. {3:La seguridad la nombró el 45 %, casi siempre en primer lugar}."
1 arriba | cómo se preguntó
2 abajo | frecuencia e índice, juntos
3 abajo | lo que la frecuencia sola escondería
:::

## Dónde leerlo
- <a href="https://cdc.gov/pcd/issues/2021/20_0355.htm" target="_blank" rel="noreferrer">Guía para hacer y analizar listados libres (2021)</a>, abierta y en inglés, en una revista de los CDC. Los pasos, cuántas personas y 16 estudios de ejemplo. Su fórmula resta un lugar más: el primero de una lista de cinco pesa 0.8.

## Explícalo sin mirar
1. Qué se le pide a cada persona.
1. Qué dos cosas junta el índice.
1. Por qué no se comparan índices de grupos con listas de largo distinto.
1. Qué no se puede concluir.
:::modelo Qué dos cosas junta el índice.
Junta cuánta gente nombró algo y qué tan pronto lo nombró.
- La frecuencia es la parte de las personas que lo dijo.
- El peso vale uno en el primer lugar y baja hasta el último.
- El índice es la frecuencia por el peso promedio, y nunca pasa de la frecuencia.
falta | Decir que quien no lo nombró entra con cero en el promedio.
:::
