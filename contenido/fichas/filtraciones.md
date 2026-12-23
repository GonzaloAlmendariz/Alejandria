---
en: fuzzy regression discontinuity
simbolos: []
alias: [discontinuidad difusa, fuzzy rd, corte difuso, incumplimiento en el corte, filtración, subcobertura, regresión discontinua difusa]
preguntas: ["¿Qué hago si algunos sobre el corte no reciben y otros debajo sí?", "¿Qué es una discontinuidad difusa?"]
respuesta: "Si cruzar la raya solo sube la probabilidad de recibir, divide el salto en el resultado entre el salto en la participación."
formula: '\tau=\frac{\text{salto en }Y}{\text{salto en participación}}'
figura: filtraciones
calculadora: filtraciones
confunde:
  - [ofrecido, "Es la misma división. Allá la oferta se sortea, y aquí la da el puntaje."]
  - [rd, "Si todos cumplen, el salto en participación vale 1 y las dos cuentas coinciden."]
---
## La idea
Los cortes de papel casi nunca se cumplen del todo. Hay hogares elegibles que no se inscriben y otros que entran por otra vía. En la raya, la participación no pasa de 0 a 100 %, sino de 15 a 65 %, por ejemplo.

Comparar a quienes recibieron con quienes no, cerca del corte, vuelve a traer el sesgo: inscribirse es una decisión. Lo que **no** eligieron es de qué lado de la raya cayeron.

Entonces hay dos escalones que sí se pueden creer:
- El del resultado: qué cambia por quedar del lado elegible.
- El de la participación: cuántos más entran por eso.

Su cociente es el efecto en quienes entraron **porque** cruzaron la raya. Es la cuenta de [[ofrecido|lo ofrecido y lo recibido]], con los mismos supuestos: el corte solo actúa a través del programa, y nadie hace lo contrario de lo que le toca.

## Un ejemplo resuelto
En la Jornada Escolar Completa el corte era de ocho secciones. Al cruzarlo, la participación sube 47.9 puntos. Supón que la nota de matemática sube 0.116 desviaciones.

$$\frac{0.116}{0.479}=0.24$$

- **0.116** es el efecto de ser elegible.
- **0.24** es el efecto de participar, en las escuelas que entraron por tener ocho.

Las dos cifras sirven. La primera, para decidir si se mueve el corte. La segunda, para saber qué hace la jornada.

:::cuenta El error también se divide
Si el escalón de 0.116 tiene error de 0.04, el de 0.24 tiene cerca de $0.04/0.479=0.084$. Con saltos chicos en participación, el error explota.
:::

## Problemas
### Dividir
En el corte, la participación pasa de 15 a 65 % y el ingreso sube 40 soles. ¿Cuál es el efecto de participar?
:::respuesta 80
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
$40/0.50=80$.
:::
### ¿Qué comparación está bien?
Hay elegibles que no se inscribieron. ¿Qué haces con ellos?
:::opciones
- Los dejo del lado elegible y divido :: Correcto. Quitarlos rompe la comparación en la raya.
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
- **Si el salto en participación es chico,** el cociente tiembla, igual que con un [[debil|instrumento débil]].
- **Usa la misma ventana** arriba y abajo.
- **Si el corte cambia algo más que la participación,** como el trato del personal, el cociente se infla.

## En R
```r
library(rdrobust)
rdrobust(y, puntaje, c = 8, fuzzy = participa)      # hace la división y su error

salto_y / salto_d                                   # la misma idea, a mano
0.116 / 0.479                                       # 0.24
```

## Para el informe
"Cruzar el corte elevó la participación en 50 puntos y el ingreso en 40 soles. El efecto de participar, en quienes entraron por el corte, es de 80 soles."

## Dónde leerlo
La segunda parte de la guía de <a href="https://arxiv.org/abs/2301.08958" target="_blank" rel="noreferrer">Cattaneo, Idrobo y Titiunik</a> trata cortes difusos y puntajes de pocos valores, en inglés.
