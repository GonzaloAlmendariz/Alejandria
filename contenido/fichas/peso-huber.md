---
en: Huber M-estimator
simbolos: []
alias: [estimador de Huber, estimador M, M-estimator, pesos robustos, Huber, promedio con pesos por distancia]
preguntas: ["¿Hay que elegir entre borrar un dato raro y dejarlo?", "¿Qué hace una regresión robusta?"]
respuesta: "Es un promedio que da a cada dato un peso según su distancia al centro. Los cercanos pesan 1 y los lejanos, cada vez menos."
figura: peso-huber
confunde:
  - [media-recortada, "El recorte decide por lugar: dentro o fuera. Huber decide por distancia y nunca borra del todo."]
  - [robusto, "Los errores estándar robustos corrigen el margen. No cambian la estimación ni quitan fuerza a un valor extremo."]
---
## La idea
Borrar un dato raro es una decisión de todo o nada. Huber propuso algo intermedio: **bajar su peso según qué tan lejos está.**
:::anota
$$\text{peso}=\min\left(1,\frac{\n{1}{c}}{\n{2}{|y_i-\hat\mu|}}\right)$$
1 arriba | distancia que se acepta sin castigo
2 abajo | distancia del dato al centro
:::
El centro $\hat\mu$ es el promedio con esos pesos. Como los pesos dependen del centro, y el centro de los pesos, se repite la cuenta: se empieza en la mediana, se calculan pesos, se promedia, y otra vez, hasta que no cambia.

**El límite usual** es $c=1.345$ desviaciones, medidas con la MAD. Con datos normales y sin errores, pierde solo 5 % frente a la media. Con un error grande, el dato casi no cuenta.

La misma idea, con residuos en vez de distancias al centro, da la **regresión robusta.**

## Un ejemplo resuelto
Los gastos de diez hogares inventados: 40, 45, 50, 52, 55, 58, 60, 65, 70 y 405 soles. La mediana es 56.5 y la dispersión según la MAD, 11.12. Entonces $c=1.345\cdot11.12=14.96$.

Al repetir la cuenta, el centro se detiene en **56.9.**

| Dato | Distancia | Peso |
|--:|--:|--:|
| 40 | 16.9 | 0.89 |
| 45 a 70 | menos de 14.96 | 1 |
| 405 | 348.1 | 0.04 |

El 405 aporta al promedio como un hogar que pesa 0.04:
:::anota
$$\frac{\n{1}{14.96}}{\n{2}{348.1}}=0.04$$
1 arriba | distancia aceptada
2 abajo | la del 405
:::
Con la media habría salido 90.

**Los pesos avisan.** Después de ajustar, se listan los datos con peso bajo y se revisan. Es una buena forma de encontrar errores en una regresión con muchas variables.

## Problemas
### Peso de un dato lejano
El centro es 100, la dispersión es 20 y se acepta hasta 1.345 dispersiones. ¿Qué peso recibe un dato de 180?
:::respuesta 0.336 0.002
Correcto.
:::
:::si 2.97
La división va al revés. Ningún dato pesa más de 1.
:::
:::si 0.25
Dividiste la dispersión entre la distancia. Falta el 1.345.
:::
:::pista
$1.345\cdot20=26.9$ y la distancia es 80.
:::
:::solución
$26.9/80=0.336$.
:::
### Tirón de un dato en la media
Un dato con peso bajo multiplica su peso por su distancia al centro. Con $c=26.9$, ¿cuánto tira un dato que está a 1000 del centro?
:::respuesta 26.9 0.05
Correcto. Tira igual que uno que está a 80. El tirón tiene un tope.
:::
:::si 1000
Así tira en la media, sin límite.
:::
:::pista
El peso es $26.9/1000$.
:::
:::solución
$1000\cdot26.9/1000=26.9$. Por eso un solo dato no puede llevarse el resultado.
:::
### Límite muy grande
¿A qué se parece el resultado si se elige un $c$ enorme?
:::opciones
- A la media :: Correcto. Ningún dato queda más lejos que $c$ y todos pesan 1.
- A la mediana :: Eso pasa con un $c$ muy chico.
- A la media recortada :: Con $c$ enorme no se quita ni se baja nada.
:::
:::pista
¿Qué datos estarían a más de $c$?
:::
:::solución
$c$ es una perilla entre la mediana y la media.
:::

## Cuándo no vale
- **En una regresión, el valor raro está en la explicación,** no en el resultado. Huber mira residuos, y ese punto atrae la recta hasta tener un residuo chico. Se revisa con [[influencia]].
- **Los extremos son verdaderos e importan.** Bajarles el peso es dejar de contar a esa gente.
- **La encuesta ya tiene pesos.** Los de Huber no reemplazan a los del diseño. Hay que multiplicarlos y decirlo.

## En R
```r
g <- c(40, 45, 50, 52, 55, 58, 60, 65, 70, 405)
s <- mad(g); u <- median(g)
for (i in 1:50) { p <- pmin(1, 1.345 * s / abs(g - u)); u <- sum(p * g) / sum(p) }
round(u, 1)       # 56.9
round(p, 2)       # 0.89 el primero, 0.04 el último, 1 los demás
# MASS::rlm(y ~ x) hace lo mismo en una regresión
```

## Para el informe
"La estimación usa pesos de Huber (límite de 1.345). Tres de 240 empresas recibieron un peso menor que 0.2 y se listan en el anexo."

## Dónde leerlo
El <a href="https://stat.ethz.ch/Teaching/maechler/R/robust-tutorial/introrobstat_R.pdf" target="_blank" rel="noreferrer">curso de estadística robusta de la ETH de Zúrich</a> muestra cómo cada dato influye en la media, la mediana y el estimador de Huber. En inglés.
