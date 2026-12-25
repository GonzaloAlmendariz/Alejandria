---
en: Markov chain, stationary distribution
simbolos: ["π", "p_t"]
alias: [cadena de Markov, Markov chain, distribución estacionaria, stationary distribution, estado estacionario, steady state, equilibrio de largo plazo, entradas y salidas de la pobreza]
preguntas: ["Cada año unos caen en la pobreza y otros salen. ¿Adónde llega eso?", "¿Conviene ayudar a salir o evitar que caigan?"]
respuesta: "Si cada año cae y sale la misma proporción, la pobreza se estabiliza en un nivel que no depende de dónde empezó. Lo fijan la entrada y la salida."
formula: |
  $$\n{1}{\pi}=\frac{\n{2}{0.10}}{0.10+\n{3}{0.30}}=25\,\%$$
  1 arriba | el nivel al que llega
  2 arriba | cae cada año
  3 abajo | sale cada año
  lee | pi es cero punto diez entre cero punto cuarenta: veinticinco por ciento.
figura: estado-estable
apuesta:
  p: "Cada año cae en la pobreza 10 % de los que no lo son y sale 30 % de los que sí. Hoy hay 60 % de pobreza. ¿Adónde va?"
  o: ["A 25 %", "A 0 %, porque salen más", "Se queda en 60 %"]
  x: "Baja hasta que los que salen son tantos como los que caen."
confunde:
  - [matriz-transicion, "Esa ficha arma y lee la tabla de un período. Esta la repite muchos años y busca dónde se detiene."]
  - [incidencia, "La incidencia son los que entran. La prevalencia es el nivel. Aquí se ve cómo una fija a la otra."]
---
## Notación
En un distrito, cada año cae en la pobreza el 10 % de quienes no son pobres, y sale el 30 % de quienes lo son. Son datos inventados.
- $a$ | **La probabilidad de caer** en un año. | $0.10$
- $b$ | **La probabilidad de salir** en un año. | $0.30$
- $p_t$ | **La proporción de pobres en el año $t$.** | $p_0=0.60$
- $\pi$ | **El nivel donde la proporción ya no cambia.** Se lee pi, y no es 3.14. | $0.25$

### Símbolos de fichas anteriores
- $P(A\mid B)$ | **La probabilidad de A entre quienes cumplen B.** |
- $r^t$ | **Una potencia:** multiplicar por $r$ tantas veces como años pasan. |

## Definición y supuestos
Una **cadena de Markov** es un proceso donde lo que pasa el año siguiente depende solo del estado de hoy.

Se supone que:
1. La historia no cuenta: quien lleva diez años en la pobreza tiene la misma probabilidad de salir que quien cayó ayer.
1. Las probabilidades son las mismas todos los años y para todos.
1. $a$ y $b$ no son las dos cero ni las dos uno.

## Teorema
### a. Hay un solo nivel estable
:::anota
$$\pi=\frac{\n{1}{a}}{a+\n{2}{b}}$$
1 arriba | los que entran
2 abajo | los que salen
:::
### b. Se llega desde cualquier punto
$p_t-\pi=(1-a-b)^t\,(p_0-\pi)$.
### c. Cuánto dura cada caída
En promedio, $1/b$ años.

## Demostración
**El plan.** Se escribe la proporción del año siguiente con la de hoy. El nivel estable es el que se devuelve a sí mismo. La distancia a ese nivel se achica en la misma proporción cada año.

### 1. De un año al siguiente
Siguen pobres los que no salieron, y se suman los que cayeron:
$$p_{t+1}=p_t(1-b)+(1-p_t)a$$
:::usa condicional
La proporción total junta la de cada grupo, por su tamaño.
:::
:::cuenta El primer año
$0.60\cdot0.70+0.40\cdot0.10=0.42+0.04=0.46$.
:::
### 2. El nivel que no cambia
Se pide $\pi=\pi(1-b)+(1-\pi)a$. Queda $\pi b=(1-\pi)a$: salen tantos como caen. Al despejar, $\pi=a/(a+b)$, y es el único. **Queda probado (a).**
:::cuenta El distrito
$0.10/0.40=0.25$. Salen $0.25\cdot0.30=7.5\,\%$ de la población y caen $0.75\cdot0.10=7.5\,\%$.
:::
### 3. La distancia se achica
La regla del paso 1 es $p_{t+1}=a+(1-a-b)p_t$. Se resta la misma igualdad escrita para $\pi$:
$$p_{t+1}-\pi=(1-a-b)(p_t-\pi)$$
Cada año se multiplica por lo mismo. Como $1-a-b$ está entre −1 y 1, la distancia va a cero. **Queda probado (b).**
:::cuenta Los tres primeros años
$0.35\cdot0.6=0.21$, $0.126$ y $0.076$. La pobreza va de 60 a 46, 37.6 y 32.6 %.
:::
### 4. La duración
Cada año se sale con probabilidad $b$, sin memoria. La espera promedio es $1/b$. **Queda probado (c).**
:::usa intentos
Si cada intento resulta con probabilidad p, hacen falta 1/p en promedio.
:::
:::cuenta El distrito
$1/0.30=3.3$ años.
:::

## Un ejemplo resuelto
Dos políticas para bajar ese 25 %:

| Política | Cae | Sale | Nivel estable |
|:--|--:|--:|--:|
| Como está | 10 % | 30 % | 25 % |
| Salen más: capacitación | 10 % | 40 % | 20 % |
| Caen menos: seguro de salud | 5 % | 30 % | 14.3 % |

:::anota
$$\frac{\n{1}{0.05}}{\n{2}{0.05+0.30}}=14.3\,\%$$
1 arriba | la mitad de las caídas
2 abajo | los movimientos en total
:::

**Bajar las caídas cinco puntos rinde más que subir las salidas diez.** Quienes pueden caer son tres de cada cuatro, y un punto menos ahí mueve a más gente.

**No es un pronóstico.** Es lo que pasaría si nada cambiara. Sirve para comparar políticas y para ver si el nivel de hoy está lejos de su equilibrio.

## Problemas
### Nivel estable
Cada año cae en el desempleo 6 % de los ocupados y consigue trabajo 24 % de los desempleados. ¿En qué porcentaje se estabiliza el desempleo?
:::respuesta 20 0.1 %
Correcto.
:::
:::si 25
Dividiste entre las salidas. Se divide entre la suma de las dos.
:::
:::si 6
Esos son los que caen en un año, no el nivel.
:::
:::pista
$0.06/(0.06+0.24)$.
:::
:::solución
$0.06/0.30=20\,\%$.
:::
### Dentro de dos años
Hoy el desempleo es 50 %, cae 6 % de los ocupados y sale 24 % de los desempleados. ¿Qué porcentaje habrá en dos años?
:::respuesta 34.7 0.1 %
Correcto.
:::
:::si 41
Ese es el del primer año. Falta uno más.
:::
:::si 20
Ese es el nivel de largo plazo.
:::
:::pista
La distancia a 20 se multiplica por 0.7 cada año.
:::
:::solución
$20+30\cdot0.7^2=20+14.7=34.7$.
:::
### Diez años de pobreza
Con datos reales, quien lleva más tiempo en la pobreza sale menos. ¿Qué error comete la cadena?
:::opciones
- Cree que todos rotan, y no ve un grupo que casi nunca sale :: Correcto. La cadena no mira la historia.
- Ninguno, el nivel estable es el mismo :: Puede acertar el nivel y equivocarse en quiénes lo forman.
- Exagera el número de pobres de este año :: El de este año es un dato, no sale de la cadena.
:::
:::pista
¿Qué dice el primer supuesto?
:::
:::solución
Se separan los estados: "cayó hace menos de dos años" y "lleva más tiempo". Cada uno con su probabilidad de salir.
:::
### Entradas iguales a salidas
Demuestra que en el nivel estable la cantidad de personas que caen es igual a la de las que salen, y que por eso la pobreza puede quedarse quieta con mucha gente moviéndose.
:::pista
Reemplaza $\pi=a/(a+b)$ en las dos cantidades.
:::
:::solución
Salen $\pi b=\dfrac{ab}{a+b}$. Caen $(1-\pi)a=\dfrac{b}{a+b}\,a$, lo mismo. Si $a$ y $b$ se duplican, el nivel no cambia y el movimiento es el doble. Un porcentaje quieto no dice si son los mismos.
:::

## Cuándo no vale
- **Si las probabilidades cambian** con una crisis o un programa, el nivel estable también cambia. Llegar toma años.
- **Con un panel corto o con errores al medir,** parte de los que "entran y salen" son errores. Las dos probabilidades salen infladas.
- **Si un estado no tiene salida,** como morir, todos terminan ahí.
- **Con más de dos estados** se usa la tabla completa, y el nivel estable sale de un sistema de ecuaciones.

## En R
```r
T <- rbind(pobre = c(0.70, 0.30), no = c(0.10, 0.90))
p <- c(0.60, 0.40)
for (t in 1:3) { p <- p %*% T; print(round(p[1], 3)) }   # 0.46 0.376 0.326
v <- eigen(t(T))$vectors[, 1]; round(v / sum(v), 2)      # 0.25 0.75
```

## Para el informe
"Si las entradas y salidas actuales se mantuvieran, la pobreza se estabilizaría en 25 %. Reducir las caídas a la mitad la llevaría a 14 %."

## Dónde leerlo
El libro de Grinstead y Snell demuestra <a href="https://stats.libretexts.org/Bookshelves/Probability_Theory/Introductory_Probability_(Grinstead_and_Snell)/11%3A_Markov_Chains/11.03%3A_Ergodic_Markov_Chains" target="_blank" rel="noreferrer">el caso general, con muchos estados</a>. Libre en la web, en inglés.

## Explícalo sin mirar
1. Por qué el nivel final no depende de dónde se empezó.
1. Qué quiere decir que la cadena no tiene memoria.
1. Por qué evitar caídas puede rendir más que ayudar a salir.
:::modelo Por qué el nivel final no depende de dónde se empezó.
Cada año la distancia al nivel estable se multiplica por el mismo número, menor que uno. Si hay mucha pobreza, salen más personas de las que caen y baja. Si hay poca, caen más de las que salen y sube. Las dos se encuentran donde entran tantos como salen. El punto de partida solo decide cuánto tarda.
- La distancia se achica en la misma proporción.
- Se detiene cuando entran tantos como salen.
- El comienzo solo cambia cuánto tarda.
falta | Decir que en el nivel estable nadie se mueve.
:::
