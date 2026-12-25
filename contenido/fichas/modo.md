---
en: mode and interviewer effects
simbolos: ["ρ"]
alias: [modo de encuesta, efecto del encuestador, encuestador, encuesta telefónica, encuesta web, presencial, CATI, CAPI, CAWI, autoaplicada, interviewer effect, mode effect, carga por encuestador]
preguntas: ["¿Puedo comparar una encuesta presencial con una por internet?", "¿Cuántas entrevistas le doy a cada encuestador?"]
respuesta: "La misma pregunta da respuestas distintas según quién la haga y por qué medio. El encuestador agrega varianza y el modo suele agregar sesgo."
formula: |
  $$\n{1}{\text{deff}_{\text{enc}}}=1+\n{2}{(m-1)}\,\n{3}{\rho_e}$$
  1 arriba | por cuánto se multiplica la varianza
  2 abajo | las otras entrevistas del mismo encuestador
  3 arriba | cuánto se parecen sus respuestas
  lee | mientras más entrevistas junta una persona, más pesa su manera de preguntar.
figura: modo
calculadora: deff
confunde:
  - [deff, "**\"Una entrevista más aporta lo mismo, la haga quien la haga.\"** Es falso. Las respuestas que recoge una misma persona se parecen, y repetir encuestador aporta menos. La cuenta es la del efecto de diseño, con quien pregunta en lugar del barrio."]
---
## La idea
**El encuestador.** Uno repregunta y otro no. Con uno la gente se siente en confianza y con otro, incómoda. Las respuestas que recoge una misma persona se parecen un poco entre sí, y esa correlación $\rho_e$ actúa igual que la de los vecinos. Una revisión cita promedios de 0.031 en encuestas cara a cara y 0.009 por teléfono, con estudios bastante por encima.

Parece poco. Pero un encuestador suele hacer muchas más entrevistas que las que se hacen en una manzana, y el efecto crece con $m-1$.

**El modo.** Frente a otra persona, la gente declara menos lo que le da vergüenza y más lo que la hace quedar bien. En una pantalla, elige más las primeras opciones de una lista. Por teléfono, las últimas que oyó. Esas diferencias son sesgos, y no bajan con más casos.

Además, el modo cambia **quién** contesta. Si comparas una encuesta por internet con una presencial, ves las dos cosas juntas. Para separarlas hay que sortear el modo entre personas comparables.

## Un ejemplo resuelto
Dos mil entrevistas, con 50 encuestadores que hacen 40 cada uno y $\rho_e=0.03$:

:::anota
$$1+\n{1}{39}\cdot\n{2}{0.03}=2.17\qquad\frac{\n{3}{2000}}{2.17}\approx\n{4}{922}$$
1 arriba | las otras 39 del encuestador
2 abajo | un parecido muy bajo
3 arriba | las que hiciste
4 abajo | las que valen
:::

Con 100 encuestadores que hacen 20, el efecto es 1.57 y equivalen a 1274. Contratar y capacitar a más gente puede servir más que hacer más entrevistas.

## Problemas
### Operadores telefónicos
Diez operadores hacen 150 llamadas completas cada uno, con $\rho_e=0.009$. ¿Cuál es el efecto de diseño por operador?
:::respuesta 2.341 0.01
Correcto. Una correlación muy baja, multiplicada por muchas llamadas.
:::
:::si 1.009 vecinos
Falta multiplicar por los otros 149.
:::
:::pista
Cada llamada se parece a las otras del mismo operador. ¿Cuántas son?
:::
:::pista
$1+149\cdot0.009$.
:::
:::solución
:::anota
$$1+\n{1}{149}\cdot\n{2}{0.009}=2.34\qquad\frac{1500}{2.34}\approx\n{3}{641}$$
1 arriba | las otras llamadas del mismo operador
2 abajo | menos que cara a cara
3 arriba | lo que valen las 1500
:::
:::
### Consumo de alcohol en 2024 y 2026
En 2024 preguntaste cara a cara y 8 % dijo que consume alcohol todos los días. En 2026 pasaste a internet y sale 14 %. ¿Qué puedes concluir?
:::opciones
- No se separa el consumo del modo :: Correcto. Además, pueden haber contestado personas distintas.
- El consumo subió 6 puntos :: Es posible, pero en una pantalla también se confiesa más.
- La encuesta de 2024 estaba mal hecha :: Las dos tienen sus sesgos. El problema es compararlas.
:::
:::pista
¿Cuántas cosas cambiaron a la vez?
:::
:::solución
La primera. Lo mejor es un año con los dos modos, asignados por sorteo.
:::

## Cuándo no vale
- **Si cada encuestador trabaja una sola zona,** no se puede separar su efecto del efecto del barrio.
- **La correlación cambia con la pregunta.** Es mayor en las abiertas y en las que piden interpretar.
- **Dentro de un mismo modo también cambia la respuesta** según el [[orden-preguntas|orden de las preguntas]] y las [[escalas|opciones que se ofrecen]].

## En R
```r
library(lme4)
m <- lmer(y ~ 1 + (1 | encuestador), data = base)
v <- as.data.frame(VarCorr(m))$vcov
v[1] / sum(v)                         # correlación del encuestador
1 + (40 - 1) * 0.03                   # 2.17
```

## Para el informe
:::anota
"Participaron 50 encuestadores, {1:con un máximo de 40 entrevistas cada uno}. Las entrevistas fueron presenciales, y {2:las preguntas sensibles se contestaron en la tableta} sin que el encuestador viera la respuesta."
1 arriba | limita el efecto del encuestador
2 abajo | evita decirlo en voz alta
:::

## Dónde leerlo
- @lohr(16.3) trata medición y encuestadores.
- La revisión con los promedios citados está en <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC2805402" target="_blank" rel="noreferrer">PubMed Central</a>, en inglés.
