---
en: front-door criterion
simbolos: []
alias: [criterio de la puerta delantera, front-door, frontdoor, efecto a través de un mecanismo, mediador para identificar un efecto]
preguntas: ["¿Se puede medir un efecto si no medí la causa común?", "¿Para qué sirve medir el paso intermedio?"]
respuesta: "Si todo el efecto pasa por un paso intermedio que se midió, se calcula en dos partes: de la causa al paso, y del paso al resultado."
formula: |
  $$\text{efecto}=\n{1}{(T\to M)}\times\n{2}{(M\to Y\text{, con }T\text{ fija})}$$
  1 abajo | cuánto mueve la causa al paso
  2 abajo | cuánto mueve el paso al resultado
  lee | el efecto es lo que la causa cambia el paso intermedio, por lo que ese paso cambia el resultado.
figura: puerta-delantera
apuesta:
  p: "Quien recibe mensajes de salud y quien no se diferencian en algo que nadie midió. ¿Se puede calcular el efecto de los mensajes?"
  o: ["A veces, si se midió por dónde actúan", "Nunca sin un sorteo", "Siempre, con una regresión"]
  x: "Si los mensajes solo actúan llevando a la gente al control, y se anotó quién fue, hay una forma."
confunde:
  - [mediacion, "La mediación reparte un efecto que ya se conoce. Aquí el paso intermedio se usa para poder calcularlo."]
  - [iv, "El instrumento está antes de la causa. El paso intermedio está después."]
---
## Notación
Un distrito inventado envía mensajes que recuerdan el control del niño. Las familias más atentas a la salud se inscriben más y también vacunan más, y eso no se midió.

- $T$ | **Recibió los mensajes.** Lo hace la mitad. | $P(T{=}1)=0.5$
- $M$ | **Fue al control.** Con mensajes va 70 %. Sin ellos, 10 %. |
- $Y$ | **Completó las vacunas.** |
- $t,\;m$ | **Un valor de $T$ y uno de $M$:** 0 o 1. |
- $s$ | **Cada valor de $T$ al promediar sobre todos.** |
- $U$ | **La atención a la salud,** que no se midió. |

| Vacunas completas | No fue al control | Fue |
|:--|--:|--:|
| Sin mensajes | 16 % | 56 % |
| Con mensajes | 34 % | 74 % |

### Símbolos de fichas anteriores
- $E(Y\mid T,M)$ | **Promedio de $Y$** entre quienes tienen ese $T$ y ese $M$. |

## Definición y supuestos
El diagrama es:
:::anota
$$\n{1}{T\to M\to Y}\qquad\n{2}{T\leftarrow U\to Y}$$
1 abajo | por dónde actúa
2 abajo | el camino que no se puede cerrar
:::

1. **Todo el efecto pasa por $M$.** No hay flecha directa de $T$ a $Y$.
1. $U$ no influye en $M$ más que a través de $T$.
1. Hay gente con y sin $M$ en los dos grupos de $T$.

Son supuestos fuertes. Pocos estudios los cumplen, y no se pueden comprobar del todo con los datos.

## Teorema
### a. Fórmula general
:::anota
$$E[Y(t)]=\sum_m\n{1}{P(m\mid t)}\sum_{s}\n{2}{P(T{=}s)}\,E(Y\mid T{=}s,m)$$
1 abajo | qué paso produce $t$
2 abajo | se promedia sobre toda la población
:::
### b. Con dos valores y sin interacción
Si ir al control suma lo mismo con mensajes y sin ellos, el efecto es el producto de las dos partes.

## Demostración
**El plan.** El camino por $U$ molesta en la relación de $T$ con $Y$. En cada una de las dos partes no molesta. Se calculan por separado y se encadenan.

### 1. De la causa al paso
Entre $T$ y $M$ hay un camino por atrás: $T\leftarrow U\to Y\leftarrow M$. En $Y$ chocan dos flechas y está cerrado. La diferencia simple en $M$ es el efecto.
:::cuenta Mensajes y control
$70-10=60$ puntos.
:::
### 2. Del paso al resultado
Entre $M$ e $Y$ hay un camino por atrás: $M\leftarrow T\leftarrow U\to Y$. Se cierra al fijar $T$. Por [[puerta-trasera]], el promedio de $Y$ si todos tuvieran $m$ es
:::anota
$$\sum_{s}\n{1}{P(T{=}s)}\,E(Y\mid T{=}s,m)$$
1 abajo | tamaño de cada grupo de $T$
:::
:::cuenta Control y vacunas
Si todos fueran: $0.5\cdot56+0.5\cdot74=65\,\%$. Si nadie fuera: $0.5\cdot16+0.5\cdot34=25\,\%$. Son 40 puntos.
:::
### 3. Encadenar
Como $T$ solo actúa a través de $M$, el promedio de $Y$ con todos en $t$ es el promedio de lo anterior según qué $M$ produce $t$. **Queda probado (a).** Con dos valores, la diferencia entre $t=1$ y $t=0$ es
$$\left[P(M{=}1\mid1)-P(M{=}1\mid0)\right]\cdot\text{(efecto de }M)$$
**Queda probado (b).**
:::cuenta Efecto de los mensajes
$0.60\cdot40=24$ puntos.
:::

## Un ejemplo resuelto
La comparación simple dice que completa las vacunas 62 % de las familias con mensajes y 20 % de las demás: 42 puntos.
:::anota
$$\n{1}{42}=\n{2}{24}+\n{3}{18}$$
1 abajo | lo que se ve
2 arriba | lo que hacen los mensajes
3 abajo | familias más atentas
:::
**Sin medir quién fue al control no habría forma de separarlos.** Vale la pena anotar el paso intermedio aunque no sea el resultado que interesa.

## Problemas
### Producto de las dos partes
Una carta sube la asistencia a una charla en 50 puntos. Con la carta fija, asistir sube el pago de impuestos en 30 puntos. Si la carta solo actúa por la charla, ¿cuánto sube el pago?
:::respuesta 15 0.001 puntos
Correcto.
:::
:::si 80
Se multiplican. Solo la mitad más de gente asiste, y a cada una le suma 30.
:::
:::pista
$0.50\cdot30$.
:::
:::solución
$0.5\cdot30=15$.
:::
### Promedio si todos asisten
Recibió la carta 40 % de la gente. Entre quienes asisten, paga 70 % con carta y 50 % sin ella. ¿Qué parte pagaría si todos asistieran?
:::respuesta 58 0.001 %
Correcto.
:::
:::si 60
Es el promedio simple de los dos grupos.
:::
:::pista
$0.4\cdot70+0.6\cdot50$.
:::
:::solución
$28+30=58$.
:::
### Otro camino directo
Además de recordar el control, los mensajes explican por qué vacunar. ¿Qué pasa con el resultado de 24 puntos?
:::opciones
- Deja fuera lo que actúa sin pasar por el control :: Correcto. Falla el primer supuesto y el efecto total puede ser mayor.
- Nada, la cuenta ya lo incluye :: Solo incluye lo que pasa por el control.
- Hay que sumarle los 18 puntos restantes :: Esos puntos mezclan el camino directo con las familias más atentas.
:::
:::pista
¿Qué flecha nueva aparece en el diagrama?
:::
:::solución
Aparece una flecha de los mensajes a las vacunas. Los 24 puntos son solo la parte que va por el control.
:::
### La causa común también mueve el paso
Las familias más atentas van más al control, con mensajes o sin ellos. ¿Sirve la fórmula?
:::opciones
- No, se abre un camino entre el control y las vacunas que no se puede cerrar :: Correcto. Falla el segundo supuesto.
- Sí, porque se fija $T$ :: Fijar los mensajes no cierra $M\leftarrow U\to Y$.
- Sí, si la muestra es grande :: Más casos no cierran caminos.
:::
:::pista
Dibuja la flecha de $U$ a $M$.
:::
:::solución
Es el supuesto que más falla en la práctica: quien se cuida, se cuida en todo.
:::
### Paso que siempre ocurre
Demuestra que la fórmula no se puede usar si todos los que reciben $T$ tienen $M$ y nadie más lo tiene.
:::pista
¿Qué promedio de la tabla faltaría?
:::
:::solución
La cuenta pide $E(Y\mid T{=}1,M{=}0)$ y $E(Y\mid T{=}0,M{=}1)$. Si $M$ coincide siempre con $T$, no hay nadie en esas dos casillas y no hay promedio que calcular. $M$ repite lo que ya decía $T$ y no agrega información.
:::

## Cuándo no vale
- **No se puede defender que hay un solo camino.** Es lo más común. Si hay varios pasos y se midieron todos, la idea se extiende.
- **El paso casi no varía dentro de cada grupo.** El resultado queda muy incierto.
- **Se puede sortear o hay un corte.** Esos diseños piden menos supuestos.

## En R
```r
t1 <- 0.5; m <- c(0.1, 0.7)                             # asistencia sin mensajes y con ellos
y <- rbind(sin = c(16, 56), con = c(34, 74))            # columnas: no fue, fue
todos <- colSums(c(1 - t1, t1) * y); todos              # 25 y 65
(m[2] - m[1]) * (todos[2] - todos[1])                   # 24
c(sum(c(0.3, 0.7) * y["con", ]), sum(c(0.9, 0.1) * y["sin", ]))   # 62 y 20
```

## Para el informe
"El efecto estimado de los mensajes es de 24 puntos. Supone que solo actúan a través de la asistencia al control y que nada sin medir influye en la asistencia y en la vacunación a la vez."

## Dónde leerlo
El <a href="https://arxiv.org/pdf/1907.07271" target="_blank" rel="noreferrer">artículo de Guido Imbens sobre diagramas en economía</a> presenta la fórmula y explica por qué casi no se usa. Conviene leer las dos partes. En inglés.

## Explícalo sin mirar
1. Qué dos efectos se calculan.
1. Por qué en cada uno no molesta la causa común.
1. Qué supuesto es más difícil de creer.
:::modelo Qué supuesto es más difícil de creer.
Que nada sin medir mueva a la vez el paso intermedio y el resultado. Las familias que se preocupan por la salud van más al control y también vacunan más, con mensajes o sin ellos. Si eso pasa, la segunda parte de la cuenta mezcla el efecto del control con el tipo de familia.
- La causa común puede influir también en el paso.
- Fijar los mensajes no lo arregla.
- Los datos no avisan.
falta | Que también hay que creer que no existe otro camino.
:::
