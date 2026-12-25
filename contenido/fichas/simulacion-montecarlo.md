---
en: Monte Carlo simulation
simbolos: ["X", "θ", "σ", "X̄_R", "P̂", "R"]
alias: [Monte Carlo, simulación, simular un presupuesto, probabilidad de pasarse, distribución triangular, corridas, risk analysis]
preguntas: ["¿Qué probabilidad hay de pasarme del presupuesto?", "¿Cuántas corridas hacen falta?"]
respuesta: "Se inventan miles de futuros posibles, con cada supuesto elegido al azar en su rango, y se cuenta qué pasa. Da una probabilidad, tan buena como los rangos."
formula: |
  $$\n{1}{\hat P}\pm\n{2}{1.96}\sqrt{\frac{\hat P(1-\hat P)}{\n{3}{R}}}$$
  1 arriba | parte de las corridas que se pasa
  2 arriba | 95 % de confianza
  3 abajo | corridas
  lee | pe estimada, más o menos uno punto noventa y seis por la raíz de pe por uno menos pe, dividido entre erre.
figura: simulacion-montecarlo
apuesta:
  p: "Un presupuesto usa el valor más probable de cada supuesto y da 24 mil. En casi todos los supuestos hay más lugar para subir que para bajar. ¿Con qué probabilidad alcanza?"
  o: ["Cerca de 10 %", "Cerca de 50 %", "Cerca de 80 %"]
  x: "Cada supuesto tira hacia arriba y los efectos se juntan. En el ejemplo de esta ficha alcanza 1 de cada 10 veces."
confunde:
  - [sensibilidad-supuestos, "La sensibilidad mueve un supuesto por vez y dice cuál pesa más. La simulación los mueve todos juntos y dice qué tan probable es cada resultado."]
  - [replicas, "Ahí se vuelve a sortear la muestra para calcular su error. Aquí se sortean supuestos sobre el futuro."]
---
## Notación
Hay que refaccionar una de cuatro casas y todavía no se sabe cuál. En cada una cambian los días de obra y lo que cuesta el día, en cientos de soles.

| Casa | Días, $A$ | Costo por día, $B$ | Total, $X=AB$ |
|--:|--:|--:|--:|
| 1 | 1 | 10 | 10 |
| 2 | 1 | 20 | 20 |
| 3 | 3 | 20 | 60 |
| 4 | 3 | 30 | 90 |

- $X$ | **El resultado de una corrida:** se elige una casa al azar y se calcula su total. |
- $\theta$ | **El promedio real** de $X$, el que saldría con infinitas corridas. | $45$
- $\sigma^2$ | **La varianza de una corrida.** | $1025$
- $R$ | **Cuántas corridas** se hacen. |
- $\bar X_R$ | **El promedio de las $R$ corridas.** |
- $P$ | **La probabilidad real** de pasarse de un límite. Con límite 50: | $2/4$
- $\hat P$ | **La parte de las corridas** que se pasa. |

### Símbolos de fichas anteriores
- $E$ | **La esperanza:** el promedio sobre todo lo que puede salir. |
- $V$ | **La varianza.** |
- $\operatorname{Cov}(A,B)$ | **La covarianza:** si van juntas, es positiva. | $5$

## Definición y supuestos
Una **corrida** hace tres cosas: elige al azar un valor para cada supuesto, calcula el resultado y lo anota. La **simulación** repite eso $R$ veces.

Se supone que:
1. **Las corridas son independientes** entre sí.
1. Cada supuesto se elige según una distribución que representa lo que se sabe de él.
1. Los supuestos que van juntos se eligen juntos. Sin esto, (c) dice cuánto se desvía el resultado.

La cuenta mide el error por hacer pocas corridas. **El error por elegir mal los rangos no aparece en ninguna parte.**

## Teorema
### a. El promedio de las corridas
:::anota
$$E(\bar X_R)=\theta\qquad V(\bar X_R)=\n{1}{\frac{\sigma^2}{R}}$$
1 abajo | baja con más corridas
:::
### b. La probabilidad de pasarse
:::anota
$$V(\hat P)=\frac{P(1-P)}{R}\le\n{1}{\frac{1}{4R}}$$
1 abajo | sirve sin conocer $P$
:::
### c. Multiplicar promedios
:::anota
$$E(AB)=\n{1}{E(A)\,E(B)}+\n{2}{\operatorname{Cov}(A,B)}$$
1 abajo | lo que da la hoja de cálculo
2 arriba | lo que falta si van juntos
:::

## Demostración
**El plan.** (a) es la varianza de un promedio de cosas independientes. (b) es (a) cuando cada corrida vale 1 si se pasa y 0 si no. (c) sale de la definición de covarianza.

### 1. Promedio de corridas independientes
Cada corrida tiene promedio $\theta$, así que el promedio de $R$ también. Al ser independientes, sus varianzas se suman y el $1/R$ sale al cuadrado:
:::anota
$$V(\bar X_R)=\frac{1}{\n{1}{R^2}}\cdot\n{2}{R\,\sigma^2}=\frac{\sigma^2}{R}$$
1 abajo | por dividir entre $R$
2 arriba | se suman $R$ varianzas iguales
:::

**Queda probado (a).**
:::usa var-combinacion
La varianza de una suma de independientes es la suma de las varianzas. Un número que multiplica sale al cuadrado.
:::
:::casas
$\theta=(10+20+60+90)/4=45$ y $\sigma^2=(35^2+25^2+15^2+45^2)/4=1025$. Con 2 corridas, la varianza del promedio es 512.5.
:::
### 2. Contar las que se pasan
A cada corrida se le pone 1 si pasa el límite y 0 si no. El promedio de esos números es $\hat P$. Su promedio real es $P$ y su varianza, $P(1-P)$. Se usa (a).

El producto $P(1-P)$ es más grande cuando $P=\tfrac12$, y ahí vale $\tfrac14$. **Queda probado (b).**
:::usa varianzas
Un dato que solo vale 1 o 0, con promedio $P$, tiene varianza $P(1-P)$.
:::
:::casas
Se pasan de 50 las casas 3 y 4: $P=0.5$. Con 2 corridas, la varianza es $0.25/2=0.125$, justo el máximo.
:::
### 3. Lo que esconde un producto
La covarianza es $\operatorname{Cov}(A,B)=E(AB)-E(A)E(B)$. Se despeja $E(AB)$. **Queda probado (c).**
:::usa covarianza a
$\operatorname{Cov}(X,Y)=E(XY)-E(X)E(Y)$.
:::
:::casas
$E(A)=2$ y $E(B)=20$, así que el producto de los promedios es 40. El promedio real es 45: las obras largas son también las más caras por día.
:::

## Un ejemplo resuelto
Un trabajo de campo dura entre 20 y 40 días, y lo más probable son 24. Cada día cuesta entre 900 y 1400 soles, y lo más probable son 1000. Con los valores más probables:
:::anota
$$\n{1}{24}\times\n{2}{1000}=24\,000$$
1 arriba | días
2 abajo | soles por día
:::

Se simula con distribuciones **triangulares**, que solo piden un mínimo, un valor más probable y un máximo:

| | Soles |
|:--|--:|
| Promedio | 30\,800 |
| Mitad de los casos por debajo de | 30\,100 |
| 8 de cada 10 por debajo de | 35\,600 |
| Probabilidad de que alcancen 24\,000 | 10 % |

El presupuesto "más probable" alcanza una de cada diez veces. Los retrasos pueden ser de 16 días y los adelantos, de 4.

**Si los días y el costo van juntos,** porque un campo que se alarga paga más por día, 8 de cada 10 casos quedan por debajo de 38\,400. El promedio casi no cambia. Cambian los extremos, que es lo que se quería saber.

## Problemas
### Corridas necesarias
Se cree que la probabilidad de pasarse es cercana a 20 %. ¿Cuántas corridas hacen falta para que su error estándar sea de 0.5 puntos?
:::respuesta 6400 10
Correcto.
:::
:::si 32
Falta elevar el error al cuadrado.
:::
:::si 10000
Ese es el peor caso, con probabilidad de 50 %. También sirve y pide más corridas.
:::
:::pista
$0.20\times0.80/0.005^2$.
:::
:::solución
$0.16/0.000025=6400$.
:::
### Error del promedio simulado
En 10\,000 corridas, el costo tiene una desviación estándar de 6000 soles. ¿Cuál es el error estándar del costo promedio, en soles?
:::respuesta 60 soles 0.5
Correcto.
:::
:::si 0.6
Falta la raíz de las corridas.
:::
:::si 6000
Eso es lo que varía un campo de otro. El promedio de 10\,000 se conoce mucho mejor.
:::
:::pista
$6000/\sqrt{10\,000}$.
:::
:::solución
$6000/100=60$.
:::
### Producto de dos supuestos
Los promedios son 50 entrevistas por día y 20 soles por entrevista. Su covarianza es 30. ¿Cuánto cuesta un día en promedio, en soles?
:::respuesta 1030 soles 0.5
Correcto.
:::
:::si 1000
Multiplicaste los promedios. Eso vale solo si la covarianza es cero.
:::
:::si 970
La covarianza es positiva, así que suma.
:::
:::pista
Usa (c).
:::
:::solución
$50\times20+30=1030$.
:::
### Más corridas
Con 1000 corridas, el costo va de 22 a 39 mil soles en el 90 % de los casos. Se repite con un millón. ¿Qué pasa con ese rango?
:::opciones
- Queda casi igual, medido con más precisión :: Correcto. El rango describe lo que puede ocurrir, no lo bien que se simuló.
- Se angosta mucho :: Se angosta el error de cada extremo, no la distancia entre ellos.
- Se hace más confiable aunque los rangos de entrada estén mal :: Repite los mismos supuestos un millón de veces.
:::
:::pista
¿Qué parte de la incertidumbre depende de la computadora?
:::
:::solución
Para angostar ese rango hay que saber más de los supuestos: cotizar, hacer un piloto o firmar un precio.
:::
### El peor caso para la probabilidad
Demuestra que $P(1-P)\le\tfrac14$ y calcula cuántas corridas bastan siempre para un error estándar de 1 punto.
:::pista
Escribe $P=\tfrac12+d$.
:::
:::solución
$P(1-P)=(\tfrac12+d)(\tfrac12-d)=\tfrac14-d^2$, que nunca pasa de $\tfrac14$ porque $d^2\ge0$. Entonces basta que $\frac{1}{4R}=0.01^2$, es decir, $R=2500$.
:::

## Cuándo no vale
- **Con rangos inventados,** da una probabilidad inventada con dos decimales.
- **Si se olvida que los supuestos van juntos,** los extremos salen demasiado cerca.
- **No incluye lo que nadie pensó:** una elección adelantada, un paro o un cambio de contrato.
- **Para una suma sencilla** no hace falta. Se suman los promedios y las varianzas.
- **Cómo se obtiene cada número al azar** está en [[desde-uniforme]].

## En R
```r
tri <- function(u, a, m, b) { f <- (m - a) / (b - a); ifelse(u < f, a + sqrt(u * (b - a) * (m - a)), b - sqrt((1 - u) * (b - a) * (b - m))) }
set.seed(1); u <- runif(1e5); v <- runif(1e5)
x <- tri(u, 20, 24, 40) * tri(v, 900, 1000, 1400)                        # por separado
y <- tri(u, 20, 24, 40) * tri(u, 900, 1000, 1400)                        # juntos
round(c(mean(x), quantile(x, c(.5, .8)), quantile(y, .8)), -2)           # 30800, 30100, 35500 y 38400: con otra semilla cambian un poco
mean(x <= 24000)                                                         # 0.10
```

## Para el informe
"Se simularon 10\,000 veces la duración y el costo por día. Con 36 mil soles, el campo alcanza en 8 de cada 10 casos. Los rangos salen de seis campos anteriores."

## Dónde leerlo
El MIT explica <a href="https://dspace.mit.edu/bitstream/handle/1721.1/143656/16-90-spring-2014/contents/probabilistic-methods-and-optimization/error-estimates-for-the-monte-carlo-method/index.htm" target="_blank" rel="noreferrer">cuánto se equivoca el promedio simulado</a>, en inglés y con cálculos. Sobre cuándo conviene simular, <a href="https://assets.publishing.service.gov.uk/media/6a7096412d9e185c82e5b448/tag-uncertainty-toolkit-May-2026.pdf" target="_blank" rel="noreferrer">la guía de incertidumbre del Ministerio de Transporte británico</a>.

## Explícalo sin mirar
1. Qué hace una corrida y qué se cuenta al final.
1. Qué mejora con más corridas y qué no.
1. Por qué usar el valor más probable de cada supuesto suele quedar corto.
1. Qué pasa si dos supuestos van juntos y se simulan por separado.
:::modelo Qué mejora con más corridas y qué no.
Con más corridas conozco mejor el promedio y las probabilidades que salen de mis supuestos: el error baja con la raíz de las corridas. No mejora lo que sé del futuro. Si los rangos están mal, un millón de corridas repite el mismo error.
- El error de la simulación baja con la raíz de las corridas.
- La distancia entre un buen y un mal resultado no se achica.
- Los rangos mal puestos no se corrigen.
falta | Decir que con un millón de corridas la predicción es segura.
:::
