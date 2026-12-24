---
en: fuzzy regression discontinuity
simbolos: []
alias: [discontinuidad difusa, fuzzy rd, corte difuso, incumplimiento en el corte, filtración, subcobertura, regresión discontinua difusa]
preguntas: ["¿Qué hago si algunos sobre el corte no reciben y otros debajo sí?", "¿Qué es una discontinuidad difusa?"]
respuesta: "Si cruzar el corte solo sube la probabilidad de recibir, divide el salto en el resultado entre el salto en la participación."
formula: |
  $$\tau=\frac{\n{1}{\text{salto en }Y}}{\n{2}{\text{salto en participación}}}$$
  1 arriba | qué cambió por quedar del lado elegible
  2 abajo | cuántos más entraron por eso
  lee | el salto en el resultado, dividido entre el salto en la participación.
figura: filtraciones
calculadora: filtraciones
confunde:
  - [rd, "**\"Si no todos los que pasan el corte entran, el método no sirve.\"** Es falso. Basta con que cruzarlo suba la probabilidad de entrar, y se divide entre ese salto. Si todos cumplen, el salto en participación vale 1 y los dos cálculos coinciden."]
  - [ofrecido, "Es la misma división. Allá la oferta se sortea, y aquí la da el puntaje."]
---
## La idea
En la práctica los cortes casi nunca se cumplen del todo. Hay hogares elegibles que no se inscriben y otros que entran por otra vía. En el corte, la participación no pasa de 0 a 100 %. Pasa, por ejemplo, de 15 a 65 %:
:::anota
$$\n{1}{65\,\%}-\n{2}{15\,\%}=\n{3}{50\,\%}$$
1 arriba | participan, justo encima
2 abajo | justo debajo: entraron por otra vía
3 arriba | entraron por cruzar el corte
:::

Comparar a quienes recibieron con quienes no, cerca del corte, vuelve a traer el sesgo: inscribirse es una decisión. Lo que **no** eligieron es de qué lado del corte quedaron.

Entonces hay dos saltos que no tienen ese sesgo:
- El del resultado: qué cambia por quedar del lado elegible.
- El de la participación: cuántos más entran por eso.

Su cociente es el efecto en quienes entraron **porque** cruzaron el corte. Es el mismo cálculo de [[ofrecido|el efecto de ofrecer y de recibir]], con los mismos supuestos: el corte solo actúa a través del programa, y nadie hace lo contrario de lo que le toca.

## Un ejemplo resuelto
En la Jornada Escolar Completa el corte era de ocho secciones. Al cruzarlo, la participación sube 47.9 puntos. Supón que la nota de matemática sube 0.116 desviaciones.

:::anota
$$\frac{\n{1}{0.116}}{\n{2}{0.479}}=\n{3}{0.24}$$
1 arriba | el efecto de ser elegible
2 abajo | las que entraron por cruzar el corte
3 arriba | el efecto de participar
:::

El 0.24 habla solo de las escuelas que entraron por tener ocho secciones.

Las dos cifras sirven. La primera, para decidir si se mueve el corte. La segunda, para saber qué hace la jornada.

:::cuenta Error del cociente
Si el salto de 0.116 tiene error de 0.04, el de 0.24 tiene cerca de $0.04/0.479=0.084$. Con saltos chicos en participación, el error es enorme.
:::

## Problemas
### Efecto de participar
En el corte, la participación pasa de 15 a 65 % y el ingreso sube 40 soles. ¿Cuál es el efecto de participar?
:::respuesta 80 soles
Correcto.
:::
:::si 61.5
Dividiste entre 65 %. Hay 15 % que ya entraba sin cruzar.
:::
:::si 40
Ese es el efecto de ser elegible.
:::
:::pista
El salto en participación es 0.50.
:::
:::solución
:::anota
$$\frac{\n{1}{40}}{\n{2}{0.65-0.15}}=80$$
1 arriba | soles de más por ser elegible
2 abajo | los que entraron por cruzar
:::
:::
### Elegibles que no se inscribieron
Hay elegibles que no se inscribieron. ¿Qué haces con ellos?
:::opciones
- Los dejo del lado elegible y divido :: Correcto. Quitarlos invalida la comparación en el corte.
- Los paso al grupo de comparación :: Son elegibles que decidieron no entrar. Se parecen poco a los que no podían.
- Los saco :: Del otro lado también hay quienes no se habrían inscrito, y no sabes quiénes son.
:::
:::pista
¿Qué fue lo que nadie eligió?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Si el salto en participación es chico,** el cociente varía mucho, igual que con un [[debil|instrumento débil]].
- **Usa la misma ventana** arriba y abajo.
- **Si el corte cambia algo más que la participación,** como el trato del personal, el cociente sale demasiado grande.

## En R
```r
set.seed(1)                                    # datos inventados: una fila por escuela
base <- data.frame(secciones = sample(2:14, 5000, TRUE))
base$participa <- rbinom(5000, 1, ifelse(base$secciones >= 8, 0.6, 0.121))
base$nota <- 0.24 * base$participa + rnorm(5000, sd = 0.2)

salto <- function(v) coef(lm(v ~ (secciones >= 8) * I(secciones - 8), base))[2]
unname(salto(base$nota) / salto(base$participa))   # 0.27
0.116 / 0.479                                  # 0.24, con los saltos del ejemplo

library(rdrobust)                              # hace la división y calcula su error
rdrobust(base$nota, base$secciones, c = 8, fuzzy = base$participa)
```

## Para el informe
:::anota
"Cruzar el corte elevó la participación en 50 puntos y {1:el ingreso en 40 soles}. El efecto de participar, en quienes entraron por el corte, es de {2:80 soles}."
1 arriba | para decidir si se mueve el corte
2 abajo | para saber qué hace el programa
:::

## Dónde leerlo
La segunda parte de la guía de <a href="https://arxiv.org/abs/2301.08958" target="_blank" rel="noreferrer">Cattaneo, Idrobo y Titiunik</a> trata cortes difusos y puntajes de pocos valores, en inglés.
