---
en: Jensen's inequality
simbolos: ["f(x)"]
alias: [desigualdad de Jensen, Jensen's inequality, función convexa, función cóncava, convex function, promedio de una función, función del promedio]
preguntas: ["¿Por qué el promedio de los cuadrados no es el cuadrado del promedio?", "¿Hacia qué lado me equivoco si uso el promedio dentro de una fórmula?"]
respuesta: "Calcular con el promedio no da el promedio del resultado, salvo que la función sea una recta. La curva dice hacia qué lado sale el error."
formula: |
  $$\n{1}{E\bigl(f(X)\bigr)}\ge\n{2}{f\bigl(E(X)\bigr)}$$
  1 arriba | calcular cada caso y promediar
  2 abajo | promediar y calcular una vez
  lee | el promedio de efe de equis es mayor o igual que efe del promedio.
figura: jensen
apuesta:
  p: "Un equipo hace 4 entrevistas por día y otro, 12. Cada uno debe hacer 120. ¿Cuántos días tardan en promedio?"
  o: ["20", "15", "16"]
  x: "Tardan 30 y 10. Con el promedio de 8 por día saldría 15, y es poco."
confunde:
  - [promedio-enganoso, "Esa ficha muestra el error en planes y presupuestos. Esta demuestra hacia qué lado cae y por qué."]
  - [log, "El promedio de los logaritmos, devuelto a soles, da la media geométrica. Siempre es menor o igual que el promedio, y es este mismo teorema."]
---
## Notación
Dos equipos de campo: uno hace 4 entrevistas por día y el otro, 12. Son datos inventados.
- $f(x)$ | **Lo que se calcula con cada caso:** aquí, los días para 120 entrevistas. | $120/x$
- $f(E(X))$ | **La cuenta hecha con el promedio.** | $120/8=15$
- $E(f(X))$ | **El promedio de las cuentas.** | $(30+10)/2=20$

### Símbolos de fichas anteriores
- $X,\;\mu$ | **La variable y su promedio.** | $\mu=8$
- $f'$ | **La pendiente de la curva** en un punto. |
- $E(\,),\;V(\,)$ | **El promedio esperado y la varianza.** |

## Definición y supuestos
Una función es **convexa** si su curva está siempre por encima de sus rectas tangentes. Tiene forma de taza: $x^2$, $1/x$ con $x$ positiva, $e^x$. Es **cóncava** si está siempre por debajo, como una gorra: $\log x$, $\sqrt x$.

Se supone que:
1. La función tiene la misma curvatura en todos los valores que puede tomar $X$.
1. Los dos promedios existen.

## Teorema
### a. Curva en forma de taza
$E(f(X))\ge f(E(X))$. Con forma de gorra, al revés.
### b. Cuánto es la diferencia
Si la curva no cambia mucho, es cerca de
:::anota
$$\tfrac12\,\n{1}{f''(\mu)}\,\n{2}{V(X)}$$
1 arriba | cuánto se curva
2 abajo | cuánto varían los casos
:::
Sin curva o sin variación no hay diferencia.

## Demostración
**El plan.** La tangente en el promedio es una recta, y con una recta sí se puede promediar antes o después. La curva está por encima de ella.

### 1. La tangente en el promedio
Si $f$ es convexa, para cualquier $x$
$$f(x)\ge f(\mu)+f'(\mu)(x-\mu)$$
:::cuenta Los equipos
$f(8)=15$ y $f'(8)=-120/64=-1.875$. En $x=4$ la recta da $15+7.5=22.5$, y la curva, 30. En $x=12$, la recta da 7.5, y la curva, 10.
:::
### 2. Promediar los dos lados
El promedio de $X-\mu$ es cero, así que el último término desaparece: $E(f(X))\ge f(\mu)$. Con una función cóncava la primera desigualdad se da vuelta. **Queda probado (a).**
:::usa esperanza
El promedio de una suma es la suma de los promedios.
:::
:::cuenta Los equipos
La recta promedia $(22.5+7.5)/2=15$. La curva, $(30+10)/2=20$.
:::
### 3. El tamaño de la diferencia
Con un término más de Taylor, $f(x)\approx f(\mu)+f'(\mu)(x-\mu)+\frac12f''(\mu)(x-\mu)^2$. Al promediar, lo último es $\frac12f''(\mu)V(X)$. **Queda probado (b).**
:::usa taylor
Cerca de un punto, una curva se parece a una recta más un término con el cuadrado.
:::
:::cuenta Los equipos
$f''(8)=240/512=0.469$ y la varianza es 16. La mitad del producto es 3.75. La diferencia real es 5: aquí la curva cambia bastante y la aproximación se queda corta.
:::

## Un ejemplo resuelto
Dónde aparece, y hacia qué lado:

| Se calcula con el promedio | La curva | El resultado sale |
|:--|:--|:--|
| Tiempo a partir de la velocidad | taza | corto |
| Media de los logaritmos | gorra | alto |
| Desviación, que es una raíz | gorra | la de la muestra sale baja |
| Cuadrado de una estimación | taza | la estimación al cuadrado sale alta |

**Dos hogares con 1000 y 4000 soles.** El promedio es 2500. Con logaritmos:
:::anota
$$e^{\n{1}{(\log1000+\log4000)/2}}=\n{2}{2000}$$
1 arriba | el promedio de los logaritmos
2 abajo | la media geométrica
:::
**Sale menos que 2500, siempre.** Quien devuelve a soles un promedio de logaritmos y lo llama "ingreso promedio" informa de menos.

## Problemas
### Áreas de cuartos
Dos cuartos cuadrados tienen lados de 2 y 4 metros. ¿Cuál es el área promedio?
:::respuesta 10 0.02
Correcto. Con el lado promedio saldría 9.
:::
:::si 9
Ese es el cuadrado del lado promedio.
:::
:::si 20
Esa es la suma de las dos áreas.
:::
:::pista
$(4+16)/2$.
:::
:::solución
$20/2=10$. La diferencia es 1, justo la varianza de los lados.
:::
### Media geométrica
Dos hogares ganan 900 y 1600 soles. Se promedian los logaritmos y se vuelve a soles. ¿Qué sale?
:::respuesta 1200 2
Correcto.
:::
:::si 1250
Ese es el promedio común.
:::
:::pista
Es la raíz del producto.
:::
:::solución
$\sqrt{900\cdot1600}=30\cdot40=1200$. Es menos que 1250, como dice el teorema para una curva en forma de gorra.
:::
### Estimación al cuadrado
Una encuesta estima el lado de un terreno sin sesgo: 10 metros, con un error estándar de 2. Se informa el área como $10^2=100$. ¿Qué pasa en promedio con ese cálculo?
:::opciones
- Sale alto, unos 4 metros cuadrados de más :: Correcto. El promedio del cuadrado es el cuadrado del promedio más la varianza.
- Sale bien, porque el lado no tiene sesgo :: No tener sesgo se conserva con una recta, no con un cuadrado.
- Sale bajo :: El cuadrado tiene forma de taza, así que se va hacia arriba.
:::
:::pista
$E(\hat x^2)=\mu^2+V(\hat x)$.
:::
:::solución
Si el lado real es 10, el promedio de los cuadrados es 104. Se corrige restando 4.
:::
### El cuadrado, sin tangentes
Demuestra que $E(X^2)\ge E(X)^2$ sin usar el teorema, y di cuándo son iguales.
:::pista
¿Cuál es la diferencia entre los dos?
:::
:::solución
$E(X^2)-E(X)^2=V(X)$, que es un promedio de cuadrados y no puede ser negativo. Son iguales solo si la varianza es cero: todos los casos valen lo mismo.
:::

## Cuándo no vale
- **Con una curva en forma de S** no hay un solo lado. Depende de dónde estén los casos.
- **Si los casos casi no varían,** la diferencia es mínima y se puede ignorar.
- **La mediana es distinta.** Con una función que solo sube o solo baja, la mediana del resultado es el resultado de la mediana, salvo por el redondeo entre dos casos.
- **Para una razón de promedios,** como el gasto total entre las personas, no se promedian razones: [[razon]].
- **El caso de dos números,** con las tres medias que más se usan, está en [[tres-medias]].

## En R
```r
x <- c(4, 12); f <- function(x) 120 / x
mean(f(x)); f(mean(x))             # 20 y 15
exp(mean(log(c(1000, 4000))))      # 2000, y el promedio es 2500
```

## Para el informe
"El tiempo se calculó equipo por equipo y después se promedió. Usar la velocidad promedio habría dado cinco días menos."

## Dónde leerlo
Las notas de CS109 de Stanford dan <a href="https://web.stanford.edu/class/archive/cs/cs109/cs109.1212/lectureNotes/LN28_bounds.pdf" target="_blank" rel="noreferrer">la desigualdad con un dibujo de dos puntos</a>. En inglés.

## Explícalo sin mirar
1. Por qué con una recta no hay diferencia.
1. Hacia qué lado sale el error con una curva en forma de taza.
1. De qué depende el tamaño del error.
:::modelo Hacia qué lado sale el error con una curva en forma de taza.
Calcular con el promedio da menos que promediar los cálculos. La curva está siempre por encima de su tangente. Con la tangente las dos cuentas coinciden, porque es una recta, así que con la curva el promedio de los cálculos tiene que salir más alto. Por eso un plan hecho con la velocidad promedio promete menos días de los que serán.
- La curva está por encima de la tangente.
- Con una recta las dos cuentas coinciden.
- Usar el promedio da de menos.
falta | Decir que el error se corrige con una muestra más grande.
:::
