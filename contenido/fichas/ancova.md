---
en: analysis of covariance, ANCOVA, baseline adjustment
simbolos: [ρ, "b", ANCOVA]
alias: [ANCOVA, ajuste por la línea de base, ajuste por la medición inicial, análisis de covarianza, controlar por el valor inicial, valor agregado]
preguntas: ["Hubo sorteo y tengo una medición inicial, ¿comparo los finales o los cambios?", "¿Conviene restar la línea de base o controlarla?"]
respuesta: "Consiste en descontar del resultado final solo la parte que anticipaba la medición inicial. Con sorteo, es más precisa que comparar los finales o los cambios."
formula: |
  $$\frac{V_b}{V_{\text{final}}}=1-2\n{2}{b}\n{1}{\rho}+b^2$$
  1 arriba | correlación entre el inicio y el final
  2 abajo | la parte del inicio que se descuenta
  lee | la varianza que queda al descontar una parte be del inicio, dividida entre la de comparar solo los finales, es uno menos dos veces be por la correlación, más be al cuadrado.
figura: ancova
apuesta:
  p: "Un sorteo, y el gasto de cada hogar antes y después. La correlación entre los dos es 0.3. ¿Qué comparación es menos precisa?"
  o: [La de los cambios, La de los valores finales, La que descuenta una parte del valor inicial]
  x: "Con una correlación menor de 0.5, restar el valor inicial agrega más variación de la que quita."
confunde:
  - [did, "**\"Si hay medición inicial, siempre conviene restarla.\"** Es falso cuando hubo sorteo. Restar completa solo ayuda si la correlación pasa de 0.5, y aun así se pierde precisión frente a ajustar. Sin sorteo la resta cumple otro papel: quitar la diferencia inicial entre los grupos."]
---
## Notación
A cada persona se le mide lo mismo antes, $X$, y después, $Y$. El programa se sorteó.
:::anota
$$\n{1}{Y}-\n{2}{b}\,\n{3}{X}$$
1 arriba | lo que se midió al final
2 abajo | qué parte del inicio se descuenta
3 arriba | lo que se midió antes
:::

- $X,\;Y$ | **La medición inicial y la final** de una persona. |
- $\rho$ | **La correlación entre las dos,** dentro de cada grupo. Con 1, saber el inicio basta para saber el final. |
- $b$ | **Qué parte del valor inicial se descuenta.** Con 0 se comparan los finales. Con 1, los cambios. |
- $n$ | **Cuántas personas hay en cada grupo.** |
- $V_{\text{final}}$ | **La varianza del efecto estimado** al comparar solo los finales. $V_b$ es la que queda al descontar $b$ veces el inicio. |

### Símbolos de fichas anteriores
- $\sigma^2$ | **La varianza de los datos.** Aquí se supone la misma antes y después. |

## Definición y supuestos
El efecto estimado compara, entre los dos grupos, el promedio de $Y-bX$:
:::anota
$$\hat\tau_b=\n{1}{(\bar Y_1-\bar Y_0)}-b\,\n{2}{(\bar X_1-\bar X_0)}$$
1 arriba | la diferencia al final
2 abajo | la diferencia que dejó el sorteo al inicio
:::

1. El programa se **sorteó**. Por eso la diferencia inicial es cero en promedio, y cualquier $b$ da un resultado sin sesgo.
1. Los dos grupos tienen $n$ personas y la misma varianza $\sigma^2$, antes y después.
1. La correlación $\rho$ es la misma en los dos.
1. $b$ se conoce. Al estimarlo con los datos se pierde algo de precisión, muy poco si hay decenas de personas por grupo.

## Teorema
### a. Varianza para cualquier descuento
:::anota
$$V(\hat\tau_b)=\frac{2\sigma^2}n\,\bigl[\n{1}{1}-\n{2}{2b\rho}+\n{3}{b^2}\bigr]$$
1 arriba | lo que varía el final
2 abajo | lo que el inicio ayuda a anticipar
3 arriba | lo que varía el inicio, que ahora también entra
:::
### b. Los finales y los cambios
Con $b=0$ queda $V_{\text{final}}=2\sigma^2/n$. Con $b=1$,
:::anota
$$V_{\text{cambios}}=\n{1}{2(1-\rho)}\;V_{\text{final}}$$
1 arriba | menor que 1 solo si la correlación pasa de 0.5
:::
### c. El mejor descuento
La varianza es mínima con $b=\rho$, y vale
:::anota
$$V_{\text{ajustada}}=(1-\n{1}{\rho^2})\,V_{\text{final}}$$
1 arriba | nunca sale peor que comparar los finales
:::
### d. Los cambios frente al ajuste
:::anota
$$\frac{V_{\text{cambios}}}{V_{\text{ajustada}}}=\frac2{\n{1}{1+\rho}}$$
1 abajo | con correlación cero, los cambios necesitan el doble de gente
:::

## Demostración
**El plan.** Restar $bX$ hace dos cosas: quita la parte del final que se podía anticipar y agrega la variación propia del inicio. La varianza de esa resta es una parábola en $b$. Se escribe como un cuadrado más algo fijo, y el mínimo queda a la vista.

### 1. Varianza de la resta
Para una persona, la varianza de $Y-bX$ junta la de cada parte y dos veces su covarianza:
:::anota
$$V(Y-bX)=\n{1}{\sigma^2}-\n{2}{2b\,\rho\sigma^2}+\n{3}{b^2\sigma^2}$$
1 arriba | la del final
2 abajo | la covarianza es $\rho\sigma^2$
3 arriba | la del inicio, por $b$ al cuadrado
:::
:::usa covarianza b
La varianza de una resta lleva la covarianza con signo menos.
:::
:::cuenta Con correlación de 0.6
Si $\sigma^2=100$ y $b=0.6$, $100-2\cdot0.6\cdot60+0.36\cdot100=64$. Descontar una parte del inicio quitó 36 de cada 100.
:::
### 2. Del individuo al efecto
$\hat\tau_b$ es la diferencia entre dos promedios de $n$ personas cada uno. Cada promedio divide la varianza entre $n$, y las dos se suman:
:::anota
$$V(\hat\tau_b)=\n{1}{\frac2n}\,\sigma^2\,(1-2b\rho+b^2)$$
1 arriba | dos grupos, y $n$ personas en cada uno
:::
**Queda probado (a).** Con $b=0$ queda $2\sigma^2/n$. Con $b=1$ el paréntesis es $2-2\rho$. **Queda probado (b).**
:::cuenta Finales y cambios
Con $\rho=0.3$, los cambios tienen $2\cdot0.7=1.4$ veces la varianza de los finales. Con $\rho=0.8$, $2\cdot0.2=0.4$.
:::
### 3. El mínimo
Suma y resta $\rho^2$ dentro del paréntesis:
:::anota
$$1-2b\rho+b^2=\n{1}{(b-\rho)^2}+\n{2}{1-\rho^2}$$
1 arriba | es cero solo cuando $b=\rho$
2 abajo | no depende de $b$: lo que nunca se puede quitar
:::
Un cuadrado no baja de cero, así que lo mejor es $b=\rho$. **Queda probado (c).**
:::cuenta Con correlación de 0.6
Con $b=0.6$ queda $1-0.36=0.64$. Con $b=0$ sería 1, y con $b=1$, $0.16+0.64=0.8$.
:::
### 4. Cambios contra ajuste
Divide (b) entre (c). La diferencia de cuadrados $1-\rho^2$ se separa en dos factores y uno se cancela:
:::anota
$$\frac{2\n{1}{(1-\rho)}}{\n{2}{(1-\rho)}(1+\rho)}=\frac2{1+\rho}$$
1 arriba | está arriba
2 abajo | y abajo: se cancela
:::
**Queda probado (d).**
:::cuenta Con correlación de 0.25
$2/1.25=1.6$. Comparar cambios necesita 60 % más de gente para la misma precisión.
:::

## Un ejemplo resuelto
Un sorteo con 200 hogares por grupo. El gasto varía con una desviación estándar de 30 soles, y la correlación entre las dos mediciones es 0.5.

- **Finales:** $\sqrt{2\cdot900/200}=3.0$ soles de error estándar.
- **Cambios:** $2(1-0.5)=1$, así que también 3.0. Se pagó otra encuesta y no se ganó nada.
- **Ajuste:** $3.0\cdot\sqrt{1-0.25}=2.6$ soles.

:::anota
$$3.0\cdot\sqrt{1-\n{1}{0.5}^2}=\n{2}{2.6}$$
1 abajo | la correlación
2 arriba | el error estándar después de ajustar
:::
Con el promedio inicial en 100 y 104 soles, y el final en 118 y 113, primero el grupo con programa:
$$\hat\tau=(118-113)-0.5\cdot(100-104)=5+2=7$$
El sorteo dejó al grupo con programa 4 soles más abajo. El ajuste le devuelve la mitad, porque la mitad de esa desventaja se mantiene hasta el final.

## Problemas
### Precisión con una correlación alta
En notas escolares, la correlación entre un año y el siguiente es 0.8. ¿Por cuánto se multiplica el **error estándar** al ajustar por la nota inicial, frente a comparar solo las finales?
:::respuesta 0.6
Correcto. Equivale a tener casi el triple de alumnos.
:::
:::si 0.36 sin-raiz
Ese es el factor de la varianza. El error estándar lleva la raíz.
:::
:::si 0.2
Falta elevar la correlación al cuadrado y sacar la raíz.
:::
:::pista
$1-0.8^2$, y después la raíz.
:::
:::solución
$\sqrt{1-0.64}=\sqrt{0.36}=0.6$. Como $1/0.36\approx2.8$, el ajuste equivale a multiplicar la muestra por 2.8.
:::
### Efecto ajustado
Con programa, el promedio pasó de 50 a 62. Sin él, de 54 a 60. El descuento es $b=0.6$. ¿Cuál es el efecto ajustado?
:::respuesta 4.4
Correcto.
:::
:::si 2
Esa es la diferencia al final, sin descontar que el grupo empezó 4 más abajo.
:::
:::si 6
Esa es la resta de cambios, con $b=1$: descuenta toda la diferencia inicial.
:::
:::si -0.4
El signo se invirtió. La diferencia inicial es $50-54=-4$, y se resta.
:::
:::pista
$(62-60)-0.6\cdot(50-54)$.
:::
:::solución
$2-0.6\cdot(-4)=2+2.4=4.4$. Queda entre los 2 de comparar finales y los 6 de comparar cambios.
:::
### Correlación en que restar deja de convenir
¿Desde qué correlación comparar cambios es más preciso que comparar los finales?
:::respuesta 0.5
Correcto.
:::
:::si 1
Con 1, los cambios no tendrían ninguna variación. La ventaja empieza antes.
:::
:::pista
$2(1-\rho)<1$.
:::
:::solución
$2(1-\rho)<1$ equivale a $\rho>0.5$. El ajuste, en cambio, gana con cualquier correlación distinta de cero.
:::
### Sin sorteo
Un programa eligió a los hogares más pobres. Hay medición inicial y final de participantes y no participantes. ¿El resultado de este ajuste mide el efecto?
:::opciones
- No necesariamente: la diferencia inicial no la dejó el azar :: Correcto. Ajustar con $b=\rho$ descuenta solo una parte de una diferencia que quizá se mantiene completa. Hay que decidir qué supuesto es más creíble.
- Sí, porque es la comparación más precisa :: Es la más precisa cuando no hay sesgo. Aquí el problema es el sesgo.
- Sí, si se usa $b=1$ :: Eso es diferencias en diferencias, y necesita que los dos grupos hubieran cambiado igual.
:::
:::pista
El primer supuesto de la ficha es el sorteo.
:::
:::solución
La primera. Con sorteo, los tres métodos aciertan en promedio y se elige el más preciso. Sin sorteo pueden dar resultados distintos, y no es un asunto de precisión.
:::
### Elección entre más rondas y más hogares
Explica por qué, para un resultado que cambia mucho de un mes a otro en el mismo hogar, dos mediciones al final pueden servir más que una al inicio y una al final.
:::pista
¿Cuánto vale $\rho$ en ese caso?
:::
:::solución
Si $\rho$ es chica, $1-\rho^2$ es casi 1 y la medición inicial aporta poco. Con $\rho=0.2$ baja la varianza solo 4 %. Promediar dos mediciones finales la multiplica por $(1+\rho)/2=0.6$: baja 40 %. Con $\rho=0.8$ ocurre lo contrario: la inicial la deja en 0.36 y promediar dos finales, en 0.9.
:::

## Cuándo no vale
- **Sin sorteo** el ajuste no garantiza nada sobre el sesgo.
- **No se ajusta por algo medido después** de empezar el programa: puede ser parte del efecto. Ve [[malos|malos controles]].
- **Con muchos ajustes y poca gente** se pierde lo ganado. Con 20 personas por grupo, uno o dos datos bastan.
- **Quien falta en la medición inicial** no se descarta. Se le pone un valor fijo y se agrega una indicadora de que faltaba.
- **Con dinero para dos encuestas y resultados que saltan de mes a mes,** puede ser mejor medir dos veces al final: ve [[varias-mediciones|varias mediciones por persona]].
- **Sin sorteo,** ajustar y restar pueden dar resultados opuestos: [[paradoja-lord]].

## En R
```r
set.seed(1)
n <- 400; x <- rnorm(n, 100, 30)
con <- sample(rep(0:1, n / 2))
y <- 50 + 0.5 * x + 5 * con + rnorm(n, 0, 26)
ee <- function(m) summary(m)$coefficients["con", "Std. Error"]
c(final = ee(lm(y ~ con)), cambios = ee(lm(y - x ~ con)), ajuste = ee(lm(y ~ con + x)))
```

## Para el informe
:::anota
"El efecto se estimó comparando los resultados finales, {1:ajustados por la medición inicial}. El ajuste {2:se fijó antes de ver los datos}."
1 arriba | qué se descontó
2 abajo | para que nadie piense que se eligió el mejor número
:::

## Dónde leerlo
- <a href="https://blogs.worldbank.org/en/impactevaluations/why-difference-difference-estimation-still-so-popular-experimental-analysis" target="_blank" rel="noreferrer">Por qué se sigue restando en los experimentos</a>, blog del Banco Mundial, en inglés. Muestra un caso donde los cambios esconden un efecto que el ajuste sí detecta.
- McKenzie, 2012, "Beyond baseline and follow-up", *Journal of Development Economics*. De ahí viene el cociente de (d). No se pudo abrir el artículo: se cita por el blog.

## Explícalo sin mirar
1. Por qué restar el valor inicial puede aumentar el error.
1. Qué quiere decir $b=0$, $b=1$ y $b=\rho$.
1. Por qué el sorteo permite elegir cualquiera de los tres.
1. Cuándo conviene gastar en una ronda final más y no en una inicial.
