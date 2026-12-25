---
en: multiple rounds, more T
simbolos: [ρ, "m", "r", "n"]
alias: [varias mediciones, varias rondas de seguimiento, más rondas, medir varias veces, more T in experiments, multiple follow-ups, McKenzie]
preguntas: ["¿Es mejor encuestar a más gente o más veces a la misma?", "¿Me salto la línea de base y hago dos seguimientos?", "¿Cuántas rondas de medición necesito?"]
respuesta: "Al medir varias veces a las mismas personas y promediar, se cancela parte de lo que varía de un mes a otro. Ayuda más cuanto menos se parecen las mediciones."
formula: |
  $$V=\frac{2\sigma^2}{n}\Bigl[\n{1}{\frac{1+(r-1)\rho}{r}}-\n{2}{\frac{m\rho^2}{1+(m-1)\rho}}\Bigr]$$
  1 arriba | promediar los seguimientos
  2 abajo | lo que quitan las mediciones iniciales
  lee | la varianza del efecto es dos sigma cuadrado entre ene, por la varianza de promediar erre seguimientos menos lo que descuentan las eme mediciones iniciales.
figura: varias-mediciones
apuesta:
  p: "Hay dinero para dos encuestas por hogar, con sorteo. Las ganancias de un mes a otro casi no se parecen. ¿Qué diseño da menos error?"
  o: [Una antes y una después, Las dos después, Da lo mismo]
  x: "Si el pasado dice poco sobre el futuro, la encuesta inicial ayuda poco. Dos seguimientos promediados quitan más ruido."
confunde:
  - [ancova, "**\"Con sorteo, la línea de base siempre mejora la precisión, así que nunca se omite.\"** Es falso con presupuesto fijo. Mejora frente a no hacer nada más. Frente a otro seguimiento, solo gana si la correlación pasa de 0.5."]
  - [icc, "Allí se parecen las personas de un mismo grupo. Aquí se parecen las mediciones de una misma persona. La cuenta es la misma."]
---
## Notación
A las bodegas de un sorteo se les pregunta su ganancia varias veces.
:::anota
$$\n{1}{\bar Y_i}-b\,\n{2}{\bar X_i}$$
1 arriba | promedio de los seguimientos de la bodega $i$
2 abajo | promedio de sus mediciones iniciales
:::

- $m$ | **Cuántas mediciones hay antes** del programa. |
- $r$ | **Cuántos seguimientos hay después.** |
- $\rho$ | **La correlación entre dos mediciones cualesquiera** de la misma persona. |
- $n$ | **Cuántas personas hay en cada grupo.** |
- $b$ | **Qué parte del promedio inicial se descuenta.** |

### Símbolos de fichas anteriores
- $\sigma^2$ | **La varianza de una medición.** Aquí es la misma en todas las rondas. |

## Definición y supuestos
El efecto estimado compara, entre los dos grupos, el promedio de $\bar Y_i-b\bar X_i$:
:::anota
$$\hat\tau_b=\n{1}{(\bar Y_1-\bar Y_0)}-b\,\n{2}{(\bar X_1-\bar X_0)}$$
1 arriba | la diferencia después
2 abajo | la diferencia de antes, cero en promedio
:::

1. El programa se sorteó, con $n$ personas por grupo.
1. Todas las mediciones tienen varianza $\sigma^2$.
1. La correlación entre dos rondas es $\rho$, sin importar cuánto tiempo haya entre ellas.
1. El efecto es el mismo en todos los seguimientos.
1. $b$ se conoce, como en [[ancova|el ajuste por la medición inicial]].

## Teorema
### a. Solo seguimientos
:::anota
$$V_{\text{final}}=\frac{2\sigma^2}{n}\cdot\n{1}{\frac{1+(r-1)\rho}{r}}$$
1 arriba | baja al medir más, pero no de $\rho$
:::
### b. Resta de antes y después
:::anota
$$V_{\text{cambios}}=\frac{2\sigma^2}{n}\,\n{1}{(1-\rho)}\Bigl(\n{2}{\frac1r+\frac1m}\Bigr)$$
1 arriba | lo que no se parece entre rondas
2 abajo | manda el lado con menos mediciones
:::
### c. Con el mejor descuento
:::anota
$$V_{\text{ajustada}}=\frac{2\sigma^2}{n}\Bigl[\frac{1+(r-1)\rho}{r}-\n{1}{\frac{m\rho^2}{1+(m-1)\rho}}\Bigr]$$
1 arriba | nunca es negativo: medir antes no perjudica
:::
### d. Dos encuestas por persona
Dos seguimientos sin medición inicial dan menos error que una antes y una después, con ajuste, si y solo si $\rho<0.5$.

## Demostración
**El plan.** Una persona aporta un promedio de rondas. Se calcula su varianza y su covarianza con el promedio inicial. Todo lo demás es la misma cuenta del ajuste con una sola medición, con esos dos números en lugar de 1 y $\rho$.

### 1. Varianza de un promedio de rondas
Al sumar $r$ mediciones hay $r$ varianzas y $r(r-1)$ covarianzas iguales a $\rho\sigma^2$. Se divide entre $r^2$:
:::anota
$$A=\frac{\n{1}{r}+\n{2}{r(r-1)\rho}}{r^2}=\frac{1+(r-1)\rho}{r}$$
1 arriba | una varianza por ronda
2 abajo | cada par de rondas, contado dos veces
:::
Falta multiplicar por $\sigma^2$. La diferencia entre dos grupos de $n$ personas multiplica por $2/n$. **Queda probado (a).** Para las $m$ mediciones iniciales la cuenta es igual: $B=(1+(m-1)\rho)/m$.
:::cuenta Tres seguimientos con correlación de 0.3
$A=(1+2\cdot0.3)/3=0.533$. Con uno solo sería 1.
:::
### 2. Covarianza entre los dos promedios
Cualquier medición de antes con cualquiera de después tiene covarianza $\rho\sigma^2$. El promedio de números iguales es ese número:
:::anota
$$\operatorname{Cov}(\bar Y_i,\bar X_i)=\frac{\n{1}{r\,m}\,\rho\sigma^2}{\n{2}{r\,m}}=\rho\sigma^2$$
1 arriba | todos los pares posibles
2 abajo | los dos divisores
:::
:::cuenta Con cualquier número de rondas
Con correlación de 0.3 y varianza 1, la covarianza es 0.3.
:::
### 3. Varianza para cualquier descuento
Se abre el cuadrado, como en una resta con peso:
:::anota
$$V(\hat\tau_b)=\frac{2\sigma^2}{n}\bigl[\n{1}{A}-\n{2}{2b\rho}+\n{3}{b^2B}\bigr]$$
1 arriba | los seguimientos
2 abajo | lo que se anticipa
3 arriba | el ruido de las mediciones iniciales
:::
:::usa ancova a
Con $r=m=1$, $A=B=1$ y queda la fórmula de una sola medición.
:::
Con $b=1$ queda $A+B-2\rho$. Como $A=\rho+(1-\rho)/r$ y $B=\rho+(1-\rho)/m$, las $\rho$ se cancelan y queda $(1-\rho)(1/r+1/m)$. **Queda probado (b).**
:::cuenta Una antes y tres después, con correlación de 0.3
$0.7\cdot(1/3+1)=0.933$. Es peor que comparar solo los seguimientos, 0.533.
:::
### 4. El mejor descuento
$A-2b\rho+b^2B$ es una parábola en $b$. Su punto más bajo está en $b=\rho/B$:
:::anota
$$A-2\frac{\rho^2}{B}+\frac{\rho^2}{B}=A-\n{1}{\frac{\rho^2}{B}}$$
1 arriba | $B$ está abajo: con más mediciones iniciales, resta más
:::
Se reemplaza $B$ y sale $m\rho^2/(1+(m-1)\rho)$. **Queda probado (c).**
:::cuenta Una antes y tres después, con correlación de 0.3
$0.533-0.09=0.443$.
:::
### 5. Dos encuestas por persona
Dos después: $(1+\rho)/2$. Una y una, con ajuste: $1-\rho^2=(1+\rho)(1-\rho)$. Se divide entre $1+\rho$, que es positivo:
:::anota
$$\n{1}{\tfrac12}<\n{2}{1-\rho}\iff\rho<0.5$$
1 arriba | las dos después
2 abajo | una antes y una después
:::
**Queda probado (d).**
:::cuenta Con correlación de 0.3
$0.65$ frente a $0.91$. Dos seguimientos dan 29 % menos varianza.
:::

## Un ejemplo resuelto
Un sorteo con 400 bodegas por grupo. La ganancia mensual tiene desviación estándar de 1000 soles y correlación de $0.3$ entre meses. Datos inventados. El error de una sola medición final es $1000\sqrt{2/400}=70.7$ soles.

| Mediciones | Se compara | Factor | Error estándar |
|:--|:--|--:|--:|
| 1 después | Finales | 1 | 70.7 |
| 1 antes y 1 después | Cambios | 1.4 | 83.7 |
| 1 antes y 1 después | Con ajuste | 0.91 | 67.5 |
| 2 después | Promedio | 0.65 | 57.0 |
| 1 antes y 3 después | Con ajuste | 0.443 | 47.1 |

Las filas 2, 3 y 4 cuestan parecido: dos encuestas por bodega. La diferencia entre elegir bien y mal equivale a más del doble de bodegas, porque $1.4/0.65=2.15$.

## Problemas
### Tres seguimientos
Una medición tiene varianza 100 y la correlación entre rondas es de 0.1. ¿Cuál es la varianza del promedio de 3 seguimientos de una persona?
:::respuesta 40
Correcto.
:::
:::si 33.33
Dividiste entre 3 como si las rondas no se parecieran en nada.
:::
:::si 43.33
Son dos las otras rondas de cada una, no tres.
:::
:::pista
$100\cdot(1+2\cdot0.1)/3$.
:::
:::solución
$100\cdot1.2/3=40$.
:::
### Factor con ajuste
La correlación entre rondas es de 0.5. Hay 1 medición antes y 2 después. ¿Cuánto vale el factor que multiplica a la varianza de una sola medición final, con el mejor descuento?
:::respuesta 0.5
Correcto. Equivale a tener el doble de personas.
:::
:::si 0.75
Eso logran los dos seguimientos solos. Falta descontar lo que anticipa la medición inicial.
:::
:::si 0.25
La correlación va al cuadrado: se resta 0.25 y no 0.5.
:::
:::pista
$(1+0.5)/2-0.5^2$.
:::
:::solución
$0.75-0.25=0.5$.
:::
### El límite de medir más
La correlación entre rondas es de 0.6. ¿A qué valor se acerca el factor $(1+(r-1)\rho)/r$ si se mide muchísimas veces después, sin medir antes?
:::respuesta 0.6
Correcto. Lo que distingue a una persona de otra no se va por medirla más.
:::
:::si 0
Eso pasaría si las rondas no se parecieran en nada.
:::
:::si 0.4
Esa es la parte que sí se cancela.
:::
:::pista
Separa la fracción: $\rho+(1-\rho)/r$.
:::
:::solución
$0.6+0.4/r$. Con $r$ muy grande, el segundo término desaparece y queda 0.6.
:::
### Puntajes de una prueba
En un sorteo se mide lectura. La correlación entre dos pruebas del mismo alumno es de 0.8 y alcanza para dos pruebas por alumno. ¿Qué conviene?
:::opciones
- Una antes y una después, con ajuste :: Correcto. El factor es $1-0.64=0.36$, frente a $0.9$ con dos después.
- Dos después :: Con una correlación tan alta, la segunda prueba repite casi lo mismo que la primera.
- Una sola después, con el doble de alumnos :: El factor sería 0.5. Es mejor que dos después, pero no que ajustar.
:::
:::pista
Compara $1-\rho^2$, $(1+\rho)/2$ y $1/2$.
:::
:::solución
La primera. Los resultados estables, como una prueba o la talla, se aprovechan mejor con una medición inicial. Los que saltan de mes a mes, como la ganancia, con varios seguimientos.
:::
### Sin línea de base
Explica qué se pierde, además de precisión, si se omite la medición inicial.
:::pista
Piensa en qué se muestra para convencer de que el sorteo salió bien.
:::
:::solución
No se puede mostrar que los grupos eran parecidos, ni saber cómo eran quienes se fueron del estudio, ni ver el efecto según la situación inicial. Tampoco queda un plan si el sorteo no se respeta y hay que restar los cambios. Por eso muchas veces se mide antes algo breve y se guardan las rondas para después.
:::

## Cuándo no vale
- **Si el efecto cambia con el tiempo,** el promedio de los seguimientos mezcla el efecto a tres meses con el de un año. Puede ser lo que se busca, y se dice.
- **La correlación baja con la distancia.** Dos meses seguidos se parecen más que dos separados por un año. La fórmula sirve para planificar, con la correlación promedio.
- **Sin sorteo,** la diferencia inicial no es cero en promedio y la medición de antes cumple otro papel: ve [[did|diferencias en diferencias]].
- **Preguntar mucho cansa** y puede cambiar la conducta. También cuesta volver a encontrar a la gente.

## En R
```r
factor_v <- function(rho, antes, despues) {
  a <- (1 + (despues - 1) * rho) / despues
  if (antes == 0) a else a - antes * rho^2 / (1 + (antes - 1) * rho)
}
ee <- function(...) 1000 * sqrt(2 / 400 * factor_v(...))
round(c(una = ee(0.3, 0, 1), base_y_final = ee(0.3, 1, 1), dos_finales = ee(0.3, 0, 2), una_y_tres = ee(0.3, 1, 3)), 1)
```

## Para el informe
:::anota
"Como la ganancia cambia mucho de un mes a otro ({1:correlación de 0.3}), se harán tres seguimientos mensuales. Con las mismas 800 bodegas, el error baja de {2:67.5 a 47.1 soles}."
1 arriba | de una encuesta anterior o del piloto
2 abajo | frente a un solo seguimiento con ajuste
:::

## Dónde leerlo
- David McKenzie, <a href="https://blogs.worldbank.org/en/impactevaluations/collecting-more-rounds-of-data-to-boost-power-the-new-stuff" target="_blank" rel="noreferrer">Collecting more rounds of data to boost power</a>, blog del Banco Mundial, en inglés. Resume su artículo de 2012 y sus advertencias. El artículo completo no se leyó para esta ficha: las fórmulas se demuestran aquí.
- <a href="https://blogs.worldbank.org/en/impactevaluations/why-difference-difference-estimation-still-so-popular-experimental-analysis" target="_blank" rel="noreferrer">Why is difference-in-difference estimation still so popular in experimental analysis?</a>, del mismo blog, en inglés, sobre restar o ajustar.

## Explícalo sin mirar
1. Por qué medir muchas veces no lleva el error a cero.
1. Cuándo conviene omitir la medición inicial.
1. Qué resultados piden varias rondas y cuáles una línea de base.
1. Por qué restar los cambios puede ser peor que ignorar el inicio.
