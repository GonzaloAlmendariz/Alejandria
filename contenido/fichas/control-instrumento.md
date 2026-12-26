---
en: bias amplification
simbolos: []
alias: [amplificación del sesgo, bias amplification, controlar un instrumento, Z-bias, variable que solo explica la participación]
preguntas: ["¿Controlo todo lo que explica quién participa?", "¿Por qué empeoró al agregar un control?"]
respuesta: "Una variable que solo explica quién participa no quita sesgo. Si queda una causa común sin medir, controlarla agranda el error y ensancha el margen."
figura: control-instrumento
confunde:
  - [iv, "Es la misma variable, usada de otra forma. Como instrumento ayuda. Como control, estorba."]
  - [debil, "Allí el problema es un instrumento con poca fuerza. Aquí, mientras más fuerza tiene, más daña al controlarlo."]
---
## La idea
La distancia al centro influye en quién va a la capacitación y no en su empleo por ningún otro camino. Parece un buen control, porque predice muy bien quién participa.

**Quita justo la parte buena.** Parte de la gente fue porque vive cerca, y eso es casi un sorteo. Al fijar la distancia, solo queda la participación que depende de otras cosas, como las ganas que nadie midió.

Con todo en desviaciones, si la causa común sin medir aporta un sesgo de $s$ y la variable explica la participación con $a$:
:::anota
$$\text{sesgo al controlarla}=\frac{\n{1}{s}}{\n{2}{1-a^2}}$$
1 arriba | el que ya había
2 abajo | lo que queda de variación
:::
El margen también crece, porque queda menos variación en la causa.

**Las que conviene agregar son las que predicen el resultado.** Si son causa común, quitan sesgo. Si no lo son, achican el margen.

## Un ejemplo resuelto
Las ganas llevan a capacitarse (0.4) y a conseguir empleo (0.5). El sesgo sin medirlas es $0.4\cdot0.5=0.20$.

| Lo que explica la distancia, $a$ | Sesgo al controlarla |
|--:|--:|
| 0 | 0.20 |
| 0.3 | 0.22 |
| 0.6 | 0.31 |
| 0.8 | 0.56 |

Con 0.6, el sesgo crece más de la mitad:
:::anota
$$\frac{\n{1}{0.20}}{1-\n{2}{0.36}}=0.31$$
1 arriba | ganas sin medir
2 abajo | $0.6^2$
:::
En simulaciones con relaciones más débiles, el aumento suele ser chico. Es un problema menor que dejar fuera una causa común de verdad.

## Problemas
### Sesgo agrandado
El sesgo es 0.10. Se controla una variable que explica la participación con 0.5 y no influye en el resultado. ¿Cuánto queda?
:::respuesta 0.133 0.001
Correcto.
:::
:::si 0.1
El sesgo no se queda igual: hay menos variación buena en la causa.
:::
:::si 0.075
Multiplicaste. Se divide, y el sesgo crece.
:::
:::pista
$0.10/(1-0.25)$.
:::
:::solución
$0.10/0.75=0.133$.
:::
### Margen más ancho
Con $a=0.6$, el error del coeficiente se divide entre $\sqrt{1-a^2}$. ¿Por cuánto se multiplica?
:::respuesta 1.25 0.001
Correcto. Es como perder más de un tercio de la muestra.
:::
:::si 1.56
Falta la raíz.
:::
:::pista
$\sqrt{0.64}=0.8$.
:::
:::solución
$1/0.8=1.25$.
:::
### Variables para el puntaje de participación
Se arma un modelo de quién participa en un programa. ¿Qué variables conviene poner?
:::opciones
- Las que influyen en el resultado, expliquen o no la participación :: Correcto. Quitan sesgo o achican el margen.
- Las que mejor predicen la participación, sin mirar el resultado :: Las que solo explican la participación agrandan el error.
- Todas las de la base :: Pueden entrar instrumentos y consecuencias.
:::
:::pista
¿Para qué se arma ese modelo: para adivinar quién fue, o para comparar?
:::
:::solución
Un modelo que adivina perfecto quién participa no deja a nadie con quién comparar.
:::

## Cuándo no vale
- **No queda ninguna causa común sin medir.** Entonces no hay sesgo que agrandar. Solo se pierde precisión.
- **La variable también influye en el resultado.** Es causa común y se controla.
- **Se usa como instrumento.** Para eso sirve mucho: [[iv]].

## En R
```r
a <- c(0, 0.3, 0.6, 0.8); round(0.20 / (1 - a^2), 2)       # 0.20, 0.22, 0.31 y 0.56
set.seed(1); n <- 1e6; u <- rnorm(n); z <- rnorm(n)
x <- 0.6 * z + 0.4 * u + sqrt(1 - 0.36 - 0.16) * rnorm(n)
y <- 0.5 * u + sqrt(0.75) * rnorm(n)                       # x no tiene ningún efecto
round(c(coef(lm(y ~ x))[2], coef(lm(y ~ x + z))[2]), 2)    # 0.20 y 0.31
```

## Para el informe
"La distancia al centro no se incluyó como control. Explica la asistencia y no tiene un camino propio hacia el empleo, así que incluirla agrandaría el error."

## Dónde leerlo
Un <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3254160" target="_blank" rel="noreferrer">estudio de Jessica Myers y otros</a> midió con simulaciones cuánto daña esto. Concluye que importa más no dejar fuera causas comunes. En inglés.
