---
en: logarithm, log-linear model, elasticity
simbolos: [ln, log, e]
alias: [logaritmo, logaritmo natural, exponencial, elasticidad, log-log, semilogarítmica, cambio porcentual, puntos logarítmicos, ln del ingreso, media geométrica, transformación logarítmica]
preguntas: ["¿Cómo leo un coeficiente si y está en logaritmo?", "¿Por qué se usa el logaritmo del ingreso?"]
respuesta: "El logaritmo convierte multiplicar en sumar. Un coeficiente chico sobre ln(y) se lee como un cambio en porcentaje."
formula: |
  $$\%\Delta y=100\,(\n{1}{e^{\,b}}-\n{2}{1})\approx\n{3}{100\,b}$$
  1 arriba | por cuánto se multiplica $y$
  2 abajo | quitas lo que ya tenías
  3 arriba | la aproximación, si $b$ es chico
  lee | el porcentaje de cambio es lo que se multiplica, menos uno, por cien.
figura: logaritmo
calculadora: log
confunde:
  - [si-no, "**\"Un coeficiente de 0.50 sobre ln(y) es un aumento de 50 %.\"** Es falso. Es de 65 %, porque $e^{0.50}=1.65$. La lectura directa solo vale con coeficientes chicos. En la logística, el logaritmo es de los momios y no se lee en porcentaje de y."]
---
## La idea
$\ln y$ es el número al que hay que elevar $e\approx2.718$ para obtener $y$. Es útil por una propiedad:

:::anota
$$\ln(\n{1}{ab})=\n{2}{\ln a+\ln b}$$
1 arriba | multiplicar adentro
2 abajo | es sumar afuera
:::

:::anota
$$\n{1}{\ln\frac{1100}{1000}}=\n{2}{\ln\frac{5500}{5000}}=\n{3}{0.095}$$
1 arriba | 100 soles más
2 abajo | 500 soles más
3 arriba | el mismo paso: 10 % en los dos casos
:::

**El logaritmo mide distancias en proporción.** Con ingresos suele ser lo que interesa, y además reduce el peso de los ingresos muy altos.

**Lectura del coeficiente.** Si $\ln y=a+bx$, al subir $x$ en 1 el logaritmo sube $b$. Entonces $y$ se multiplica por $e^b$, y el cambio en porcentaje es exactamente $100(e^b-1)$. Con $b$ chico, $e^b\approx1+b$, y basta leer $100b$.

| Modelo | $x$ sube... | $y$ cambia... |
|---|---|---|
| $y$ con $x$ | en 1 | en $b$ unidades |
| $\ln y$ con $x$ | en 1 | en $100(e^b-1)$ % |
| $y$ con $\ln x$ | 1 % | en cerca de $b/100$ unidades |
| $\ln y$ con $\ln x$ | 1 % | cerca de $b$ %. Es la **elasticidad** |

## Un ejemplo resuelto
En una regresión del logaritmo del ingreso, tener empleo formal lleva un coeficiente de 0.40 y un año más de estudios, 0.08.

- **Estudios:** $e^{0.08}-1=8.3\,\%$. Leer "8 %" está bien.
- **Empleo formal:** leer "40 %" es un error. Es 49 %.
- **Al revés,** perder el empleo formal: $e^{-0.40}-1=-33\,\%$. No es simétrico, porque el porcentaje se toma sobre otra base.

:::anota
$$\n{1}{e^{0.40}}-1=1.49-\n{2}{1}=\n{3}{49\,\%}$$
1 arriba | con empleo formal, el ingreso se multiplica por esto
2 abajo | el ingreso que ya había
3 arriba | lo que se agrega
:::

## Problemas
### Lectura de un coeficiente grande
El coeficiente sobre $\ln y$ es 0.70. ¿De cuántos por ciento es el cambio?
:::respuesta 101.4 0.5 %
Correcto. Se duplica.
:::
:::si 70
Con coeficientes así de grandes, la lectura directa ya no sirve.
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
### Elasticidad del gasto en comida
En una regresión de $\ln$(gasto en comida) con $\ln$(ingreso), el coeficiente es 0.6. Si el ingreso sube 10 %, ¿cuánto sube el gasto en comida, en porcentaje?
:::respuesta 5.9 0.12 %
Correcto. El gasto en comida crece menos que el ingreso.
:::
:::si 10
Eso sería con un coeficiente de 1.
:::
:::si 60
Los dos están en logaritmo: el 0.6 se aplica al 10 %.
:::
:::pista
Con logaritmo en los dos lados, el coeficiente dice qué porcentaje cambia $y$ cuando $x$ cambia 1 %.
:::
:::pista
Aproximado, $0.6\cdot10$. Exacto, $1.1^{0.6}$.
:::
:::solución
:::anota
$$\n{1}{1.1}^{\n{2}{0.6}}=1.0589$$
1 abajo | el ingreso sube 10 %
2 arriba | la elasticidad
:::

Sube 5.9 %.
:::
### Lectura directa del coeficiente
En dos modelos de $\ln(\text{ingreso})$, el coeficiente de un programa es 0.05 y el de otro, 0.70. Leer el coeficiente como porcentaje daría 5 % y 70 %. ¿Dónde es adecuada esa lectura?
:::opciones
- Solo con el 0.05 :: Correcto. El cambio exacto es 5.1 %. Con 0.70, el exacto es 101.4 %, muy lejos de 70 %.
- En los dos :: La lectura directa es una aproximación para coeficientes cercanos a cero.
- Solo con el 0.70 :: Cuanto mayor es el coeficiente, más se aleja la lectura directa.
:::
:::pista
Compara $100\,(e^{b}-1)$ con $100\,b$.
:::
:::solución
$100(e^{0.05}-1)=5.1$ y $100(e^{0.70}-1)=101.4$.
:::

## Cuándo no vale
- **No hay logaritmo de cero.** Si sumas 1 antes de tomarlo, el coeficiente pasa a depender de si mides en soles o en miles.
- **Resume el centro con la media geométrica.** El promedio de los logaritmos lleva a esa media, que es menor que la aritmética. Dos grupos pueden tener el mismo ingreso medio y distinto promedio de logaritmos.
- **"Puntos" y "por ciento" siguen siendo distintos.** Si $y$ ya es un porcentaje, no hace falta logaritmo para hablar de puntos.
- **Deshacer el logaritmo de una predicción no da el promedio.** Falta un factor: [[volver-logaritmo]].
- **Si el logaritmo es nuevo,** qué es y por qué tiene esas reglas está en [[logaritmos]].

## En R
```r
b <- c(0.08, 0.40, 0.70, -0.40)
round(100 * (exp(b) - 1), 1)      # 8.3 49.2 101.4 -33.0

lm(log(ingreso) ~ estudios + formal, base)
```

## Para el informe
:::anota
"Tener empleo formal se asocia con {1:un ingreso 49 % mayor} ({2:coeficiente de 0.40} sobre el logaritmo del ingreso)."
1 arriba | ya pasado a porcentaje
2 abajo | para quien quiera rehacer la cuenta
:::

## Dónde leerlo
@lohr(11.5) usa el logaritmo de otra manera, con respuestas de sí o no.
