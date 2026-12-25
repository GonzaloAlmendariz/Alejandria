---
en: standardized interviewing, conversational interviewing, neutral probe
simbolos: []
alias: [repregunta, repreguntar, sondeo neutral, entrevista estandarizada, entrevista conversacional, leer la pregunta textual, neutral probe, standardized interviewing]
preguntas: ["¿Puede el encuestador explicar la pregunta?", "¿Cómo se repregunta sin sugerir la respuesta?"]
respuesta: "Leer la pregunta tal cual hace que todos oigan lo mismo. Aclararla ayuda a quien tiene un caso raro. Se decide antes qué se puede aclarar y con qué palabras."
formula: |
  $$a=\n{1}{s}\cdot\n{2}{a_1}+(1-s)\cdot\n{3}{a_2}$$
  1 abajo | parte de los casos que son simples
  2 arriba | aciertos en los simples
  3 abajo | aciertos en los complicados
  lee | los aciertos son los de los casos simples por su parte, más los de los complicados por la suya.
figura: repregunta-neutral
confunde:
  - [cognitiva, "**\"Si explica la pregunta, el encuestador influye en la respuesta.\"** Es falso como regla: influye si sugiere. Aclarar qué cuenta como mueble ayuda a contestar bien. En la otra ficha se prueba el cuestionario antes. Aquí se trata de lo que ocurre en la puerta."]
---
## La idea
"¿Compró muebles este año?" Alguien compró una lámpara. ¿Es un mueble? El encuestador tiene dos caminos.

- **Leer otra vez, sin explicar.** Todos oyen lo mismo. Cada persona decide qué es un mueble.
- **Aclarar.** "Las lámparas de pie cuentan." La persona contesta lo que el estudio quería saber. Pero ahora depende de que el encuestador conozca bien la definición.

**Un experimento lo midió.** Se dieron historias inventadas a 66 personas, que contestaron por teléfono. En los casos simples acertaron casi siempre, con las dos maneras. En los complicados, leyendo sin aclarar acertó cerca de 28 %, y aclarando con libertad, cerca de 87 %. **El precio fue el tiempo:** de unos 3 minutos y medio a unos 11 y medio.

**Repreguntar sin sugerir.** Sirve lo que no lleva una respuesta adentro:

| Neutral | Sugiere |
|:--|:--|
| "¿Algo más?" | "¿Y el agua también?" |
| "¿Cuál se acerca más a lo que piensa?" | "Entonces, ¿de acuerdo?" |
| "Lo que usted entienda por eso" | "Se refiere a si le alcanza" |
| Silencio de tres segundos | Completar la frase |

**Una salida intermedia.** El manual trae la definición de cada palabra difícil y se permite leerla, incluso si la persona no la pide. En otro estudio, quienes dudaban casi nunca preguntaban.

## Un ejemplo resuelto
Se usan los aciertos de ese experimento: casi 100 % en los simples y 28 % en los complicados, sin aclarar. Se supone una población donde el 90 % de los casos es simple.
:::anota
$$\n{1}{0.90}\cdot1+0.10\cdot\n{2}{0.28}=0.93$$
1 arriba | casi todos son simples
2 abajo | los complicados, sin ayuda
:::
**Sin aclarar acierta el 93 %, y aclarando, el 99 %.** Por esos 6 puntos la entrevista dura el triple. Si los casos complicados fueran la mitad, la diferencia sería de 30 puntos y valdría la pena.

## Problemas
### Aciertos en total
En una encuesta, 80 % de los casos son simples y se contestan bien siempre. De los complicados, acierta el 30 %. ¿Qué porcentaje de respuestas está bien?
:::respuesta 86
Correcto.
:::
:::si 65
Promediaste 100 y 30 como si hubiera la mitad de cada uno.
:::
:::si 80
Falta sumar los complicados que acertaron.
:::
:::pista
$0.80\cdot100+0.20\cdot30$.
:::
:::solución
$$0.80\cdot100+0.20\cdot30=86$$
:::
### Costo de aclarar
Aclarar sube la duración de 20 a 26 minutos por entrevista. Hay 900 entrevistas. ¿Cuántas horas más de trabajo son?
:::respuesta 90
Correcto.
:::
:::si 5400
Son minutos.
:::
:::si 390
Son las horas totales aclarando. Se pregunta por las que se agregan.
:::
:::pista
Seis minutos por 900, y a horas.
:::
:::solución
$$\frac{6\cdot900}{60}=90$$
:::
### Una respuesta que no encaja
Las opciones son "Siempre", "A veces" y "Nunca". La persona dice: "Uy, depende". ¿Qué dice el encuestador?
:::opciones
- "¿Cuál de estas se acerca más?", y lee las tres :: Correcto. Le devuelve la decisión, con todas las opciones.
- "Entonces, a veces" :: Contestó por la persona.
- Marca "A veces" sin decir nada :: Es la opción del medio según el encuestador. La persona pudo decir otra.
:::
:::pista
¿Quién tiene que escoger?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Es una pregunta de opinión.** No hay una definición correcta que aclarar. Se relee, y nada más.
- **El encuestador no domina el tema.** Una aclaración equivocada es peor que ninguna.
- **Hay que comparar con otro año.** Si antes se leía sin aclarar, el cambio de regla cambia el resultado.
- **Los porcentajes vienen de historias inventadas.** En la vida real nadie sabe cuántos casos son complicados. Se averigua en el piloto.

## En R
```r
aciertos <- function(s, simples, complicados) s * simples + (1 - s) * complicados
round(100 * c(aciertos(.9, 1, .28), aciertos(.9, 1, .87), aciertos(.5, 1, .28), aciertos(.5, 1, .87)))   # 93 99 64 94
c(100 * aciertos(.8, 1, .3), 6 * 900 / 60)                                                          # 86 90
```

## Para el informe
:::anota
"Las preguntas {1:se leyeron textualmente}. Los encuestadores podían leer {2:la definición de siete palabras, la misma para todos}. {3:La usaron en el 12 % de las entrevistas}."
1 arriba | la regla general
2 abajo | la excepción, escrita
3 abajo | cuánto se usó
:::

## Dónde leerlo
- <a href="https://www.bls.gov/osmr/research-papers/1999/pdf/st990270.pdf" target="_blank" rel="noreferrer">Schober, Conrad y Fricker (1999)</a>, abierto y en inglés. El experimento con historias, y versiones intermedias.
- <a href="https://www.bls.gov/osmr/research-papers/1999/pdf/st990250.pdf" target="_blank" rel="noreferrer">Conrad y Schober (1999)</a>, abierto y en inglés. Lo mismo con gente que contesta sobre su vida: las entrevistas duraron 80 % más.
