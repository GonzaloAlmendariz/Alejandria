---
en: Egger's test
simbolos: []
alias: [prueba de Egger, Egger test, asimetría del embudo, funnel plot asymmetry, regresión de Egger, efectos de estudios pequeños, small-study effects]
preguntas: ["¿El embudo está torcido o me lo parece?", "Los estudios chicos dan más efecto. ¿Es sospechoso?"]
respuesta: "Comprueba con una recta si los estudios chicos dan efectos mayores que los grandes. Si es así, faltan estudios o los chicos son distintos."
figura: prueba-egger
confunde:
  - [sesgo-publicacion, "Allí se explica por qué faltan estudios y se mira el embudo. Aquí se mide cuánto está torcido."]
  - [corregir-embudo, "Allí se intenta estimar el efecto sin ese problema. Aquí solo se detecta."]
---
## La idea
Si no falta ningún estudio, los chicos se equivocan hacia los dos lados por igual. Si los que salieron mal no se publicaron, los chicos que quedan están inflados.

**La prueba de Egger** pone en una recta el efecto de cada estudio dividido entre su error, contra la precisión, que es uno entre el error:
:::anota
$$\frac{y_i}{\text{EE}_i}=\n{1}{a}+\n{2}{b}\cdot\frac{1}{\text{EE}_i}$$
1 arriba | la torcedura
2 abajo | efecto con un estudio enorme
:::

Sin asimetría, $a$ es 0. Si es positivo, por cada unidad que crece el error estándar, el efecto sube $a$ unidades.

**Un embudo torcido no siempre es sesgo de publicación.** Los estudios chicos pueden tener programas mejor aplicados, participantes con más necesidad, o peor calidad. También puede ser azar.

## Un ejemplo resuelto
Cinco estudios inventados. Son pocos: están para seguir la cuenta.

| Error estándar | 0.10 | 0.20 | 0.30 | 0.40 | 0.50 |
|:--|--:|--:|--:|--:|--:|
| Efecto | 0.14 | 0.30 | 0.36 | 0.50 | 0.60 |
| Precisión | 10 | 5 | 3.33 | 2.5 | 2 |
| Efecto entre error | 1.4 | 1.5 | 1.2 | 1.25 | 1.2 |

El efecto crece con el error en cada paso. La recta da $a=1.19$ y $b=0.03$.

**Lectura:** el estudio más grande daría 0.03 de efecto, y casi todo lo que se ve en los chicos viene de la torcedura. El promedio con pesos es 0.21, bastante más.

## Problemas
### Efecto que predice la recta
En la prueba de Egger, $a=1.5$ y $b=0.05$. ¿Qué efecto se espera en un estudio con error estándar de 0.2?
:::respuesta 0.35 0.001
Correcto.
:::
:::si 0.05
Ese es el efecto de un estudio sin error.
:::
:::pista
Multiplica toda la recta por el error estándar: $y=a\cdot\text{EE}+b$.
:::
:::solución
$1.5\cdot0.2+0.05=0.35$. Con error de 0.4 sería 0.65.
:::
### Significancia de la torcedura
La prueba da $a=1.8$ con error estándar de 0.6. ¿Cuál es el valor t?
:::respuesta 3 0.01
Correcto.
:::
:::si 1.08
Se divide, no se multiplica.
:::
:::pista
La estimación entre su error.
:::
:::solución
$1.8/0.6=3$. Con unos veinte estudios es una asimetría clara. Falta averiguar de qué viene.
:::
### Prueba con seis estudios
Un metaanálisis de seis estudios da $p=0.40$ en la prueba de Egger. El informe dice: "no hay sesgo de publicación". ¿Qué le corriges?
:::opciones
- Con seis estudios la prueba casi no detecta nada; se dice que no se pudo evaluar :: Correcto. La recomendación habitual es no usarla con menos de diez.
- Nada, porque el valor p es mayor que 0.05 :: No encontrar algo con una prueba que casi no detecta no es evidencia.
- Que falta agregar los estudios que no se publicaron :: Sería ideal. Buscarlos es otro paso, y no arregla la frase.
:::
:::pista
¿Cuántos puntos tiene la recta?
:::
:::solución
Se escribe cuántos estudios hubo y que no alcanzan para la prueba.
:::

## Cuándo no vale
- **Con menos de diez estudios.**
- **Si todos los estudios tienen un tamaño parecido,** no hay recta que ajustar.
- **Con razones de momios,** el efecto y su error están relacionados por construcción, y la prueba da alarmas falsas. Hay versiones para ese caso.
- **Si los efectos cambian mucho entre lugares,** el embudo se ve torcido por otras razones.

## En R
```r
ee <- c(.10, .20, .30, .40, .50); y <- c(.14, .30, .36, .50, .60)
coef(lm(I(y / ee) ~ I(1 / ee)))          # 1.19 y 0.03
sum(y / ee^2) / sum(1 / ee^2)            # 0.21
# library(metafor); regtest(rma(y, sei = ee), model = "lm")
```

## Para el informe
"Los estudios chicos dieron efectos mayores que los grandes (prueba de Egger, $a=1.8$, $p<0.01$, 22 estudios). Puede deberse a estudios que no se publicaron, y el promedio debe leerse como un máximo."

## Dónde leerlo
La <a href="https://doing-meta.guide/pub-bias" target="_blank" rel="noreferrer">guía de Harrer y otros</a> trata el embudo, la prueba y sus límites. En inglés.
