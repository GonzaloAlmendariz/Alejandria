---
en: physical activity questionnaire, MET-minutes
simbolos: [MET]
alias: [actividad física, ipaq, sedentarismo, minutos de ejercicio, met-minutos, inactividad física, deporte en encuestas, IPAQ, physical activity questionnaire]
preguntas: ["¿Cómo mido la actividad física en una encuesta?", "¿Qué son los MET-minutos?"]
respuesta: "Se pregunta cuántos días y minutos se caminó o se hizo esfuerzo en la semana. Cada minuto pesa según lo que cuesta. La gente suele declarar de más."
formula: |
  $$\text{MET-min}=\n{1}{3.3}\,C+\n{2}{4}\,M+\n{3}{8}\,V$$
  1 abajo | minutos caminando en la semana
  2 arriba | minutos de esfuerzo moderado
  3 abajo | minutos de esfuerzo fuerte
  lee | los minutos de la semana, cada uno por lo que cuesta frente a estar en reposo.
figura: actividad-fisica
confunde:
  - [uso-tiempo, "**\"Declaró 900 minutos: hace dos horas de ejercicio al día.\"** Es falso: incluye caminar al paradero y cargar cosas en el trabajo. La otra ficha reconstruye un día entero. Aquí se pregunta de memoria por una semana, y sale más de lo que fue."]
---
## La idea
Media hora de fútbol cansa más que media hora de caminata. Para sumarlas se usa el **MET**: cuántas veces más energía se gasta que estando sentado. Caminar cuenta 3.3, un esfuerzo moderado 4 y uno fuerte 8.

El cuestionario más usado, el IPAQ corto, pregunta por los últimos siete días: cuántos días y cuántos minutos por día de cada tipo.

**Sus reglas de limpieza,** que hay que aplicar para poder compararse:
- Menos de 10 minutos seguidos cuenta como cero.
- Más de 180 minutos al día de un tipo se bajan a 180.
- Si todo suma más de 16 horas al día, se saca a la persona.

**Tres niveles.** El moderado se alcanza, por ejemplo, con cinco días o más y 600 MET-minutos en la semana. El alto, con siete días y 3000.

**Se declara de más.** Una revisión juntó estudios que compararon el IPAQ corto con un aparato puesto en el cuerpo. En cinco, la gente declaró entre 36 y 173 % más. La correlación con aparatos fue baja: de 0.09 a 0.39.

**Sirve para comparar grupos medidos igual.** Para saber cuánto se mueve alguien, se le pone un aparato.

## Un ejemplo resuelto
Son datos inventados. En la semana una persona caminó 30 minutos cinco días, hizo limpieza pesada 40 minutos dos días y jugó fútbol 20 minutos un día.

| | Minutos | Peso | MET-minutos |
|:--|--:|--:|--:|
| Caminata | 150 | 3.3 | 495 |
| Moderado | 80 | 4 | 320 |
| Fuerte | 20 | 8 | 160 |

:::anota
$$495+320+160=\n{1}{975}$$
1 arriba | pasa de 600
:::
**Queda en el nivel moderado.** El fútbol fue el 8 % del tiempo y el 16 % de la energía.

## Problemas
### Suma de una semana
Una persona caminó 20 minutos los siete días e hizo 30 minutos de esfuerzo fuerte dos días. ¿Cuántos MET-minutos son?
:::respuesta 942
Correcto.
:::
:::si 200
Esos son los minutos, sin su peso.
:::
:::si 702
Usaste un solo día de esfuerzo fuerte. Fueron dos.
:::
:::pista
$140\cdot3.3+60\cdot8$.
:::
:::solución
$$462+480=942$$
:::
### Un mozo que camina todo el día
Un mozo declara que camina 5 horas al día, seis días por semana. Con la regla de los 180 minutos, ¿cuántos MET-minutos se anotan?
:::respuesta 3564
Correcto.
:::
:::si 5940
Falta bajar 300 minutos a 180.
:::
:::si 1080
Esos son los minutos. Falta multiplicar por 3.3.
:::
:::pista
$180\cdot6\cdot3.3$.
:::
:::solución
$$1080\cdot3.3=3564$$
:::
### Promedio o mediana
En una encuesta, el promedio es 4200 MET-minutos y la mediana, 1400. ¿Qué se publica?
:::opciones
- La mediana, con los cuartiles :: Correcto. Es lo que pide la guía: unos pocos declaran cifras enormes y arrastran el promedio.
- El promedio, porque usa todos los datos :: Casi nadie se mueve tanto como dice ese número.
- Ninguno, porque la gente exagera :: Se publica, y se dice que es declarado.
:::
:::pista
¿A quién se parece un promedio de 4200 si la mitad está bajo 1400?
:::
:::solución
La primera. También conviene el porcentaje en cada nivel, que se entiende mejor.
:::

## Cuándo no vale
- **Adultos mayores y trabajo de campo.** Quien trabaja la chacra no separa "moderado" de "fuerte". Se usan ejemplos del lugar.
- **La semana elegida fue de fiestas o de lluvia.** El trabajo de campo se reparte en el año.
- **Comparar el IPAQ corto con el largo o con otro cuestionario.** Preguntan distinto y dan niveles distintos.
- **Un programa que enseña a moverse.** Quienes lo recibieron saben qué se espera que contesten.

## En R
```r
met <- function(C, M, V) 3.3 * C + 4 * M + 8 * V
c(met(150, 80, 20), met(140, 0, 60), met(min(300, 180) * 6, 0, 0))      # 975 942 3564
```

## Para el informe
:::anota
"El {1:42 % alcanzó un nivel bajo de actividad física}, {2:según lo declarado en el IPAQ corto}. {3:La mediana fue de 1400 MET-minutos por semana}."
1 arriba | el nivel se entiende mejor
2 abajo | qué cuestionario
3 abajo | mediana, no promedio
:::

## Dónde leerlo
- <a href="https://biobank.ctsu.ox.ac.uk/ukb/ukb/docs/ipaq_analysis.pdf" target="_blank" rel="noreferrer">Guía de cálculo del IPAQ</a>, abierta. Pesos, límites y niveles.
- <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3214824" target="_blank" rel="noreferrer">Revisión sobre la validez del IPAQ corto</a>, abierta. Cuánto se declara de más.
