---
en: interactive voice response survey, IVR
simbolos: []
alias: [llamada grabada, encuesta con voz grabada, encuesta robotizada, marque uno, contestador interactivo, IVR, interactive voice response, robocall survey]
preguntas: ["¿Sirve una encuesta con voz grabada?", "¿Es mejor una llamada grabada o una con encuestador?"]
respuesta: "Es una llamada donde una grabación pregunta y la persona contesta con las teclas. Cuesta poco, pero contesta poca gente, y falta más quien tiene menos estudios."
formula: |
  $$c=\frac{\n{1}{F}+\n{2}{m\cdot l}}{\n{3}{m\cdot r}}$$
  1 arriba | lo que cuesta prepararla
  2 arriba | llamadas por su precio
  3 abajo | llamadas que terminan
  lee | el costo de cada entrevista es el fijo más las llamadas por su precio, entre las llamadas que terminan.
figura: voz-automatica
confunde:
  - [encuesta-telefonica, "**\"Es una encuesta telefónica, da los mismos datos.\"** Es falso: sin una persona que convenza, contesta mucha menos gente y otra. En la otra ficha se ve cómo se sortean los números. Aquí, qué cambia al quitar al encuestador."]
---
## La idea
"Si tiene agua todo el día, marque 1. Si solo tiene por horas, marque 2." **No hace falta saber leer, tener internet ni un celular moderno.** Y se puede grabar en varias lenguas.

**Lo que se pierde es la persona que convence.** En Burkina Faso se sorteó cómo entrevistar a 1766 mujeres con celular. En un grupo la encuestadora hacía toda la entrevista. En el otro presentaba el estudio y pasaba la llamada a la grabación:

| | Encuestadora | Grabación |
|:--|--:|--:|
| Respuesta | 50.3 % | 19.8 % |
| Cortó después de aceptar | 1.9 % | 23.2 % |

Además, las que completaron con la grabación tenían más estudios.

**Y faltan los de siempre, más que antes.** En Nigeria se comparó una encuesta con voz grabada con la encuesta oficial de hogares:

| De cada 100 que contestaron | Voz grabada | En hogares |
|:--|--:|--:|
| Mujeres | 28 | 53 |
| Sin escuela | 8 | 39 |
| De zona rural | 24 | 57 |

**Los pesos no lo arreglaron.** En la elección de 2015 votó cerca del 32 %. En la encuesta grabada dijo haber votado cerca del 68 %, y con pesos, el 72 %. Pesar más a la gente sin escuela no ayuda si las pocas que contestaron son las más interesadas en participar.

**Dónde rinde bien:** avisos y preguntas cortas a personas que ya dieron su número, como pacientes, alumnos o beneficiarios.

## Un ejemplo resuelto
Son datos inventados. Preparar y grabar la encuesta cuesta 4000 soles. Cada número marcado cuesta 0.20 y termina el 2.5 %. Se necesitan 1000 entrevistas.

:::anota
$$m=\frac{1000}{\n{1}{0.025}}=40\,000\qquad\frac{\n{2}{4000}+\n{3}{8000}}{1000}=12$$
1 abajo | terminan 25 de cada mil
2 arriba | preparar
3 arriba | llamar
:::
**Son 12 soles por entrevista.** Con encuestadores a 28 soles cada una, serían 28 000 en total contra 12 000.

**El ahorro crece con el tamaño.** Para 200 entrevistas, la grabada cuesta $(4000+1600)/200=28$: lo mismo que con encuestador.

**Reglas que sostienen la llamada:**

- Menos de cinco minutos y una idea por pregunta.
- Primero la opción y después la tecla: "si está de acuerdo, marque 1".
- Tres o cuatro opciones. Nadie recuerda siete de oído.
- Decir quién llama y cuánto dura en los primeros diez segundos.

## Problemas
### Números por marcar
Termina el 4 % de las llamadas y se necesitan 600 entrevistas. ¿Cuántos números hay que marcar?
:::respuesta 15000
Correcto.
:::
:::si 24
Multiplicaste. Con 24 llamadas no salen 600 entrevistas.
:::
:::si 624
Sumaste el 4 %. Aquí el 4 % es lo que queda, no lo que se agrega.
:::
:::pista
$600/0.04$.
:::
:::solución
$$\frac{600}{0.04}=15\,000$$
:::
### Costo por entrevista
Preparar cuesta 3000 soles. Se marcan 20 000 números a 0.15 cada uno y termina el 3 %. ¿Cuántos soles cuesta cada entrevista?
:::respuesta 10
Correcto.
:::
:::si 5
Olvidaste los 3000 de preparación.
:::
:::si 0.3
Dividiste entre los números marcados. Se divide entre las entrevistas.
:::
:::pista
Gasto: $3000+3000$. Entrevistas: 600.
:::
:::solución
$$\frac{3000+20\,000\cdot0.15}{600}=10$$
:::
### Medio para una encuesta
Un ministerio quiere saber cuánta gente del campo tiene agua todos los días. Tiene números de celular al azar. ¿Qué conviene?
:::opciones
- Encuesta en hogares, y la llamada grabada para el seguimiento :: Correcto. La casa da una base completa y los números de quienes aceptan ser llamados.
- Llamada grabada con pesos por zona :: Las pocas personas del campo que contestan pueden ser distintas de las demás.
- Llamada grabada con diez veces más números :: Tendría más respuestas del mismo tipo de gente.
:::
:::pista
¿Quién del campo contestaría la grabación?
:::
:::solución
La primera. Una vez que la persona conoce el estudio, contesta mucho más.
:::

## Cuándo no vale
- **Teléfono de botones fijo en la pared.** Con el celular en la oreja, marcar obliga a apartarlo. Se deja más tiempo y se repite la pregunta.
- **Preguntas abiertas.** Se puede grabar la voz, pero hay que transcribirla y muchos se quedan callados.
- **No se sabe quién contesta.** Un niño puede marcar teclas. Se pregunta la edad al inicio y al final.
- **Personas con poca audición.** Hace falta otra vía para ellas.

## En R
```r
costo <- function(n, fijo, llamada, termina) (fijo + llamada * n / termina) / n
costo(c(200, 1000), 4000, 0.20, 0.025)                         # 28 y 12
600 / 0.04                                                     # 15000 números
```

## Para el informe
:::anota
"{1:Se marcaron 40 000 números sorteados y terminaron 1012 llamadas (2.5 %)}. {2:El 31 % fueron mujeres; en la población son el 51 %}. {3:Los resultados describen a quienes contestaron}."
1 arriba | la tasa, sin adornos
2 abajo | a quién le faltó
3 abajo | hasta dónde llega
:::

## Dónde leerlo
- <a href="https://ojs.ub.uni-konstanz.de/srm/article/view/7375/6821" target="_blank" rel="noreferrer">Encuestas por celular en Nigeria comparadas con una de hogares</a>, abierto, en inglés. Respuesta, quién falta, costo y el dato del voto.
- <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7388048" target="_blank" rel="noreferrer">Encuestadora o grabación, en Burkina Faso</a>, abierto, en inglés.
- <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5774708" target="_blank" rel="noreferrer">Encuesta nacional con voz grabada en Ghana</a>, abierto, en inglés.
