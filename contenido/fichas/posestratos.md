---
en: variance of the post-stratified mean
simbolos: ["Wₕ"]
alias: [estratificar después, postestratos, error de la posestratificación, estratos después de la encuesta, post-stratification variance]
preguntas: ["¿Es igual estratificar antes que ajustar después?", "¿Cuánto error agrego por ajustar al final?"]
respuesta: "Es ajustar la muestra a grupos conocidos cuando ya terminó el campo. Da casi el mismo error que estratificar antes, más un término chico."
formula: |
  $$V\approx\n{1}{\frac{\sum W_hS_h^2}{n}}+\n{2}{\frac{\sum(1-W_h)S_h^2}{n^2}}$$
  1 arriba | lo que daría un reparto proporcional
  2 abajo | por no decidir cuántos salen de cada grupo
  lee | la varianza de estratificar antes, más un término que baja mucho más rápido.
figura: posestratos
confunde:
  - [estratos, "**\"Si no se estratificó antes del campo, ya se perdió la ganancia.\"** Es falso: con más de 20 entrevistas por grupo se recupera casi toda. En la otra ficha tú decides cuántas van a cada grupo. Aquí lo decide el azar."]
---
## La idea
Una encuesta telefónica marca números al azar. No se sabe quién vive en la ciudad y quién en el campo hasta que contesta. No se podía estratificar. Pero el censo dice que el 60 % vive en la ciudad.

**Se calcula el promedio de cada grupo y se juntan con las partes del censo:**
$$\bar y_{\text{pos}}=0.6\,\bar y_{\text{ciudad}}+0.4\,\bar y_{\text{campo}}$$
Si salieron pocos de la ciudad, ya no importa. La diferencia entre los grupos deja de contar como error.

**Lo que cuesta hacerlo tarde.** Al estratificar antes, tú fijas cuántas entrevistas van a cada grupo. Al ajustar después, el azar puede dejar un grupo con pocas. Ese es el segundo término. $W_h$ es la parte de cada grupo en la población y $S_h^2$, su varianza por dentro.

**Es chico.** Si los grupos varían igual por dentro, el segundo término es el primero multiplicado por $(H-1)/n$, con $H$ grupos. Con 2 grupos y 100 entrevistas, 1 %.

En una simulación publicada, con 15 observaciones y tres grupos, la varianza fue 3.48 estratificando antes, 4.40 ajustando después y 7.33 sin usar los grupos. Con 30 fue 2.44, 2.56 y 5.13.

## Un ejemplo resuelto
Son datos inventados. En la ciudad se gastan 50 soles por semana en transporte y en el campo 100. Dentro de cada grupo la desviación estándar es 20. Se entrevista a 100 personas.
:::anota
$$V\approx\frac{\n{1}{0.6\cdot400+0.4\cdot400}}{100}+\frac{\n{2}{0.4\cdot400+0.6\cdot400}}{100^2}=4+0.04$$
1 arriba | cada grupo pesa lo que es
2 arriba | cada grupo pesa lo que le falta
:::
El error estándar es 2.01. Sin ajustar sería 3.16, porque la diferencia entre grupos agrega $0.6\cdot0.4\cdot50^2=600$ a la varianza de cada persona.

**En una muestra concreta.** Contestaron 45 de la ciudad y 55 del campo. Sin ajustar da 77.5 soles. Con el ajuste, 70, que es el valor real si los promedios de cada grupo salieron bien.

**Con 10 entrevistas,** el segundo término ya es 4 contra 40.

## Problemas
### Peso de cada grupo
De 100 entrevistas, 50 son de jóvenes. En la población son el 60 %. Si todos pesaban 1, ¿cuánto pesa ahora cada joven?
:::respuesta 1.2
Correcto. Deben valer por 60 y son 50.
:::
:::si 0.83
Lo dividiste al revés. Faltan jóvenes, así que su peso sube.
:::
:::si 0.6
Esa es su parte en la población.
:::
:::pista
60 entre 50.
:::
:::solución
$$\frac{0.60\cdot100}{50}=1.2$$
Los demás pesan $40/50=0.8$.
:::
### Promedio ajustado
Los hogares con auto son el 30 % y gastan 40 en transporte público. Los demás gastan 60. En la muestra salió la mitad de cada uno. ¿Cuál es el promedio ajustado?
:::respuesta 54
Correcto.
:::
:::si 50
Ese es el promedio de la muestra, sin ajustar.
:::
:::si 46
Cambiaste las partes: el 30 % son los que tienen auto.
:::
:::pista
$0.3\cdot40+0.7\cdot60$.
:::
:::solución
$$0.3\cdot40+0.7\cdot60=54$$
:::
### Grupo con tres entrevistas
Se ajusta por región, y en una solo contestaron 3 personas de 400. La región es el 5 % del país. ¿Qué conviene hacer?
:::opciones
- Juntarla con una región parecida antes de ajustar :: Correcto. Tres personas pasarían a valer por 20, y el promedio de la región depende de ellas.
- Ajustar igual, porque no hay sesgo :: El error sube mucho, y la fórmula deja de servir con grupos tan chicos.
- Quitar la región :: Entonces la encuesta ya no describe al país.
:::
:::pista
¿A cuántas personas representaría cada una?
:::
:::solución
La primera. Una guía frecuente es no usar grupos con menos de 20 entrevistas.
:::

## Cuándo no vale
- **El total del censo es viejo o mide otra cosa.** El ajuste lleva la muestra a un número equivocado.
- **Los grupos se parecen.** Si ciudad y campo gastan igual, no se gana nada y se agrega el segundo término.
- **Unos contestan menos que otros.** Ajustar corrige la diferencia entre grupos. Si dentro de cada grupo contestan los distintos, el sesgo queda: [[no-responde|falta de respuesta]].
- **Los grupos se eligen mirando el resultado.** Se escogen antes, por lo que se sabe de la población.
- **Hay varias variables a la vez.** Se usa [[calibracion|calibración]].

## En R
```r
W <- c(.6, .4); S2 <- c(400, 400)
v <- function(n) c(antes = sum(W * S2) / n, de_mas = sum((1 - W) * S2) / n^2)
v(100); v(10)                                          # 4 y 0.04; 40 y 4
set.seed(1)
r <- replicate(20000, { g <- rbinom(1, 100, .6); a <- rnorm(1, 50, 20 / sqrt(g))
  b <- rnorm(1, 100, 20 / sqrt(100 - g)); c(sum(W * c(a, b)), (g * a + (100 - g) * b) / 100) })
round(apply(r, 1, sd), 1)                              # 2.0 3.2
```

## Para el informe
:::anota
"La muestra {1:no se estratificó en el campo}. Los resultados se {2:ajustaron por área y sexo según el censo de 2017}. {3:El margen de error ya incluye ese ajuste}."
1 arriba | el diseño real
2 abajo | variables y fuente
3 abajo | el programa tiene que saber del ajuste
:::

## Dónde leerlo
- @lohr(4.4) trata la posestratificación.
- <a href="https://trobinj.github.io/stat422/lecture-09-19-2025.html" target="_blank" rel="noreferrer">Clase abierta sobre posestratificación</a>, en inglés. Las dos partes de la varianza y la simulación de arriba.
