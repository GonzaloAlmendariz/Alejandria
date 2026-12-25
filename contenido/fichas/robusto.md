---
en: heteroskedasticity-robust standard error, sandwich estimator
simbolos: [HC, "σᵢ²"]
alias: [error robusto, errores robustos, robust, heterocedasticidad, heteroskedasticity, homocedasticidad, huber white, eicker white, sándwich, hc1, hc2, hc3, vce robust, estimatr, lm_robust, varianza del error]
preguntas: ["¿Cuándo uso errores robustos?", "¿Qué pasa si un grupo es más disperso que otro?"]
respuesta: "La fórmula común supone que todos se dispersan igual alrededor de la recta. La robusta usa la dispersión que ve en cada caso."
formula: |
  $$\widehat{\operatorname{EE}}(b)=\frac{\sqrt{\sum u_i^2\n{1}{e_i^2}}}{\n{2}{\sum u_i^2}}$$
  1 arriba | cuánto se apartó de la recta este caso, no el promedio
  2 abajo | cuánto varía $x$ en total
  lee | cada caso aporta lo que él se apartó, y más si su $x$ está en una punta.
figura: abanico
calculadora: robusto
apuesta:
  p: "Un grupo de 40 personas es tres veces más disperso que otro de 360. No hay diferencia real entre los dos. Con el error común, ¿cada cuánto anuncias una diferencia que no existe?"
  o: [El 36 % de las veces, El 5 %, El 1 %]
  x: "El error común mezcla las dos dispersiones y sale menos de la mitad de lo que debía."
confunde:
  - [agrupados, "**\"Con el error robusto ya se consideran las aulas.\"** Es falso. El robusto admite dispersiones distintas, pero supone que los casos de un aula no se parecen. Para eso está el error agrupado."]
  - [error-estandar, "Es la misma idea, aplicada a una pendiente."]
---
## Notación
:::anota
$$\n{1}{\sigma}_{\n{2}{i}}^2$$
1 arriba | sigma: cuánto se dispersa
2 abajo | la $i$: cada caso puede tener la suya
:::

- $Y_i=\alpha+\beta x_i+\varepsilon_i$ | **El modelo.** |
- $u_i=x_i-\bar x$ | **La distancia de $x$ a su promedio.** |
- $\sigma_i^2=V(\varepsilon_i)$ | **Cuánto se dispersa el caso $i$.** Puede ser distinta para cada uno. | $1$ y $9$
- $e_i$ | **El residuo** de la regresión. |
- $n_1,\;n_0$ | **Tamaños de dos grupos,** cuando $x$ vale 1 o 0. | $40$ y $360$
- $\sigma_1^2,\;\sigma_0^2$ | **La varianza dentro de cada grupo.** | $9$ y $1$
- $\bar\sigma^2$ | **El promedio de las $\sigma_i^2$.** | $1.8$
- $p$ | **La parte de los casos que está en el grupo 1,** $n_1/n$. | $0.10$
- $s_1^2,\;s_0^2$ | **La varianza de cada grupo en tu muestra.** |

### Símbolos de fichas anteriores
- $\varepsilon_i$ | **El error del caso $i$:** lo que el modelo no explica. |
- $b$ | **La pendiente calculada** con tus datos. Estima $\beta$. |
- $x_i,\;n$ | **El valor de $x$ en cada caso y cuántos casos hay.** | $n=400$

## Definición y supuestos
1. $E(\varepsilon_i)=0$ para cada caso, con las $x$ dadas.
1. Los $\varepsilon_i$ de casos distintos no están correlacionados.

El **error común** agrega un tercero: todas las $\sigma_i^2$ son iguales. Cuando son distintas hay **heterocedasticidad** (*heteroskedasticity*). El **robusto** la admite.

## Teorema
### a. Varianza de la pendiente
:::anota
$$V(b)=\frac{\sum u_i^2\n{1}{\sigma_i^2}}{\n{2}{\bigl(\sum u_i^2\bigr)^2}}$$
1 arriba | la dispersión de cada caso
2 abajo | si $x$ varía más, la pendiente varía menos
:::

Si todas las $\sigma_i^2$ son iguales, queda $\sigma^2/\sum u_i^2$.
### b. Dos grupos
Si $x$ vale 0 o 1,

:::anota
$$V(b)=\frac{\sigma_1^2}{\n{1}{n_1}}+\frac{\sigma_0^2}{\n{2}{n_0}}$$
1 abajo | el grupo 1, entre los suyos
2 abajo | el grupo 0, entre los suyos
:::

La fórmula común apunta a

:::anota
$$\bar\sigma^2\Bigl(\frac1{n_1}+\frac1{n_0}\Bigr)=\frac{\sigma_1^2}{\n{1}{n_0}}+\frac{\sigma_0^2}{\n{2}{n_1}}$$
1 abajo | el grupo 1, entre los del otro
2 abajo | y el otro, entre los del 1
:::

### c. Error robusto
Reemplaza $\sigma_i^2$ por $e_i^2$. Con dos grupos da
$$\frac{n_1-1}{n_1}\cdot\frac{s_1^2}{n_1}+\frac{n_0-1}{n_0}\cdot\frac{s_0^2}{n_0}$$

## Demostración
**El plan.** La pendiente es una suma de errores con pesos fijos, y la varianza de una suma así se calcula sin suponer que todos se dispersan igual. Eso da (a). Con dos grupos las sumas se pueden hacer completas, y ahí aparece la falla de la fórmula común: intercambia los tamaños de los grupos.

### 1. Pendiente como suma ponderada
:::anota
$$b=\frac{\sum u_iY_i}{\sum u_i^2}=\beta+\n{1}{\frac{\sum u_i\varepsilon_i}{\sum u_i^2}}$$
1 abajo | el error: términos de azar con pesos fijos
:::

porque $\sum u_i=0$ y $\sum u_ix_i=\sum u_i^2$.
:::usa recta a
La fórmula de $b$.
:::
:::cuenta Tres casos
Con $u=-1,0,1$ y errores 1, $-2$ y 3, la pendiente sale $\tfrac{-1+0+3}2=1$ por encima de $\beta$.
:::
### 2. Varianza de la suma
Los $\varepsilon_i$ no se correlacionan. La varianza de una suma con pesos fijos es la suma de pesos al cuadrado por varianzas. **Queda probado (a).**
:::usa varianzas b
Constantes al cuadrado, y sin covarianzas.
:::
:::cuenta Tres casos
Si sus desviaciones son 1, 1 y 3, la varianza de $b$ es $\dfrac{1\cdot1+0\cdot1+1\cdot9}{2^2}=2.5$.
:::
:::nota Casos con más influencia
$u_i^2$ es grande en los extremos de $x$. Si los más dispersos están ahí, el error común subestima. Si están en el centro, sobrestima.
:::
### 3. Dos grupos
Llama $p=n_1/n$. $u$ vale $1-p=n_0/n$ en el grupo 1 y $-p=-n_1/n$ en el otro. Entonces

:::anota
$$\sum u_i^2=\n{1}{n_1\frac{n_0^2}{n^2}}+\n{2}{n_0\frac{n_1^2}{n^2}}=\n{3}{\frac{n_1n_0}n}$$
1 arriba | grupo 1: son $n_1$, a distancia $n_0/n$
2 abajo | grupo 0: son $n_0$, a distancia $n_1/n$
3 arriba | porque $n_0+n_1=n$
:::

$$\sum u_i^2\sigma_i^2=\frac{n_1n_0^2\sigma_1^2+n_0n_1^2\sigma_0^2}{n^2}$$
Divide lo segundo entre el cuadrado de lo primero: $\dfrac{\sigma_1^2}{n_1}+\dfrac{\sigma_0^2}{n_0}$.
:::cuenta 40 y 360
$\sum u_i^2=40\cdot0.9^2+360\cdot0.1^2=32.4+3.6=36$. Es lo mismo que $40\cdot360/400$.
:::
### 4. Tamaños intercambiados
La fórmula común usa la varianza promedio, $\bar\sigma^2=\tfrac{n_1\sigma_1^2+n_0\sigma_0^2}n$, por $\tfrac n{n_1n_0}$:

:::anota
$$\frac{\n{1}{n_1\sigma_1^2}+n_0\sigma_0^2}{n_1n_0}=\frac{\sigma_1^2}{\n{2}{n_0}}+\frac{\sigma_0^2}{n_1}$$
1 arriba | esta $n_1$ se cancela con la de abajo
2 abajo | y queda la del otro grupo
:::

**Queda probado (b).** La fórmula común divide la varianza de cada grupo entre el tamaño **del otro**. Si los grupos son del mismo tamaño, da igual.
:::cuenta 40 y 360
Verdadera: $\tfrac9{40}+\tfrac1{360}=0.228$, error 0.48. Común: $\tfrac9{360}+\tfrac1{40}=0.05$, error 0.22.
:::
### 5. Error robusto con dos grupos
Los residuos son $Y_i$ menos el promedio de su grupo, y sus cuadrados suman $(n_g-1)s_g^2$ en cada uno. Repite el paso 3 con esas sumas en lugar de $n_g\sigma_g^2$. **Queda probado (c).**
:::cuenta 40 casos
Con $s_1=3$, el robusto usa $\tfrac{39\cdot9}{40^2}=0.219$. Sin el factor sería $\tfrac9{40}=0.225$.
:::
:::nota Corrección para muestras chicas
El factor $\tfrac{n_g-1}{n_g}$ hace que el robusto subestime un poco. Las versiones HC1, HC2 y HC3 lo corrigen. Con dos grupos, HC2 da exactamente $s_1^2/n_1+s_0^2/n_0$.
:::

## Un ejemplo resuelto
Un piloto con 50 beneficiarios y 450 no beneficiarios. El ahorro mensual tiene desviación de 200 entre los primeros y de 80 entre los demás. La diferencia es de 60 soles.

:::anota
$$\text{Común: }\sqrt{\frac{200^2}{\n{1}{450}}+\frac{80^2}{\n{2}{50}}}=\sqrt{88.9+128}=14.7$$
1 abajo | los muy dispersos, entre los que son muchos
2 abajo | y los de poca dispersión, entre los que son pocos
:::

El cociente $60/14.7$ es 4.1, un resultado que parece muy claro.

:::anota
$$\text{Robusto: }\sqrt{\frac{200^2}{\n{1}{50}}+\frac{80^2}{450}}=\sqrt{\n{2}{800}+14.2}=28.5$$
1 abajo | cada grupo, con su propio tamaño
2 arriba | casi toda la varianza viene del grupo chico
:::

El cociente es 2.1. Hay efecto, con un intervalo del doble de ancho: de 4 a 116 soles.

La diferencia de 60 no cambió. **El coeficiente es el mismo. Cambia su error estándar.**

## Problemas
### Grupo chico con menor dispersión
Ahora el grupo chico es el menos disperso: 40 personas con desviación de 1 y 360 con desviación de 3. ¿Cuál es el error estándar verdadero de la diferencia?
:::respuesta 0.224 0.001
Correcto. El común diría 0.48: esta vez sobrestima.
:::
:::si 0.477
Ese es el común. Divide cada varianza entre el tamaño de su propio grupo.
:::
:::pista
$\tfrac1{40}+\tfrac9{360}$.
:::
:::solución
:::anota
$$\sqrt{\n{1}{\tfrac1{40}}+\n{2}{\tfrac9{360}}}=\sqrt{0.025+0.025}=0.224$$
1 arriba | pocos, y poco dispersos
2 abajo | muchos, y dispersos
:::
:::
### Grupos del mismo tamaño
Dos grupos de 200, con desviaciones de 1 y 3. ¿Por cuánto se equivoca la fórmula común?
:::respuesta 0
Correcto. Con tamaños iguales, intercambiarlos no cambia la suma.
:::
:::pista
Compara las dos sumas de (b).
:::
:::solución
$\tfrac9{200}+\tfrac1{200}$ en las dos. Es una buena razón para diseñar grupos parejos.
:::
### Error robusto con tres hogares
$x=1,2,3$ y los residuos son $1,-2,1$. ¿Cuánto vale el error robusto de la pendiente, sin correcciones?
:::respuesta 0.707 0.003
Correcto. Con tres casos no es confiable, pero la cuenta es la misma con tres mil.
:::
:::si 0.5 sin-raiz
Falta la raíz.
:::
:::pista
$u=-1,0,1$. Arriba, $1\cdot1+0\cdot4+1\cdot1$.
:::
:::solución
$\sqrt2/2=0.707$.
:::
### Programa asignado por aula
Tu base son 1000 alumnos de 40 aulas, y el programa se asignó por aula. ¿Basta con el error robusto?
:::opciones
- No, los alumnos de un aula se parecen :: Correcto. Por eso falla el supuesto 2. Hay que agrupar por aula.
- Sí, para eso es robusto :: Solo es robusto a dispersiones distintas.
- Sí, porque son 1000 :: Con 40 asignaciones, lo que cuenta es el número de aulas.
:::
:::pista
¿Los $\varepsilon$ de dos compañeros están correlacionados?
:::
:::solución
La primera. Es el tema del [[agrupados|capítulo que sigue]].
:::
### Respuesta de sí o no
Si $y$ es de sí o no, ¿puede ser igual la varianza para todos cuando $x$ sí cambia la probabilidad?
:::pista
La varianza de un sí o no es $p(1-p)$.
:::
:::solución
Solo en un caso: cuando las dos probabilidades suman 1, como 0.3 y 0.7. En general cambia con $x$. Por eso, en una regresión lineal con respuesta de sí o no, el error robusto es el punto de partida.
:::

## Cuándo no vale
- **No corrige el coeficiente.** Si falta una variable, el sesgo sigue.
- **Con pocos casos en un grupo** también se queda corto. Usa HC2 o HC3 y la t con los grados de libertad que da el programa.
- **Donde no hay acuerdo.** Algunos autores leen una gran diferencia entre los dos errores como señal de un modelo mal planteado. Otros responden que en mínimos cuadrados nadie supuso dispersión pareja y que esa diferencia es normal. En los dos casos conviene dibujar los residuos.
- **Si se sabe cuán preciso es cada punto,** se puede ganar precisión con pesos: [[varianza-desigual]].

## En R
```r
library(estimatr)
set.seed(1)                                    # datos inventados: usa tu base, con x e y
base <- data.frame(x = runif(200, 1, 10))
base$y <- 5 + 2 * base$x + rnorm(200, sd = base$x)

lm_robust(y ~ x, data = base)                  # HC2 por defecto
lm_robust(y ~ x, data = base, se_type = "HC3")

u <- base$x - mean(base$x)                     # a mano, sin el ajuste de HC2
e <- resid(lm(y ~ x, data = base))
sqrt(sum(u^2 * e^2)) / sum(u^2)
```

## Para el informe
:::anota
"Se reportan errores estándar {1:robustos a dispersión desigual} ({2:HC2})."
1 arriba | no supone que todos se dispersan igual
2 abajo | cuál de las versiones
:::

## De vuelta a Lohr
@lohr(11.2) no supone dispersión pareja: calcula el error de la regresión a partir de cómo se sorteó la muestra. Con sorteo simple y pocos casos respecto de la población, el resultado se parece mucho a este.

## Explícalo sin mirar
1. Qué supone la fórmula común que la robusta no pide.
1. Por qué la común acierta con dos grupos del mismo tamaño.
1. Qué error no corrige.
1. En cuál de tus comparaciones un grupo es más disperso.
