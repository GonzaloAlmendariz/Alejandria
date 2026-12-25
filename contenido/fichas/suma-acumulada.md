---
en: CUSUM chart
simbolos: ["C_t"]
alias: [suma acumulada, CUSUM, cusum chart, gráfico de sumas acumuladas, detectar cambios pequeños, cuándo empezó el cambio]
preguntas: ["Cada mes sale un poco peor, pero nunca fuera de los límites. ¿Cómo lo detecto?", "¿En qué mes empezó el cambio?"]
respuesta: "Suma lo que cada dato se aparta de lo normal y vuelve a cero cuando no hay nada. Un cambio pequeño que dura se acumula y se ve."
formula: |
  $$C_t=\max\bigl(0,\;\n{1}{C_{t-1}}+\n{2}{z_t}-\n{3}{k}\bigr)$$
  1 arriba | lo que ya había
  2 abajo | cuánto se aparta hoy
  3 arriba | un descuento fijo
  lee | la suma de hoy es la de ayer más lo que se apartó el dato menos el descuento, y nunca baja de cero.
figura: suma-acumulada
apuesta:
  p: "La espera sube de 30 a 34 minutos, una desviación. ¿Cuánto tarda en avisar una suma acumulada, si el gráfico de control tarda 44 semanas?"
  o: ["Unas 8 semanas", "Unas 40", "Un día"]
  x: "Cada semana aporta un poco de evidencia. El gráfico de control la olvida y la suma la guarda."
confunde:
  - [grafico-control, "Mira cada dato por separado y es mejor para un cambio grande y repentino."]
  - [ewma, "También junta los datos anteriores, y los olvida poco a poco en vez de volver a cero."]
---
## Notación
La espera normal es de 30 minutos, con desviación de 4. Los datos semanales son inventados.

- $z_t$ | **Cuánto se aparta el dato de la semana $t$,** en desviaciones. | $(35-30)/4=1.25$
- $C_t$ | **La suma acumulada.** Empieza en 0. |
- $k$ | **El descuento de cada semana.** | $0.5$
- $h$ | **La altura a la que suena.** | $4$
- $\delta$ | **El cambio que se quiere detectar,** en desviaciones. | $1$
- $a_t$ | **Lo que suma cada semana,** $z_t-k$. | $0.75$

### Símbolos de fichas anteriores
- $\max(a,b)$ | **El mayor de los dos.** | $\max(0,-1)=0$
- $\ln$ | **Logaritmo natural.** |

## Definición y supuestos
:::anota
$$C_t=\n{1}{\max}\bigl(0,\;C_{t-1}+\n{2}{z_t-k}\bigr)$$
1 arriba | nunca baja de cero
2 abajo | lo que aporta la semana
:::

**Suena cuando $C_t>h$.** Para detectar bajadas se lleva otra suma igual, con $-z_t$.

1. Los datos son normales y no dependen unos de otros.
1. Se conocen el promedio y la desviación de cuando todo estaba bien.
1. El cambio, si ocurre, se mantiene.

Lo habitual es $k=0.5$ y $h$ de 4 o 5.

## Teorema
### a. De dónde sale el descuento
La evidencia que aporta un dato a favor de un cambio de $\delta$ es $\delta(z_t-\delta/2)$. El mejor descuento es **la mitad del cambio que importa.**
### b. Cómo se mueve
Si nada cambió, cada semana suma en promedio $-k$. Si el cambio ocurrió, $\delta-k$.
### c. La suma busca el inicio
$C_t$ es la mayor de las sumas $a_{j+1}+\dots+a_t$, para cualquier semana de inicio $j$, o 0 si todas son negativas.

## Demostración
**El plan.** Se compara qué tan probable es el dato con cambio y sin él. Eso da lo que hay que sumar. Después se ve que volver a cero equivale a elegir la mejor fecha de inicio.

### 1. Evidencia de un dato
La altura de la normal es proporcional a $e^{-z^2/2}$ sin cambio y a $e^{-(z-\delta)^2/2}$ con él. El logaritmo del cociente es
:::anota
$$\frac{z^2-\n{1}{(z-\delta)^2}}{2}=\delta z-\frac{\delta^2}{2}=\delta\Bigl(z-\n{2}{\frac\delta2}\Bigr)$$
1 arriba | $z^2-2\delta z+\delta^2$
2 abajo | el descuento
:::
Con varios datos independientes los logaritmos se suman. El factor $\delta$ solo cambia la unidad. **Queda probado (a).**
:::cuenta Para detectar 4 minutos
$\delta=4/4=1$ y $k=0.5$. En minutos, se descuentan 2.
:::
### 2. Movimiento promedio
$E(z_t)$ es 0 sin cambio y $\delta$ con él. Al restar $k$ queda $-k$ y $\delta-k$. **Queda probado (b).**
:::cuenta Subida y espera
Con $\delta=1$ y $k=0.5$, la suma sube medio punto por semana. Para pasar de 4 tarda cerca de $4/0.5=8$ semanas.
:::
### 3. La mejor fecha de inicio
Sea $M_t$ la mayor suma que termina en $t$, contando la vacía, que vale 0. Una suma no vacía es $a_t$ más una suma que termina en $t-1$. La mayor de ellas es $M_{t-1}+a_t$. Entonces
:::anota
$$M_t=\max\bigl(\n{1}{0},\;\n{2}{M_{t-1}+a_t}\bigr)$$
1 abajo | la vacía
2 arriba | la mejor de las otras
:::
Es la misma regla que define $C_t$, y las dos empiezan en 0. **Queda probado (c).**

## Un ejemplo resuelto
Doce semanas de espera, con $k=0.5$ y $h=4$:

| Semana | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
|:--|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|
| Minutos | 31 | 28 | 33 | 29 | 34 | 33 | 35 | 30 | 36 | 34 | 35 | 36 |
| $C_t$ | 0 | 0 | 0.25 | 0 | 0.5 | 0.75 | 1.5 | 1 | 2 | 2.5 | 3.25 | **4.25** |

:::anota
$$3.25+\n{1}{\tfrac{36-30}{4}}-\n{2}{0.5}=4.25$$
1 arriba | lo que se apartó la semana 12
2 abajo | el descuento
:::

**Suena en la semana 12.** Ningún dato pasó de 36, muy lejos del límite de 42 del gráfico de control.

**¿Cuándo empezó?** La última vez que estuvo en cero fue la semana 4. El cambio probablemente empezó en la 5. Ahí se busca qué pasó.

## Problemas
### Paso siguiente
La suma va en 2, el nuevo dato se aparta 1.3 desviaciones y el descuento es 0.5. ¿En cuánto queda?
:::respuesta 2.8 0.005
Correcto.
:::
:::si 3.3
Falta el descuento.
:::
:::si 0.8
Se suma a lo que ya había.
:::
:::pista
$2+1.3-0.5$.
:::
:::solución
$2.8$. Si la alarma está en 4, faltan una o dos semanas así.
:::
### Vuelta a cero
La suma va en 0.3, el dato está una desviación por debajo de lo normal y el descuento es 0.5. ¿En cuánto queda?
:::respuesta 0 0.0001
Correcto.
:::
:::si -1.2
La suma no baja de cero. Si lo hiciera, varias semanas buenas esconderían un cambio posterior.
:::
:::pista
$\max(0,\,0.3-1-0.5)$.
:::
:::solución
La cuenta da $-1.2$ y se queda en 0.
:::
### Descuento en la unidad del dato
La desviación es de 4 minutos y se quiere detectar un aumento de 3. ¿Cuántos minutos se descuentan cada semana?
:::respuesta 1.5 0.005 minutos
Correcto.
:::
:::si 3
Con ese descuento, un aumento de 3 minutos no se acumularía.
:::
:::pista
La mitad del cambio que importa.
:::
:::solución
$3/2=1.5$ minutos. Después del cambio, la suma sube 1.5 por semana en promedio.
:::
### Fecha del cambio
La suma suena en la semana 20. Su último cero fue en la 14. En la 15 entró un equipo nuevo y en la 19 falló el sistema. ¿Qué se investiga primero?
:::opciones
- La entrada del equipo nuevo, en la 15 :: Correcto. La suma empezó a subir desde ahí.
- La falla del sistema, por ser lo más cercano a la alarma :: La alarma siempre llega tarde. Hay que mirar cuándo empezó a subir.
- Lo que pasó en la 20, cuando sonó :: Ese dato solo completó la suma.
:::
:::pista
¿Desde cuándo sube?
:::
:::solución
Es una pista y no una prueba: el último cero estima el inicio con unas semanas de error.
:::
### Descuento demasiado grande
Demuestra que si el descuento es mayor que el cambio, $k>\delta$, la suma tiende a bajar aunque el cambio haya ocurrido.
:::pista
Calcula el promedio de $z_t-k$ después del cambio.
:::
:::solución
Después del cambio, $E(z_t-k)=\delta-k$. Si $k>\delta$, ese promedio es negativo: cada semana baja en promedio y se queda cerca de cero. Solo sonaría por azar. Con $k=\delta/2$ el promedio es $+\delta/2$ con cambio y $-\delta/2$ sin él: a la misma distancia de cero.
:::

## Cuándo no vale
- **Para un cambio grande y repentino** es más rápido el [[grafico-control]]. Muchos llevan los dos.
- **Si el promedio de partida está mal calculado,** la suma sube sola sin que nada cambie.
- **Si los datos dependen de la semana anterior,** las falsas alarmas se multiplican.
- **Con datos de sí o no,** la misma idea funciona con otro descuento.

## En R
```r
x <- c(31, 28, 33, 29, 34, 33, 35, 30, 36, 34, 35, 36); z <- (x - 30) / 4
C <- Reduce(function(a, b) max(0, a + b - .5), z, 0, accumulate = TRUE)[-1]; C   # termina en 4.25
max(which(C == 0)) + 1                                                    # semana 5
```

## Para el informe
"La espera aumentó desde la semana 5. Cada semana quedó dentro de lo normal, pero la suma acumulada superó su límite en la 12."

## Dónde leerlo
El <a href="https://www.itl.nist.gov/div898/handbook/pmc/section3/pmc323.htm" target="_blank" rel="noreferrer">manual del NIST</a> desarrolla la tabla, y en <a href="https://www.itl.nist.gov/div898/handbook/pmc/section3/pmc3231.htm" target="_blank" rel="noreferrer">otra página</a> compara cuánto tarda cada gráfico: 8.4 puntos contra 44 para un cambio de una desviación. En inglés.

## Explícalo sin mirar
1. Por qué se descuenta algo cada semana.
1. Por qué la suma no baja de cero.
1. Cómo se sabe cuándo empezó el cambio.
:::modelo Por qué la suma no baja de cero.
Volver a cero equivale a decir que todavía no empezó nada. Si la suma bajara sin límite, un buen año dejaría una reserva y un problema nuevo tardaría mucho en notarse. Al quedarse en cero, la suma siempre está lista para empezar a contar desde el mejor momento.
- Cero quiere decir que no hay evidencia de cambio.
- Sin ese piso, los meses buenos esconderían los malos.
- Así la suma busca sola la fecha de inicio.
falta | Que esa fecha es una estimación y puede fallar por unas semanas.
:::
