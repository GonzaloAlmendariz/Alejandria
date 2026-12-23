---
en: logarithm, log-linear model, elasticity
simbolos: [ln, log, e]
alias: [logaritmo, logaritmo natural, exponencial, elasticidad, log-log, semilogarítmica, cambio porcentual, puntos logarítmicos, ln del ingreso, media geométrica, transformación logarítmica]
preguntas: ["¿Cómo leo un coeficiente si y está en logaritmo?", "¿Por qué se usa el logaritmo del ingreso?"]
respuesta: "El logaritmo convierte multiplicar en sumar. Un coeficiente chico sobre ln(y) se lee como un cambio en porcentaje."
formula: '\%\Delta y=100\,(e^{\,b}-1)\approx100\,b'
figura: logaritmo
calculadora: log
confunde:
  - [si-no, "Allá el logaritmo es de los momios, no de la respuesta. No se lee en porcentaje de y."]
---
## La idea
$\ln y$ es el número al que hay que elevar $e\approx2.718$ para obtener $y$. Lo que lo hace útil es una sola propiedad:
$$\ln(ab)=\ln a+\ln b$$

Pasar de 1000 a 1100 y de 5000 a 5500 son dos subidas del 10 %. En soles son 100 y 500. En logaritmos son lo mismo: $\ln1.1=0.095$ en los dos casos. **El logaritmo mide distancias en proporción.** Con ingresos suele ser lo que interesa, y además recoge la cola larga de los más ricos.

**De dónde sale la lectura.** Si $\ln y=a+bx$, al subir $x$ en 1 el logaritmo sube $b$. Entonces $y$ se multiplica por $e^b$, y el cambio en porcentaje es exactamente $100(e^b-1)$. Con $b$ chico, $e^b\approx1+b$, y basta leer $100b$.

| Modelo | $x$ sube... | $y$ cambia... |
|---|---|---|
| $y$ con $x$ | en 1 | en $b$ unidades |
| $\ln y$ con $x$ | en 1 | en $100(e^b-1)$ % |
| $y$ con $\ln x$ | 1 % | en cerca de $b/100$ unidades |
| $\ln y$ con $\ln x$ | 1 % | cerca de $b$ %. Es la **elasticidad** |

## Un ejemplo resuelto
En una regresión del logaritmo del ingreso, tener empleo formal lleva un coeficiente de 0.40 y un año más de estudios, 0.08.

- **Estudios:** $e^{0.08}-1=8.3\,\%$. Leer "8 %" está bien.
- **Empleo formal:** $e^{0.40}-1=49\,\%$. Leer "40 %" ya no.
- **Al revés,** perder el empleo formal: $e^{-0.40}-1=-33\,\%$. No es simétrico, porque el porcentaje se toma sobre otra base.

## Problemas
### Un coeficiente grande
El coeficiente sobre $\ln y$ es 0.70. ¿De cuántos por ciento es el cambio?
:::respuesta 101.4 0.5
Correcto. Se duplica.
:::
:::si 70
Con coeficientes así de grandes, la lectura directa falla.
:::
:::si 201.4
Eso es $e^b$ en porcentaje. Falta restar 1.
:::
:::pista
$100(e^{0.7}-1)$.
:::
:::solución
$e^{0.7}=2.014$, o sea, 101 % más.
:::
### Elasticidad
En una regresión de $\ln$(gasto en comida) con $\ln$(ingreso), el coeficiente es 0.6. Si el ingreso sube 10 %, ¿cuánto sube el gasto en comida, en porcentaje?
:::respuesta 5.9 0.12
Correcto. El gasto en comida crece menos que el ingreso.
:::
:::si 10
Eso sería con un coeficiente de 1.
:::
:::si 60
Los dos están en logaritmo: el 0.6 se aplica al 10 %.
:::
:::pista
Aproximado, $0.6\cdot10$. Exacto, $1.1^{0.6}$.
:::
:::solución
$1.1^{0.6}=1.0589$: 5.9 %.
:::

## Cuándo no vale
- **No hay logaritmo de cero.** Sumar 1 antes de tomarlo parece inocente, y el coeficiente termina dependiendo de si mides en soles o en miles.
- **Habla del centro en proporción.** El promedio de los logaritmos da la media geométrica, que es menor que la media. Dos grupos pueden tener el mismo ingreso medio y distinto promedio de logaritmos.
- **"Puntos" y "por ciento" siguen siendo distintos.** Si $y$ ya es un porcentaje, no hace falta logaritmo para hablar de puntos.

## En R
```r
b <- c(0.08, 0.40, 0.70, -0.40)
round(100 * (exp(b) - 1), 1)      # 8.3 49.2 101.4 -33.0

lm(log(ingreso) ~ estudios + formal, base)
```

## Para el informe
"Tener empleo formal se asocia con un ingreso 49 % mayor (coeficiente de 0.40 sobre el logaritmo del ingreso)."

## Dónde leerlo
@lohr(11.5) usa el logaritmo de otra manera, con respuestas de sí o no.
