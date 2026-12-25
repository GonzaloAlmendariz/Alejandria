---
en: Poisson regression, rate ratio, offset
simbolos: ["e^β", "ln T"]
alias: [regresión de Poisson, regresión de conteos, razón de tasas, razón de incidencias, offset, exposición, quasi-Poisson, sobredispersión]
preguntas: ["¿Cómo comparo accidentes entre distritos de distinto tamaño?", "¿Cómo se lee un coeficiente de una regresión de Poisson?"]
respuesta: "Para un conteo, la regresión modela el logaritmo de la tasa. Cada coeficiente, como potencia de e, dice por cuánto se multiplica la tasa."
formula: |
  $$\ln E(Y_i)=\n{1}{\ln T_i}+\alpha+\n{2}{\beta}x_i$$
  1 arriba | la exposición: personas, horas o años
  2 abajo | cada unidad de $x$ multiplica la tasa por $e^\beta$
  lee | el logaritmo del conteo esperado es el logaritmo de la exposición, más alfa, más beta por x.
figura: regresion-conteos
calculadora: regresion-conteos
apuesta:
  p: "Un distrito tuvo 40 accidentes y otro 20. El primero tiene el triple de población. ¿Cuál es la razón de tasas del primero frente al segundo?"
  o: ["0.67", "2", "6"]
  x: "Tiene el doble de accidentes y el triple de gente: 2 entre 3."
confunde:
  - [log, "En una regresión del logaritmo de $Y$, el cero no se puede usar y se modela el promedio de los logaritmos. Aquí se modela el logaritmo del promedio, y los ceros entran sin problema."]
  - [si-no, "La logística da razones de momios. Esta da razones de tasas, que se leen como \"veces\"."]
---
## Notación
En las cuatro casas se cuentan los reclamos de un año: A tuvo 1, B 3, C 4 y D 8. C y D están en la zona con obras.
- $Y_i$ | **El conteo** de cada caso. | $1,3,4,8$
- $y_1$, $y_0$ | **Los hechos sumados** de cada grupo: con $x=1$ y con $x=0$. | $12$ y $4$
- $T_i$ | **La exposición:** cuánto tiempo o cuánta gente produjo ese conteo. | $1$ año
- $\mu_i$ | **El conteo esperado,** $E(Y_i)$. | $2$ y $6$
- $\hat\mu_i$ | **El conteo que predice** el modelo ya estimado. | $2$ y $6$
- $\alpha$ | **El logaritmo de la tasa** cuando $x=0$. | $\ln2=0.69$
- $\beta$ | **El cambio en el logaritmo de la tasa.** | $\ln3=1.10$
- $e^\beta$ | **La razón de tasas.** | $3$
- $\varphi$ | **La dispersión:** cuántas veces la varianza supera a la media. Se lee "fi". | $1.17$

### Símbolos de fichas anteriores
- $x_i$ | **La variable que explica.** Aquí, 1 con obras y 0 sin ellas. |
- $b$ | **El coeficiente estimado,** la versión de la muestra de $\beta$. |
- $\ln$ | **El logaritmo natural.** Convierte productos en sumas. |

## Definición y supuestos
Cada conteo sigue una Poisson con su propia media:
:::anota
$$\mu_i=\n{1}{T_i}\cdot\n{2}{e^{\alpha+\beta x_i}}$$
1 abajo | la exposición
2 arriba | la tasa, que nunca sale negativa
:::

El $\ln T_i$ entra con coeficiente 1, sin estimarlo. En R se llama `offset`. Sin él se compararían conteos de lugares de distinto tamaño.

Se supone que:
1. Los casos son independientes.
1. El logaritmo de la tasa cambia en línea recta con $x$.
1. La varianza es igual a la media. **Casi nunca se cumple** con distritos o personas, y se corrige con $\varphi$.

## Teorema
### a. Razón de tasas
:::anota
$$\n{1}{e^\beta}=\frac{\text{tasa con }x+1}{\text{tasa con }x}$$
1 arriba | vale igual para cualquier $x$
:::
### b. Dos grupos
Con $x$ igual a 0 o 1, y $y_1$, $y_0$ hechos en total:
:::anota
$$e^b=\frac{y_1/T_1}{y_0/T_0},\qquad V(b)\approx\n{1}{\frac1{y_1}+\frac1{y_0}}$$
1 abajo | mandan los hechos, no las personas
:::
### c. Varianza mayor que la media
:::anota
$$\text{si }V(Y)=\varphi\mu,\quad\text{EE}(b)\text{ se multiplica por }\n{1}{\sqrt\varphi}$$
1 abajo | el coeficiente no cambia; el error sí
:::

## Demostración
**El plan.** (a) sale de restar dos logaritmos. Para (b), la verosimilitud es más alta cuando los totales predichos coinciden con los observados, y con dos grupos eso fija las dos tasas. El error de un logaritmo lo da el método delta. En (c) se rehace esa cuenta con otra varianza.

### 1. Resta de logaritmos
:::anota
$$[\alpha+\beta(x+1)]-[\alpha+\beta x]=\n{1}{\beta}$$
1 arriba | diferencia de dos logaritmos de tasas
:::

La resta de dos logaritmos es el logaritmo del cociente. Al quitar el logaritmo, el cociente es $e^\beta$. **Queda probado (a).**
:::usa log
Restar logaritmos es dividir.
:::
:::casas
$e^{1.10}=3$: 6 reclamos por año contra 2.
:::
### 2. Los totales coinciden
El logaritmo de la verosimilitud es $\sum(y_i\ln\mu_i-\mu_i)$ más algo que no depende de los coeficientes. Al derivar en $\alpha$ y en $\beta$ e igualar a cero:
:::anota
$$\sum(y_i-\n{1}{\hat\mu_i})=0,\qquad\sum\n{2}{x_i}(y_i-\hat\mu_i)=0$$
1 abajo | el total predicho es el observado
2 arriba | y también dentro del grupo con $x=1$
:::

Con dos grupos, cada uno cumple $\hat\mu=y$: la tasa estimada es el total de hechos entre la exposición. El cociente es $e^b$. Cada $\ln y$ tiene varianza cercana a $1/y$, y los grupos son independientes: se suman. **Queda probado (b).**
:::usa delta
El error de un logaritmo es el error entre el valor. Para una Poisson, $V(y)/y^2=1/y$.
:::
:::casas
Con obras, 12 hechos en 2 años: 6. Sin obras, 4 en 2: 2. $V(b)=\tfrac1{12}+\tfrac14=0.33$ y el error es 0.58.
:::
### 3. Otra varianza
Si $V(y)=\varphi\mu$, la cuenta del logaritmo da $\varphi/y$ en lugar de $1/y$. $\varphi$ sale como factor común, y el error, con su raíz. Se estima con los residuos:
:::anota
$$\hat\varphi=\frac1{n-\n{2}{p}}\sum\n{1}{\frac{(y_i-\hat\mu_i)^2}{\hat\mu_i}}$$
1 arriba | vale cerca de 1 en una Poisson
2 abajo | los coeficientes estimados
:::

**Queda probado (c).**
:::usa delta
La varianza del logaritmo es la varianza entre el valor al cuadrado.
:::
:::casas
$\tfrac12+\tfrac12+\tfrac46+\tfrac46=2.33$, entre $4-2$: 1.17.
:::

## Un ejemplo resuelto
Un programa de seguridad vial se aplica en unos distritos y en otros no. Se cuentan los accidentes de un año:

| | Accidentes | Personas | Tasa por 1000 |
|:--|--:|--:|--:|
| Con programa | 120 | 60 000 | 2.0 |
| Sin programa | 180 | 60 000 | 3.0 |

:::anota
$$e^b=\frac{2.0}{3.0}=0.67,\qquad\text{EE}(b)=\sqrt{\n{1}{\frac1{120}+\frac1{180}}}=0.118$$
1 abajo | los accidentes, no las 120 000 personas
:::

El intervalo es $0.67\cdot e^{\pm1.96\cdot0.118}$: de 0.53 a 0.84. La tasa sería entre 16 % y 47 % menor.

**Falta revisar la dispersión.** Los distritos se diferencian entre sí por muchas otras cosas, y sale $\hat\varphi=4$. El error se duplica, y el intervalo real va de 0.42 a 1.06. Ya no se puede descartar que no haya diferencia. Con la Poisson simple se habría informado un éxito.

## Problemas
### Lectura del coeficiente
En una regresión de Poisson, el coeficiente de "zona urbana" es 0.4. ¿Cuánto mayor es la tasa en zona urbana, en porcentaje?
:::respuesta 49 0.6 %
Correcto.
:::
:::si 40
Es una buena aproximación solo para coeficientes chicos. Aquí falta la potencia de $e$.
:::
:::si 149
Esa es la razón, en porcentaje. "Cuánto mayor" es lo que pasa de 100.
:::
:::pista
$e^{0.4}$.
:::
:::solución
$e^{0.4}=1.49$: la tasa es 1.49 veces, un 49 % más.
:::
### Error estándar desde los conteos
En un grupo hubo 25 muertes y en el otro 100. ¿Cuál es el error estándar del logaritmo de la razón de tasas?
:::respuesta 0.224
Correcto.
:::
:::si 0.05
Esa es la varianza. Falta la raíz.
:::
:::si 0.2
Usaste solo el grupo con 25.
:::
:::pista
$1/25+1/100$.
:::
:::solución
$\sqrt{0.04+0.01}=0.224$. No hace falta saber cuánta gente había: con hechos raros, la precisión depende de cuántos hechos se vieron.
:::
### Corrección por dispersión
Los residuos dan una suma de 300 con 100 grados de libertad. ¿Por cuánto se multiplica el error estándar?
:::respuesta 1.73
Correcto.
:::
:::si 3
Esa es la dispersión, que multiplica la varianza. Falta la raíz.
:::
:::pista
$\hat\varphi=300/100$.
:::
:::solución
$\sqrt3=1.73$. Un resultado con $z=2.5$ pasaría a 1.44.
:::
### Modelo sin exposición
Una regresión de Poisson del número de denuncias por distrito no incluye la población. El coeficiente de "tiene comisaría" es 0.9. ¿Qué se puede decir?
:::opciones
- Casi nada: los distritos con comisaría suelen ser más grandes :: Correcto. Falta el logaritmo de la población como exposición.
- Que la comisaría aumenta las denuncias 2.5 veces :: Mezcla más denuncias por persona con más personas.
- Que se debe usar una regresión lineal :: El problema no es el tipo de modelo, es comparar totales de lugares distintos.
:::
:::pista
¿Qué otra cosa tienen los distritos con comisaría?
:::
:::solución
Con la población como exposición se comparan tasas. Aun así, "tener comisaría" no se asignó al azar: la diferencia no es un efecto.
:::
### Cambio de unidad
Demuestra que medir la exposición en miles de personas en lugar de personas no cambia $\beta$. ¿Qué cambia?
:::pista
$\ln(T/1000)=\ln T-\ln1000$.
:::
:::solución
$\ln\mu=\ln T+\alpha+\beta x=\ln\dfrac T{1000}+(\alpha+\ln1000)+\beta x$. Solo cambia $\alpha$, que pasa a ser el logaritmo de la tasa por cada mil. $\beta$ compara tasas en la misma unidad, y la unidad se cancela.
:::

## Cuándo no vale
- **Con varianza mucho mayor que la media,** la Poisson simple da intervalos falsamente angostos. Se usa `quasipoisson` o la [[binomial-negativa|binomial negativa]].
- **Con muchos ceros de otro origen,** como quienes nunca fuman, hacen falta dos partes: quién puede tener el hecho y cuántas veces.
- **Si el conteo tiene un tope,** como días de la semana con dolor, va una binomial.
- **En una encuesta con diseño,** se usa `svyglm` con `quasipoisson`.
- **Con distritos muy chicos,** cada tasa por separado salta mucho aunque el modelo esté bien. Mira [[distritos-chicos|las tasas en distritos chicos]].
- **Si casi todos son ceros,** conviene separar quién tiene alguno de cuántos tiene: [[muchos-ceros]].

## En R
```r
d <- data.frame(y = c(120, 180), prog = c(1, 0), pob = c(60000, 60000))
m <- glm(y ~ prog + offset(log(pob)), family = poisson, data = d)
exp(coef(m)["prog"])                                    # 0.667
0.667 * exp(c(-1, 1) * 1.96 * sqrt(1/120 + 1/180))      # 0.53 0.84
0.667 * exp(c(-1, 1) * 1.96 * 2 * sqrt(1/120 + 1/180))  # 0.42 1.06, con dispersion 4
# con un caso por distrito: glm(..., family = quasipoisson)
```

## Para el informe
"La tasa de accidentes fue 33 % menor en los distritos con programa. Como los distritos varían mucho entre sí, el intervalo va de 58 % menos a 6 % más, y no se puede descartar que no haya diferencia."

## Dónde leerlo
<a href="https://bookdown.org/roback/bookdown-BeyondMLR/ch-poissonreg.html" target="_blank" rel="noreferrer">Beyond Multiple Linear Regression</a>, capítulo 4, en inglés: exposición, dispersión y conteos con muchos ceros.

## Explícalo sin mirar
1. Qué quiere decir $e^\beta$.
1. Para qué sirve la exposición.
1. Por qué la precisión depende de los hechos y no de las personas.
1. Qué pasa si se ignora la dispersión.
:::modelo Para qué sirve la exposición.
Un distrito con más gente tiene más accidentes aunque sea igual de seguro. Si comparo conteos, comparo tamaños. La exposición entra al modelo como el logaritmo de la población, con coeficiente fijo en 1. Así lo que se modela es la tasa: accidentes por persona. También sirve para el tiempo, cuando a unos se los observó un año y a otros, tres meses.
- Los conteos crecen con la gente y con el tiempo.
- Entra con coeficiente 1, sin estimarlo.
- Lo que se compara son tasas.
falta | Decir que la población entra como una variable más, con su propio coeficiente.
:::
