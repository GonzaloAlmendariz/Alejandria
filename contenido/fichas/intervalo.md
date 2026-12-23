---
en: confidence interval
simbolos: [IC, CI, z]
alias: [nivel de confianza, rango de confianza, "1.96"]
preguntas: ["¿Cómo explico el 95 % de confianza?", "¿Entre qué valores está el resultado real?"]
respuesta: Es un rango calculado con un método que atrapa el valor verdadero en unas 95 de cada 100 muestras.
formula: '\bar y\pm z\cdot\operatorname{SE}(\bar y)'
figura: redes
calculadora: intervalo
confunde:
  - [error-estandar, "El error estándar es el ingrediente. El intervalo suma y resta unas dos veces ese número."]
---
## La idea
Imagina que lanzas una red alrededor de tu promedio. El valor real está quieto en algún sitio que no ves. Unas redes lo atrapan y otras no. Con 95 % de confianza, si repitieras la encuesta muchas veces, unas 95 de cada 100 redes lo atraparían.

El ancho sale de la montaña de promedios. Si tiene forma de campana, el 95 % de las muestras cae a menos de 1.96 errores estándar del valor real. Y si tu promedio está a menos de 1.96 errores estándar del valor real, el valor real está a menos de 1.96 errores estándar de tu promedio. Eso es todo el truco:
$$P\bigl(|\bar y-\bar y_{\mathcal U}|\le1.96\operatorname{SE}\bigr)\approx0.95$$
El número que multiplica se llama $z$. Es 1.645 para 90 %, 1.96 para 95 % y 2.576 para 99 %. Más confianza pide una red más ancha.

**El 95 % es del método.** El intervalo de tu informe ya lo atrapó o no lo atrapó, y no tienes cómo saberlo.

## Un ejemplo resuelto
En 400 hogares sorteados, el agua cuesta en promedio 52 soles al mes, con error estándar de 1.5.
$$52\pm1.96\cdot1.5=52\pm2.94\;\Rightarrow\;(49.1,\;54.9)$$
Con 99 % el margen sube a $2.576\cdot1.5=3.86$ y el intervalo va de 48.1 a 55.9.

## Problemas
### El límite de arriba
Un promedio de 40 con error estándar de 2.5. ¿Hasta dónde llega por arriba el intervalo del 95 %?
:::respuesta 44.9 0.05
Correcto.
:::
:::si 42.5
Sumaste un solo error estándar. Para 95 % son 1.96.
:::
:::si 35.1
Ese es el límite de abajo.
:::
:::si 46.44
Usaste el 2.576 del 99 %.
:::
:::pista
Suma 1.96 veces el error estándar.
:::
:::solución
$40+1.96\cdot2.5=44.9$.
:::
### ¿Cuál frase es correcta?
Tu intervalo del 95 % para el gasto promedio va de 49 a 55 soles.
:::opciones
- El método que usamos acierta en unas 95 de cada 100 muestras :: Correcto. El porcentaje describe al método.
- Hay 95 % de probabilidad de que el promedio real esté entre 49 y 55 :: Es la lectura más común y no es esta. El promedio real está quieto, y este intervalo ya lo contiene o no.
- El 95 % de los hogares gasta entre 49 y 55 soles :: Eso habla de hogares. El intervalo habla del promedio.
:::
:::pista
¿Qué cambia de una muestra a otra: el valor real o el intervalo?
:::
:::solución
La primera. Para poder decir la segunda hace falta otro marco, el de [[conjugados|un intervalo bayesiano]], que parte de otros supuestos.
:::
### Más confianza, más ancho
¿Por cuánto se multiplica el ancho al pasar de 95 % a 99 % con los mismos datos?
:::respuesta 1.314 0.006
Correcto: 31 % más ancho.
:::
:::si 1.042
Dividiste 99 entre 95. Se comparan los z.
:::
:::pista
Lo único que cambia es $z$.
:::
:::solución
$2.576/1.96\approx1.314$.
:::

## Cuándo no vale
- **Con muestras chicas** el 1.96 se queda corto y se usa la t: [[t-no-z|por qué t y no z]].
- **Con proporciones muy cercanas a 0 o a 100 %** la campana no encaja y el intervalo puede dar valores imposibles.
- **Si la muestra está mal elegida,** todas las redes caen lejos. El intervalo mide el azar del sorteo y no los demás errores.

## En R
```r
m <- 52; ee <- 1.5
m + c(-1, 1) * qnorm(0.975) * ee   # 49.06005 54.93995
```

## Para el informe
"El gasto promedio es de 52 soles (IC 95 %: 49.1 a 54.9)."

## Dónde leerlo
@lohr(2.5), que construye los intervalos a partir de todas las muestras posibles.
