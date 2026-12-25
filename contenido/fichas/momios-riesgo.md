---
en: odds ratio versus risk ratio, relative risk
simbolos: ["RM", "RP"]
alias: [razón de riesgos, riesgo relativo, razón de probabilidades, razón de prevalencias, risk ratio, relative risk, prevalence ratio, RR y OR, veces más probable, Poisson robusta, log-binomial]
preguntas: ["Una razón de momios de 3, ¿quiere decir tres veces más probable?", "¿Cómo paso de momios a probabilidades?"]
respuesta: "La razón de momios siempre exagera a la de probabilidades, y más cuando el resultado es común. Un 3 en momios puede ser apenas 1.5 veces más probable."
formula: |
  $$\n{1}{\mathrm{RM}}=\n{2}{\mathrm{RP}}\cdot\frac{1-p_0}{1-p_1}$$
  1 arriba | razón de momios
  2 abajo | cuántas veces más probable
  lee | la razón de momios es la razón de probabilidades por uno menos pe cero entre uno menos pe uno.
figura: momios-riesgo
calculadora: momios-riesgo
apuesta:
  p: "Sin programa consigue trabajo el 50 %. Con programa, el 75 %. ¿Cuánto es la razón de momios?"
  o: ["3", "1.5", "2.5"]
  x: "Los momios pasan de 1 a 3, así que se triplican. La probabilidad solo se multiplica por 1.5."
confunde:
  - [si-no, "**\"La razón de momios es 3, así que es tres veces más probable.\"** Es falso, salvo que el resultado sea muy raro."]
  - [regresion-conteos, "Ahí se comparan tasas de hechos que pueden repetirse. Aquí, probabilidades de algo que ocurre o no."]
---
## Notación
Ocho casas buscaron trabajo para alguien de la familia. Cuatro pasaron por un programa y cuatro no.

| | Consiguió | No consiguió | Probabilidad | Momios |
|:--|--:|--:|--:|--:|
| Con programa | 3 | 1 | 0.75 | 3 |
| Sin programa | 2 | 2 | 0.50 | 1 |

- $p_1,\;p_0$ | **La probabilidad del resultado** con programa y sin él. | $0.75$ y $0.50$
- $\mathrm{RP}$ | **La razón de probabilidades:** $p_1/p_0$. | $1.5$
- $\mathrm{RM}$ | **La razón de momios.** | $3$

### Símbolos de fichas anteriores
- $\dfrac{p}{1-p}$ | **Los momios:** cuántos sí hay por cada no. | $3$ y $1$

## Definición y supuestos
La **razón de probabilidades** dice por cuánto se multiplica la probabilidad. La **razón de momios** dice por cuánto se multiplican los momios:
:::anota
$$\mathrm{RP}=\frac{\n{1}{p_1}}{p_0}\qquad\mathrm{RM}=\frac{\n{2}{p_1/(1-p_1)}}{\n{3}{p_0/(1-p_0)}}$$
1 arriba | probabilidad con programa
2 arriba | momios con programa
3 abajo | momios sin programa
:::

Se supone que:
1. Las dos probabilidades están entre 0 y 1, sin llegar a los extremos.
1. Son las probabilidades reales. Con una muestra, las dos razones tienen además su error.

## Teorema
### a. Cuánto exagera
$$\mathrm{RM}=\mathrm{RP}\cdot\frac{1-p_0}{1-p_1}$$
Si $p_1>p_0$, entonces $\mathrm{RM}>\mathrm{RP}>1$. Si $p_1<p_0$, entonces $\mathrm{RM}<\mathrm{RP}<1$. La razón de momios siempre está más lejos de 1.
### b. De una a la otra
:::anota
$$\mathrm{RP}=\frac{\n{1}{\mathrm{RM}}}{1-\n{2}{p_0}+p_0\,\mathrm{RM}}$$
1 arriba | la que da el modelo
2 abajo | probabilidad sin programa
:::
### c. Contar los no en vez de los sí
Si se estudia "no consiguió trabajo", la razón de momios se invierte exactamente: $1/\mathrm{RM}$. La de probabilidades pasa a ser $(1-p_1)/(1-p_0)$, que no es $1/\mathrm{RP}$.

## Demostración
**El plan.** Las tres salen de escribir los momios como una división y ordenar.

### 1. Separar la división
:::anota
$$\mathrm{RM}=\frac{p_1}{1-p_1}\cdot\frac{1-p_0}{p_0}=\n{1}{\frac{p_1}{p_0}}\cdot\n{2}{\frac{1-p_0}{1-p_1}}$$
1 arriba | la razón de probabilidades
2 abajo | lo que se agrega
:::
Si $p_1>p_0$, queda $1-p_1<1-p_0$, y lo que se agrega es mayor que 1. Si $p_1<p_0$, es menor que 1. **Queda probado (a).**
:::usa si-no
Los momios son $p/(1-p)$.
:::
:::casas
La probabilidad pasa de 0.50 a 0.75: 1.5 veces. Lo que se agrega es $0.50/0.25=2$. Y $1.5\cdot2=3$, la razón de momios.
:::
### 2. Despejar la probabilidad
Con programa, los momios son $\mathrm{RM}\cdot p_0/(1-p_0)$. Una probabilidad es los momios divididos entre uno más los momios. Se multiplica arriba y abajo por $1-p_0$:
$$p_1=\frac{\mathrm{RM}\,p_0}{1-p_0+p_0\,\mathrm{RM}}$$
Se divide entre $p_0$. **Queda probado (b).**
:::casas
$3/(1-0.5+0.5\cdot3)=3/2=1.5$.
:::
### 3. Cambiar sí por no
Los momios de "no" son $(1-p)/p$, los de "sí" al revés. Dividir dos números al revés da la razón al revés: $1/\mathrm{RM}$. La de probabilidades usa $1-p_1$ y $1-p_0$, y no hay ninguna regla que la una con $1/\mathrm{RP}$. **Queda probado (c).**
:::casas
No consiguieron 1 de 4 y 2 de 4. La razón de probabilidades es $0.25/0.50=0.5$, y $1/1.5$ es 0.67. La de momios es $1/3$, justo la inversa.
:::

## Un ejemplo resuelto
Una evaluación de un subsidio para pruebas de anemia. Se hizo la prueba el 70 % de los niños con subsidio y el 45 % sin él. Son datos inventados.

:::anota
$$\mathrm{RM}=\frac{\n{1}{0.70/0.30}}{0.45/0.55}=2.85\qquad\mathrm{RP}=\frac{0.70}{\n{2}{0.45}}=1.56$$
1 arriba | momios con subsidio: 2.33
2 abajo | probabilidad sin subsidio
:::

| Cómo se cuenta | Frase |
|:--|:--|
| En puntos | "25 de cada 100 niños más" |
| En probabilidades | "56 % más probable" |
| En momios | "Los momios se multiplican por 2.85" |
| Mal | "Casi tres veces más probable" |

Las tres primeras son ciertas. **La que se entiende sin explicación es la primera.**

**¿Cuándo da casi lo mismo?** Con un resultado raro. Si se pasara de 2 % a 3 %, la razón de probabilidades sería 1.5 y la de momios, 1.52.

## Problemas
### Razón de probabilidades
En un colegio con tutoría aprobó el 60 %, y en uno sin tutoría, el 40 %. ¿Por cuánto se multiplica la probabilidad de aprobar?
:::respuesta 1.5 0.01
Correcto.
:::
:::si 2.25
Esa es la razón de momios: $1.5/0.667$.
:::
:::si 20
Esa es la diferencia en puntos.
:::
:::pista
$0.60/0.40$.
:::
:::solución
$0.60/0.40=1.5$. La razón de momios es 2.25, y en puntos son 20 más.
:::
### Pasar de momios a probabilidades
Un artículo da una razón de momios de 4 para usar internet. En el grupo de comparación lo usa el 40 %. ¿Cuánto es la razón de probabilidades?
:::respuesta 1.82 0.02
Correcto.
:::
:::si 4
Esa es la de momios. Con 40 % en la comparación, cuatro veces daría 160 %.
:::
:::si 1.6
Multiplicaste 4 por 0.40. Eso no es una razón de probabilidades.
:::
:::pista
$4/(1-0.4+0.4\cdot4)$.
:::
:::solución
$4/(0.6+1.6)=4/2.2=1.82$. La probabilidad pasa de 40 % a 72.7 %.
:::
### Lo más que puede ser
En la comparación, el 80 % ya tiene agua. ¿Cuánto puede valer, como máximo, la razón de probabilidades de un programa?
:::respuesta 1.25 0.005
Correcto.
:::
:::si 5
Dividiste entre el 20 % que falta. La probabilidad con programa llega a 100 % como máximo.
:::
:::si 0.8
Está al revés: es 1 entre 0.8.
:::
:::pista
La probabilidad con programa no puede pasar de 1.
:::
:::solución
$1/0.8=1.25$. La razón de momios no tiene ese tope: si el programa llevara el agua al 99 %, sería 24.75.
:::
### El titular
Un estudio con encuestas dice: "razón de momios 2.7". Un diario titula: "casi el triple de probable". En la comparación el resultado lo tenía la mitad. ¿Qué dirías?
:::opciones
- Que es cerca de una vez y media más probable :: Correcto. $2.7/(0.5+0.5\cdot2.7)=1.46$.
- Que está bien, 2.7 es casi 3 :: Partiendo de la mitad, el triple sería 150 %, imposible.
- Que no se puede saber :: Con la probabilidad de la comparación sí se puede: basta la parte (b).
:::
:::pista
¿Cuánto es el triple de 50 %?
:::
:::solución
La probabilidad pasa de 50 % a 73 %. En puntos son 23 más, y es lo que convenía poner en el titular.
:::
### Resultados raros
Demuestra que si $p_0$ y $p_1$ son muy chicas, las dos razones casi coinciden.
:::pista
¿Cuánto vale $(1-p_0)/(1-p_1)$ en ese caso?
:::
:::solución
Por (a), $\mathrm{RM}=\mathrm{RP}\cdot(1-p_0)/(1-p_1)$. Si las dos probabilidades se acercan a 0, arriba y abajo queda casi 1, y la división también. Con probabilidades menores que 0.10, el factor está entre 0.9 y 1.11.
:::

## Cuándo no vale
- **En un estudio que eligió casos y controles,** las probabilidades no se conocen, porque el investigador decidió cuántos casos tomar. Ahí se reporta la de momios.
- **La fórmula de la parte (b) es para dos grupos sin más variables.** Con un modelo con controles, se calculan las probabilidades de cada persona y se promedian: [[efecto-promedio]].
- **"Tres veces más" y "tres veces" confunden.** Se escribe "se multiplica por 3", o mejor, las dos probabilidades.
- **Ninguna razón dice cuánta gente es.** El doble de 0.1 % sigue siendo muy poco.
- **Si se eligieron casos y controles,** la razón de probabilidades no se puede calcular y la de momios sí: [[casos-controles]].

## En R
```r
p1 <- 0.70; p0 <- 0.45
c(rp = p1 / p0, rm = (p1 / (1 - p1)) / (p0 / (1 - p0)))    # 1.56 y 2.85
a_rp <- function(rm, p0) rm / (1 - p0 + p0 * rm)
a_rp(c(3, 4, 2.7), c(0.5, 0.4, 0.5))                       # 1.50, 1.82 y 1.46
# razón de probabilidades con controles: Poisson con errores robustos
# m <- glm(y ~ programa + edad, family = poisson, data = base)
# lmtest::coeftest(m, vcov = sandwich::vcovHC(m, type = "HC1"))
```

## Para el informe
"Con el subsidio se hizo la prueba el 70 % de los niños, frente al 45 % sin él: 25 puntos más. Equivale a multiplicar la probabilidad por 1.6."

## Dónde leerlo
Un <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6873895/" target="_blank" rel="noreferrer">artículo abierto</a> de Gallis y Turner muestra noticias que leyeron mal una razón de momios y compara los modelos que dan la de probabilidades. En inglés.

## Explícalo sin mirar
1. Qué son los momios, con ocho casas.
1. Por qué la razón de momios está más lejos de 1.
1. Cuándo las dos casi coinciden.
1. Qué pasa con cada una al contar los no.
:::modelo Por qué la razón de momios está más lejos de 1.
Los momios dividen los sí entre los no. Si un programa sube los sí, también baja los no, y el cociente crece por los dos lados. La probabilidad solo mira los sí entre el total, que no cambia.
- Al subir la probabilidad, el numerador crece y el denominador baja.
- El factor que se agrega es $(1-p_0)/(1-p_1)$.
- Mientras más común el resultado, más se separan.
falta | Decir que un 3 en momios es "tres veces más probable".
:::
