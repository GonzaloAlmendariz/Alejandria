---
en: probability density, area as probability
simbolos: ["f(x)"]
alias: [la altura no es la probabilidad, función de densidad, densidad mayor que uno, probabilidad de un punto, probabilidad como área, uniforme continua, distribución uniforme, probability density function, pdf]
preguntas: ["¿Puede una densidad ser mayor que 1?", "¿Por qué la probabilidad de un valor exacto es cero?"]
respuesta: "En una densidad, la probabilidad es el área. La altura dice cuánta probabilidad hay por minuto o por sol, y puede pasar de 1."
formula: |
  $$\n{1}{P(a\le X\le b)}=\n{2}{\int_a^b}\n{3}{f(x)\,dx}$$
  1 arriba | la probabilidad de caer entre $a$ y $b$
  2 abajo | suma todas las partes de ese tramo
  3 arriba | altura por ancho: un área
  lee | la probabilidad de caer entre $a$ y $b$ es el área bajo la curva en ese tramo.
figura: altura-prob
calculadora: altura-prob
apuesta:
  p: "Las entrevistas duran entre 20 y 40 minutos, y cualquier duración es igual de probable. ¿Qué probabilidad hay de que una dure exactamente 30?"
  o: ["Cero", "0.05", "0.50"]
  x: "Un tramo sin ancho no tiene área. Si anotas 30, duró entre 29.5 y 30.5, y eso sí tiene probabilidad: 0.05."
confunde:
  - [densidad, "**\"Una densidad no puede pasar de 1, porque es una probabilidad.\"** Es falso. La altura es probabilidad por unidad: la misma densidad vale 0.05 por minuto y 3 por hora. Lo que no pasa de 1 es el área. La otra ficha pasa de la densidad a la acumulada."]
---
## Notación
- $X$ | **Un número que depende del azar** y puede tener decimales. | cuánto dura una entrevista
- $f(x)$ | **La densidad:** probabilidad por unidad de $x$. | $0.05$ por minuto
- $P(a\le X\le b)$ | **La probabilidad de un tramo.** | $0.25$ entre 25 y 30
- $c$ | **Un factor para cambiar de unidad.** | $\tfrac1{60}$, de minutos a horas
- $h$ | **El ancho de un tramo corto.** |
- $Y=cX$ | **El mismo número en otra unidad.** $y$ es uno de sus valores. | horas
- $f_Y$ | **La densidad de $Y$.** | $3$ por hora

### Símbolos de fichas anteriores
- $M$ | **Un número que la densidad no pasa** en el tramo. |

:::anota
$$\n{1}{P}(\n{2}{25}\le\n{3}{X}\le30)=\n{4}{0.25}$$
1 arriba | probabilidad de que
2 abajo | dure por lo menos 25 minutos
3 arriba | lo que dura la entrevista, que todavía no sabes
4 abajo | una de cada cuatro
:::

## Definición y supuestos
Una función $f$ es una **densidad** si:
1. Nunca es negativa.
1. El área total es 1: $\displaystyle\int f(x)\,dx=1$.

La probabilidad de un tramo es el área sobre ese tramo.

Es un modelo. En la práctica todo se anota redondeado, y una densidad describe bien lo que hay detrás.

Se usa que $f$ no pasa de algún número en los tramos que miras.

## Teorema
### a. Probabilidad de un punto
$P(X=x)=0$ para cualquier $x$. Por eso da igual escribir $<$ o $\le$.
### b. Significado de la altura
Para un tramo corto de ancho $h$ con centro en $x$,
:::anota
$$\n{1}{P(\text{tramo})}\approx\n{2}{f(x)}\,\n{3}{h}$$
1 abajo | caer entre $x-\tfrac h2$ y $x+\tfrac h2$
2 arriba | la altura
3 abajo | el ancho del tramo
lee | la probabilidad de un tramo corto es altura por ancho.
:::
### c. Cambio de unidad
Si $Y=cX$ con $c>0$, la densidad de $Y$ es
:::anota
$$f_Y(y)=\n{1}{\frac1c}\,f\Bigl(\n{2}{\frac yc}\Bigr)$$
1 arriba | si el ancho se achica, la altura crece lo mismo
2 abajo | el mismo punto, escrito en la unidad vieja
:::
Lo que se angosta crece, y el área no cambia.

## Demostración
**El plan.** La probabilidad de un tramo es su área, y las tres partes miran tramos cada vez más cortos. En (a) el ancho llega a cero y el área también. En (b) el área se parece a la de un rectángulo. En (c) ese rectángulo cambia de unidad: el área se conserva, así que la altura compensa lo que cambió el ancho.

### 1. Tramo cada vez más angosto
Si $f$ no pasa de $M$ cerca de $x$, el área sobre un tramo de ancho $h$ no pasa de $Mh$. La probabilidad del punto es menor que eso para cualquier $h$, por chico que sea. Solo puede ser cero. **Queda probado (a).**
:::cuenta Tramos cada vez más cortos
Con altura 0.05 por minuto, un minuto tiene probabilidad 0.05. Un segundo, 0.0008. Un instante exacto, cero.
:::
### 2. Aproximación con un rectángulo
En un tramo corto, $f$ casi no cambia y el área se parece a la de un rectángulo de altura $f(x)$. **Queda probado (b).**
:::usa pedacitos b
Es un solo tramo de la suma.
:::
:::cuenta Dos minutos
Con altura 0.05, entre 24 y 26 minutos hay $0.05\cdot2=0.10$.
:::
### 3. Misma área en otra unidad
$Y$ está entre $y-\tfrac h2$ e $y+\tfrac h2$ cuando $X$ está en un tramo de ancho $h/c$ alrededor de $y/c$. Por (b), su probabilidad es casi $f(y/c)\cdot\tfrac hc$. Divide entre $h$ para tener la altura. **Queda probado (c).**
:::cuenta De minutos a horas
Con $c=1/60$:
:::anota
$$\n{1}{0.05}\cdot\n{2}{60}=\n{3}{3}$$
1 arriba | de probabilidad por minuto
2 abajo | una hora trae 60 minutos
3 arriba | por hora; no es una probabilidad
:::
:::

## Un ejemplo resuelto
Las entrevistas duran entre 20 y 40 minutos, todas las duraciones con la misma densidad.

1. **Altura:** el área debe ser 1, y el ancho es 20. Entonces $f=1/20=0.05$ por minuto.
1. **Entre 25 y 30 minutos:** $5\cdot0.05=0.25$.
1. **En horas:** de 0.333 a 0.667, con altura $3$ por hora. El mismo tramo mide $1/12$ de hora.

:::anota
$$\n{1}{5}\cdot\n{2}{0.05}=\n{3}{\tfrac1{12}}\cdot\n{4}{3}=0.25$$
1 arriba | 5 minutos de ancho
2 abajo | altura por minuto
3 arriba | lo mismo, en horas
4 abajo | altura por hora
:::

Una altura de 3 no es un error: es probabilidad **por hora**.

**Con una altura que cambia.** Si $f(x)=2x$ entre 0 y 1, la probabilidad de estar por debajo de 0.5 es un triángulo de base 0.5 y altura 1: 0.25. No hace falta integrar.

## Problemas
### Probabilidad de pasar de 36 minutos
En las entrevistas de 20 a 40 minutos, ¿cuál es la probabilidad de pasar de 36?
:::respuesta 0.2
Correcto.
:::
:::si 0.05
Esa es la altura. Falta el ancho.
:::
:::si 0.1
Se divide entre el ancho total, que es 20, no 40.
:::
:::pista
La probabilidad es un área. ¿Cuánto mide de ancho el tramo que va de 36 al final?
:::
:::pista
$4\cdot0.05$.
:::
:::solución
El tramo de 20 a 40 mide 20 minutos y su altura es $1/20=0.05$. De 36 a 40 hay 4 minutos: $4\cdot0.05=0.2$.
:::
### Altura de una densidad constante
Una variable va de 0 a 5 con densidad constante. ¿Cuál es la altura?
:::respuesta 0.2
Correcto.
:::
:::si 5
El área sería de 25.
:::
:::pista
Altura por 5 igual a 1.
:::
:::solución
$1/5$.
:::
### Densidad en forma de triángulo
Con $f(x)=2x$ entre 0 y 1, ¿cuál es la probabilidad de estar entre 0.5 y 1?
:::respuesta 0.75
Correcto.
:::
:::si 0.5
La mitad del ancho no tiene la mitad del área.
:::
:::pista
Uno menos el triángulo de abajo.
:::
:::solución
:::anota
$$\n{1}{1}-\n{2}{\tfrac12\cdot0.5\cdot1}=0.75$$
1 arriba | toda el área
2 abajo | el triángulo de abajo: base por altura, entre dos
:::
:::
### Dos gráficos del mismo ingreso
Un gráfico de densidad del ingreso, en miles de soles, llega a 0.6. Otro, en soles, llega a 0.0006. ¿Qué concluyes?
:::opciones
- Pueden ser los mismos datos :: Correcto. Al dividir la escala entre mil, la altura se multiplica por mil.
- En el primero los ingresos son más probables :: La altura depende de la unidad.
- El segundo está mal hecho :: Si el área es 1, está bien.
:::
:::pista
¿Qué le pasa a la altura al cambiar de unidad?
:::
:::solución
Pueden ser los mismos.
:::
### Densidad de 80
Tu histograma de proporciones muestra una densidad de 80. Un colega dice que es imposible, porque una probabilidad no pasa de 1. ¿Qué le contestas?
:::pista
Las proporciones están todas entre 0 y 1, y muchas estimaciones caen en un tramo angosto.
:::
:::solución
La altura es probabilidad por unidad, y puede pasar de 1. Si casi todas las proporciones caen en un tramo de un punto porcentual, el ancho es 0.01 y la altura tiene que rondar 100 para que el área sume 1.
:::

## Cuándo no vale
- **Si hay valores con probabilidad propia,** una densidad sola no basta. Muchos hogares gastan exactamente cero en alquiler.
- **Una densidad estimada depende del suavizado** que eligió el programa.
- **Comparar alturas** entre dos gráficos exige la misma unidad.

## En R
```r
dunif(30, 20, 40)                      # 0.05, por minuto
dunif(0.5, 1/3, 2/3)                   # 3, por hora
punif(30, 20, 40) - punif(25, 20, 40)  # 0.25
```

## Dónde leerlo
- <a href="https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/pages/classes-reading-and-in-class-materials" target="_blank" rel="noreferrer">MIT, curso 18.05</a>, en inglés, las clases 5 y 6.
- @lohr(A.2) repasa las variables aleatorias que usa el libro.

## Explícalo sin mirar
1. Qué dice la altura de una densidad.
1. Por qué un valor exacto tiene probabilidad cero.
1. Qué cambia y qué no al pasar de minutos a horas.
