---
en: violence against women surveys, ethics and safety
simbolos: ["π", s]
alias: [violencia contra la mujer, violencia familiar, encuesta de violencia, privacidad, ética de la investigación, revelación, disclosure, violence against women survey]
preguntas: ["¿Cómo pregunto por violencia sin poner en riesgo a nadie?", "¿Por qué se entrevista a una sola mujer por hogar?", "¿Subió la violencia o subieron los reportes?"]
respuesta: "Es una encuesta donde la seguridad de quien contesta va antes que el dato. La cifra depende de cuántas se animan a contarlo, y eso cambia con la privacidad."
formula: |
  $$\n{1}{p}=\n{2}{\pi}\cdot\n{3}{s}$$
  1 abajo | lo que muestra la encuesta
  2 arriba | a qué parte le ocurrió de verdad
  3 abajo | de ellas, cuántas lo cuentan
  lee | lo que se ve es lo que ocurrió, por la parte que lo cuenta.
figura: violencia-encuesta
confunde:
  - [sensible, "**\"Uso una respuesta con moneda y ya no hace falta privacidad.\"** Es falso. Esas técnicas protegen la respuesta frente a quien entrevista. No protegen a la mujer de alguien que escucha en la casa. La privacidad va siempre."]
---
## La idea
Preguntar por violencia puede causarla, si el agresor se entera. Por eso las recomendaciones de la OMS y las de las encuestas DHS empiezan por la seguridad:

- **Una sola mujer por hogar,** elegida por sorteo. Si a dos les hicieran las mismas preguntas, una podría contarlo.
- **A solas, o no se hace.** Si alguien entra, se cambia de tema en el acto. Se vuelve otro día. Si no se logra, el módulo no se aplica y se anota por qué.
- **Otro nombre para el estudio.** En la casa y en el barrio se presenta como una encuesta de salud o de la vida de las mujeres.
- **Un permiso extra,** justo antes de esa parte. Puede no contestar y seguir con el resto.
- **Una lista de servicios** a dónde acudir, entregada de una forma que no la delate.
- **Sin traductores de la misma comunidad.**
- **Entrevistadoras entrenadas y acompañadas.** Escuchar esas historias todos los días también hace daño.

**La cifra depende de la confianza.** Mucha gente calla estos hechos, así que lo que se mide es casi siempre un mínimo. Si mejora la privacidad, la cifra sube aunque la violencia no haya cambiado.

**Los pesos.** Como se entrevista a una por hogar, cada mujer pesa por las que pudieron salir en el suyo. Es la cuenta de [[persona-hogar|una persona por hogar]].

## Un ejemplo resuelto
Son datos inventados. A 30 de cada 100 mujeres les ocurrió. En la primera ronda se entrevistó con gente cerca y lo contó la mitad de ellas. En la segunda se cuidó la privacidad y lo contó el 80 %.
:::anota
$$\n{1}{0.30\cdot0.50}=15\,\%\qquad\n{2}{0.30\cdot0.80}=24\,\%$$
1 abajo | primera ronda
2 arriba | segunda ronda
:::
**Subió nueve puntos y la violencia es la misma.** Una noticia diría que aumentó más de la mitad. Antes de comparar se revisa qué cambió en el campo: quién preguntó, cómo y con quién cerca.

**Una señal útil:** qué porcentaje de módulos no se pudo hacer por falta de privacidad, y cuántos casos reporta cada entrevistadora. Si una casi nunca encuentra casos, quizá no está preguntando a solas.

## Problemas
### Corrección por silencio
Una encuesta muestra 18 %. Otro estudio sugiere que solo lo cuenta el 60 % de las mujeres a quienes les ocurrió. ¿Cuál sería el porcentaje real?
:::respuesta 30 %
Correcto. Vale lo que valga ese 60 %.
:::
:::si 10.8
Multiplicaste. Lo que se ve ya es la parte que lo cuenta, y lo real es mayor.
:::
:::si 78
Sumaste dos porcentajes de cosas distintas.
:::
:::pista
$0.18=\pi\cdot0.60$.
:::
:::solución
$$\frac{0.18}{0.60}=0.30$$
:::
### Interrupción en la entrevista
En plena pregunta sobre golpes entra el esposo y se sienta. ¿Qué hace la entrevistadora?
:::opciones
- Cambia de inmediato a otro tema ya preparado y vuelve otro día :: Correcto. Lleva listas unas preguntas inofensivas, por ejemplo sobre alimentación.
- Le pide al esposo que salga, porque son preguntas privadas :: Eso le dice de qué se está hablando, y ella se queda con él.
- Sigue en voz baja :: Él ya está ahí. Ningún dato vale ese riesgo.
:::
:::pista
¿Qué pasa cuando la entrevistadora se va?
:::
:::solución
La primera. Si no se consigue estar a solas, la entrevista queda sin ese módulo.
:::

## Cuándo no vale
- **Sin presupuesto para entrenar y acompañar,** es mejor no hacer el módulo. Dos preguntas sueltas en una encuesta general dan una cifra baja y ponen a alguien en riesgo.
- **"¿Ha sufrido violencia?" no funciona.** Se pregunta por hechos: si la empujó, si la golpeó, si le prohibió ver a su familia.
- **Las denuncias miden otra cosa:** quién llegó a una comisaría.
- **No se corrige el silencio a ciegas.** El porcentaje que lo cuenta casi nunca se conoce. Se dice que la cifra es un mínimo.
- **Con la base publicada,** una combinación de datos puede identificar a una mujer. Ve [[anonimizar|anonimización]].

## En R
```r
real <- .30; cuenta <- c(ronda1 = .50, ronda2 = .80)
round(100 * real * cuenta)                    # 15 y 24
.18 / .60                                     # 0.30
curve(18 / x, .3, 1, xlab = "parte que lo cuenta", ylab = "% real si se ve 18")
```

## Para el informe
:::anota
"El {1:24 % de las mujeres contó al menos un hecho de violencia física}. {2:Es un mínimo, porque no todas lo cuentan}. El aumento frente a la ronda anterior coincide con un cambio en la forma de entrevistar, y no se puede atribuir a más violencia."
1 arriba | contó, no sufrió
2 abajo | hacia qué lado se equivoca
:::

## Dónde leerlo
- <a href="https://www.dhsprogram.com/topics/gender-Corner/upload/DHS_Domestic_Violence_Module_Ethical_Guidelines.pdf" target="_blank" rel="noreferrer">Programa DHS, guía ética del módulo de violencia</a>, abierta y en inglés. La regla de una mujer por hogar, la privacidad y las interrupciones. La [[endes|ENDES]] peruana usa ese módulo.
- <a href="https://www.abdn.ac.uk/education/documents/WHO_2016_Ethical_safety_recomm.pdf" target="_blank" rel="noreferrer">OMS (2016)</a>, abierta y en inglés. Agrega qué cuidar cuando se evalúa un programa.
