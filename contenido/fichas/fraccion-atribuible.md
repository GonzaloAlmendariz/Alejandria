---
en: population attributable fraction
simbolos: ["R_1", "R_0", "FA_e", "FA_p", "p_c"]
alias: [fracción atribuible, fracción etiológica, riesgo atribuible, attributable fraction, attributable risk, PAF, PAR, impacto poblacional, casos evitables, cuántos casos se evitarían]
preguntas: ["¿Cuántos casos se evitarían si nadie estuviera expuesto?", "¿Conviene atacar la causa más fuerte o la más común?"]
respuesta: "Dice qué parte de los casos no habría ocurrido sin la exposición. Depende de cuánto aumenta el riesgo y también de cuánta gente está expuesta."
formula: |
  $$\text{FA}_p=\frac{\n{1}{p}\,(\n{2}{\text{RR}-1})}{1+p\,(\text{RR}-1)}$$
  1 arriba | la parte de la población expuesta
  2 abajo | lo que la exposición agrega al riesgo
  lee | la fracción atribuible en la población es p por RR menos 1, dividido entre uno más eso mismo.
figura: fraccion-atribuible
apuesta:
  p: "Una causa multiplica el riesgo por 10 y toca al 1 % de la gente. Otra lo multiplica por 1.5 y toca al 60 %. ¿Cuál produce más casos?"
  o: ["La segunda", "La primera", "Las dos lo mismo"]
  x: "La primera explica el 8 % de los casos y la segunda, el 23 %. Un aumento chico en mucha gente suma más."
confunde:
  - [presentar-efecto, "Allí se cuenta a cuántas personas hay que atender para lograr un resultado. Aquí, qué parte de todos los casos viene de una causa."]
  - [recta, "**\"La leña explica el 37.5 % de la enfermedad.\"** Se parece a una parte de la varianza, y no lo es. Las fracciones de varias causas pueden sumar más de 100 %."]
---
## Notación
Mil hogares inventados. El 30 % cocina con leña. En un año enferma una persona en el 24 % de los hogares con leña y en el 8 % de los demás.

| | Hogares | Con un enfermo | Riesgo |
|:--|--:|--:|--:|
| Con leña | 300 | 72 | 24 % |
| Sin leña | 700 | 56 | 8 % |
| Todos | 1000 | 128 | 12.8 % |

- $R_1,\,R_0$ | **El riesgo** con la exposición y sin ella. | $0.24$ y $0.08$
- $\text{FA}_e$ | **La fracción atribuible entre los expuestos.** | $0.667$
- $\text{FA}_p$ | **La fracción atribuible en la población.** | $0.375$
- $p_c$ | **La parte de los casos que estuvo expuesta.** | $72/128=0.5625$

### Símbolos de fichas anteriores
- $R$ | **El riesgo de toda la población.** En otras fichas es un estimador de razón. | $0.128$
- $p$ | **La parte de la población que está expuesta.** | $0.30$
- $\text{RR}$ | **El riesgo relativo,** $R_1/R_0$. | $3$

## Definición y supuestos
:::anota
$$\text{FA}_e=\frac{\n{1}{R_1-R_0}}{R_1}\qquad\text{FA}_p=\frac{\n{2}{R-R_0}}{R}$$
1 arriba | lo que sobra entre los expuestos
2 abajo | lo que sobra en todos
:::

Las dos comparan lo que hay con lo que habría sin la exposición.

1. **La exposición causa el resultado.** Si la relación viene de otra cosa, quitar la exposición no evita nada.
1. **Al quitarla, los expuestos quedan con el riesgo de los demás.** Nada más cambia en ellos.
1. **Los riesgos son comparables,** ya ajustados por la edad y lo demás que confunda.

## Teorema
### a. Entre los expuestos
$$\text{FA}_e=1-\frac1{\text{RR}}$$
### b. En la población
$$\text{FA}_p=\frac{p(\text{RR}-1)}{1+p(\text{RR}-1)}$$
### c. Con la exposición de los casos
$$\text{FA}_p=p_c\cdot\text{FA}_e$$

## Demostración
**El plan.** El riesgo de la población es un promedio del de los expuestos y el de los demás. Se escribe todo en función de $R_0$, que después se cancela.

### 1. Expuestos
Se divide cada término entre $R_1$: $(R_1-R_0)/R_1=1-R_0/R_1$. **Queda probado (a).**
:::cuenta Con la leña
$1-1/3=0.667$. De los 72 hogares con leña y un enfermo, 48 no lo tendrían.
:::
### 2. Toda la población
El riesgo de todos es $R=pR_1+(1-p)R_0$. Con $R_1=\text{RR}\cdot R_0$:
:::anota
$$R=R_0\,\bigl(1+\n{1}{p(\text{RR}-1)}\bigr)$$
1 abajo | lo que agrega la exposición
:::
Entonces $R-R_0=R_0\,p(\text{RR}-1)$. Al dividir entre $R$, el $R_0$ se cancela. **Queda probado (b).**
:::usa promedio-grupo
El promedio de dos grupos pesa cada uno por su tamaño.
:::
:::cuenta Con la leña
$0.3\cdot2/(1+0.6)=0.6/1.6=0.375$. Son 48 de los 128 casos.
:::
### 3. Con los casos
Los casos que sobran están todos entre los expuestos: son una parte $\text{FA}_e$ de ellos. Los expuestos son una parte $p_c$ de los casos. En total, $p_c\cdot\text{FA}_e$. **Queda probado (c).**
:::cuenta Por este camino
$0.5625\cdot0.6667=0.375$, lo mismo.
:::

## Un ejemplo resuelto
**Si nadie cocinara con leña,** los 300 hogares tendrían un riesgo de 8 % y habría 24 enfermos en vez de 72. Se evitarían 48 de los 128 casos: el 37.5 %.

:::anota
$$\frac{\n{1}{128}-\n{2}{80}}{128}=0.375$$
1 arriba | los casos que hay
2 abajo | los que habría sin leña
:::

**Para decidir por dónde empezar** no basta el riesgo relativo:

| Causa | Riesgo relativo | Expuestos | Casos atribuibles |
|:--|--:|--:|--:|
| Rara y fuerte | 10 | 1 % | 8.3 % |
| Leña | 3 | 30 % | 37.5 % |
| Común y suave | 1.5 | 60 % | 23.1 % |

La causa más fuerte es la que menos casos produce. Para la persona expuesta, en cambio, es la más urgente.

**Un programa real no elimina la exposición.** Si las cocinas mejoradas bajan el uso de leña de 30 % a 15 %, se evita la mitad: 24 casos, el 18.8 %.

## Problemas
### Fracción en la población
El 25 % de los trabajadores levanta carga sin equipo. Su riesgo de lesión es 5 veces el de los demás. ¿Qué porcentaje de las lesiones se atribuye a eso?
:::respuesta 50 0.1 %
Correcto.
:::
:::si 80
Esa es la fracción entre los que levantan carga sin equipo. La pregunta es sobre todas las lesiones.
:::
:::si 100
Falta dividir entre $1+p(\text{RR}-1)$.
:::
:::pista
$p(\text{RR}-1)=0.25\cdot4$.
:::
:::solución
$1/(1+1)=50$ %. Entre los que cargan sin equipo es $1-1/5=80$ %, y son el 62.5 % de los lesionados: $0.625\cdot0.8=0.5$.
:::
### Con la exposición de los casos
El 70 % de quienes abandonaron el curso trabajaba de noche. Trabajar de noche duplica el riesgo de abandonar. ¿Qué porcentaje de los abandonos se atribuye al turno?
:::respuesta 35 0.1 %
Correcto.
:::
:::si 70
Esa es la parte que trabajaba de noche. La mitad de ellos habría abandonado igual.
:::
:::si 50
Esa es la fracción entre quienes trabajan de noche.
:::
:::pista
$p_c\cdot(1-1/\text{RR})$.
:::
:::solución
$0.70\cdot(1-1/2)=0.35$.
:::
### Casos que se evitarían
Un estudio de casos y controles halla una razón de momios de 4 para una enfermedad rara. De 150 casos, 60 estuvieron expuestos. ¿Cuántos se habrían evitado sin la exposición?
:::respuesta 45 0.1 casos
Correcto.
:::
:::si 60
Esos son todos los expuestos. Uno de cada cuatro habría enfermado de todos modos.
:::
:::si 112.5
La fracción de los expuestos se aplicó a todos los casos.
:::
:::pista
Con una enfermedad rara, la razón de momios hace de riesgo relativo.
:::
:::solución
$60\cdot(1-1/4)=45$, el 30 % de los casos.
:::
### Lectura de la cifra
La fracción atribuible a la leña en la población es 37.5 %. ¿Qué quiere decir?
:::opciones
- Que habría 37.5 % menos casos si nadie usara leña y lo demás quedara igual :: Correcto. Compara la población que hay con otra sin la exposición.
- Que enferma el 37.5 % de los hogares con leña :: Ese es un riesgo, y aquí es 24 %.
- Que otras causas explican el 62.5 % restante y nada más :: Una misma enfermedad puede necesitar dos causas juntas. Las fracciones no reparten un total.
:::
:::pista
¿Sobre qué se calcula el porcentaje?
:::
:::solución
La base son todos los casos. La comparación es con un mundo sin leña, y solo vale si la leña es causa.
:::
### Reducción parcial
La exposición baja de $p$ a $p'$. Demuestra que la parte de casos que se evita es $(p-p')(\text{RR}-1)/(1+p(\text{RR}-1))$.
:::pista
Escribe el riesgo de la población con $p$ y con $p'$.
:::
:::solución
Antes el riesgo es $R_0(1+p(\text{RR}-1))$. Después, $R_0(1+p'(\text{RR}-1))$. La resta es $R_0(p-p')(\text{RR}-1)$. Al dividir entre el riesgo de antes, $R_0$ se cancela y queda la fórmula. Con $p'=0$ es la fracción atribuible. Con la leña, $0.15\cdot2/1.6=0.1875$.
:::

## Cuándo no vale
- **Si la relación no es causal,** la cifra promete casos evitados que no van a ocurrir.
- **Las fracciones de varias causas pueden pasar de 100 %.** Si una alergia necesita un gen y un alimento, quitar cualquiera de los dos evita todos los casos. Cada uno tiene 100 %.
- **La fórmula de (b) pide un riesgo relativo sin confusión.** Con uno ajustado se usa la de (c), con la exposición de los casos.
- **Quitar una exposición la reemplaza por otra.** Quien deja la leña puede pasar al carbón.
- **Con una exposición que protege,** se calcula al revés: [[efectividad-vacuna]].
- **La pregunta es por una persona.** Solo se conoce un mínimo: [[causa-de-un-caso]].

## En R
```r
fap <- function(p, rr) p * (rr - 1) / (1 + p * (rr - 1))
fap(c(.01, .30, .60), c(10, 3, 1.5))      # 0.083, 0.375 y 0.231
fap(.30, 3) * 128                          # 48 casos
(72 / 128) * (1 - 1 / 3)                   # 0.375 por el otro camino
```

## Para el informe
"Si ningún hogar cocinara con leña, y suponiendo que la relación es causal, habría 37.5 % menos hogares con un enfermo: 48 de 128 al año."

## Dónde leerlo
La <a href="https://archive.cdc.gov/www_cdc_gov/csels/dsepd/ss1978/lesson3/section6.html" target="_blank" rel="noreferrer">lección 3 del curso de los CDC</a> define la proporción atribuible y avisa que supone una sola causa. El <a href="https://www.cdc.gov/eis/field-epi-manual/chapters/analyze-interpret-data.html" target="_blank" rel="noreferrer">manual de campo</a> da la versión para casos y controles. En inglés.

## Explícalo sin mirar
1. Por qué la causa más fuerte puede producir pocos casos.
1. Qué diferencia hay entre la fracción de los expuestos y la de la población.
1. Por qué las fracciones de varias causas pueden sumar más de 100 %.
:::modelo Por qué la causa más fuerte puede producir pocos casos.
Los casos que una causa agrega dependen de dos cosas: cuánto sube el riesgo y a cuánta gente toca. Una causa que multiplica el riesgo por diez en una de cada cien personas agrega menos casos que otra que lo sube a la mitad más en seis de cada diez. Por eso la prioridad de un programa no sale solo del riesgo relativo.
- Cuenta cuánto sube el riesgo.
- Cuenta cuántas personas están expuestas.
- Un aumento chico en mucha gente suma más casos.
falta | Que la relación tiene que ser causal.
:::
